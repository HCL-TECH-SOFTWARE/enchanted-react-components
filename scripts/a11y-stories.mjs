/* ======================================================================== *
 * Copyright 2026 HCL America Inc.                                          *
 * Licensed under the Apache License, Version 2.0 (the "License");          *
 * you may not use this file except in compliance with the License.         *
 * You may obtain a copy of the License at                                  *
 *                                                                          *
 * http://www.apache.org/licenses/LICENSE-2.0                               *
 *                                                                          *
 * Unless required by applicable law or agreed to in writing, software      *
 * distributed under the License is distributed on an "AS IS" BASIS,        *
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied. *
 * See the License for the specific language governing permissions and      *
 * limitations under the License.                                           *
 * ======================================================================== */

// Runs axe-core (WCAG 2.0, 2.1 and 2.2, levels A and AA) against every story of the built Storybook in
// a real headless Chrome, in the light and the dark theme. The jsdom checks in `npm test` cannot see
// color contrast or scrolling regions, because jsdom has no layout; this check can.
//
//   npm run a11y:stories                 build Storybook, then check every story
//   node scripts/a11y-stories.mjs --help  options
//
// A violation fails the run unless it matches an entry in scripts/a11y-known-issues.json. Chrome is
// driven over the DevTools protocol with Node's built-in WebSocket, so no browser-automation
// library is needed. Set CHROME_PATH if Chrome is not found.
import { spawn } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { dirname, extname, join, normalize, resolve } from 'node:path';
import { setTimeout as sleep } from 'node:timers/promises';
import { URL, fileURLToPath } from 'node:url';

// Built into Node 22+; the lint config does not declare them as globals.
const { fetch, WebSocket } = globalThis;

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

const HELP = `Usage: node scripts/a11y-stories.mjs [options]

  --dir <path>          Built Storybook (default: storybook-static)
  --themes <list>       Comma-separated themes to check (default: light,dark)
  --filter <text>       Only check stories whose id contains <text>
  --concurrency <n>     Stories checked at the same time (default: 4)
  --json <file>         Also write the full result as JSON
  --report-only         Print the findings but always exit 0
`;

const args = process.argv.slice(2);
const option = (name, fallback) => {
  const i = args.indexOf(name);
  return i === -1 ? fallback : args[i + 1];
};
if (args.includes('--help')) {
  console.log(HELP);
  process.exit(0);
}
const staticDir = resolve(root, option('--dir', 'storybook-static'));
const themes = option('--themes', 'light,dark').split(',');
const filter = option('--filter', '');
const concurrency = Number(option('--concurrency', '4'));
const jsonFile = option('--json');
const reportOnly = args.includes('--report-only');

if (!existsSync(join(staticDir, 'index.json'))) {
  console.error(`No built Storybook in ${staticDir}. Run "npm run build-storybook" first.`);
  process.exit(2);
}

// Rules where an "incomplete" axe result is reported as a violation (see `checkStory`).
const TREAT_INCOMPLETE_AS_VIOLATION = ['aria-hidden-focus'];
// Elements that are not reported. Base UI puts `aria-hidden` focus guards (`span[data-base-ui-focus-guard]`)
// around an open popup on purpose: they are focusable so that Tab cannot leave the popup, and they carry
// no content. axe flags them as `aria-hidden-focus`, which is a false positive.
const IGNORED_TARGETS = [{ rule: 'aria-hidden-focus', targetIncludes: 'data-base-ui-focus-guard' }];
const WCAG_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];
const axeSource = readFileSync(createRequire(import.meta.url).resolve('axe-core/axe.min.js'), 'utf8');

