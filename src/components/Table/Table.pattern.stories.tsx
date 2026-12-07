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
import EditIcon from '@hcl-software/enchanted-icons-react/carbon/es/edit';
import OverflowMenuIcon from '@hcl-software/enchanted-icons-react/carbon/es/overflow-menu--vertical';
import PageFirstIcon from '@hcl-software/enchanted-icons-react/carbon/es/page--first';
import PageLastIcon from '@hcl-software/enchanted-icons-react/carbon/es/page--last';
import ChevronLeftIcon from '@hcl-software/enchanted-icons-react/carbon/es/chevron--left';
import ChevronRightIcon from '@hcl-software/enchanted-icons-react/carbon/es/chevron--right';
import { Avatar, AvatarSize } from '../Avatar';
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

interface Person {
  id: string;
  name: string;
  initials: string;
  email: string;
  role: string;
  status: string;
  active: boolean;
  orders: number;
}

// Illustrative sample data, not real people.
const PEOPLE: Person[] = [
  {
    id: '1',
    name: 'Dave Jones',
    initials: 'DJ',
    email: 'dave.jones@example.com',
    role: 'Administrator',
    status: 'In progress',
    active: true,
    orders: 1250,
  },
  {
    id: '2',
    name: 'Ana Lima',
    initials: 'AL',
    email: 'ana.lima@example.com',
    role: 'Editor',
    status: 'In progress',
    active: true,
    orders: 982,
  },
  {
    id: '3',
    name: 'Kenji Sato',
    initials: 'KS',
    email: 'kenji.sato@example.com',
    role: 'Viewer',
    status: 'In progress',
    active: true,
    orders: 74,
  },
  {
    id: '4',
    name: 'Mia Weber',
    initials: 'MW',
    email: 'mia.weber@example.com',
    role: 'Editor',
    status: 'In progress',
    active: true,
    orders: 3410,
  },
  {
    id: '5',
    name: 'Omar Haddad',
    initials: 'OH',
    email: 'omar.haddad@example.com',
    role: 'Viewer',
    status: 'In progress',
    active: true,
    orders: 0,
  },
  {
    id: '6',
    name: 'Sofia Rossi',
    initials: 'SR',
    email: 'sofia.rossi@example.com',
    role: 'Editor',
    status: 'In progress',
    active: false,
    orders: 512,
  },
  {
    id: '7',
    name: 'Liam Novak',
    initials: 'LN',
    email: 'liam.novak@example.com',
    role: 'Viewer',
    status: 'In progress',
    active: true,
    orders: 18,
  },
  {
    id: '8',
    name: 'Yuki Tanaka',
    initials: 'YT',
    email: 'yuki.tanaka@example.com',
    role: 'Administrator',
    status: 'In progress',
    active: true,
    orders: 2204,
  },
  {
    id: '9',
    name: 'Noah Evans',
    initials: 'NE',
    email: 'noah.evans@example.com',
    role: 'Viewer',
    status: 'In progress',
    active: false,
    orders: 96,
  },
  {
    id: '10',
    name: 'Zara Khan',
    initials: 'ZK',
    email: 'zara.khan@example.com',
    role: 'Editor',
    status: 'In progress',
    active: true,
    orders: 740,
  },
  {
    id: '11',
    name: 'Hugo Martin',
    initials: 'HM',
    email: 'hugo.martin@example.com',
    role: 'Viewer',
    status: 'In progress',
    active: true,
    orders: 5,
  },
  {
    id: '12',
    name: 'Elena Petrova',
    initials: 'EP',
    email: 'elena.petrova@example.com',
    role: 'Editor',
    status: 'In progress',
    active: true,
    orders: 1630,
  },
];

const ROWS_PER_PAGE = 10;

// Column widths follow the Figma example. The table uses a fixed layout, so the header cells set them.
const widths = {
  name: '240px',
  role: '160px',
  status: '140px',
  notifications: '140px',
  orders: '120px',
  actions: '104px',
};

interface PeopleTableProps {
  size?: TableSizeType;
}

