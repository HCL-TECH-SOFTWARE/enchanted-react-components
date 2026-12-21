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

import { useMemo, useState } from "react";
import type { MouseEvent } from "react";
import CheckmarkIcon from "@hcl-software/enchanted-icons-react/carbon/es/checkmark";
import CloseOutlineIcon from "@hcl-software/enchanted-icons-react/carbon/es/close--outline";
import GridIcon from "@hcl-software/enchanted-icons-react/carbon/es/grid";
import ListIcon from "@hcl-software/enchanted-icons-react/carbon/es/list";
import RenewIcon from "@hcl-software/enchanted-icons-react/carbon/es/renew";
import SearchIcon from "@hcl-software/enchanted-icons-react/carbon/es/search";
import { Autocomplete } from "../../components/Autocomplete";
import { Avatar, AvatarSize } from "../../components/Avatar";
import { Button } from "../../components/Button";
import { Card, CardSize } from "../../components/Card";
import { Chip } from "../../components/Chip";
import { FilterButton } from "../../components/FilterButton";
import { Header, HeaderSurface } from "../../components/Header";
import { Link, LinkColor, LinkUnderline } from "../../components/Link";
import { Menu, MenuItem } from "../../components/Menu";
import { Table, TableSize } from "../../components/Table";
import { TableCell, TableCellType } from "../../components/TableCell";
import {
  TableHeaderCell,
  TableHeaderCellSort,
} from "../../components/TableHeaderCell";
import { TableHeaderRow } from "../../components/TableHeaderRow";
import { TablePagination } from "../../components/TablePagination";
import { TableRow } from "../../components/TableRow";
import { Tag, TagType } from "../../components/Tag";
import { ToggleButton } from "../../components/ToggleButton";
import { ToggleButtonGroup } from "../../components/ToggleButtonGroup";
import { StatusFilter, SubscriptionStatus, SUBSCRIPTIONS } from "./data";
import type { StatusFilterType, Subscription } from "./data";

// Layout values with no design token: the width of the search field in Figma and the narrowest grid card.
const SEARCH_WIDTH = 280;
const GRID_CARD_MIN_WIDTH = 280;

const ROWS_PER_PAGE_OPTIONS = [10, 25, 50].map((count) => ({
  value: String(count),
  label: String(count),
}));

/** The layouts of the list. */
export const ListView = {
  List: "list",
  Grid: "grid",
} as const;

export type ListViewType = (typeof ListView)[keyof typeof ListView];

interface ListScreenProps {
  query: string;
  onQueryChange: (query: string) => void;
  status: StatusFilterType;
  onStatusChange: (status: StatusFilterType) => void;
  view: ListViewType;
  onViewChange: (view: ListViewType) => void;
  /** Called with the id of the subscription to open. */
  onOpen: (id: string) => void;
}

const statusTag = (subscription: Subscription) =>
  subscription.status === SubscriptionStatus.Active ? (
    <Tag type={TagType.Success} icon={<CheckmarkIcon />}>
      {subscription.status}
    </Tag>
  ) : (
    <Tag type={TagType.Neutral} icon={<CloseOutlineIcon />}>
      {subscription.status}
    </Tag>
  );

