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
import ArrowDownIcon from '@hcl-software/enchanted-icons-react/carbon/es/arrow--down';
import ArrowUpIcon from '@hcl-software/enchanted-icons-react/carbon/es/arrow--up';
import { cn } from '../../utils/cn';

/** Horizontal alignment of a {@link TableHeaderCell}. Maps to the Figma `align` property. */
export const TableHeaderCellAlign = {
  /** Align the label to the start. */
  Left: 'left',
  /** Align the label to the end, for numeric columns. */
  Right: 'right',
} as const;

/** Union of the {@link TableHeaderCellAlign} values. */
export type TableHeaderCellAlignType =
  (typeof TableHeaderCellAlign)[keyof typeof TableHeaderCellAlign];

/** Sort direction of a {@link TableHeaderCell}. Maps to the Figma `sort` property. */
export const TableHeaderCellSort = {
  /** The table is not sorted by this column. */
  None: 'none',
  /** Sorted from low to high. */
  Ascending: 'ascending',
  /** Sorted from high to low. */
  Descending: 'descending',
} as const;

/** Union of the {@link TableHeaderCellSort} values. */
export type TableHeaderCellSortType =
  (typeof TableHeaderCellSort)[keyof typeof TableHeaderCellSort];

/** Props of the {@link TableHeaderCell}. Extends the props of a `th`. The label is `children`. */
export interface TableHeaderCellProps extends ComponentProps<'th'> {
  /**
   * Horizontal alignment of the label.
   * @default TableHeaderCellAlign.Left
   */
  align?: TableHeaderCellAlignType;
  /**
   * Sort direction of the column. `ascending` and `descending` set `aria-sort`.
   * @default TableHeaderCellSort.None
   */
  sort?: TableHeaderCellSortType;
  /**
   * Shows the sort icon. Maps to the Figma `showSortIcon` property.
   * @default false
   */
  showSortIcon?: boolean;
  /** Column label. */
  children?: ReactNode;
}

/**
 * A column header cell. It renders a `th` with `scope="col"`. Making the header sortable (click
 * handling and the sort state) is up to the consumer; this component shows the state. Hover and
 * focus looks are CSS, not props.
 *
 * @example
 * ```tsx
 * <TableHeaderCell sort={TableHeaderCellSort.Ascending} showSortIcon>Name</TableHeaderCell>
 * ```
 */
export const TableHeaderCell = ({
  align = TableHeaderCellAlign.Left,
  sort = TableHeaderCellSort.None,
  showSortIcon = false,
  children,
  className,
  ...props
}: TableHeaderCellProps) => (
  <th
    scope="col"
    aria-sort={sort === TableHeaderCellSort.None ? undefined : sort}
    {...props}
    // React's DOM types have no `part` attribute, so it is passed through a spread.
    {...{ part: 'root' }}
    className={cn('tableHeaderCellRoot', className)}
    data-align={align}
    data-sort={sort}
  >
    <div className="tableHeaderCellContent">
      <span className="tableHeaderCellLabel">{children}</span>
      {showSortIcon &&
        (sort === TableHeaderCellSort.Ascending ? (
          <ArrowUpIcon className="tableHeaderCellSortIcon" aria-hidden />
        ) : (
          <ArrowDownIcon className="tableHeaderCellSortIcon" aria-hidden />
        ))}
    </div>
  </th>
);