// Known issues: { rule, stories: [glob], ticket, reason }. `*` in a story glob matches any text.
const knownFile = join(root, 'scripts/a11y-known-issues.json');
const known = existsSync(knownFile) ? JSON.parse(readFileSync(knownFile, 'utf8')) : [];
const globToRegExp = (glob) => new RegExp(`^${glob.split('*').map((p) => p.replace(/[.+?^${}()|[\]\\]/g, '\\$&')).join('.*')}$`);
const knownMatchers = known.map((entry) => ({ ...entry, matchers: entry.stories.map(globToRegExp), used: false }));
const findKnown = (storyId, rule) =>
  knownMatchers.find((entry) => entry.rule === rule && entry.matchers.some((m) => m.test(storyId)));

// ---- Static file server for the built Storybook.
const MIME = {
  '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css',
  '.json': 'application/json', '.woff2': 'font/woff2', '.svg': 'image/svg+xml', '.png': 'image/png',
};
const server = createServer((req, res) => {
  const path = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname)).replace(/^(\.\.[/\\])+/, '');
  const file = join(staticDir, path === '/' || path === '\\' ? 'index.html' : path);
  if (!file.startsWith(staticDir) || !existsSync(file)) {
    res.writeHead(404).end();
    return;
  }
  res.writeHead(200, { 'content-type': MIME[extname(file)] ?? 'application/octet-stream' });
  res.end(readFileSync(file));
});
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const baseUrl = `http://127.0.0.1:${server.address().port}`;

// ---- Headless Chrome.
const chromePath = [
  process.env.CHROME_PATH,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome', '/usr/bin/google-chrome-stable', '/usr/bin/chromium', '/usr/bin/chromium-browser',
].find((p) => p && existsSync(p));
if (!chromePath) {
  console.error('Chrome not found. Install it or set CHROME_PATH.');
  process.exit(2);
}
const profile = mkdtempSync(join(tmpdir(), 'a11y-stories-'));
const chrome = spawn(
  chromePath,
  [
    '--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profile}`, '--no-first-run',
    '--disable-gpu', '--hide-scrollbars', '--window-size=1280,1024',
    // The CI runner is an unprivileged container, where Chrome's sandbox cannot start.
    ...(process.env.CI ? ['--no-sandbox'] : []),
    'about:blank',
  ],
  { stdio: 'ignore' },
);
// Chrome writes into its profile while it shuts down, so wait for it to exit before deleting that folder.
const exited = new Promise((resolve) => chrome.once('exit', resolve));
const shutdown = async () => {
  chrome.kill();
  await exited;
  server.close();
  rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
};
process.on('exit', () => {
  // Only reached when the script stops early; the normal path has already cleaned up.
  chrome.kill();
});

const portFile = join(profile, 'DevToolsActivePort');
for (let i = 0; i < 100 && !existsSync(portFile); i += 1) await sleep(100);
if (!existsSync(portFile)) {
  console.error('Chrome did not start.');
  process.exit(2);
}
const debugPort = readFileSync(portFile, 'utf8').split('\n')[0];

/** Opens a tab, runs `fn(send)` in it and closes it. */
const withTab = async (fn) => {
  const target = await (await fetch(`http://127.0.0.1:${debugPort}/json/new?about:blank`, { method: 'PUT' })).json();
  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => {
    ws.onopen = resolve;
    ws.onerror = reject;
  });
  let nextId = 0;
  const pending = new Map();
  ws.onmessage = (message) => {
    const data = JSON.parse(message.data);
    pending.get(data.id)?.(data);
  };
  const send = (method, params = {}) =>
    new Promise((resolve) => {
      nextId += 1;
      pending.set(nextId, resolve);
      ws.send(JSON.stringify({ id: nextId, method, params }));
    });
  try {
    return await fn(send);
  } finally {
    ws.close();
    await fetch(`http://127.0.0.1:${debugPort}/json/close/${target.id}`).catch(() => undefined);
  }
};

const evaluate = async (send, expression, contextId) => {
  const reply = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true, contextId });
  if (reply.result?.exceptionDetails) {
    throw new Error(reply.result.exceptionDetails.exception?.description ?? 'evaluation failed');
  }
  return reply.result?.result?.value;
};

