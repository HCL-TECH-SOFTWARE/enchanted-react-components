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
 * Props of the {@link TableHeaderRow}. Extends the props of a `tr`. The Figma `content` slot is
 * `children`, and `showCheckbox` is the presence of `checkbox`.
 */
export interface TableHeaderRowProps extends ComponentProps<'tr'> {
  /**
   * Row height.
   * @default TableSize.Medium
   */
  size?: TableSizeType;
  /** Checkbox in a leading cell. Shown when set. Maps to the Figma `showCheckbox` property. */
  checkbox?: ReactNode;
  /** The cells of the row. Maps to the Figma `content` slot. */
  children?: ReactNode;
}

/**
 * The header row. It renders a `tr`. Hover and focus looks are CSS, not props.
 *
 * @example
 * ```tsx
 * <Table aria-label="People" header={<TableHeaderRow><TableHeaderCell>Name</TableHeaderCell></TableHeaderRow>}>
 *   <TableRow>...</TableRow>
 * </Table>
 * ```
 */
export const TableHeaderRow = ({
  size = TableSize.Medium,
  checkbox,
  children,
  className,
  ...props
}: TableHeaderRowProps) => (
  <tr
    {...props}
    // React's DOM types have no `part` attribute, so it is passed through a spread.
    {...{ part: 'root' }}
    className={cn('tableHeaderRowRoot', className)}
    data-size={size}
  >
    {checkbox ? (
      <th scope="col" className="tableHeaderRowCheckboxCell">
        {checkbox}
      </th>
    ) : null}
    {children}
  </tr>
);
