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
import type { MouseEvent, ReactNode } from "react";
import AddIcon from "@hcl-software/enchanted-icons-react/carbon/es/add";
import ChevronDownIcon from "@hcl-software/enchanted-icons-react/carbon/es/chevron--down";
import DownloadIcon from "@hcl-software/enchanted-icons-react/carbon/es/download";
import FolderAddIcon from "@hcl-software/enchanted-icons-react/carbon/es/folder--add";
import FolderIcon from "@hcl-software/enchanted-icons-react/carbon/es/folder";
import FolderMoveToIcon from "@hcl-software/enchanted-icons-react/carbon/es/folder--move-to";
import GridIcon from "@hcl-software/enchanted-icons-react/carbon/es/grid";
import InformationIcon from "@hcl-software/enchanted-icons-react/carbon/es/information";
import ListIcon from "@hcl-software/enchanted-icons-react/carbon/es/list";
import OverflowMenuHorizontalIcon from "@hcl-software/enchanted-icons-react/carbon/es/overflow-menu--horizontal";
import RestartIcon from "@hcl-software/enchanted-icons-react/carbon/es/restart";
import SearchIcon from "@hcl-software/enchanted-icons-react/carbon/es/search";
import TrashCanIcon from "@hcl-software/enchanted-icons-react/carbon/es/trash-can";
import UploadIcon from "@hcl-software/enchanted-icons-react/carbon/es/upload";
import { Autocomplete } from "../../components/Autocomplete";
import { Avatar, AvatarColor, AvatarSize, AvatarVariant } from "../../components/Avatar";
import { AssetCard } from "../../components/AssetCard";
import { Button, ButtonColor, ButtonSize, ButtonVariant } from "../../components/Button";
import { Checkbox } from "../../components/Checkbox";
import { FilterButton } from "../../components/FilterButton";
import { Header, HeaderSurface } from "../../components/Header";
import { Link, LinkColor, LinkUnderline } from "../../components/Link";
import { Menu, MenuItem } from "../../components/Menu";
import { Table, TableSize } from "../../components/Table";
import { TableCell, TableCellType } from "../../components/TableCell";
import { TableHeaderCell, TableHeaderCellSort } from "../../components/TableHeaderCell";
import type { TableHeaderCellSortType } from "../../components/TableHeaderCell";
import { TableHeaderRow } from "../../components/TableHeaderRow";
import { TableRow } from "../../components/TableRow";
import { TableToolbar } from "../../components/TableToolbar";
import { ToggleButton } from "../../components/ToggleButton";
import { ToggleButtonGroup } from "../../components/ToggleButtonGroup";
import { KIND_INFO, KindFilter, formatDay } from "./data";
import type { Asset, Folder, KindFilterType } from "./data";

// Layout values of the Figma frame with no design token: the width of the search field and the
// narrowest asset card, which keeps three cards in a row at the width of the Figma main view.
const SEARCH_WIDTH = 240;
const CARD_MIN_WIDTH = 200;

/** The layouts of the library. */
export const LibraryView = {
  Grid: "grid",
  List: "list",
} as const;

export type LibraryViewType = (typeof LibraryView)[keyof typeof LibraryView];

/** Actions of the "more actions" menu of the bulk toolbar and of the card menus. */
export interface LibraryActions {
  /** Called with the id of the folder to open. */
  onOpenFolder: (id: string) => void;
  /** Called with the id of the asset whose details should show. */
  onOpenAsset: (id: string) => void;
  onMove: (ids: ReadonlyArray<string>) => void;
  onDelete: (ids: ReadonlyArray<string>) => void;
  onRestore: (ids: ReadonlyArray<string>) => void;
  onDownload: (ids: ReadonlyArray<string>) => void;
  onToggleFavorite: (id: string, favorite: boolean) => void;
  onNewFolder: () => void;
  onUpload: () => void;
}

interface LibraryScreenProps extends LibraryActions {
  title: string;
  icon: ReactNode;
  /** The breadcrumb trail, for screens inside the folder tree. */
  breadcrumbs?: ReactNode;
  /** Shows the "New" menu, which creates things in the open folder. */
  canCreate: boolean;
  /** The Trash lists deleted items, which can be restored but not moved or deleted again. */
  inTrash: boolean;
  /** Shown instead of the items when nothing is in this screen at all. */
  emptyMessage: string;
  folders: ReadonlyArray<Folder>;
  assets: ReadonlyArray<Asset>;
  /** Items inside a folder, shown as its description. */
  itemCount: (folderId: string) => number;
  selection: ReadonlySet<string>;
  onSelectionChange: (selection: ReadonlySet<string>) => void;
  favorites: ReadonlySet<string>;
  detailsOpen: boolean;
  onToggleDetails: () => void;
}

