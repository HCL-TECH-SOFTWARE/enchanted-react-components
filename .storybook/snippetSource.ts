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

/**
 * Rewrites the **Show code** snippet that Storybook builds from the rendered React elements, so it
 * shows what a consumer would write. The snippet is generated from runtime component names, which
 * leaves three problems this module fixes in one place for every story:
 *
 * 1. A story helper that wraps the real component (`Demo`) shows as `<Demo />`.
 * 2. An icon shows under its lowercase `displayName` (`<arrow--right />`) instead of its import name.
 * 3. A component with no usable name shows as a minified letter (`<I />`) or a React placeholder.
 *    The Storybook Vite build keeps names (`keepNames` in `main.ts`), so this should not happen;
 *    the check below reports it loudly if it ever does.
 */

/**
 * Story-only layouts that render every variant side by side (`AllVariantsMatrix`, `AllVariantsGrid`,
 * `Matrix`...). They are not something a consumer writes, so their snippet is a pointer, not the helper name.
 */
const MATRIX_TAG = /<(?:AllVariants\w*|Matrix|MenuSurfaces|GroupTable)(?=[\s/>])/;
const MATRIX_SNIPPET = '// Every variant side by side, for review. The other stories show the code for each variant.';

/** Story-only layout wrappers. They only space their children, so the snippet shows a fragment instead. */
const LAYOUT_WRAPPER = /<(\/?)(?:Row|Grid|Column)(?:\s[^<>]*)?>/g;

/** Story `parameters.snippet`: describes the real component a demo helper stands for. */
export interface SnippetParameters {
  /** Name of the helper component to replace, such as `Demo`. Needs `component` too. */
  helper?: string;
  /** Name of the real component the helper renders, such as `Dialog`. */
  component?: string;
  /** Props a consumer must pass that the helper hides, written as JSX, such as `open={open}`. */
  extraProps?: string;
  /** Props that only exist on the helper (for example its trigger label) and are removed. */
  helperOnlyProps?: string[];
  /** Story-only placeholders written as `<Name />`, mapped to the JSX a consumer would write instead. */
  inline?: Record<string, string>;
}

/** Lowercase tags that are real DOM elements; any other lowercase tag is an icon's `displayName`. */
const DOM_TAGS = new Set([
  'a', 'article', 'aside', 'b', 'br', 'button', 'code', 'div', 'em', 'footer', 'form', 'h1', 'h2', 'h3',
  'h4', 'h5', 'h6', 'header', 'hr', 'i', 'img', 'input', 'label', 'li', 'main', 'nav', 'ol', 'p', 'pre',
  'section', 'small', 'span', 'strong', 'sub', 'sup', 'table', 'tbody', 'td', 'th', 'thead', 'tr', 'ul',
]);

/** Names that mean the snippet lost the real component name. */
const UNNAMED_TAG = /^(?:[A-Z_$][A-Za-z0-9_$]?|[a-z]{1,2}|ForwardRef|Memo|Anonymous|Unknown|Component)$/;

/** `arrow--right` becomes `ArrowRightIcon`, the default import name the stories and docs use. */
const toIconImportName = (displayName: string): string =>
  `${displayName
    .split(/-+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join('')}Icon`;

const escapeRegExp = (text: string): string => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** Applies the story's `parameters.snippet` helper rewrite. */
const replaceHelper = (
  code: string,
  { helper, component, extraProps, helperOnlyProps = [], inline = {} }: SnippetParameters,
): string => {
  let result = code;
  if (helper && component) {
    const name = escapeRegExp(helper);
    result = result
      .replace(new RegExp(`<${name}(?=[\\s/>])`, 'g'), `<${component}${extraProps ? ` ${extraProps}` : ''}`)
      .replace(new RegExp(`</${name}>`, 'g'), `</${component}>`);
  }
  for (const prop of helperOnlyProps) {
    // Handles `prop`, `prop="text"` and `prop={value}` without nested braces, which these props never use.
    result = result.replace(new RegExp(`\\s+${escapeRegExp(prop)}(?:=(?:"[^"]*"|\\{[^{}]*\\}))?(?=[\\s/>])`, 'g'), '');
  }
  for (const [placeholder, jsx] of Object.entries(inline)) {
    // Matches `<Name />` with or without props, anywhere in a line, and indents a multi-line
    // replacement to the line the placeholder was on.
    result = result.replace(
      new RegExp(`<${escapeRegExp(placeholder)}(?:\\s[^<>]*?)?\\s*/>`, 'g'),
      (_match: string, offset: number, whole: string) => {
        const lineStart = whole.lastIndexOf('\n', offset) + 1;
        const indent = /^[ \t]*/.exec(whole.slice(lineStart))?.[0] ?? '';
        return jsx.split('\n').join(`\n${indent}`);
      },
    );
  }
  return result;
};

/**
 * `docs.source.transform` for every story. Never throws: a broken docs page is worse than a
 * snippet with an odd name, so problems go to `console.error` with the story id.
 */
export const transformSource = (
  code: string,
  context: { id?: string; parameters?: { snippet?: SnippetParameters } },
): string => {
  if (MATRIX_TAG.test(code)) return MATRIX_SNIPPET;
  let result = code.replace(LAYOUT_WRAPPER, (_match, slash: string) => `<${slash}>`);
  const snippet = context.parameters?.snippet;
  if (snippet) result = replaceHelper(result, snippet);

  result = result.replace(/<(\/?)([a-z][a-z0-9]*(?:-+[a-z0-9]+)*)(?=[\s/>])/g, (match, slash: string, tag: string) =>
    DOM_TAGS.has(tag) || tag.length <= 2 ? match : `<${slash}${toIconImportName(tag)}`,
  );

  const unnamed = [...result.matchAll(/<\/?([A-Za-z_$][\w$.]*)(?=[\s/>])/g)]
    .map(([, tag]) => tag)
    .filter((tag) => UNNAMED_TAG.test(tag) && !DOM_TAGS.has(tag));
  if (unnamed.length > 0) {
    // eslint-disable-next-line no-console -- the only channel a snippet transform has to report to authors.
    console.error(
      `[Show code] ${context.id ?? 'story'} has components without a readable name: ${[...new Set(unnamed)].join(', ')}. ` +
        'Name the component (const X = ... or function X), or describe it with `parameters.snippet`.',
    );
  }
  return result;
};
