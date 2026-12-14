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

import { useMemo, useState } from 'react';
import type { ComponentProps } from 'react';
import ChevronLeftIcon from '@hcl-software/enchanted-icons-react/carbon/es/chevron--left';
import ChevronRightIcon from '@hcl-software/enchanted-icons-react/carbon/es/chevron--right';
import PageFirstIcon from '@hcl-software/enchanted-icons-react/carbon/es/page--first';
import PageLastIcon from '@hcl-software/enchanted-icons-react/carbon/es/page--last';
import { cn } from '../../utils/cn';
import { Button, ButtonColor, ButtonSize, ButtonVariant } from '../Button';
import { Combobox, ComboboxSize } from '../Combobox';
import { Select, SelectSize } from '../Select';
import type { SelectOption } from '../Select';

/**
 * Props of the {@link TablePagination}. Extends the props of a `nav`. The Figma `show*` booleans
 * are the presence of the matching prop (or, for the first, last and page controls, a boolean prop).
 * The bar renders its own select, buttons and page input; the consumer passes labels, options and
 * the paging state.
 */
export interface TablePaginationProps extends ComponentProps<'nav'> {
  /** Selection text, for example `2 selected`. Shown when set. Maps to `selectionCount` and `showSelectionCount`. */
  selectionCount?: string;
  /** Text before the rows-per-page select, for example `Rows per page`. Also names the select for assistive technology. */
  rowsPerPageLabel?: string;
  /** Choices of the rows-per-page select, for example 10, 25 and 50. The select is shown when set. Maps to `showRowsPerPage`. */
  rowsPerPageOptions?: ReadonlyArray<SelectOption>;
  /** The chosen rows-per-page option, for a controlled select. */
  rowsPerPageValue?: string;
  /** The rows-per-page option chosen at the start, for an uncontrolled select. */
  defaultRowsPerPageValue?: string;
  /** Called with the new option value when the user picks a rows-per-page option. */
  onRowsPerPageChange?: (value: string) => void;
  /** Range text, for example `1-10 of 100`. */
  rangeLabel?: string;
  /** Current page, starting at 1, for a controlled bar. */
  page?: number;
  /** Page shown at the start, for an uncontrolled bar. Defaults to 1. */
  defaultPage?: number;
  /** Number of pages. The buttons that cannot go further are disabled, and the page choices run from 1 to it. Without it the combobox lists only the current page. */
  totalPages?: number;
  /** Called with the new page, starting at 1, when the user uses a button or enters a page. */
  onPageChange?: (page: number) => void;
  /** Shows the buttons that go to the first and the last page. Maps to `showFirstLastButtons`. */
  showFirstLastButtons?: boolean;
  /** Shows the page combobox, for jumping to a page by choosing or typing it. Maps to `showPageInput`. */
  showPageInput?: boolean;
  /** Accessible name of the first page button. */
  firstPageLabel?: string;
  /** Accessible name of the previous page button. */
  previousPageLabel?: string;
  /** Accessible name of the next page button. */
  nextPageLabel?: string;
  /** Accessible name of the last page button. */
  lastPageLabel?: string;
  /** Text before the page combobox, for example `Page`. Also names the combobox for assistive technology. */
  pageInputLabel?: string;
  /**
   * Word before the total number of pages, which is shown as `of 10` and follows `totalPages`. Pass a
   * translated string in non-English UIs. The total is not shown without `totalPages`.
   * @default 'of'
   */
  pageCountLabel?: string;
}

/**
 * The pagination bar of a table. It renders a `nav` with the texts, the rows-per-page select, the
 * page buttons and the page input. Give it an `aria-label`. Pass `page` and `onPageChange` to control
 * the page, or `defaultPage` to let the bar keep it.
 *
 * @example
 * ```tsx
 * <TablePagination
 *   aria-label="Table pagination"
 *   rangeLabel="1-10 of 100"
 *   totalPages={10}
 *   onPageChange={setPage}
 * />
 * ```
 */
