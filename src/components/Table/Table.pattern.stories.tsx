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
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within } from 'storybook/test';
import TrashCanIcon from '@hcl-software/enchanted-icons-react/carbon/es/trash-can';
import DownloadIcon from '@hcl-software/enchanted-icons-react/carbon/es/download';
import EditIcon from '@hcl-software/enchanted-icons-react/carbon/es/edit';
import OverflowMenuIcon from '@hcl-software/enchanted-icons-react/carbon/es/overflow-menu--vertical';
import { Avatar, AvatarColor, AvatarSize } from '../Avatar';
import { Button, ButtonColor, ButtonSize, ButtonVariant } from '../Button';
import { Checkbox } from '../Checkbox';
import { Switch } from '../Switch';
import { Tag, TagType } from '../Tag';
import { Table, TableSize } from './Table';
import type { TableSizeType } from './Table';
import { TableCell, TableCellSize, TableCellType } from '../TableCell';
import { TableHeaderCell, TableHeaderCellAlign, TableHeaderCellSort } from '../TableHeaderCell';
import type { TableHeaderCellSortType } from '../TableHeaderCell';
import { TableHeaderRow } from '../TableHeaderRow';
import { TablePagination } from '../TablePagination';
import { TableRow } from '../TableRow';
import { TableToolbar } from '../TableToolbar';
import { PEOPLE } from './Table.pattern.data';

const ROWS_PER_PAGE_OPTIONS = [10, 25, 50].map((count) => ({ value: String(count), label: String(count) }));

// Every avatar color except the neutral default. The color comes from a hash of the name, so a person
// keeps their color when sorting and neighbouring rows differ (ids are too regular to spread colors).
const AVATAR_COLORS = Object.values(AvatarColor).filter((color) => color !== AvatarColor.Default);
const avatarColorFor = (name: string) => {
  let hash = 5381;
  for (const char of name) hash = (hash * 33 + char.charCodeAt(0)) % 2147483647;
  return AVATAR_COLORS[hash % AVATAR_COLORS.length];
};

// // Column widths follow the Figma example. The table uses a fixed layout, so the header cells set them.
// const widths = {
//   name: '240px',
//   role: '160px',
//   status: '140px',
//   notifications: '140px',
//   orders: '120px',
//   actions: '104px',
// };

interface PeopleTableProps {
  size?: TableSizeType;
}

