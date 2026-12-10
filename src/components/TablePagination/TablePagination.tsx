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

import { useState } from 'react';
import type { ComponentProps } from 'react';
import ChevronLeftIcon from '@hcl-software/enchanted-icons-react/carbon/es/chevron--left';
import ChevronRightIcon from '@hcl-software/enchanted-icons-react/carbon/es/chevron--right';
import PageFirstIcon from '@hcl-software/enchanted-icons-react/carbon/es/page--first';
import PageLastIcon from '@hcl-software/enchanted-icons-react/carbon/es/page--last';
import { cn } from '../../utils/cn';
import { Button, ButtonColor, ButtonSize, ButtonVariant } from '../Button';
import { Select, SelectSize } from '../Select';
import type { SelectOption } from '../Select';
import { TextField, TextFieldSize } from '../TextField';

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
  /** Number of pages. The buttons that cannot go further are disabled, and typed pages are limited to it. */
  totalPages?: number;
  /** Called with the new page, starting at 1, when the user uses a button or enters a page. */
  onPageChange?: (page: number) => void;
  /** Shows the buttons that go to the first and the last page. Maps to `showFirstLastButtons`. */
  showFirstLastButtons?: boolean;
  /** Shows the page number input, for jumping to a page. Maps to `showPageInput`. */
  showPageInput?: boolean;
  /** Accessible name of the first page button. */
  firstPageLabel?: string;
  /** Accessible name of the previous page button. */
  previousPageLabel?: string;
  /** Accessible name of the next page button. */
  nextPageLabel?: string;
  /** Accessible name of the last page button. */
  lastPageLabel?: string;
  /** Text before the page input, for example `Page`. Also names the input for assistive technology. */
  pageInputLabel?: string;
  /** Total page text, for example `of 10`. */
  pageCount?: string;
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
 *   pageCount="of 10"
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
  pageCount,
  className,
  ...props
}: TablePaginationProps) => {
  const [ownPage, setOwnPage] = useState(defaultPage);
  const [pageText, setPageText] = useState<string | null>(null);
  const page = pageProp ?? ownPage;
  const lastPage = totalPages ?? Number.POSITIVE_INFINITY;

  const goTo = (next: number) => {
    const clamped = Math.min(Math.max(next, 1), lastPage);
    if (pageProp === undefined) setOwnPage(clamped);
    if (clamped !== page) onPageChange?.(clamped);
  };
  // Applies the typed page on Enter or blur. An entry that is not a number falls back to the current page.
  const commitPageText = () => {
    const parsed = Number.parseInt(pageText ?? '', 10);
    setPageText(null);
    if (!Number.isNaN(parsed)) goTo(parsed);
  };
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
        {showPageInput || pageCount ? (
          <div className="tablePaginationPage">
            {showPageInput ? (
              <>
                {pageInputLabel}
                <TextField
                  className="tablePaginationPageInput"
                  size={TextFieldSize.Small}
                  aria-label={pageInputLabel}
                  value={pageText ?? String(page)}
                  onValueChange={setPageText}
                  onBlur={commitPageText}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter') commitPageText();
                  }}
                />
              </>
            ) : null}
            {pageCount ? <span className="tablePaginationPageCount">{pageCount}</span> : null}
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
