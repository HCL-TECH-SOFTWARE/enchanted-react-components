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
import type { ReactNode } from "react";
import AddIcon from "@hcl-software/enchanted-icons-react/carbon/es/add";
import ChevronDownIcon from "@hcl-software/enchanted-icons-react/carbon/es/chevron--down";
import DownloadIcon from "@hcl-software/enchanted-icons-react/carbon/es/download";
import FolderMoveToIcon from "@hcl-software/enchanted-icons-react/carbon/es/folder--move-to";
import GridIcon from "@hcl-software/enchanted-icons-react/carbon/es/grid";
import InformationIcon from "@hcl-software/enchanted-icons-react/carbon/es/information";
import ListIcon from "@hcl-software/enchanted-icons-react/carbon/es/list";
import Network4Icon from "@hcl-software/enchanted-icons-react/carbon/es/network--4";
import OverflowMenuHorizontalIcon from "@hcl-software/enchanted-icons-react/carbon/es/overflow-menu--horizontal";
import OverflowMenuVerticalIcon from "@hcl-software/enchanted-icons-react/carbon/es/overflow-menu--vertical";
import SearchIcon from "@hcl-software/enchanted-icons-react/carbon/es/search";
import TrashCanIcon from "@hcl-software/enchanted-icons-react/carbon/es/trash-can";
import { Autocomplete } from "../../components/Autocomplete";
import {
  Avatar,
  AvatarSize,
  AvatarVariant,
} from "../../components/Avatar";
import { AvatarGroup } from "../../components/AvatarGroup";
import {
  Button,
  ButtonColor,
  ButtonSize,
  ButtonVariant,
} from "../../components/Button";
import { Card } from "../../components/Card";
import { Checkbox } from "../../components/Checkbox";
import { FilterButton } from "../../components/FilterButton";
import { Header, HeaderSurface } from "../../components/Header";
import { Link, LinkColor, LinkUnderline } from "../../components/Link";
import { ListItem } from "../../components/ListItem";
import { Menu, MenuItem } from "../../components/Menu";
import { Panel, PanelPlacement } from "../../components/Panel";
import { Tab } from "../../components/Tab";
import { Table, TableSize } from "../../components/Table";
import { TableCell, TableCellType } from "../../components/TableCell";
import {
  TableHeaderCell,
  TableHeaderCellSort,
} from "../../components/TableHeaderCell";
import type { TableHeaderCellSortType } from "../../components/TableHeaderCell";
import { TableHeaderRow } from "../../components/TableHeaderRow";
import { TableRow } from "../../components/TableRow";
import { TableToolbar } from "../../components/TableToolbar";
import { Tabs } from "../../components/Tabs";
import { Tag, TagEmphasis, TagType } from "../../components/Tag";
import { ToggleButton } from "../../components/ToggleButton";
import { ToggleButtonGroup } from "../../components/ToggleButtonGroup";
import { formatDate, personById } from "./data";
import type { Person, Space } from "./data";

// Layout values of the Figma frame with no design token: the width of the search field and the narrowest card.
const SEARCH_WIDTH = 240;
const CARD_MIN_WIDTH = 240;

/** The layouts of the list. */
export const SpacesView = {
  List: "list",
  Grid: "grid",
} as const;

export type SpacesViewType = (typeof SpacesView)[keyof typeof SpacesView];

/** The tabs of the details panel. */
export const SpaceTab = {
  Details: "details",
  Versions: "versions",
  Activity: "activity",
} as const;

export type SpaceTabType = (typeof SpaceTab)[keyof typeof SpaceTab];

/** The visibility filter of the toolbar. */
export const VisibilityFilter = {
  All: "all",
  Public: "public",
  Private: "private",
} as const;

export type VisibilityFilterType =
  (typeof VisibilityFilter)[keyof typeof VisibilityFilter];

