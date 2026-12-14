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

import { useRender } from '@base-ui/react/use-render';
import { cn } from '../../utils/cn';

/** Nesting depth of a {@link ListIndent}. Maps to the Figma `level` property. */
export const ListIndentLevel = {
  /** Top level: no indent, so the indent takes no space. The default. */
  One: '1',
  /** One ancestor column (28px). */
  Two: '2',
  /** Two ancestor columns (56px). */
  Three: '3',
  /** Three ancestor columns (84px). */
  Four: '4',
  /** Four ancestor columns (112px). */
  Five: '5',
} as const;

/** Union of the {@link ListIndentLevel} values. */
export type ListIndentLevelType = (typeof ListIndentLevel)[keyof typeof ListIndentLevel];

/**
 * Props of the {@link ListIndent}. Extends the props of a `div`, plus the Base UI `render` prop to
 * swap the element.
 */
export interface ListIndentProps extends useRender.ComponentProps<'div'> {
  /**
   * How deep the row is nested. Level `n` draws `n - 1` columns. Figma `level`.
   * @default ListIndentLevel.One
   */
  level?: ListIndentLevelType;
  /**
   * Draws a vertical guide line at the end of each column, under the chevron of the ancestor. The
   * lines span the full height of the row, so stacked rows form continuous guides. Figma `showLevelLines`.
   * @default false
   */
  showLevelLines?: boolean;
}

/**
 * The indent at the start of a nested row: one 24px column plus a 4px gap per ancestor level (28px
 * per level), with optional guide lines. Use it inside a sidebar or tree row, before the row's
 * content (sidebar rows use levels 1 to 3, tree rows 1 to 5). It is decorative, so it is hidden
 * from assistive technology; convey the nesting with the row's own semantics (for example
 * `aria-level` on a tree item).
 *
 * It is a layout building block with no Base UI primitive. Styles live in the `ThemeProvider`
 * boundary; override with tokens or `::part(root)`.
 *
 * @example
 * ```tsx
 * <div style={{ display: 'flex' }}>
 *   <ListIndent level={ListIndentLevel.Three} showLevelLines />
 *   <span>Nested row</span>
 * </div>
 * ```
 */
export const ListIndent = ({
  level = ListIndentLevel.One,
  showLevelLines = false,
  render,
  className,
  ref,
  ...props
}: ListIndentProps) => {
  // Level 1 has no column; each further level adds one.
  const columns = Number(level) - 1;

  return useRender({
    render,
    ref,
    defaultTagName: 'div',
    props: {
      'aria-hidden': true,
      ...props,
      className: cn('listIndentRoot', className),
      // React's DOM types have no `part` attribute, so it is passed through a spread.
      ...{ part: 'root' },
      'data-level': level,
      children: Array.from({ length: columns }, (_, index) => (
        <span key={index} className="listIndentColumn">
          {showLevelLines && <span className="listIndentLine" />}
        </span>
      )),
    },
  });
};
