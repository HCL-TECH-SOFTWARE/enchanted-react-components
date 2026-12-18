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

/** Density of a {@link Table} and its rows. Maps to the Figma `size` property. */
export const TableSize = {
  /** Compact rows. */
  Small: 'small',
  /** Default rows. */
  Medium: 'medium',
  /** Tall rows. */
  Large: 'large',
} as const;

/** Union of the {@link TableSize} values. */
export type TableSizeType = (typeof TableSize)[keyof typeof TableSize];

/**
 * Props of the {@link Table}. Extends the props of a `table`; they are passed to the `table`
 * element, so `aria-label` labels the table. `className` and `style` apply to the wrapper.
 */
export interface TableProps
  extends Omit<ComponentProps<'table'>, 'className' | 'style'> {
  /** Extra class name for the wrapper element (the `part="root"` element), not the `table`. */
  className?: string;
  /** Inline style for the wrapper element (the `part="root"` element), not the `table`. */
  style?: ComponentProps<'div'>['style'];
  /**
   * Density of the table. It does not reach the rows: set `size` on each `TableRow`,
   * `TableHeaderRow` and `TableCell` to match.
   * @default TableSize.Medium
   */
  size?: TableSizeType;
  /** Header row, usually a `TableHeaderRow`. Rendered in the `thead`. */
  header?: ReactNode;
  /** The rows of the table, usually `TableRow`s. Maps to the Figma `rows` slot. Rendered in the `tbody`. */
  children?: ReactNode;
  /** Pagination under the table, usually a `TablePagination`. Shown when set. Maps to `showPagination`. */
  pagination?: ReactNode;
}

/**
 * A data table. It renders a wrapper `div` with a semantic `table` (`thead` and `tbody`) and the
 * optional pagination below it. Give the table an accessible name with `aria-label`.
 *
 * @example
 * ```tsx
 * <Table aria-label="Reports" header={<TableHeaderRow>...</TableHeaderRow>}>
 *   <TableRow>...</TableRow>
 * </Table>
 * ```
 */
export const Table = ({
  size = TableSize.Medium,
  header,
  children,
  pagination,
  className,
  style,
  ...props
}: TableProps) => (
  <div
    // React's DOM types have no `part` attribute, so it is passed through a spread.
    {...{ part: 'root' }}
    className={cn('tableRoot', className)}
    style={style}
    data-size={size}
    data-pagination={pagination ? '' : undefined}
  >
    <table {...props} className="tableElement">
      {header ? <thead>{header}</thead> : null}
      <tbody>{children}</tbody>
    </table>
    {pagination}
  </div>
);