const FILTER_OPTIONS = [
  { value: VisibilityFilter.All, label: "All visibilities" },
  { value: VisibilityFilter.Public, label: "Public" },
  { value: VisibilityFilter.Private, label: "Private" },
] as const;

/** The avatar of a person: the photo, or the initials when there is none. */
export const PersonAvatar = ({
  person,
  size = AvatarSize.Size32,
}: {
  person: Person;
  size?: (typeof AvatarSize)[keyof typeof AvatarSize];
}) => (
  <Avatar
    variant={AvatarVariant.Circular}
    size={size}
    src={person.photo}
    alt={person.name}
  >
    {person.initials}
  </Avatar>
);

const textStyle = (size: "sm" | "md", color: "primary" | "secondary") => ({
  margin: 0,
  fontFamily: "var(--font-family)",
  fontSize: `var(--type-body-${size}-font-size)`,
  lineHeight: `var(--type-body-${size}-line-height)`,
  color: `var(--color-text-${color})`,
});

const sectionTitleStyle = {
  margin: 0,
  fontFamily: "var(--font-family)",
  fontSize: "var(--type-label-md-font-size)",
  lineHeight: "var(--type-label-md-line-height)",
  fontWeight: "var(--type-label-md-font-weight)",
  color: "var(--color-text-primary)",
} as const;

const dividerStyle = {
  margin: 0,
  border: 0,
  blockSize: "var(--stroke-default)",
  background: "var(--color-border-secondary)",
} as const;

/** A small label above its value. */
const Field = ({ label, children }: { label: string; children: ReactNode }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: "var(--gap-xxxs)" }}>
    <p style={textStyle("sm", "secondary")}>{label}</p>
    <div style={textStyle("md", "primary")}>{children}</div>
  </div>
);

interface SpaceDetailsProps {
  space: Space;
  tab: SpaceTabType;
  onTabChange: (tab: SpaceTabType) => void;
  onClose: () => void;
  onManageAccess: () => void;
}

