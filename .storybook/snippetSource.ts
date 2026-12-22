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
 * shows what a consumer would write. Stories must render the real component, so the snippet needs no
 * per-story rewrite: no helper such as `Demo` that wraps it, and layout lives in decorators. Review-only
 * matrices (`AllVariants-Light` and `-Dark`) are tagged `!autodocs`, so they have no snippet. What stays is generic:
 *
 * 1. An icon shows under its lowercase `displayName` (`<arrow--right />`) instead of its import name.
 *    Storybook reads `type.displayName` first and the icons package sets it that way.
 * 2. A component with no usable name shows as a minified letter (`<I />`) or a React placeholder.
 *    The Storybook Vite build keeps names (`keepNames` in `main.ts`), so this should not happen;
 *    the check below reports it loudly if it ever does.
 */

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

/**
 * `docs.source.transform` for every story. Never throws: a broken docs page is worse than a
 * snippet with an odd name, so problems go to `console.error` with the story id.
 */
export const transformSource = (code: string, context: { id?: string }): string => {
  const result = code.replace(/<(\/?)([a-z][a-z0-9]*(?:-+[a-z0-9]+)*)(?=[\s/>])/g, (match, slash: string, tag: string) =>
    DOM_TAGS.has(tag) || tag.length <= 2 ? match : `<${slash}${toIconImportName(tag)}`,
  );

  const unnamed = [...result.matchAll(/<\/?([A-Za-z_$][\w$.]*)(?=[\s/>])/g)]
    .map(([, tag]) => tag)
    .filter((tag) => UNNAMED_TAG.test(tag) && !DOM_TAGS.has(tag));
  if (unnamed.length > 0) {
    // eslint-disable-next-line no-console -- the only channel a snippet transform has to report to authors.
    console.error(
      `[Show code] ${context.id ?? 'story'} has components without a readable name: ${[...new Set(unnamed)].join(', ')}. ` +
        'Name the component (const X = ... or function X), or render its elements directly in the story.',
    );
  }
  return result;
};