/** Builds the Figma "Table" example: sortable header, row selection, inline actions and pagination. */
const PeopleTable = ({ size = TableSize.Medium }: PeopleTableProps) => {
  const [selected, setSelected] = useState<ReadonlySet<string>>(new Set(['2', '4']));
  const [sort, setSort] = useState<TableHeaderCellSortType>(TableHeaderCellSort.Ascending);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [people, setPeople] = useState(PEOPLE);

  const sorted = useMemo(() => {
    const rows = [...people].sort((a, b) => a.name.localeCompare(b.name));
    return sort === TableHeaderCellSort.Descending ? rows.reverse() : rows;
  }, [people, sort]);

  const pageCount = Math.max(1, Math.ceil(sorted.length / rowsPerPage));
  const start = page * rowsPerPage;
  const pageRows = sorted.slice(start, start + rowsPerPage);
  const selectedOnPage = pageRows.filter((row) => selected.has(row.id)).length;
  const hasSelection = selected.size > 0;
  const cellSize = size === TableSize.Small ? TableCellSize.Small : TableCellSize.Medium;
  // Figma: action buttons are 24px in small rows and 36px in medium rows.
  const buttonSize = size === TableSize.Small ? ButtonSize.Small : ButtonSize.Medium;

  const toggle = (id: string, checked: boolean) =>
    setSelected((current) => {
      const next = new Set(current);
      if (checked) next.add(id);
      else next.delete(id);
      return next;
    });

  const toggleAll = (checked: boolean) =>
    setSelected((current) => {
      const next = new Set(current);
      for (const row of pageRows) {
        if (checked) next.add(row.id);
        else next.delete(row.id);
      }
      return next;
    });

  const nextSort = () =>
    setSort((current) =>
      current === TableHeaderCellSort.Ascending ? TableHeaderCellSort.Descending : TableHeaderCellSort.Ascending,
    );

  const last = Math.min(start + rowsPerPage, sorted.length);

  const clearSelection = () => setSelected(new Set());
  const deleteSelected = () => {
    setPeople((current) => current.filter((person) => !selected.has(person.id)));
    setSelected(new Set());
    setPage(0);
  };

  return (
    <>
      {hasSelection ? (
        // The bulk actions replace the selection count in the pagination while they are visible.
        <TableToolbar
          aria-label="Table actions"
          selectionLabel={`${selected.size} rows selected`}
          clearSelectionLabel="Clear selection"
          onClearSelection={clearSelection}
          actions={[
            { label: 'Download selected rows', icon: <DownloadIcon /> },
            { label: 'Delete selected rows', icon: <TrashCanIcon />, color: ButtonColor.Error, onClick: deleteSelected },
          ]}
        />
      ) : null}
      <Table
        size={size}
        aria-label="People"
        header={
          <TableHeaderRow
            size={size}
            checkbox={
              <Checkbox
                aria-label="Select all rows"
                disablePadding
                checked={selectedOnPage === pageRows.length}
                indeterminate={selectedOnPage > 0 && selectedOnPage < pageRows.length}
                onCheckedChange={toggleAll}
              />
            }
          >
            <TableHeaderCell
              sort={sort}
              showSortIcon
              onClick={nextSort}
              tabIndex={0}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault();
                  nextSort();
                }
              }}
            >
              Name
            </TableHeaderCell>
            <TableHeaderCell>Role</TableHeaderCell>
            <TableHeaderCell>Status</TableHeaderCell>
            <TableHeaderCell>Notifications</TableHeaderCell>
            <TableHeaderCell align={TableHeaderCellAlign.Right}>
              Orders
            </TableHeaderCell>
            <TableHeaderCell align={TableHeaderCellAlign.Right}>
              Actions
            </TableHeaderCell>
          </TableHeaderRow>
        }
        pagination={
          <TablePagination
            aria-label="Table pagination"
            rowsPerPageLabel="Rows per page"
            rowsPerPageOptions={ROWS_PER_PAGE_OPTIONS}
            rowsPerPageValue={String(rowsPerPage)}
            onRowsPerPageChange={(value) => {
              setRowsPerPage(Number(value));
              setPage(0);
            }}
            rangeLabel={`${start + 1}\u2013${last} of ${sorted.length}`}
            page={page + 1}
            totalPages={pageCount}
            onPageChange={(next) => setPage(next - 1)}
            showFirstLastButtons
            showPageInput
            pageInputLabel="Page"
          />
        }
      >
        {pageRows.map((person) => (
          <TableRow
            key={person.id}
            size={size}
            selected={selected.has(person.id)}
            // Once any row is selected, every row shows its checkbox.
            showCheckboxAtRest={hasSelection}
            checkbox={
              <Checkbox
                aria-label={`Select ${person.name}`}
                disablePadding
                checked={selected.has(person.id)}
                onCheckedChange={(checked) => toggle(person.id, checked)}
              />
            }
          >
            <TableCell
              type={TableCellType.Identifier}
              size={cellSize}
              avatar={
                <Avatar
                  color={avatarColorFor(person.name)}
                  size={size === TableSize.Small ? AvatarSize.Size24 : AvatarSize.Size32}
                >
                  {person.initials}
                </Avatar>
              }
            >
              {person.name}
            </TableCell>
            <TableCell size={cellSize}>{person.role}</TableCell>
            <TableCell type={TableCellType.Tag} size={cellSize}>
              <Tag type={TagType.Info}>{person.status}</Tag>
            </TableCell>
            <TableCell type={TableCellType.Switch} size={cellSize}>
              <Switch label="Active" defaultChecked={person.active} />
            </TableCell>
            <TableCell type={TableCellType.Number} size={cellSize}>
              {person.orders.toLocaleString('en-US')}
            </TableCell>
            <TableCell
              type={TableCellType.Actions}
              size={cellSize}
              action1={
                <Button
                  variant={ButtonVariant.Text}
                  color={ButtonColor.Neutral}
                  size={buttonSize}
                  iconButton
                  aria-label={`Edit ${person.name}`}
                  icon={<EditIcon />}
                />
              }
              overflowMenu={
                <Button
                  variant={ButtonVariant.Text}
                  color={ButtonColor.Neutral}
                  size={buttonSize}
                  iconButton
                  aria-label={`More actions for ${person.name}`}
                  icon={<OverflowMenuIcon />}
                />
              }
            />
          </TableRow>
        ))}
      </Table>
    </>
  );
};