/** The details of the selected space, in a panel after the main view. */
const SpaceDetails = ({
  space,
  tab,
  onTabChange,
  onClose,
  onManageAccess,
}: SpaceDetailsProps) => {
  const owner = personById(space.ownerId);
  const modifiedBy = personById(space.modifiedBy);
  const access = space.accessIds.map(personById);
  // The Figma example lists seven people and "+8" more; the count comes from the data.
  const overflow = space.moreAccess;

  return (
    <Panel
      title={space.name}
      placement={PanelPlacement.End}
      showIcon
      icon={<Network4Icon />}
      showHeaderActions={false}
      disablePadding
      onClose={onClose}
      closeLabel="Close details"
      // The Figma panel sits on background/primary; the Panel has no surface property yet, so it is set here.
      style={{ background: "var(--color-background-primary)", flexShrink: 0 }}
    >
      <div
        style={{
          paddingInline: "var(--padding-lg)",
          borderBlockEnd: "var(--stroke-default) solid var(--color-border-secondary)",
        }}
      >
        <Tabs
          value={tab}
          onValueChange={(value) => onTabChange(value as SpaceTabType)}
          showDivider={false}
          aria-label="Space details"
        >
          <Tab value={SpaceTab.Details}>Details</Tab>
          <Tab value={SpaceTab.Versions}>Versions</Tab>
          <Tab value={SpaceTab.Activity}>Activity</Tab>
        </Tabs>
      </div>

      {tab === SpaceTab.Details ? (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "var(--gap-md)",
            padding: "var(--padding-lg)",
            paddingBlockStart: "var(--padding-md)",
          }}
        >
          <h3 style={sectionTitleStyle}>Details</h3>
          <Field label="Kind">Standalone</Field>
          <Field label="Owner">
            <span style={{ display: "inline-flex", alignItems: "center", gap: "var(--gap-sm)" }}>
              <PersonAvatar person={owner} size={AvatarSize.Size24} />
              {owner.name}
            </span>
          </Field>
          <Field label="Modified">
            {formatDate(space.modified)} by {modifiedBy.name}
          </Field>
          <Field label="Created">
            {formatDate(space.created)} by {owner.name}
          </Field>
          <hr style={dividerStyle} />
          <h3 style={sectionTitleStyle}>Who has access</h3>
          <AvatarGroup
            overflowLabel={overflow > 0 ? `+${overflow}` : undefined}
            showOverflow={overflow > 0}
            overflowAriaLabel={`${overflow} more people have access`}
          >
            {access.map((person) => (
              <PersonAvatar key={person.id} person={person} />
            ))}
          </AvatarGroup>
          <div>
            <Button
              variant={ButtonVariant.Outlined}
              color={ButtonColor.Neutral}
              size={ButtonSize.Medium}
              onClick={onManageAccess}
            >
              Manage access
            </Button>
          </div>
          <hr style={dividerStyle} />
          <h3 style={sectionTitleStyle}>Members</h3>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "var(--gap-md)",
              ...textStyle("md", "primary"),
            }}
          >
            <PersonAvatar person={personById("dave")} />
            <span style={{ flex: 1, minInlineSize: 0 }}>Dave Jones</span>
            <Tag type={TagType.Info} emphasis={TagEmphasis.Subtle}>
              Admin
            </Tag>
          </div>
        </div>
      ) : null}

      {tab === SpaceTab.Versions ? (
        <div style={{ padding: "var(--padding-md)" }}>
          {[
            { id: "v3", label: "Version 3 (current)", when: space.modified },
            { id: "v2", label: "Version 2", when: space.created },
          ].map((version, index, all) => (
            <ListItem
              key={version.id}
              label={version.label}
              showDescription
              description={`${modifiedBy.name} · ${formatDate(version.when)}`}
              showDivider={index < all.length - 1}
            />
          ))}
        </div>
      ) : null}

      {tab === SpaceTab.Activity ? (
        <div style={{ padding: "var(--padding-md)" }}>
          {[
            { id: "modified", label: "Modified", when: space.modified },
            { id: "created", label: "Created", when: space.created },
          ].map((event, index, all) => (
            <ListItem
              key={event.id}
              label={event.label}
              showDescription
              description={`${owner.name} · ${formatDate(event.when)}`}
              showDivider={index < all.length - 1}
            />
          ))}
        </div>
      ) : null}
    </Panel>
  );
};

export interface SpacesScreenProps {
  title: string;
  icon: ReactNode;
  spaces: ReadonlyArray<Space>;
  query: string;
  onQueryChange: (query: string) => void;
  visibility: VisibilityFilterType;
  onVisibilityChange: (visibility: VisibilityFilterType) => void;
  view: SpacesViewType;
  onViewChange: (view: SpacesViewType) => void;
  selection: ReadonlySet<string>;
  onSelectionChange: (selection: ReadonlySet<string>) => void;
  detailsOpen: boolean;
  onToggleDetails: () => void;
  detailsSpace: Space;
  detailsTab: SpaceTabType;
  onDetailsTabChange: (tab: SpaceTabType) => void;
  onOpenSpace: (id: string) => void;
  onShowDetails: (id: string) => void;
  onNewSpace: () => void;
  onDownload: (ids: ReadonlyArray<string>) => void;
  onMove: (ids: ReadonlyArray<string>) => void;
  onDelete: (ids: ReadonlyArray<string>) => void;
  onManageAccess: () => void;
}

