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

import type { ComponentProps, ReactNode } from 'react';
import { cn } from '../../utils/cn';

/** Kind of content a {@link TableCell} holds. Maps to the Figma `type` property. */
export const TableCellType = {
  /** Single-line text. */
  Text: 'text',
  /** Text that wraps over several lines. */
  TextMultiline: 'textMultiline',
  /** A number. */
  Number: 'number',
  /** An identifier such as an ID or a name that identifies the row. */
  Identifier: 'identifier',
  /** A tag. Pass a `Tag` as `children`. */
  Tag: 'tag',
  /** A switch. Pass a `Switch` as `children`. */
  Switch: 'switch',
  /** A text field. Pass a `TextField` as `children`. */
  TextField: 'textField',
  /** A select. Pass a select as `children`. */
  Select: 'select',
  /** A combobox. Pass a combobox as `children`. */
  Combobox: 'combobox',
  /** Row actions. Use the `action1`, `action2` and `overflowMenu` props. */
  Actions: 'actions',
} as const;

/** Union of the {@link TableCellType} values. */
export type TableCellTypeType =
  (typeof TableCellType)[keyof typeof TableCellType];

/** Density of a {@link TableCell}. Maps to the Figma `size` property. */
export const TableCellSize = {
  /** Default height. */
  Medium: 'medium',
  /** Compact height. */
  Small: 'small',
} as const;

/** Union of the {@link TableCellSize} values. */
export type TableCellSizeType =
  (typeof TableCellSize)[keyof typeof TableCellSize];

/**
 * Props of the {@link TableCell}. Extends the props of a `td`. The Figma `text` property is
 * `children`. The Figma `show*` booleans are the presence of the matching slot prop.
 */
export interface TableCellProps extends ComponentProps<'td'> {
  /**
   * Kind of content in the cell. For the `tag`, `switch`, `textField`, `select` and `combobox`
   * types, pass the matching component as `children`.
   * @default TableCellType.Text
   */
  type?: TableCellTypeType;
  /**
   * Density of the cell.
   * @default TableCellSize.Medium
   */
  size?: TableCellSizeType;
  /** Cell content: the text, or the component for the cell `type`. */
  children?: ReactNode;
  /** Secondary line under the content. Shown when set. Maps to `caption` and `showCaption`. */
  caption?: ReactNode;
  /** Avatar before the content. Shown when set. Maps to `showAvatar`. */
  avatar?: ReactNode;
  /** First action after the content. Shown when set. Maps to `showAction1`. */
  action1?: ReactNode;
  /** Second action after the content. Shown when set. Maps to `showAction2`. */
  action2?: ReactNode;
  /** Overflow menu trigger after the actions. Shown when set. Maps to `showOverflowMenu`. */
  overflowMenu?: ReactNode;
}

/**
 * A data cell of a table row. It renders a `td`. Hover and focus looks are CSS, not props.
 *
 * @example
 * ```tsx
 * <TableCell caption="Updated today">Quarterly report</TableCell>
 * ```
 */
export const TableCell = ({
  type = TableCellType.Text,
  size = TableCellSize.Medium,
  children,
  caption,
  avatar,
  action1,
  action2,
  overflowMenu,
  className,
  ...props
}: TableCellProps) => (
  <td
    {...props}
    // React's DOM types have no `part` attribute, so it is passed through a spread.
    {...{ part: 'root' }}
    className={cn('tableCellRoot', className)}
    data-type={type}
    data-size={size}
  >
    <div className="tableCellContent">
      {avatar}
      <div className="tableCellText">
        <span className="tableCellPrimary">{children}</span>
        {caption ? <span className="tableCellCaption">{caption}</span> : null}
      </div>
      {action1}
      {action2}
      {overflowMenu}
    </div>
  </td>
);