export const TablePagination = ({
  selectionCount,
  rowsPerPageLabel,
  rowsPerPageOptions,
  rowsPerPageValue,
  defaultRowsPerPageValue,
  onRowsPerPageChange,
  rangeLabel,
  page: pageProp,
  defaultPage = 1,
  totalPages,
  onPageChange,
  showFirstLastButtons = false,
  showPageInput = false,
  firstPageLabel = 'First page',
  previousPageLabel = 'Previous page',
  nextPageLabel = 'Next page',
  lastPageLabel = 'Last page',
  pageInputLabel,
  pageCountLabel = 'of',
  className,
  ...props
}: TablePaginationProps) => {
  const [ownPage, setOwnPage] = useState(defaultPage);
  const page = pageProp ?? ownPage;
  const lastPage = totalPages ?? Number.POSITIVE_INFINITY;

  const goTo = (next: number) => {
    const clamped = Math.min(Math.max(next, 1), lastPage);
    if (pageProp === undefined) setOwnPage(clamped);
    if (clamped !== page) onPageChange?.(clamped);
  };
  // One option per page. Without `totalPages` the list is unknown, so it holds the current page only.
  const pageOptions = useMemo(
    () =>
      Array.from({ length: totalPages ?? 1 }, (_, index) => {
        const value = String(totalPages === undefined ? page : index + 1);
        return { value, label: value };
      }),
    [totalPages, page],
  );
  const pageButton = (
    label: string,
    icon: ComponentProps<typeof Button>['icon'],
    disabled: boolean,
    target: number,
  ) => (
    <Button
      variant={ButtonVariant.Text}
      color={ButtonColor.Neutral}
      size={ButtonSize.Small}
      iconButton
      aria-label={label}
      icon={icon}
      disabled={disabled}
      onClick={() => goTo(target)}
    />
  );
  const atStart = page <= 1;
  const atEnd = page >= lastPage;

  return (
    <nav
      {...props}
      // React's DOM types have no `part` attribute, so it is passed through a spread.
      {...{ part: 'root' }}
      className={cn('tablePaginationRoot', className)}
    >
      {selectionCount ? <span className="tablePaginationSelection">{selectionCount}</span> : null}
      {rowsPerPageOptions ? (
        <div className="tablePaginationRowsPerPage">
          {rowsPerPageLabel}
          <Select
            className="tablePaginationRowsPerPageSelect"
            size={SelectSize.Small}
            aria-label={rowsPerPageLabel}
            options={rowsPerPageOptions}
            value={rowsPerPageValue}
            defaultValue={defaultRowsPerPageValue}
            onValueChange={(value) => {
              if (value !== null) onRowsPerPageChange?.(value);
            }}
          />
        </div>
      ) : null}
      {rangeLabel ? <span className="tablePaginationRange">{rangeLabel}</span> : null}
      <div className="tablePaginationNavigation">
        {showFirstLastButtons ? pageButton(firstPageLabel, <PageFirstIcon />, atStart, 1) : null}
        {pageButton(previousPageLabel, <ChevronLeftIcon />, atStart, page - 1)}
        {showPageInput || totalPages !== undefined ? (
          <div className="tablePaginationPage">
            {showPageInput ? (
              <>
                {pageInputLabel}
                <Combobox
                  className="tablePaginationPageInput"
                  size={ComboboxSize.Small}
                  showClearIcon={false}
                  aria-label={pageInputLabel}
                  options={pageOptions}
                  value={String(page)}
                  // A page is always chosen, so the combobox has no clear button. `null` is ignored just in case.
                  onValueChange={(value) => {
                    if (value !== null) goTo(Number.parseInt(value, 10));
                  }}
                />
              </>
            ) : null}
            {totalPages !== undefined ? (
              <span className="tablePaginationPageCount">{`${pageCountLabel} ${totalPages}`}</span>
            ) : null}
          </div>
        ) : null}
        {pageButton(nextPageLabel, <ChevronRightIcon />, atEnd, page + 1)}
        {showFirstLastButtons
          ? pageButton(lastPageLabel, <PageLastIcon />, atEnd || totalPages === undefined, lastPage)
          : null}
      </div>
    </nav>
  );
};