/** The overview of the spaces: header, search and filter, the list or grid, bulk actions and the details panel. */
export const SpacesScreen = ({
  title,
  icon,
  spaces,
  query,
  onQueryChange,
  visibility,
  onVisibilityChange,
  view,
  onViewChange,
  selection,
  onSelectionChange,
  detailsOpen,
  onToggleDetails,
  detailsSpace,
  detailsTab,
  onDetailsTabChange,
  onOpenSpace,
  onShowDetails,
  onNewSpace,
  onDownload,
  onMove,
  onDelete,
  onManageAccess,
}: SpacesScreenProps) => {
  const [sort, setSort] = useState<TableHeaderCellSortType>(
    TableHeaderCellSort.Ascending
  );

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const list = spaces.filter(
      (space) =>
        (visibility === VisibilityFilter.All || space.visibility === visibility) &&
        space.name.toLowerCase().includes(needle)
    );
    const direction = sort === TableHeaderCellSort.Descending ? -1 : 1;
    return [...list].sort((a, b) => direction * a.name.localeCompare(b.name));
  }, [spaces, query, visibility, sort]);

  const selectedIds = visible.filter((s) => selection.has(s.id)).map((s) => s.id);
  const allSelected = visible.length > 0 && selectedIds.length === visible.length;
  const someSelected = selectedIds.length > 0 && !allSelected;

  const toggle = (id: string, checked: boolean) => {
    const next = new Set(selection);
    if (checked) next.add(id);
    else next.delete(id);
    onSelectionChange(next);
  };
  const toggleAll = (checked: boolean) => {
    const next = new Set(selection);
    for (const space of visible) {
      if (checked) next.add(space.id);
      else next.delete(space.id);
    }
    onSelectionChange(next);
  };
  const toggleSort = () =>
    setSort((current) =>
      current === TableHeaderCellSort.Ascending
        ? TableHeaderCellSort.Descending
        : TableHeaderCellSort.Ascending
    );

  const filterActive = visibility !== VisibilityFilter.All;

  const selectAll = (
    <Checkbox
      aria-label="Select all spaces"
      disablePadding
      checked={allSelected}
      indeterminate={someSelected}
      onCheckedChange={toggleAll}
    />
  );

  return (
    <>
      <div
        style={{
          position: "relative",
          display: "flex",
          flexDirection: "column",
          flex: 1,
          minInlineSize: 0,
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
          <Header
            surface={HeaderSurface.Canvas}
            label={title}
            icon={icon}
            showBackButton={false}
            showBreadcrumbs={false}
            showActions
            actions={
              <>
                <Button
                  variant={ButtonVariant.Outlined}
                  size={ButtonSize.Medium}
                  startIcon={<AddIcon />}
                  endIcon={<ChevronDownIcon />}
                  onClick={onNewSpace}
                >
                  New
                </Button>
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
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "var(--gap-md)",
              paddingBlockStart: "var(--padding-md)",
              paddingInline: "var(--padding-xl)",
              // Room for the floating bulk toolbar, so it never covers the last row.
              paddingBlockEnd: "calc(var(--padding-xl) * 3)",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "var(--gap-md)" }}>
                <Autocomplete
                  aria-label="Search spaces"
                  placeholder="Search spaces"
                  showLabel={false}
                  showStartAdornment
                  startAdornment={<SearchIcon />}
                  style={{ inlineSize: SEARCH_WIDTH }}
                  value={query}
                  onValueChange={onQueryChange}
                  items={spaces.map((space) => space.name)}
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
                  {FILTER_OPTIONS.map((option) => (
                    <MenuItem
                      key={option.value}
                      showIndicator
                      selected={option.value === visibility}
                      onClick={() => onVisibilityChange(option.value)}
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
                  if (picked === SpacesView.List || picked === SpacesView.Grid)
                    onViewChange(picked);
                }}
              >
                <ToggleButton value={SpacesView.List} icon={<ListIcon />} aria-label="List view" />
                <ToggleButton value={SpacesView.Grid} icon={<GridIcon />} aria-label="Grid view" />
              </ToggleButtonGroup>
            </div>

            {visible.length === 0 ? (
              <p
                style={{
                  ...textStyle("md", "secondary"),
                  paddingBlock: "var(--padding-xl)",
                  textAlign: "center",
                }}
              >
                No spaces match your search or filter.
              </p>
            ) : view === SpacesView.List ? (
              <Table
                size={TableSize.Medium}
                aria-label="Spaces"
                header={
                  <TableHeaderRow size={TableSize.Medium} checkbox={selectAll}>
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
                    <TableHeaderCell>Date modified</TableHeaderCell>
                    <TableHeaderCell>Owner</TableHeaderCell>
                  </TableHeaderRow>
                }
              >
                {visible.map((space) => {
                  const owner = personById(space.ownerId);
                  return (
                    <TableRow
                      key={space.id}
                      size={TableSize.Medium}
                      selected={selection.has(space.id)}
                      showCheckboxAtRest
                      onClick={() => onShowDetails(space.id)}
                      checkbox={
                        <Checkbox
                          aria-label={`Select ${space.name}`}
                          disablePadding
                          checked={selection.has(space.id)}
                          onCheckedChange={(checked) => toggle(space.id, checked)}
                        />
                      }
                    >
                      <TableCell type={TableCellType.Identifier}>
                        <Link
                          href="#"
                          color={LinkColor.Neutral}
                          underline={LinkUnderline.Hover}
                          onClick={(event) => {
                            event.preventDefault();
                            event.stopPropagation();
                            onOpenSpace(space.id);
                          }}
                        >
                          {space.name}
                        </Link>
                      </TableCell>
                      <TableCell>{formatDate(space.modified)}</TableCell>
                      <TableCell
                        type={TableCellType.Identifier}
                        avatar={<PersonAvatar person={owner} />}
                        overflowMenu={
                          <Menu
                            align="end"
                            trigger={
                              <Button
                                variant={ButtonVariant.Text}
                                color={ButtonColor.Neutral}
                                size={ButtonSize.Medium}
                                iconButton
                                icon={<OverflowMenuVerticalIcon />}
                                aria-label={`Actions for ${space.name}`}
                                onClick={(event) => event.stopPropagation()}
                              />
                            }
                          >
                            <MenuItem onClick={() => onOpenSpace(space.id)}>Open</MenuItem>
                            <MenuItem onClick={() => onShowDetails(space.id)}>
                              Show details
                            </MenuItem>
                            <MenuItem onClick={() => onDelete([space.id])}>Delete</MenuItem>
                          </Menu>
                        }
                      >
                        {owner.name}
                      </TableCell>
                    </TableRow>
                  );
                })}
              </Table>
            ) : (
              <div
                role="list"
                aria-label="Spaces"
                style={{
                  display: "grid",
                  gridTemplateColumns: `repeat(auto-fill, minmax(${CARD_MIN_WIDTH}px, 1fr))`,
                  gap: "var(--gap-lg)",
                }}
              >
                {visible.map((space) => (
                  <div role="listitem" key={space.id}>
                    <Card
                      title={space.name}
                      description={`${personById(space.ownerId).name} · ${formatDate(space.modified)}`}
                      icon={<Network4Icon />}
                      showCheckbox
                      selected={selection.has(space.id)}
                      onSelectedChange={(checked) => toggle(space.id, checked)}
                      headerActions={
                        <Button
                          variant={ButtonVariant.Text}
                          color={ButtonColor.Neutral}
                          size={ButtonSize.Medium}
                          onClick={() => onOpenSpace(space.id)}
                        >
                          Open
                        </Button>
                      }
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {selectedIds.length > 0 ? (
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
              onClearSelection={() => onSelectionChange(new Set())}
              actions={[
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
              ]}
            >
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
                    const first = selectedIds[0];
                    if (first) onShowDetails(first);
                  }}
                >
                  Show details
                </MenuItem>
              </Menu>
            </TableToolbar>
          </div>
        ) : null}
      </div>

      {detailsOpen ? (
        <SpaceDetails
          space={detailsSpace}
          tab={detailsTab}
          onTabChange={onDetailsTabChange}
          onClose={onToggleDetails}
          onManageAccess={onManageAccess}
        />
      ) : null}
    </>
  );
};
