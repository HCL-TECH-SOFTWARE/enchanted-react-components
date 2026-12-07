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

/**
 * Props of the {@link TablePagination}. Extends the props of a `nav`. The Figma `show*` booleans
 * are the presence of the matching slot prop, so the controls stay under the consumer's control.
 */
export interface TablePaginationProps extends ComponentProps<'nav'> {
  /** Selection text, for example `2 selected`. Shown when set. Maps to `selectionCount` and `showSelectionCount`. */
  selectionCount?: string;
  /** Rows-per-page control. Shown when set. Maps to `showRowsPerPage`. */
  rowsPerPage?: ReactNode;
  /** Range text, for example `1-10 of 100`. */
  rangeLabel?: string;
  /** Button that goes to the first page. Shown when set. Maps to `showFirstLastButtons`. */
  firstPageButton?: ReactNode;
  /** Button that goes to the previous page. */
  previousPageButton?: ReactNode;
  /** Page number input. Shown when set. Maps to `showPageInput`. */
  pageInput?: ReactNode;
  /** Total page text, for example `of 10`. */
  pageCount?: string;
  /** Button that goes to the next page. */
  nextPageButton?: ReactNode;
  /** Button that goes to the last page. Shown when set. Maps to `showFirstLastButtons`. */
  lastPageButton?: ReactNode;
}

/**
 * The pagination bar of a table. It renders a `nav` and lays out the texts and controls it is
 * given; paging state and behavior stay with the consumer. Give it an `aria-label`.
 *
 * @example
 * ```tsx
 * <TablePagination aria-label="Table pagination" rangeLabel="1-10 of 100" pageCount="of 10" />
 * ```
 */
export const TablePagination = ({
  selectionCount,
  rowsPerPage,
  rangeLabel,
  firstPageButton,
  previousPageButton,
  pageInput,
  pageCount,
  nextPageButton,
  lastPageButton,
  className,
  ...props
}: TablePaginationProps) => (
  <nav
    {...props}
    // React's DOM types have no `part` attribute, so it is passed through a spread.
    {...{ part: 'root' }}
    className={cn('tablePaginationRoot', className)}
  >
    {selectionCount ? (
      <span className="tablePaginationSelection">{selectionCount}</span>
    ) : null}
    {rowsPerPage ? (
      <div className="tablePaginationRowsPerPage">{rowsPerPage}</div>
    ) : null}
    {rangeLabel ? (
      <span className="tablePaginationRange">{rangeLabel}</span>
    ) : null}
    <div className="tablePaginationNavigation">
      {firstPageButton}
      {previousPageButton}
      {pageInput || pageCount ? (
        <div className="tablePaginationPage">
          {pageInput}
          {pageCount ? (
            <span className="tablePaginationPageCount">{pageCount}</span>
          ) : null}
        </div>
      ) : null}
      {nextPageButton}
      {lastPageButton}
    </div>
  </nav>
);