/** Builds the Figma "Table" example: sortable header, row selection, inline actions and pagination. */
const PeopleTable = ({ size = TableSize.Medium }: PeopleTableProps) => {
  const [selected, setSelected] = useState<ReadonlySet<string>>(new Set(['2', '4']));
  const [sort, setSort] = useState<TableHeaderCellSortType>(TableHeaderCellSort.Ascending);
  const [page, setPage] = useState(0);

  const sorted = useMemo(() => {
    const rows = [...PEOPLE].sort((a, b) => a.name.localeCompare(b.name));
    return sort === TableHeaderCellSort.Descending ? rows.reverse() : rows;
  }, [sort]);

  const pageCount = Math.ceil(sorted.length / ROWS_PER_PAGE);
  const start = page * ROWS_PER_PAGE;
  const pageRows = sorted.slice(start, start + ROWS_PER_PAGE);
  const selectedOnPage = pageRows.filter((row) => selected.has(row.id)).length;
  const hasSelection = selected.size > 0;
  const cellSize = size === TableSize.Small ? TableCellSize.Small : TableCellSize.Medium;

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
      current === TableHeaderCellSort.Ascending ? TableHeaderCellSort.Descending : TableHeaderCellSort.Ascending
    );

  const last = Math.min(start + ROWS_PER_PAGE, sorted.length);

  return (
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
            style={{ width: widths.name }}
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
          <TableHeaderCell style={{ width: widths.role }}>Role</TableHeaderCell>
          <TableHeaderCell style={{ width: widths.status }}>Status</TableHeaderCell>
          <TableHeaderCell style={{ width: widths.notifications }}>Notifications</TableHeaderCell>
          <TableHeaderCell style={{ width: widths.orders }} align={TableHeaderCellAlign.Right}>
            Orders
          </TableHeaderCell>
          <TableHeaderCell style={{ width: widths.actions }} align={TableHeaderCellAlign.Right}>
            Actions
          </TableHeaderCell>
        </TableHeaderRow>
      }
      pagination={
        <TablePagination
          aria-label="Table pagination"
          selectionCount={hasSelection ? `${selected.size} rows selected` : undefined}
          rangeLabel={`${start + 1}\u2013${last} of ${sorted.length}`}
          pageCount={`of ${pageCount}`}
          firstPageButton={
            <Button
              variant={ButtonVariant.Text}
              color={ButtonColor.Neutral}
              size={ButtonSize.Small}
              iconButton
              aria-label="First page"
              icon={<PageFirstIcon />}
              disabled={page === 0}
              onClick={() => setPage(0)}
            />
          }
          previousPageButton={
            <Button
              variant={ButtonVariant.Text}
              color={ButtonColor.Neutral}
              size={ButtonSize.Small}
              iconButton
              aria-label="Previous page"
              icon={<ChevronLeftIcon />}
              disabled={page === 0}
              onClick={() => setPage(page - 1)}
            />
          }
          nextPageButton={
            <Button
              variant={ButtonVariant.Text}
              color={ButtonColor.Neutral}
              size={ButtonSize.Small}
              iconButton
              aria-label="Next page"
              icon={<ChevronRightIcon />}
              disabled={page >= pageCount - 1}
              onClick={() => setPage(page + 1)}
            />
          }
          lastPageButton={
            <Button
              variant={ButtonVariant.Text}
              color={ButtonColor.Neutral}
              size={ButtonSize.Small}
              iconButton
              aria-label="Last page"
              icon={<PageLastIcon />}
              disabled={page >= pageCount - 1}
              onClick={() => setPage(pageCount - 1)}
            />
          }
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
              <Avatar size={size === TableSize.Small ? AvatarSize.Size24 : AvatarSize.Size32}>{person.initials}</Avatar>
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
                size={ButtonSize.Small}
                iconButton
                aria-label={`Edit ${person.name}`}
                icon={<EditIcon />}
              />
            }
            overflowMenu={
              <Button
                variant={ButtonVariant.Text}
                color={ButtonColor.Neutral}
                size={ButtonSize.Small}
                iconButton
                aria-label={`More actions for ${person.name}`}
                icon={<OverflowMenuIcon />}
              />
            }
          />
        </TableRow>
      ))}
    </Table>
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
  parameters: { layout: 'padded' },
} satisfies Meta<typeof PeopleTable>;

export default meta;

type Story = StoryObj<typeof meta>;

/**
 * The Figma Table example, built from the Table parts. Click the Name header to sort, select rows
 * with the checkboxes (every checkbox shows once one row is selected) and page through the rows.
 * The rows are sample data.
 */
export const Default: Story = {
  play: async ({ canvasElement }) => {
    const root = queryRoot(canvasElement);
    if (!root) return;
    const view = within(root);

    // Selecting a row updates the selection count in the pagination (rows 2 and 4 start selected).
    await expect(await view.findByText('2 rows selected')).toBeInTheDocument();
    await userEvent.click(await view.findByRole('checkbox', { name: 'Select Dave Jones' }));
    await expect(await view.findByText('3 rows selected')).toBeInTheDocument();

    // Paging moves to the last two rows.
    await userEvent.click(await view.findByRole('button', { name: 'Next page' }));
    await expect(await view.findByText('11\u201312 of 12')).toBeInTheDocument();
  },
};

/** The dense table: 36px rows and small cells. */
export const Small: Story = { args: { size: TableSize.Small } };

/** The tall table: 56px rows. */
export const Large: Story = { args: { size: TableSize.Large } };