/** The "All subscriptions" screen: search, filter and view toolbar above a sortable, paged table or a card grid. */
export const ListScreen = ({
  query,
  onQueryChange,
  status,
  onStatusChange,
  view,
  onViewChange,
  onOpen,
}: ListScreenProps) => {
  const [sort, setSort] = useState<
    typeof TableHeaderCellSort.Ascending | typeof TableHeaderCellSort.Descending
  >(TableHeaderCellSort.Ascending);
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const rows = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const matches = SUBSCRIPTIONS.filter(
      (row) =>
        (status === StatusFilter.All || row.status === status) &&
        (!needle ||
          `${row.id} ${row.customer} ${row.email}`
            .toLowerCase()
            .includes(needle))
    );
    const sorted = [...matches].sort((a, b) => a.id.localeCompare(b.id));
    return sort === TableHeaderCellSort.Descending ? sorted.reverse() : sorted;
  }, [query, status, sort]);

  const pageCount = Math.max(1, Math.ceil(rows.length / rowsPerPage));
  const currentPage = Math.min(page, pageCount);
  const start = (currentPage - 1) * rowsPerPage;
  const pageRows = rows.slice(start, start + rowsPerPage);
  const rangeLabel =
    rows.length === 0
      ? "0 of 0"
      : `${start + 1}\u2013${start + pageRows.length} of ${rows.length}`;

  const toggleSort = () =>
    setSort((current) =>
      current === TableHeaderCellSort.Ascending
        ? TableHeaderCellSort.Descending
        : TableHeaderCellSort.Ascending
    );

  // The demo opens the details instead of following the "#" href of a link.
  const open = (id: string) => (event: MouseEvent) => {
    event.preventDefault();
    event.stopPropagation();
    onOpen(id);
  };

  const filterLabel = `Status: ${status}`;

  return (
    <>
      <Header
        surface={HeaderSurface.Canvas}
        label="All subscriptions"
        icon={<RenewIcon />}
        showBackButton={false}
        showBreadcrumbs={false}
        showActions={false}
      />

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "var(--gap-md)",
          paddingBlockStart: "var(--padding-md)",
          paddingInline: "var(--padding-xl)",
          paddingBlockEnd: "var(--padding-xl)",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "var(--gap-md)",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "var(--gap-md)",
              }}
            >
              <Autocomplete
                aria-label="Search subscriptions"
                placeholder="Search by ID, customer, or email"
                showLabel={false}
                showStartAdornment
                startAdornment={<SearchIcon />}
                style={{ inlineSize: SEARCH_WIDTH }}
                value={query}
                onValueChange={(value) => {
                  onQueryChange(value);
                  setPage(1);
                }}
              />
              <Menu trigger={<FilterButton>Filter</FilterButton>}>
                {Object.values(StatusFilter).map((option) => (
                  <MenuItem
                    key={option}
                    showIndicator
                    selected={option === status}
                    onClick={() => {
                      onStatusChange(option);
                      setPage(1);
                    }}
                  >
                    {option}
                  </MenuItem>
                ))}
              </Menu>
            </div>
            <ToggleButtonGroup
              aria-label="View"
              value={[view]}
              // A group always keeps one view pressed, so an empty change (clicking the pressed button) is ignored.
              onValueChange={(next) => {
                const picked = next[0];
                if (picked === ListView.List || picked === ListView.Grid)
                  onViewChange(picked);
              }}
            >
              <ToggleButton
                value={ListView.List}
                icon={<ListIcon />}
                aria-label="List view"
              />
              <ToggleButton
                value={ListView.Grid}
                icon={<GridIcon />}
                aria-label="Grid view"
              />
            </ToggleButtonGroup>
          </div>

          {status !== StatusFilter.All ? (
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "var(--gap-sm)",
              }}
            >
              <Chip
                label={filterLabel}
                pressed
                showActions
                showClose
                closeLabel={`Remove filter ${filterLabel}`}
                onClose={() => {
                  onStatusChange(StatusFilter.All);
                  setPage(1);
                }}
              />
            </div>
          ) : null}
        </div>

        {view === ListView.List ? (
          <Table
            size={TableSize.Medium}
            aria-label="Subscriptions"
            header={
              <TableHeaderRow size={TableSize.Medium}>
                <TableHeaderCell
                  sort={sort}
                  showSortIcon
                  onClick={toggleSort}
                  tabIndex={0}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      toggleSort();
                    }
                  }}
                >
                  Name
                </TableHeaderCell>
                <TableHeaderCell>Customer</TableHeaderCell>
                <TableHeaderCell>Product</TableHeaderCell>
                <TableHeaderCell>Status</TableHeaderCell>
                <TableHeaderCell>How often</TableHeaderCell>
                <TableHeaderCell>Next renewal</TableHeaderCell>
              </TableHeaderRow>
            }
            pagination={
              <TablePagination
                aria-label="Subscriptions pagination"
                rowsPerPageLabel="Rows per page:"
                rowsPerPageOptions={ROWS_PER_PAGE_OPTIONS}
                rowsPerPageValue={String(rowsPerPage)}
                onRowsPerPageChange={(value) => {
                  setRowsPerPage(Number(value));
                  setPage(1);
                }}
                rangeLabel={rangeLabel}
                page={currentPage}
                totalPages={pageCount}
                onPageChange={setPage}
                showFirstLastButtons
                showPageInput
                pageInputLabel="Page"
              />
            }
          >
            {pageRows.map((row) => (
              // The id is a link for keyboard and screen reader users; clicking anywhere on the row opens it too.
              <TableRow
                key={row.id}
                size={TableSize.Medium}
                onClick={open(row.id)}
              >
                <TableCell>
                  <Link
                    href="#"
                    color={LinkColor.Neutral}
                    underline={LinkUnderline.Hover}
                    onClick={open(row.id)}
                  >
                    {row.id}
                  </Link>
                </TableCell>
                <TableCell
                  type={TableCellType.Identifier}
                  avatar={
                    <Avatar color={row.color} size={AvatarSize.Size32}>
                      {row.initials}
                    </Avatar>
                  }
                >
                  {row.customer}
                </TableCell>
                <TableCell>{row.product}</TableCell>
                <TableCell type={TableCellType.Tag}>{statusTag(row)}</TableCell>
                <TableCell>{row.frequency}</TableCell>
                <TableCell>{row.nextRenewal}</TableCell>
              </TableRow>
            ))}
          </Table>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: `repeat(auto-fill, minmax(${GRID_CARD_MIN_WIDTH}px, 1fr))`,
              gap: "var(--gap-lg)",
            }}
          >
            {rows.map((row) => (
              <Card
                key={row.id}
                size={CardSize.Medium}
                title={row.id}
                description={row.customer}
                avatar={{ color: row.color, children: row.initials }}
                headerActions={statusTag(row)}
                footerActions={
                  <Button onClick={open(row.id)} aria-label={`Open ${row.id}`}>
                    Open
                  </Button>
                }
              >
                {row.product}
              </Card>
            ))}
          </div>
        )}
      </div>
    </>
  );
};