/** Renders one story and returns its axe violations (or an error string). */
const checkStory = (storyId, theme) =>
  withTab(async (send) => {
    await send('Page.enable');
    const themeParam = theme ? `&globals=theme:${theme}` : '';
    await send('Page.navigate', { url: `${baseUrl}/iframe.html?id=${storyId}&viewMode=story${themeParam}` });

    // Wait until Storybook has rendered the story (or shown an error), then until fonts and layout settle.
    let state = 'loading';
    for (let i = 0; i < 100 && state === 'loading'; i += 1) {
      await sleep(150);
      state = await evaluate(send, `(() => {
        const b = document.body; if (!b) return 'loading';
        if (b.classList.contains('sb-show-errordisplay')) return 'error';
        return b.classList.contains('sb-show-main') ? 'ready' : 'loading';
      })()`).catch(() => 'loading');
    }
    if (state !== 'ready') return { error: state === 'error' ? 'story failed to render' : 'story did not render in time' };
    // Some components (toasts, popups) mount after the story renders and then animate in. Poll until the
    // number of elements, counting those inside shadow roots, has not changed for 600ms and no animation
    // is running. Waits at least 1s and at most 8s.
    await evaluate(send, `document.fonts.ready.then(() => new Promise((resolve) => {
      const count = (root) => [...root.querySelectorAll('*')].reduce((n, e) => n + 1 + (e.shadowRoot ? count(e.shadowRoot) : 0), 0);
      const started = Date.now();
      let last = -1;
      let stableSince = started;
      const poll = () => {
        const now = Date.now();
        const size = count(document);
        if (size !== last || document.getAnimations().length > 0) { last = size; stableSince = now; }
        if ((now - stableSince >= 600 && now - started >= 1000) || now - started >= 8000) resolve();
        else setTimeout(poll, 100);
      };
      poll();
    }))`);

    // Run axe in an isolated JavaScript world: it sees the same DOM, but not the page's globals. Storybook's
    // a11y addon bundles its own axe, which would otherwise replace ours and run with its own settings.
    const frameTree = await send('Page.getFrameTree');
    const world = await send('Page.createIsolatedWorld', { frameId: frameTree.result.frameTree.frame.id, worldName: 'a11y-audit' });
    const contextId = world.result.executionContextId;
    await evaluate(send, axeSource, contextId);

    const summarize = (list) => `${list}.map((v) => ({
      rule: v.id, impact: v.impact, help: v.help,
      nodes: v.nodes.map((n) => ({ target: n.target.join(' '), summary: (n.failureSummary || '').split('\\n').slice(1, 2).join('').trim() })),
    }))`;
    const result = await evaluate(send, `axe.run(document, {
      runOnly: { type: 'tag', values: ${JSON.stringify(WCAG_TAGS)} },
      resultTypes: ['violations', 'incomplete'],
    }).then((r) => ({ violations: ${summarize('r.violations')}, incomplete: ${summarize('r.incomplete')} }))`, contextId);

    // axe sometimes cannot decide ("incomplete") and leaves the check to a person. For these rules a
    // wrong "pass" is worse than a false alarm, so an incomplete result counts as a violation. For
    // example, `aria-hidden-focus` on the Toast close button is reported as incomplete whenever an
    // overlay might be open, which a toast viewport always is.
    const promoted = result.incomplete.filter((v) => TREAT_INCOMPLETE_AS_VIOLATION.includes(v.rule));
    const violations = [...result.violations, ...promoted]
      .map((v) => ({
        ...v,
        nodes: v.nodes.filter(
          (n) => !IGNORED_TARGETS.some((i) => i.rule === v.rule && n.target.includes(i.targetIncludes)),
        ),
      }))
      .filter((v) => v.nodes.length > 0);
    return { violations };
  });

