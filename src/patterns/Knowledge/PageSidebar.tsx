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

import type { MouseEvent } from "react";
import AddIcon from "@hcl-software/enchanted-icons-react/carbon/es/add";
import DocumentIcon from "@hcl-software/enchanted-icons-react/carbon/es/document";
import OverflowMenuHorizontalIcon from "@hcl-software/enchanted-icons-react/carbon/es/overflow-menu--horizontal";
import PanelExpansionIcon from "@hcl-software/enchanted-icons-react/carbon/es/panel-expansion";
import SearchIcon from "@hcl-software/enchanted-icons-react/carbon/es/search";
import {
  Button,
  ButtonColor,
  ButtonSize,
  ButtonVariant,
} from "../../components/Button";
import { Autocomplete } from "../../components/Autocomplete";
import { Panel, PanelPlacement } from "../../components/Panel";
import {
  SidebarListItem,
  SidebarListItemCurrent,
  SidebarListItemLevel,
} from "../../components/SidebarListItem";
import { filterPages, pagePath } from "./data";
import type { KnowledgePage } from "./data";

interface PageSidebarProps {
  spaceName: string;
  pages: ReadonlyArray<KnowledgePage>;
  /** The page shown in the main view, which is marked as the current page. */
  currentId: string;
  query: string;
  onQueryChange: (query: string) => void;
  onOpenPage: (id: string) => void;
  onNewPage: () => void;
  onCollapse: () => void;
}

const LEVELS = [
  SidebarListItemLevel.One,
  SidebarListItemLevel.Two,
  SidebarListItemLevel.Three,
] as const;

/** The page tree of a space, with search and a "New page" action. */
export const PageSidebar = ({
  spaceName,
  pages,
  currentId,
  query,
  onQueryChange,
  onOpenPage,
  onNewPage,
  onCollapse,
}: PageSidebarProps) => {
  const visible = filterPages(pages, query);
  // Ancestors of the current page start open, so it is always visible. While searching, matches are shown open.
  const ancestors = new Set((pagePath(pages, currentId) ?? []).map((p) => p.id));
  const searching = query.trim().length > 0;
  const renderPage = (page: KnowledgePage, depth: number) => {
    const children = page.children ?? [];
    const level = LEVELS[Math.min(depth, LEVELS.length - 1)];
    return (
      <SidebarListItem
        key={`${page.id}-${searching}`}
        label={page.title}
        href="#"
        icon={<DocumentIcon />}
        level={level}
        current={
          page.id === currentId
            ? SidebarListItemCurrent.True
            : ancestors.has(page.id)
              ? SidebarListItemCurrent.Ancestor
              : SidebarListItemCurrent.False
        }
        showExpandButton={children.length > 0}
        defaultExpanded={searching || ancestors.has(page.id)}
        // The click bubbles from the link; the demo opens the page instead of following the "#" href.
        onClick={(event: MouseEvent<HTMLLIElement>) => {
          event.stopPropagation();
          event.preventDefault();
          onOpenPage(page.id);
        }}
      >
        {children.length > 0
          ? children.map((child) => renderPage(child, depth + 1))
          : undefined}
      </SidebarListItem>
    );
  };

  return (
    <Panel
      title={spaceName}
      placement={PanelPlacement.Start}
      resizable
      showClose={false}
      disablePadding
      showFooter
      footer={
        <Button
          variant={ButtonVariant.Text}
          size={ButtonSize.Medium}
          startIcon={<AddIcon />}
          onClick={onNewPage}
        >
          New page
        </Button>
      }
      style={{ flexShrink: 0 }}
      headerActions={
        <>
          <Button
            variant={ButtonVariant.Text}
            color={ButtonColor.Neutral}
            size={ButtonSize.Medium}
            iconButton
            icon={<OverflowMenuHorizontalIcon />}
            aria-label="Space actions"
          />
          <Button
            variant={ButtonVariant.Text}
            color={ButtonColor.Neutral}
            size={ButtonSize.Medium}
            iconButton
            icon={<PanelExpansionIcon />}
            aria-label="Collapse sidebar"
            onClick={onCollapse}
          />
        </>
      }
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "var(--gap-md)",
          padding: "var(--padding-md)",
        }}
      >
        <Autocomplete
          aria-label="Search pages"
          placeholder="Search"
          showLabel={false}
          showStartAdornment
          startAdornment={<SearchIcon />}
          value={query}
          onValueChange={onQueryChange}
          items={[]}
        />
        <nav aria-label={`${spaceName} pages`}>
          <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
            {visible.map((page) => renderPage(page, 0))}
          </ul>
        </nav>
      </div>
    </Panel>
  );
};
