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
import { TableSize } from '../Table/Table';
import type { TableSizeType } from '../Table/Table';

/**
 * Props of the {@link TableRow}. Extends the props of a `tr`. The Figma `content` slot is
 * `children`, and `showCheckbox` is the presence of `checkbox`.
 */
export interface TableRowProps extends ComponentProps<'tr'> {
  /**
   * Row height.
   * @default TableSize.Medium
   */
  size?: TableSizeType;
  /** Checkbox in a leading cell. Shown when set. Maps to the Figma `showCheckbox` property. */
  checkbox?: ReactNode;
  /**
   * Marks the row as selected.
   * @default false
   */
  selected?: boolean;
  /**
   * Shows the checkbox without hover or focus. Maps to the Figma `showCheckboxAtRest` property.
   * @default false
   */
  showCheckboxAtRest?: boolean;
  /** The cells of the row. Maps to the Figma `content` slot. */
  children?: ReactNode;
}

/**
 * A body row. It renders a `tr`. Hover and focus looks are CSS, not props.
 */
export const TableRow = ({
  size = TableSize.Medium,
  checkbox,
  selected = false,
  showCheckboxAtRest = false,
  children,
  className,
  ...props
}: TableRowProps) => (
  <tr
    {...props}
    // React's DOM types have no `part` attribute, so it is passed through a spread.
    {...{ part: 'root' }}
    className={cn('tableRowRoot', className)}
    data-size={size}
    data-selected={selected ? '' : undefined}
    data-checkbox-at-rest={showCheckboxAtRest ? '' : undefined}
  >
    {checkbox ? <td className="tableRowCheckboxCell">{checkbox}</td> : null}
    {children}
  </tr>
);