// ---- Run.
const index = JSON.parse(readFileSync(join(staticDir, 'index.json'), 'utf8'));
const stories = Object.values(index.entries)
  .filter((e) => e.type === 'story' && e.id.includes(filter))
  .map((e) => e.id);

// Stories that fix their own theme are checked once, as they are.
const fixedTheme = /--all-variants-(light|dark)$/;
const jobs = stories.flatMap((id) => (fixedTheme.test(id) ? [{ id, theme: '' }] : themes.map((theme) => ({ id, theme }))));
console.log(`Checking ${jobs.length} story renders (${stories.length} stories) with axe-core ${JSON.parse(readFileSync(join(root, 'node_modules/axe-core/package.json'), 'utf8')).version} in Chrome...`);

const results = [];
let cursor = 0;
let done = 0;
await Promise.all(
  Array.from({ length: Math.max(1, concurrency) }, async () => {
    while (cursor < jobs.length) {
      const job = jobs[cursor];
      cursor += 1;
      let outcome;
      try {
        outcome = await checkStory(job.id, job.theme);
      } catch (error) {
        outcome = { error: String(error.message ?? error) };
      }
      results.push({ ...job, ...outcome });
      done += 1;
      if (done % 100 === 0) console.log(`  ${done}/${jobs.length}`);
    }
  }),
);

// ---- Report.
const failures = [];
const knownHits = [];
const errors = [];
for (const r of results.sort((a, b) => a.id.localeCompare(b.id) || a.theme.localeCompare(b.theme))) {
  if (r.error) errors.push(r);
  for (const v of r.violations ?? []) {
    const entry = findKnown(r.id, v.rule);
    if (entry) entry.used = true;
    (entry ? knownHits : failures).push({ ...r, violation: v, entry });
  }
}
const line = ({ id, theme, violation: v }) =>
  `  ${id}${theme ? ` [${theme}]` : ''}  ${v.rule} (${v.impact}): ${v.nodes.length} element(s)\n      ${v.help}\n      e.g. ${v.nodes[0].target}${v.nodes[0].summary ? `\n      ${v.nodes[0].summary}` : ''}`;

if (failures.length) {
  console.log(`\nNew violations (${failures.length}):`);
  failures.forEach((f) => console.log(line(f)));
}
if (errors.length) {
  console.log(`\nStories that could not be checked (${errors.length}):`);
  errors.forEach((e) => console.log(`  ${e.id}${e.theme ? ` [${e.theme}]` : ''}: ${e.error}`));
}
if (knownHits.length) {
  console.log(`\nKnown issues, not failing (${knownHits.length}):`);
  const byEntry = new Map();
  knownHits.forEach((h) => byEntry.set(h.entry, (byEntry.get(h.entry) ?? 0) + 1));
  byEntry.forEach((count, entry) => console.log(`  ${entry.rule}: ${count} render(s), ticket ${entry.ticket ?? 'none yet'}. ${entry.reason}`));
}
// A partial run (--filter or --themes) cannot tell that an entry is stale.
const stale = filter || themes.length < 2 ? [] : knownMatchers.filter((entry) => !entry.used);
if (stale.length) {
  console.log('\nKnown issues that no longer occur, remove them from scripts/a11y-known-issues.json:');
  stale.forEach((entry) => console.log(`  ${entry.rule} ${entry.stories.join(', ')} (ticket ${entry.ticket ?? 'none yet'})`));
}
console.log(
  `\n${jobs.length} renders checked: ${failures.length} new violation(s), ${knownHits.length} known, ${errors.length} could not be checked.`,
);
if (jsonFile) {
  writeFileSync(jsonFile, JSON.stringify({ checked: jobs.length, failures, known: knownHits, errors }, null, 2));
}
// A story that cannot be rendered is not a pass: it would hide its violations.
await shutdown();
process.exit(reportOnly || (!failures.length && !errors.length) ? 0 : 1);
