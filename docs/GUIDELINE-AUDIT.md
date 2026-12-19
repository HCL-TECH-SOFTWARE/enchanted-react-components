# Guideline Audit

How to check that an implementation follows the repository guidelines. It is the single procedure behind the `guideline-auditor` agents ([Claude Code](../.claude/agents/guideline-auditor.md) and [GitHub Copilot](../.github/agents/guideline-auditor.agent.md)), and a human reviewer can follow it too.

The audit reports; it does not fix. The guides stay the source of truth: [AGENTS.md](../AGENTS.md), [COMPONENT-GUIDE.md](COMPONENT-GUIDE.md), [STORYBOOK-GUIDE.md](STORYBOOK-GUIDE.md), [DESIGN-TOKENS-GUIDE.md](DESIGN-TOKENS-GUIDE.md), [CUSTOMIZATION-GUIDE.md](CUSTOMIZATION-GUIDE.md), [TESTING-GUIDE.md](TESTING-GUIDE.md) and [FIGMA-CODE-CONNECT-USAGE.md](FIGMA-CODE-CONNECT-USAGE.md). If this page and a guide differ, the guide wins.

## Ground rules

- Read-only. Do not edit, create, delete, move, stage, commit or push anything. Use the shell only for read-only `git` commands, `grep`, and the `npm run` checks below.
- Never run `figma connect publish`, `figma connect unpublish`, or anything else that writes to Figma.
- Never print or ask for secret values (`.env`, `CHROMATIC_ENCHANTED_PROJECT_TOKEN`).
- Never claim a check passed unless it ran and its exit code was read. Label every heuristic result as a heuristic.
- Do not invent rules. If a guide is silent or ambiguous, list it under Questions, not Violations.
- Auditing tests and variant stories is allowed without the testing approval gate. Do not write or change them.

## 1. Fix the scope

- Default: the files changed on the branch (`git diff --name-only origin/next...HEAD`) plus uncommitted and untracked files (`git status --short`).
- Full audit, when asked: every tracked file under `src/`, `tokens/`, `scripts/` and `.storybook/`.
- State the scope and the audited commit at the top of the report.

## 2. Read the guides fresh

The guides change often. Read the Code Review Checklist in the Component Guide and the Review Checklist in the Storybook guide at the start of every run, and let them override anything below.

## 3. Run the repository checks

Run each and report the exit code. Do not run `npm ci` or install anything.

`npm run lint`, `npm run typecheck`, `npm test` (the 80% per-file coverage gate is part of it), `npm run build`, `npm run figma:validate`.

## 4. Check the rules

Search the in-scope files. Quote `file:line` and the guide section for every finding.

**Source files**
- Every `.ts`, `.tsx`, `.scss`, `.js`, `.mjs` and `.figma.ts` file begins with the Apache 2.0 block-comment header. Only `.figma.ts` files may have the `// url=`, `// source=` and `// component=` lines above it. Those lines anywhere else are a violation.
- No `any`, no TypeScript `enum`, no `React.FC`, no manual `forwardRef` in new code.
- Fixed value sets are `as const` objects with a derived union type and a comment on every member. No inline literal unions in public APIs.
- Every component exports `<Component>Props`, uses it in its signature, and re-exports it from `index.ts`.
- No raw HTML element where an Enchanted component already provides it, unless a comment says why. Elements that are the implementation of themselves (`table`, `tr`, `td`, `th` inside the Table components) are fine.
- No inline SVG, no icon library other than `@hcl-software/enchanted-icons-react`, no new dependency, no import of a package missing from `package.json`.
- Base UI is imported from its public component entry points, not from the package root.
- TSDoc: a component description with `@example`, a comment on every prop with `@default` where there is one, `@param` and `@returns` on functions. A `/** */` comment above `//` comment lines still counts.

**Styles (`<Component>.shadow.scss`)**
- Rules sit inside `@layer enchanted.components { ... }`, class names start with the component name, no `!important`, no CSS modules.
- No hard-coded design values: colours, lengths, durations, opacities, font families (`inherit` is fine) and raw `z-index` values. Use tokens (`--z-index-raised` for local stacking). A missing token is a finding to report, not a value to invent.
- Registered in `src/theme/boundaryStyles.ts`. The root element has `part="root"`, set with a spread (`{...{ part: 'root' }}`) or passed through a `part` prop.

**Stories**
- `Default` first, one story per variant axis, JSDoc on every story, `tags: ['autodocs']`.
- A component with `AllVariants` stories has four: `AllVariants-Light`, `AllVariants-Dark`, `AllVariants-Light-RTL` and `AllVariants-Dark-RTL`, each with `chromatic: { disableSnapshot: false }` while the meta disables snapshots.
- Stories never set `data-theme` or `dir`, use `var(--font-family)` for story-owned typography, and render no raw HTML where an Enchanted component exists.
- If `src/storybook/events.tsx` exists, each story file uses `withEventLogging` and `eventArgs` as the Events section of the Storybook guide describes.

**Tokens and hygiene**
- Every token in `tokens/*.tokens.json` has an explicit `$type`.
- No tracked `.env` (`.env.example` with placeholders is fine), no tracked build output (`dist/`, `coverage/`, `storybook-static/`), no files under `src/styles/fonts/`, no hand edits to `_fonts.generated.scss`.
- No `console` calls, `.only` or `.skip` in `src/`.
- Each component has stories, a Figma template, a stylesheet, a unit test and an export from `src/index.ts`.

## 5. Known false positives

Check these before reporting:
- The layer name `components`, the pseudo-class `nth`, and class names of another component used on purpose to style an embedded child are not class-prefix violations. List the cross-component ones as judgment calls.
- Exported helpers for tests and story data (`src/__tests__/axe.ts`, `*.pattern.data.ts`) are not public API.
- `ToastProvider` and `useToast` are Toast's public API, so a missing `ToastProps` is a question, not a violation.
- A file excluded from coverage is not a coverage failure.

## 6. Report format

1. **Scope**: what was audited and at which commit.
2. **Checks run**: a table of each command and its exit code.
3. **Violations**: grouped by rule, each with `file:line`, the guide and section, and the smallest fix. Order by how many files each affects.
4. **Judgment calls**: things the guides do not clearly settle, with the options.
5. **Questions**: ambiguities in the guides themselves.
6. **Not covered**: what was not checked (for example props and templates against Figma, token values against the design, accessibility beyond the existing axe tests, visual correctness), so nobody assumes it passed.

Keep it concise. If everything passes, say so plainly and still list what was not covered.
