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

import type { CSSProperties } from 'react';
import light from '../../tokens/light.tokens.json';
import dark from '../../tokens/dark.tokens.json';

// Documentation helpers for the Guides/Theming pages. They read the DTCG token sources directly,
// so the tables always match `tokens/*.tokens.json` and never repeat a value by hand.

interface TokenNode {
  $type?: string;
  $value?: unknown;
  [key: string]: unknown;
}

interface Token {
  path: string[];
  type: string;
  value: unknown;
}

const flatten = (node: TokenNode, path: string[] = []): Token[] =>
  Object.entries(node).flatMap(([key, child]) => {
    if (key.startsWith('$') || child === null || typeof child !== 'object') return [];
    const next = [...path, key];
    const childNode = child as TokenNode;
    return '$value' in childNode
      ? [{ path: next, type: String(childNode.$type), value: childNode.$value }]
      : flatten(childNode, next);
  });

const lightTokens = new Map(flatten(light as TokenNode).map((token) => [token.path.join('.'), token]));
const darkTokens = new Map(flatten(dark as TokenNode).map((token) => [token.path.join('.'), token]));

/** Same naming rule as `scripts/build-tokens.mjs`: kebab-case each segment and join with hyphens. */
const kebab = (segment: string) => segment.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();
const cssVar = (path: string[]) => `--${path.map(kebab).join('-')}`;

interface ColorValue {
  components: number[];
  alpha?: number;
  hex?: string;
}

/** Same output as the generator: `hex` when opaque, otherwise `rgb(r g b / alpha)`. */
const cssColor = (value: ColorValue) => {
  if (value.hex && (value.alpha === undefined || value.alpha === 1)) return value.hex;
  const [r = 0, g = 0, b = 0] = value.components.map((component) => Math.round(component * 255));
  return `rgb(${r} ${g} ${b}${value.alpha === undefined ? '' : ` / ${Number(value.alpha.toFixed(4))}`})`;
};

const dimension = (value: unknown) => {
  const { value: amount, unit } = value as { value: number; unit: string };
  return `${amount}${unit}`;
};

const table: CSSProperties = { borderCollapse: 'collapse', width: '100%', fontFamily: 'var(--font-family, Inter)' };
const cell: CSSProperties = { textAlign: 'left', padding: '6px 10px', verticalAlign: 'middle', fontSize: 13 };
const mono: CSSProperties = { fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace', fontSize: 12 };

/** A swatch sits on the `background.primary` value of its own theme, so alpha tokens read correctly. */
const Swatch = ({ token, theme }: { token: Token | undefined; theme: 'light' | 'dark' }) => {
  if (!token) return <span>missing</span>;
  const surface = (theme === 'light' ? lightTokens : darkTokens).get('color.background.primary')?.value as ColorValue;
  const color = cssColor(token.value as ColorValue);
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
      <span
        style={{
          display: 'inline-flex',
          padding: 4,
          borderRadius: 4,
          border: '1px solid currentColor',
          background: cssColor(surface),
        }}
      >
        <span style={{ width: 28, height: 20, borderRadius: 2, background: color }} />
      </span>
      <span style={mono}>{color}</span>
    </span>
  );
};

