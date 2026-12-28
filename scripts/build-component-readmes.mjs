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

// Regenerates the machine-written sections of every component README: the props table (read from the
// `<Component>Props` interface and its TSDoc) and the design-token list (read from the compiled
// stylesheet). Text outside the markers is hand-written and is never touched.
// See docs/COMPONENT-GUIDE.md ("Component README").
//
// Usage: node scripts/build-component-readmes.mjs [--check] [Component ...]
//   --check   write nothing; exit 1 when a README is out of date.
// Needs src/styles/_tokens.generated.scss, so run `npm run tokens:build` first.

import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as sass from 'sass';
import ts from 'typescript';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const componentsDir = join(root, 'src/components');
const tokensFile = join(root, 'src/styles/_tokens.generated.scss');

const args = process.argv.slice(2);
const check = args.includes('--check');
const requested = args.filter((arg) => !arg.startsWith('--'));

if (!existsSync(tokensFile)) {
  console.error('Missing src/styles/_tokens.generated.scss. Run `npm run tokens:build` first.');
  process.exit(1);
}

/** Every custom property the token build defines. A `var(--x)` is a design token only if it is in here. */
const tokenNames = new Set([...readFileSync(tokensFile, 'utf8').matchAll(/(--[a-z0-9-]+)\s*:/g)].map((m) => m[1]));

const configPath = join(root, 'tsconfig.json');
const config = ts.parseJsonConfigFileContent(ts.readConfigFile(configPath, ts.sys.readFile).config, ts.sys, root);

/** Keeps a table cell on one line and stops a `|` from splitting it. */
const cell = (text) =>
  text
    .replace(/\{@link\s+([^}\s]+)[^}]*\}/g, '$1')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/\|/g, '\\|');

/**
 * Builds the props section from the `<Component>Props` interface.
 * @param {string} name Component folder and component name, for example `Avatar`.
 * @returns {string} Markdown for the generated block.
 */
const propsSection = (name) => {
  const dir = join(componentsDir, name);
  // Every source file of the folder, because sub-components (MenuItem, ToolbarButton) have their own file.
  const files = readdirSync(dir)
    .filter((file) => /\.tsx?$/.test(file) && !/\.(stories|test|figma|pattern)\./.test(file) && file !== 'index.ts')
    .map((file) => join(dir, file));
  const program = ts.createProgram(files, config.options);
  const checker = program.getTypeChecker();
  const sources = files.map((file) => program.getSourceFile(file)).filter(Boolean);
  const interfaces = PROPS_INTERFACES[name] ?? [`${name}Props`];
  return interfaces
    .map((interfaceName) => {
      const table = interfaceTable(checker, sources, name, interfaceName);
      return interfaces.length > 1 ? `### ${interfaceName}\n\n${table}` : table;
    })
    .join('\n\n');
};

/**
 * Builds the table of one exported interface.
 * @param {ts.TypeChecker} checker Type checker of the program.
 * @param {ts.SourceFile[]} sources The source files of the component folder.
 * @param {string} name Component name, for messages.
 * @param {string} interfaceName Interface to document.
 * @returns {string} Markdown for the interface.
 */
const interfaceTable = (checker, sources, name, interfaceName) => {
  const declaration = sources
    .flatMap((source) => [...source.statements])
    .find((node) => ts.isInterfaceDeclaration(node) && node.name.text === interfaceName);
  if (!declaration) return `_\`${interfaceName}\` was not found in the source of ${name}._`;

  const rows = declaration.members.filter(ts.isPropertySignature).map((member) => {
    const symbol = checker.getSymbolAtLocation(member.name);
    // The type as written in the source, so an alias keeps its name (the checker prints its target).
    const type = member.type ? member.type.getText() : checker.typeToString(checker.getTypeAtLocation(member));
    const docs = ts.displayPartsToString(symbol?.getDocumentationComment(checker) ?? []);
    const defaultTag = symbol?.getJsDocTags().find((tag) => tag.name === 'default');
    const defaultValue = defaultTag ? ts.displayPartsToString(defaultTag.text ?? []).trim() : '';
    const prop = `\`${member.name.getText()}${member.questionToken ? '?' : ''}\``;
    return `| ${prop} | \`${cell(type)}\` | ${defaultValue ? `\`${cell(defaultValue)}\`` : ''} | ${cell(docs)} |`;
  });

  const inherits = (declaration.heritageClauses ?? []).map((clause) => `\`${cell(clause.getText())}\``).join('; ');
  const lines = [];
  if (inherits) lines.push(`\`${interfaceName}\` ${inherits}. Props of the base type pass through.`, '');
  if (rows.length) {
    lines.push('| Prop | Type | Default | Description |', '| --- | --- | --- | --- |', ...rows);
  } else {
    lines.push(`\`${interfaceName}\` adds no props of its own.`);
  }
  return lines.join('\n');
};

