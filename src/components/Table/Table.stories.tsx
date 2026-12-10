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

import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import type { ReactNode } from "react";
import ChevronLeftIcon from "@hcl-software/enchanted-icons-react/carbon/es/chevron--left";
import ChevronRightIcon from "@hcl-software/enchanted-icons-react/carbon/es/chevron--right";
import PageFirstIcon from "@hcl-software/enchanted-icons-react/carbon/es/page--first";
import PageLastIcon from "@hcl-software/enchanted-icons-react/carbon/es/page--last";
import { ThemeMode } from "../../theme/ThemeProvider";
import { Button, ButtonColor, ButtonSize, ButtonVariant } from "../Button";
import { Checkbox } from "../Checkbox";
import { Select, SelectSize } from "../Select";
import { TableCell, TableCellSize, TableCellType } from "../TableCell";
import {
  TableHeaderCell,
  TableHeaderCellAlign,
  TableHeaderCellSort,
} from "../TableHeaderCell";
import { TableHeaderRow } from "../TableHeaderRow";
import { TablePagination } from "../TablePagination";
import { TableRow } from "../TableRow";
import { TextField, TextFieldSize } from "../TextField";
import { Table, TableSize } from "./Table";
import type { TableSizeType } from "./Table";
import { PEOPLE } from "./Table.pattern.data";

const getEnumValues = <T extends Record<string, string>>(
  options: T
): T[keyof T][] =>
  Object.entries(options)
    .filter(([key]) => key !== "displayName" && key !== "__docgenInfo")
    .map(([, value]) => value as T[keyof T]);

const PAGE_SIZE = 10;
const ROWS_PER_PAGE_OPTIONS = [10, 25, 50].map((count) => ({
  value: String(count),
  label: String(count),
}));

// The first page of the shared sample data set, with the order count formatted for display.
const people = PEOPLE.slice(0, PAGE_SIZE).map((person) => ({
  ...person,
  orders: person.orders.toLocaleString("en-US"),
}));
const rangeLabel = `1\u2013${people.length} of ${PEOPLE.length}`;
const pageCount = `of ${Math.ceil(PEOPLE.length / PAGE_SIZE)}`;

const cellSize = (size: TableSizeType) =>
  size === TableSize.Small ? TableCellSize.Small : TableCellSize.Medium;

const header = (size: TableSizeType) => (
  <TableHeaderRow size={size}>
    <TableHeaderCell sort={TableHeaderCellSort.Ascending} showSortIcon>
      Name
    </TableHeaderCell>
    <TableHeaderCell>Role</TableHeaderCell>
    <TableHeaderCell align={TableHeaderCellAlign.Right}>Orders</TableHeaderCell>
  </TableHeaderRow>
);

const rows = (size: TableSizeType) =>
  people.map((person) => (
    <TableRow key={person.id} size={size}>
      <TableCell size={cellSize(size)}>{person.name}</TableCell>
      <TableCell size={cellSize(size)}>{person.role}</TableCell>
      <TableCell size={cellSize(size)} type={TableCellType.Number}>
        {person.orders}
      </TableCell>
    </TableRow>
  ));

const meta = {
  title: "Components/Data display/Table",
  component: Table,
  tags: ["autodocs"],
  args: {
    "aria-label": "People",
    header: header(TableSize.Medium),
    children: rows(TableSize.Medium),
  },
  argTypes: {
    size: { control: "select", options: getEnumValues(TableSize) },
  },
} satisfies Meta<typeof Table>;

export default meta;

type Story = StoryObj<typeof meta>;

const renderAllVariants: NonNullable<Story["render"]> = (args) => (
  <div
    style={{
      display: "flex",
      flexDirection: "column",
      gap: "var(--padding-xl)",
    }}
  >
    {getEnumValues(TableSize).map((size) => (
      <Table
        key={size}
        {...args}
        aria-label={`People, ${size}`}
        size={size}
        header={header(size)}
        pagination={
          <TablePagination
            aria-label={`Pagination, ${size}`}
            rangeLabel={rangeLabel}
            pageCount={pageCount}
          />
        }
      >
        {rows(size)}
      </Table>
    ))}
  </div>
);

/** The default Table: a header row and the first ten sample rows. Start here. */
export const Default: Story = {};

/** The table sizes: small is 36px rows for dense views, medium 48px and large 56px. Set the same size on every part. */
export const Sizes: Story = {
  render: (args) => (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "var(--padding-xl)",
      }}
    >
      {getEnumValues(TableSize).map((size) => (
        <Table
          key={size}
          {...args}
          aria-label={`People, ${size}`}
          size={size}
          header={header(size)}
        >
          {rows(size)}
        </Table>
      ))}
    </div>
  ),
};

/**
 * A table with a working pagination bar below the rows: a rows-per-page select, the range, first, previous,
 * next and last buttons and a page input. Use it to check how every control looks and behaves together.
 * Turn pagination off when all rows fit on one page.
 */