/** Lists every color token of one group (for example `brand` or `text`) with its light and dark value. */
export const ColorTokens = ({ group }: { group: string }) => {
  const rows = [...lightTokens.values()].filter(
    (token) => token.type === 'color' && token.path[0] === 'color' && token.path[1] === group,
  );
  return (
    <table style={table}>
      <thead>
        <tr>
          <th style={cell}>CSS custom property</th>
          <th style={cell}>Light</th>
          <th style={cell}>Dark</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((token) => (
          <tr key={token.path.join('.')}>
            <td style={{ ...cell, ...mono }}>{cssVar(token.path)}</td>
            <td style={cell}>
              <Swatch token={token} theme="light" />
            </td>
            <td style={cell}>
              <Swatch token={darkTokens.get(token.path.join('.'))} theme="dark" />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

/** Lists the groups under `color` with their token count and one example, to show the palette structure. */
export const ColorGroups = () => {
  const groups = new Map<string, { count: number; example: string[] }>();
  for (const token of lightTokens.values()) {
    const [root, group] = token.path;
    if (root !== 'color' || !group) continue;
    const entry = groups.get(group) ?? { count: 0, example: token.path };
    groups.set(group, { count: entry.count + 1, example: entry.example });
  }
  return (
    <table style={table}>
      <thead>
        <tr>
          <th style={cell}>Group</th>
          <th style={cell}>Tokens</th>
          <th style={cell}>Example</th>
        </tr>
      </thead>
      <tbody>
        {[...groups].map(([group, { count, example }]) => (
          <tr key={group}>
            <td style={{ ...cell, ...mono }}>color.{group}</td>
            <td style={cell}>{count}</td>
            <td style={{ ...cell, ...mono }}>{cssVar(example)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

/** Renders each `type.*` style as a live sample using its own tokens, for both themes' (identical) values. */
export const TypographyTokens = () => {
  const styles = new Map<string, Map<string, Token>>();
  for (const token of lightTokens.values()) {
    const [root, style, property] = token.path;
    if (root !== 'type' || !style || !property) continue;
    if (!styles.has(style)) styles.set(style, new Map());
    styles.get(style)?.set(property, token);
  }
  const family = String(lightTokens.get('font.family')?.value);
  return (
    <table style={table}>
      <thead>
        <tr>
          <th style={cell}>Style</th>
          <th style={cell}>Size / line height</th>
          <th style={cell}>Weight</th>
          <th style={cell}>Sample</th>
        </tr>
      </thead>
      <tbody>
        {[...styles].map(([style, props]) => {
          const size = props.get('fontSize')?.value;
          const lineHeight = props.get('lineHeight')?.value;
          const weight = props.get('fontWeight')?.value as number;
          return (
            <tr key={style}>
              <td style={{ ...cell, ...mono }}>--type-{kebab(style)}-*</td>
              <td style={cell}>
                {dimension(size)} / {dimension(lineHeight)}
              </td>
              <td style={cell}>{weight}</td>
              <td
                style={{
                  ...cell,
                  fontFamily: `${family}, sans-serif`,
                  fontSize: dimension(size),
                  lineHeight: dimension(lineHeight),
                  fontWeight: weight,
                }}
              >
                The quick brown fox jumps over the lazy dog
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
};

/** Formats a DTCG shadow layer list the way the generator does: `x y blur spread color`, comma separated. */
const shadowValue = (value: unknown) =>
  (Array.isArray(value) ? value : [value])
    .map(
      (layer: { offsetX: unknown; offsetY: unknown; blur: unknown; spread: unknown; color: ColorValue; inset?: boolean }) =>
        `${layer.inset ? 'inset ' : ''}${[layer.offsetX, layer.offsetY, layer.blur, layer.spread].map(dimension).join(' ')} ${cssColor(layer.color)}`,
    )
    .join(', ');

/** Lists every `shadow` token with a live sample. Shadow values are the same in light and dark. */
export const ShadowTokens = () => (
  <table style={table}>
    <thead>
      <tr>
        <th style={cell}>CSS custom property</th>
        <th style={cell}>Value</th>
        <th style={cell}>Sample</th>
      </tr>
    </thead>
    <tbody>
      {[...lightTokens.values()]
        .filter((token) => token.type === 'shadow')
        .map((token) => (
          <tr key={token.path.join('.')}>
            <td style={{ ...cell, ...mono }}>{cssVar(token.path)}</td>
            <td style={{ ...cell, ...mono }}>{shadowValue(token.value)}</td>
            <td style={cell}>
              <span style={{ display: 'inline-block', width: 56, height: 32, borderRadius: 4, boxShadow: shadowValue(token.value) }} />
            </td>
          </tr>
        ))}
    </tbody>
  </table>
);

/** Roots that hold type-style values; the Typography page lists them, so the dimension table skips them. */
const TYPE_ROOTS = new Set(['type', 'label', 'body', 'heading', 'letterSpacing']);

/** Lists the `dimension` tokens that are not type styles (padding, gap, size, radius, stroke, focus, component sizes). */
export const DimensionTokens = () => (
  <table style={table}>
    <thead>
      <tr>
        <th style={cell}>CSS custom property</th>
        <th style={cell}>Value</th>
      </tr>
    </thead>
    <tbody>
      {[...lightTokens.values()]
        .filter((token) => token.type === 'dimension' && !TYPE_ROOTS.has(token.path[0]) && !token.path.includes('initials'))
        .map((token) => (
          <tr key={token.path.join('.')}>
            <td style={{ ...cell, ...mono }}>{cssVar(token.path)}</td>
            <td style={cell}>{dimension(token.value)}</td>
          </tr>
        ))}
    </tbody>
  </table>
);