const plural = (count: number, noun: string) =>
  `${count} ${noun}${count === 1 ? "" : "s"}`;

const SubheaderText = ({
  title,
  count,
}: {
  title: string;
  count: number;
}) => (
  <div
    style={{
      display: "flex",
      alignItems: "baseline",
      gap: "var(--gap-sm)",
      paddingBlock: "var(--padding-xxxs)",
      fontFamily: "var(--font-family)",
    }}
  >
    <h3
      style={{
        margin: 0,
        fontSize: "var(--type-label-md-font-size)",
        fontWeight: "var(--type-label-md-font-weight)",
        lineHeight: "var(--type-label-md-line-height)",
        color: "var(--color-text-primary)",
      }}
    >
      {title}
    </h3>
    <span
      style={{
        fontSize: "var(--type-body-sm-font-size)",
        lineHeight: "var(--type-body-sm-line-height)",
        color: "var(--color-text-secondary)",
      }}
    >
      {plural(count, "item")}
    </span>
  </div>
);

/**
 * The library screen of the DAM demo: a header, the search, filter and view toolbar, and the folders
 * ("Collections") and assets as a card grid or a table, with a bulk-action bar once something is selected.
 */
export const LibraryScreen = ({
  title,
  icon,
  breadcrumbs,
  canCreate,
  inTrash,
  emptyMessage,
  folders,
  assets,
  itemCount,
  selection,
  onSelectionChange,
  favorites,
  detailsOpen,
  onToggleDetails,
  onOpenFolder,
  onOpenAsset,
  onMove,
  onDelete,
  onRestore,
  onDownload,
  onToggleFavorite,
  onNewFolder,
  onUpload,
}: LibraryScreenProps) => {
  const [query, setQuery] = useState("");
  const [kind, setKind] = useState<KindFilterType>(KindFilter.All);
  const [view, setView] = useState<LibraryViewType>(LibraryView.Grid);
  // Figma shows the items in the order of the library (no sort), so the name sort starts off.
  const [sort, setSort] = useState<TableHeaderCellSortType>(
    TableHeaderCellSort.None
  );

  const { visibleFolders, visibleAssets } = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const byName = (a: { name: string }, b: { name: string }) =>
      a.name.localeCompare(b.name);
    const direction = sort === TableHeaderCellSort.Descending ? -1 : 1;
    const order = <T extends { name: string }>(items: T[]) =>
      sort === TableHeaderCellSort.None
        ? items
        : items.sort((a, b) => direction * byName(a, b));
    const matches = (name: string) => !needle || name.toLowerCase().includes(needle);
    return {
      visibleFolders: order(folders.filter((folder) => matches(folder.name))),
      visibleAssets: order(
        assets.filter(
          (asset) =>
            matches(asset.name) && (kind === KindFilter.All || asset.kind === kind)
        )
      ),
    };
  }, [folders, assets, query, kind, sort]);

  const visibleIds = [...visibleFolders, ...visibleAssets].map((item) => item.id);
  const selectedIds = visibleIds.filter((id) => selection.has(id));
  const hasSelection = selectedIds.length > 0;
  const allSelected = visibleIds.length > 0 && selectedIds.length === visibleIds.length;
  const hasItems = visibleIds.length > 0;
  const hasNothing = folders.length === 0 && assets.length === 0;

  // A selection that the search or the filter hides would act on items the user cannot see, so it is cleared.
  const clearSelection = () => onSelectionChange(new Set());
  const changeQuery = (next: string) => {
    setQuery(next);
    clearSelection();
  };
  const changeKind = (next: KindFilterType) => {
    setKind(next);
    clearSelection();
  };

  const toggleSelected = (id: string, selected: boolean) => {
    const next = new Set(selection);
    if (selected) next.add(id);
    else next.delete(id);
    onSelectionChange(next);
  };
  const toggleAll = (checked: boolean) => {
    const next = new Set(selection);
    for (const id of visibleIds) {
      if (checked) next.add(id);
      else next.delete(id);
    }
    onSelectionChange(next);
  };
  const toggleSort = () =>
    setSort((current) =>
      current === TableHeaderCellSort.Ascending
        ? TableHeaderCellSort.Descending
        : TableHeaderCellSort.Ascending
    );

  const assetById = (id: string) => assets.find((asset) => asset.id === id);

  const cardMenu = (id: string, isFolder: boolean) =>
    inTrash ? (
      <MenuItem showIcon icon={<RestartIcon />} onClick={() => onRestore([id])}>
        Restore
      </MenuItem>
    ) : (
      <>
        <MenuItem
          onClick={() => (isFolder ? onOpenFolder(id) : onOpenAsset(id))}
        >
          {isFolder ? "Open" : "Details"}
        </MenuItem>
        <MenuItem showIcon icon={<FolderMoveToIcon />} onClick={() => onMove([id])}>
          Move to…
        </MenuItem>
        <MenuItem showIcon icon={<DownloadIcon />} onClick={() => onDownload([id])}>
          Download
        </MenuItem>
        <MenuItem showIcon icon={<TrashCanIcon />} onClick={() => onDelete([id])}>
          Delete
        </MenuItem>
      </>
    );

  const preview = (asset: Asset) => {
    const info = KIND_INFO[asset.kind];
    return (
      <Avatar
        variant={AvatarVariant.Rounded}
        size={AvatarSize.Thumbnail}
        color={asset.photo ? AvatarColor.Default : info.color}
        border
        src={asset.photo}
        alt=""
        icon={info.icon}
      />
    );
  };

  // The demo opens the folder or the details instead of following the "#" href of a link.
  const open = (action: () => void) => (event: MouseEvent) => {
    event.preventDefault();
    event.stopPropagation();
    action();
  };

  const folderCards = visibleFolders.map((folder) => (
    <AssetCard
      key={folder.id}
      variant="outlined"
      role="gridcell"
      title={folder.name}
      description={plural(itemCount(folder.id), "item")}
      onOpen={() => onOpenFolder(folder.id)}
      selected={selection.has(folder.id)}
      onSelectedChange={(selected) => toggleSelected(folder.id, selected)}
      favorite={favorites.has(folder.id)}
      onFavoriteChange={(favorite) => onToggleFavorite(folder.id, favorite)}
      menuItems={cardMenu(folder.id, true)}
    />
  ));

  const assetCards = visibleAssets.map((asset) => (
    <AssetCard
      key={asset.id}
      variant="outlined"
      role="gridcell"
      title={asset.name}
      preview={preview(asset)}
      onOpen={() => onOpenAsset(asset.id)}
      selected={selection.has(asset.id)}
      onSelectedChange={(selected) => toggleSelected(asset.id, selected)}
      favorite={favorites.has(asset.id)}
      onFavoriteChange={(favorite) => onToggleFavorite(asset.id, favorite)}
      menuItems={cardMenu(asset.id, false)}
    />
  ));

  const selectAll = (
    <Checkbox
      aria-label="Select all"
      disablePadding
      checked={allSelected}
      indeterminate={hasSelection && !allSelected}
      onCheckedChange={toggleAll}
      disabled={!hasItems}
    />
  );

  const nameHeader = (
    <TableHeaderCell
      // The table has a fixed layout, so the name column takes the room the long names need.
      style={{ inlineSize: "40%" }}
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
  );

  const gridStyle = {
    display: "grid",
    gridTemplateColumns: `repeat(auto-fill, minmax(${CARD_MIN_WIDTH}px, 1fr))`,
    gap: "var(--gap-lg)",
  } as const;

  const filterActive = kind !== KindFilter.All;
  const kindOptions = [
    { value: KindFilter.All, label: "All types" },
    ...Object.values(KIND_INFO).map((info, index) => ({
      value: Object.keys(KIND_INFO)[index] as KindFilterType,
      label: info.plural,
    })),
  ];

  const header = (
    <Header
      surface={HeaderSurface.Canvas}
      label={title}
      icon={icon}
      showBackButton={false}
      showBreadcrumbs={Boolean(breadcrumbs)}
      breadcrumbs={breadcrumbs}
      showActions
      actions={
        <>
          {canCreate ? (
            <Menu
              align="end"
              trigger={
                <Button
                  variant={ButtonVariant.Outlined}
                  size={ButtonSize.Medium}
                  startIcon={<AddIcon />}
                  endIcon={<ChevronDownIcon />}
                >
                  New
                </Button>
              }
            >
              <MenuItem showIcon icon={<FolderAddIcon />} onClick={onNewFolder}>
                New folder
              </MenuItem>
              <MenuItem showIcon icon={<UploadIcon />} onClick={onUpload}>
                Upload file
              </MenuItem>
            </Menu>
          ) : null}
          <Button
            variant={ButtonVariant.Outlined}
            color={ButtonColor.Neutral}
            size={ButtonSize.Medium}
            iconButton
            icon={<InformationIcon />}
            aria-expanded={detailsOpen}
            aria-label={detailsOpen ? "Hide details" : "Show details"}
            onClick={onToggleDetails}
          />
        </>
      }
    />
  );

  const toolbar = (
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
          aria-label="Search assets"
          placeholder="Search assets"
          showLabel={false}
          showStartAdornment
          startAdornment={<SearchIcon />}
          style={{ inlineSize: SEARCH_WIDTH }}
          value={query}
          onValueChange={changeQuery}
          items={[...folders, ...assets].map((item) => item.name)}
        />
        <Menu
          trigger={
            <FilterButton
              count={filterActive ? "1" : undefined}
              aria-label={filterActive ? "Filter, 1 filter applied" : "Filter"}
            >
              Filter
            </FilterButton>
          }
        >
          {kindOptions.map((option) => (
            <MenuItem
              key={option.value}
              showIndicator
              selected={option.value === kind}
              onClick={() => changeKind(option.value)}
            >
              {option.label}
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
          if (picked === LibraryView.List || picked === LibraryView.Grid)
            setView(picked);
        }}
      >
        <ToggleButton value={LibraryView.List} icon={<ListIcon />} aria-label="List view" />
        <ToggleButton value={LibraryView.Grid} icon={<GridIcon />} aria-label="Grid view" />
      </ToggleButtonGroup>
    </div>
  );

  const rowFor = (
    item: { id: string; name: string },
    isFolder: boolean,
    type: string,
    modified: string,
    size: string,
    avatar: ReactNode
  ) => (
    <TableRow
      key={item.id}
      size={TableSize.Medium}
      selected={selection.has(item.id)}
      showCheckboxAtRest={hasSelection}
      onClick={() => (isFolder ? onOpenFolder(item.id) : onOpenAsset(item.id))}
      checkbox={
        <Checkbox
          aria-label={`Select ${item.name}`}
          disablePadding
          checked={selection.has(item.id)}
          onCheckedChange={(checked) => toggleSelected(item.id, checked)}
        />
      }
    >
      <TableCell type={TableCellType.Identifier} avatar={avatar}>
        <Link
          href="#"
          color={LinkColor.Neutral}
          underline={LinkUnderline.Hover}
          onClick={open(() =>
            isFolder ? onOpenFolder(item.id) : onOpenAsset(item.id)
          )}
        >
          {item.name}
        </Link>
      </TableCell>
      <TableCell>{type}</TableCell>
      <TableCell>{modified}</TableCell>
      <TableCell>{size}</TableCell>
    </TableRow>
  );

  return (
    <div
      style={{
        position: "relative",
        display: "flex",
        flexDirection: "column",
        flex: 1,
        minBlockSize: 0,
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          flex: 1,
          minBlockSize: 0,
          overflowY: "auto",
        }}
      >
        {header}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "var(--gap-md)",
            paddingBlockStart: "var(--padding-md)",
            paddingInline: "var(--padding-xl)",
            // Room for the floating bulk toolbar, so it never covers the last row of cards.
            paddingBlockEnd: "calc(var(--padding-xl) * 3)",
          }}
        >
          {toolbar}

          {hasNothing ? (
            <p style={emptyStyle}>{emptyMessage}</p>
          ) : view === LibraryView.Grid ? (
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "var(--gap-md)",
              }}
            >
              <Table
                size={TableSize.Medium}
                aria-label="Select and sort"
                // Figma: in the grid the header row sits on the canvas, not in a table card, and its
                // checkbox lines up with the checkboxes of the cards below.
                style={{
                  padding: 0,
                  border: 0,
                  borderRadius: 0,
                  background: "transparent",
                  marginInlineStart: "calc(var(--padding-sm) * -1)",
                  inlineSize: "calc(100% + var(--padding-sm))",
                }}
                header={
                  <TableHeaderRow size={TableSize.Medium} checkbox={selectAll}>
                    {nameHeader}
                  </TableHeaderRow>
                }
              />
              {!hasItems ? (
                <p style={emptyStyle}>No results match your search or filter.</p>
              ) : null}
              {visibleFolders.length > 0 ? (
                <section
                  aria-label="Collections"
                  style={{ display: "flex", flexDirection: "column", gap: "var(--gap-md)" }}
                >
                  <SubheaderText title="Collections" count={visibleFolders.length} />
                  <div role="grid" aria-label="Collections" style={gridStyle}>
                    {folderCards}
                  </div>
                </section>
              ) : null}
              {visibleAssets.length > 0 ? (
                <section
                  aria-label="Assets"
                  style={{ display: "flex", flexDirection: "column", gap: "var(--gap-md)" }}
                >
                  <SubheaderText title="Assets" count={visibleAssets.length} />
                  <div role="grid" aria-label="Assets" style={gridStyle}>
                    {assetCards}
                  </div>
                </section>
              ) : null}
            </div>
          ) : (
            <Table
              size={TableSize.Medium}
              aria-label="Files"
              header={
                <TableHeaderRow size={TableSize.Medium} checkbox={selectAll}>
                  {nameHeader}
                  <TableHeaderCell>Type</TableHeaderCell>
                  <TableHeaderCell>Modified</TableHeaderCell>
                  <TableHeaderCell>Size</TableHeaderCell>
                </TableHeaderRow>
              }
            >
              {visibleFolders.map((folder) =>
                rowFor(
                  folder,
                  true,
                  "Folder",
                  "\u2013",
                  plural(itemCount(folder.id), "item"),
                  <Avatar
                    variant={AvatarVariant.Rounded}
                    size={AvatarSize.Size32}
                    icon={<FolderIcon />}
                    alt=""
                  />
                )
              )}
              {visibleAssets.map((asset) => {
                const info = KIND_INFO[asset.kind];
                return rowFor(
                  asset,
                  false,
                  info.label,
                  formatDay(asset.modified),
                  asset.size,
                  <Avatar
                    variant={AvatarVariant.Rounded}
                    size={AvatarSize.Size32}
                    color={info.color}
                    icon={info.icon}
                    alt=""
                  />
                );
              })}
            </Table>
          )}
          {!hasNothing && view === LibraryView.List && !hasItems ? (
            <p style={emptyStyle}>No results match your search or filter.</p>
          ) : null}
        </div>
      </div>

      {hasSelection ? (
        <div
          style={{
            position: "absolute",
            insetInline: 0,
            insetBlockEnd: "var(--padding-md)",
            display: "flex",
            justifyContent: "center",
            pointerEvents: "none",
          }}
        >
          <TableToolbar
            aria-label="Selection actions"
            style={{ pointerEvents: "auto" }}
            selectionLabel={`${selectedIds.length} selected`}
            clearSelectionLabel="Clear selection"
            onClearSelection={clearSelection}
            actions={
              inTrash
                ? [
                    {
                      label: "Restore",
                      icon: <RestartIcon />,
                      onClick: () => onRestore(selectedIds),
                    },
                  ]
                : [
                    {
                      label: "Download",
                      icon: <DownloadIcon />,
                      onClick: () => onDownload(selectedIds),
                    },
                    {
                      label: "Move to",
                      icon: <FolderMoveToIcon />,
                      onClick: () => onMove(selectedIds),
                    },
                    {
                      label: "Delete",
                      icon: <TrashCanIcon />,
                      color: ButtonColor.Error,
                      onClick: () => onDelete(selectedIds),
                    },
                  ]
            }
          >
            {inTrash ? null : (
              <Menu
                align="end"
                trigger={
                  <Button
                    variant={ButtonVariant.Text}
                    color={ButtonColor.Neutral}
                    size={ButtonSize.Medium}
                    iconButton
                    icon={<OverflowMenuHorizontalIcon />}
                    aria-label="More actions"
                  />
                }
              >
                <MenuItem
                  onClick={() => {
                    const first = selectedIds.find((id) => assetById(id));
                    if (first) onOpenAsset(first);
                  }}
                  disabled={!selectedIds.some((id) => assetById(id))}
                >
                  Show details
                </MenuItem>
                <MenuItem
                  onClick={() => {
                    const everyFavorite = selectedIds.every((id) => favorites.has(id));
                    for (const id of selectedIds)
                      onToggleFavorite(id, !everyFavorite);
                  }}
                >
                  {selectedIds.every((id) => favorites.has(id))
                    ? "Remove from favorites"
                    : "Add to favorites"}
                </MenuItem>
              </Menu>
            )}
          </TableToolbar>
        </div>
      ) : null}
    </div>
  );
};

const emptyStyle = {
  margin: 0,
  paddingBlock: "var(--padding-xl)",
  textAlign: "center",
  fontFamily: "var(--font-family)",
  fontSize: "var(--type-body-md-font-size)",
  lineHeight: "var(--type-body-md-line-height)",
  color: "var(--color-text-secondary)",
} as const;