export const WithPagination: Story = {
  render: (args) => {
    const [rowsPerPage, setRowsPerPage] = useState(10);
    const [page, setPage] = useState(0);
    const [pageText, setPageText] = useState("1");

    const pageTotal = Math.max(1, Math.ceil(PEOPLE.length / rowsPerPage));
    const start = page * rowsPerPage;
    const pageRows = PEOPLE.slice(start, start + rowsPerPage);

    const goTo = (next: number) => {
      const clamped = Math.min(Math.max(next, 0), pageTotal - 1);
      setPage(clamped);
      setPageText(String(clamped + 1));
    };
    // Applies the typed page on Enter or blur; an invalid entry falls back to the current page.
    const commitPageText = () => {
      const parsed = Number.parseInt(pageText, 10);
      if (Number.isNaN(parsed)) setPageText(String(page + 1));
      else goTo(parsed - 1);
    };
    const pageButton = (
      label: string,
      icon: ReactNode,
      disabled: boolean,
      onClick: () => void
    ) => (
      <Button
        variant={ButtonVariant.Text}
        color={ButtonColor.Neutral}
        size={ButtonSize.Small}
        iconButton
        aria-label={label}
        icon={icon}
        disabled={disabled}
        onClick={onClick}
      />
    );

    return (
      <Table
        {...args}
        pagination={
          <TablePagination
            aria-label="Table pagination"
            rowsPerPage={
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "var(--gap-sm)",
                }}
              >
                Rows per page
                <Select
                  size={SelectSize.Small}
                  aria-label="Rows per page"
                  value={String(rowsPerPage)}
                  onValueChange={(value) => {
                    if (!value) return;
                    setRowsPerPage(Number(value));
                    goTo(0);
                  }}
                  options={ROWS_PER_PAGE_OPTIONS}
                  style={{ width: 72 }}
                />
              </span>
            }
            rangeLabel={`${start + 1}\u2013${start + pageRows.length} of ${
              PEOPLE.length
            }`}
            firstPageButton={pageButton(
              "First page",
              <PageFirstIcon />,
              page === 0,
              () => goTo(0)
            )}
            previousPageButton={pageButton(
              "Previous page",
              <ChevronLeftIcon />,
              page === 0,
              () => goTo(page - 1)
            )}
            pageInput={
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "var(--gap-sm)",
                }}
              >
                Page
                <TextField
                  size={TextFieldSize.Small}
                  aria-label="Page"
                  value={pageText}
                  onValueChange={setPageText}
                  onBlur={commitPageText}
                  onKeyDown={(event) => {
                    if (event.key === "Enter") commitPageText();
                  }}
                  style={{ width: 48 }}
                />
              </span>
            }
            pageCount={`of ${pageTotal}`}
            nextPageButton={pageButton(
              "Next page",
              <ChevronRightIcon />,
              page >= pageTotal - 1,
              () => goTo(page + 1)
            )}
            lastPageButton={pageButton(
              "Last page",
              <PageLastIcon />,
              page >= pageTotal - 1,
              () => goTo(pageTotal - 1)
            )}
          />
        }
      >
        {pageRows.map((person) => (
          <TableRow key={person.id}>
            <TableCell>{person.name}</TableCell>
            <TableCell>{person.role}</TableCell>
            <TableCell type={TableCellType.Number}>
              {person.orders.toLocaleString("en-US")}
            </TableCell>
          </TableRow>
        ))}
      </Table>
    );
  },
};

/** Rows with checkboxes and a select-all checkbox. Select rows or use select all; two rows start selected. */
export const WithSelection: Story = {
  render: (args) => {
    const [selected, setSelected] = useState<ReadonlySet<string>>(
      () => new Set(people.slice(0, 2).map((p) => p.id))
    );
    const allSelected = selected.size === people.length;
    const someSelected = selected.size > 0 && !allSelected;

    const toggleAll = (checked: boolean) =>
      setSelected(checked ? new Set(people.map((p) => p.id)) : new Set());
    const toggle = (id: string, checked: boolean) =>
      setSelected((current) => {
        const next = new Set(current);
        if (checked) next.add(id);
        else next.delete(id);
        return next;
      });

    return (
      <Table
        {...args}
        header={
          <TableHeaderRow
            checkbox={
              <Checkbox
                aria-label="Select all rows"
                disablePadding
                checked={allSelected}
                indeterminate={someSelected}
                onCheckedChange={toggleAll}
              />
            }
          >
            <TableHeaderCell>Name</TableHeaderCell>
            <TableHeaderCell>Role</TableHeaderCell>
            <TableHeaderCell align={TableHeaderCellAlign.Right}>
              Orders
            </TableHeaderCell>
          </TableHeaderRow>
        }
      >
        {people.map((person) => (
          <TableRow
            key={person.id}
            selected={selected.has(person.id)}
            // Once any row is selected, every row shows its checkbox.
            showCheckboxAtRest={selected.size > 0}
            checkbox={
              <Checkbox
                aria-label={`Select ${person.name}`}
                disablePadding
                checked={selected.has(person.id)}
                onCheckedChange={(checked) => toggle(person.id, checked)}
              />
            }
          >
            <TableCell>{person.name}</TableCell>
            <TableCell>{person.role}</TableCell>
            <TableCell type={TableCellType.Number}>{person.orders}</TableCell>
          </TableRow>
        ))}
      </Table>
    );
  },
};

/** A table without a header row, for lists whose columns are obvious. Give it an accessible name. */
export const WithoutHeader: Story = { args: { header: undefined } };

/** A visual-regression matrix of every table size with pagination, for the light theme. Not documentation: see the axis stories above. */
export const AllVariantsLight: Story = {
  name: "AllVariants-Light",
  tags: ["visual"],
  globals: { theme: ThemeMode.Light },
  render: renderAllVariants,
};

/** A visual-regression matrix of every table size with pagination, for the dark theme. Not documentation: see the axis stories above. */
export const AllVariantsDark: Story = {
  name: "AllVariants-Dark",
  tags: ["visual"],
  globals: { theme: ThemeMode.Dark },
  render: renderAllVariants,
};