// Stories render inside the ThemeProvider boundary: with an open shadow root the content lives under
// `host.shadowRoot`, with `none` directly under the host, and a closed root cannot be queried, so play skips.
const queryRoot = (canvasElement: HTMLElement): HTMLElement | null => {
  const host = canvasElement.firstElementChild as HTMLElement | null;
  if (!host || (!host.shadowRoot && !host.firstElementChild)) return null;
  return (host.shadowRoot ?? host) as unknown as HTMLElement;
};

const meta = {
  title: 'Patterns/Table',
  component: PeopleTable,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    docs: {
      source: {
        // `PeopleTable` is the story's own sample (state, sorting and paging), not a component, so Show code
        // shows the Table parts it is built from.
        code: `<Table
  size={TableSize.Medium}
  aria-label="People"
  header={
    <TableHeaderRow size={TableSize.Medium} checkbox={<Checkbox aria-label="Select all rows" disablePadding />}>
      <TableHeaderCell sort={TableHeaderCellSort.Ascending} showSortIcon>Name</TableHeaderCell>
      <TableHeaderCell>Role</TableHeaderCell>
      <TableHeaderCell align={TableHeaderCellAlign.Right}>Orders</TableHeaderCell>
    </TableHeaderRow>
  }
  pagination={
    <TablePagination
      aria-label="Table pagination"
      rowsPerPageLabel="Rows per page"
      rowsPerPageOptions={[{ value: '10', label: '10' }]}
      rowsPerPageValue="10"
      rangeLabel="1–10 of 42"
      page={1}
      totalPages={5}
      onPageChange={setPage}
    />
  }
>
  <TableRow size={TableSize.Medium} checkbox={<Checkbox aria-label="Select Ada Lovelace" disablePadding />}>
    <TableCell type={TableCellType.Identifier} avatar={<Avatar>AL</Avatar>}>Ada Lovelace</TableCell>
    <TableCell>Engineer</TableCell>
    <TableCell type={TableCellType.Number}>1,204</TableCell>
  </TableRow>
</Table>`,
      },
    },
  },
} satisfies Meta<typeof PeopleTable>;

export default meta;

type Story = StoryObj<typeof meta>;

/**
 * The Figma Table example with every feature, built from the Table parts: a sortable header, row
 * selection with select all, a bulk-action toolbar (clear, download, delete) that appears with a selection,
 * inline row actions, and pagination with rows per page, first, previous, next and last buttons and a
 * page input. The rows are sample data.
 */
export const Default: Story = {
  play: async ({ canvasElement }) => {
    const root = queryRoot(canvasElement);
    if (!root) return;
    const view = within(root);

    // Selecting a row updates the selection count in the pagination (rows 2 and 4 start selected).
    await expect(await view.findByText('2 rows selected')).toBeInTheDocument();
    const firstRow = (await view.findAllByRole('checkbox', { name: /^Select (?!all rows)/ }))[0];
    await userEvent.click(firstRow as HTMLElement);
    await expect(await view.findByText('3 rows selected')).toBeInTheDocument();

    // Paging moves to the second page of rows.
    await userEvent.click(await view.findByRole('button', { name: 'Next page' }));
    await expect(await view.findByText(`11\u201320 of ${PEOPLE.length}`)).toBeInTheDocument();
  },
};

/** The dense table: 36px rows and small cells. */
export const Small: Story = { args: { size: TableSize.Small } };

/** The tall table: 56px rows. */
export const Large: Story = { args: { size: TableSize.Large } };