/**
 * Builds the token section from the compiled stylesheet, grouped by the first segment of the name.
 * @param {string} name Component folder and component name.
 * @returns {string} Markdown for the generated block.
 */
const tokensSection = (name) => {
  const file = join(componentsDir, name, `${name}.shadow.scss`);
  if (!existsSync(file)) return '_This component has no stylesheet._';
  const css = sass.compile(file, { loadPaths: [join(root, 'src')], style: 'expanded' }).css;
  const used = [...new Set([...css.matchAll(/var\(\s*(--[a-z0-9-]+)/g)].map((m) => m[1]))].filter((n) => tokenNames.has(n)).sort();
  if (used.length === 0) return '_No design tokens are used yet: the stylesheet is empty or has no confirmed Figma design._';

  const groups = new Map();
  for (const token of used) {
    const group = token.slice(2).split('-')[0];
    groups.set(group, [...(groups.get(group) ?? []), token]);
  }
  const rows = [...groups].map(([group, names]) => `| ${group} | ${names.map((n) => `\`${n}\``).join(', ')} |`);
  return ['| Group | Tokens |', '| --- | --- |', ...rows].join('\n');
};

/** Components whose props are not in a single `<Name>Props` interface: the interfaces to document instead. */
const PROPS_INTERFACES = {
  Toast: ['ToastProviderProps', 'ToastOptions'],
  // `<Name>Props` only adds the props of a Base UI or HTML type; the Figma props sit in `<Name>OwnProps`.
  ListItem: ['ListItemOwnProps'],
  Link: ['LinkOwnProps'],
  // Components that export sub-components or a union of prop sets.
  Tabs: ['TabsProps', 'TabsPanelProps'],
  Autocomplete: ['AutocompleteProps', 'AutocompleteItemProps'],
  Select: ['SelectProps', 'SelectItemProps'],
  Menu: ['MenuProps', 'MenuItemProps'],
  Toolbar: ['ToolbarProps', 'ToolbarGroupProps', 'ToolbarButtonProps', 'ToolbarSeparatorProps'],
  Combobox: ['ComboboxBaseProps', 'ComboboxSingleProps', 'ComboboxMultipleProps'],
};

const SECTIONS = { props: propsSection, tokens: tokensSection };

const components = (requested.length ? requested : readdirSync(componentsDir)).filter((name) =>
  existsSync(join(componentsDir, name, 'README.md')),
);

let stale = 0;
for (const name of components) {
  const readme = join(componentsDir, name, 'README.md');
  const before = readFileSync(readme, 'utf8');
  let after = before;
  for (const [key, build] of Object.entries(SECTIONS)) {
    const pattern = new RegExp(`(<!-- ${key}:start -->)\\n[\\s\\S]*?\\n?(<!-- ${key}:end -->)`);
    if (!pattern.test(after)) {
      console.error(`${name}/README.md: missing the <!-- ${key}:start --> / <!-- ${key}:end --> markers.`);
      process.exitCode = 1;
      continue;
    }
    after = after.replace(pattern, (_, start, end) => `${start}\n${build(name)}\n${end}`);
  }
  if (after === before) continue;
  if (check) {
    console.error(`${name}/README.md is out of date. Run \`npm run readme:components\`.`);
    stale += 1;
  } else {
    writeFileSync(readme, after);
    console.log(`Updated ${name}/README.md`);
  }
}
if (stale > 0) process.exitCode = 1;
