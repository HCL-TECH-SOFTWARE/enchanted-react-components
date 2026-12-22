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

import { useMemo, useRef, useState } from "react";
import Network4Icon from "@hcl-software/enchanted-icons-react/carbon/es/network--4";
import PanelExpansionIcon from "@hcl-software/enchanted-icons-react/carbon/es/panel-expansion";
import {
  Button,
  ButtonColor,
  ButtonSize,
  ButtonVariant,
} from "../../components/Button";
import { AlertDialog } from "../../components/AlertDialog";
import { ToastProvider, ToastType, useToast } from "../../components/Toast";
import {
  DEFAULT_PAGE_ID,
  DEFAULT_SPACE_ID,
  INITIAL_SELECTION,
  INITIAL_SPACES,
  PAGE_TREE,
  Visibility,
} from "./data";
import { KnowledgeScreen, SpacesSection } from "./navigation";
import type { KnowledgeScreenType, SpacesSectionType } from "./navigation";
import { PageScreen } from "./PageScreen";
import { PageSidebar } from "./PageSidebar";
import {
  SpaceTab,
  SpacesScreen,
  SpacesView,
  VisibilityFilter,
} from "./SpacesScreen";
import type {
  SpaceTabType,
  SpacesViewType,
  VisibilityFilterType,
} from "./SpacesScreen";
import { SpacesSidebar } from "./SpacesSidebar";

// Height of the Figma frames (1280 × 720), which have no design token.
const FRAME_HEIGHT = 720;
// How many spaces the Recent section lists.
const RECENT_LIMIT = 5;

const SECTION_TITLES: Record<SpacesSectionType, string> = {
  [SpacesSection.Recent]: "Recent",
  [SpacesSection.All]: "All spaces",
  [SpacesSection.Mine]: "My spaces",
  [SpacesSection.Archive]: "Archive",
  [SpacesSection.Private]: "Private",
  [SpacesSection.Public]: "Public",
};

/** Props of the {@link KnowledgeApp}. */
export interface KnowledgeAppProps {
  /** The screen to start on. */
  initialScreen?: KnowledgeScreenType;
  /** The page the page view shows when it is the first screen. */
  initialPageId?: string;
}

const plural = (count: number, noun: string) =>
  `${count} ${noun}${count === 1 ? "" : "s"}`;

/** The demo itself, inside the toast provider that its actions report to. */
const KnowledgeDemo = ({
  initialScreen = KnowledgeScreen.Spaces,
  initialPageId = DEFAULT_PAGE_ID,
}: KnowledgeAppProps) => {
  const toast = useToast();
  const [screen, setScreen] = useState<KnowledgeScreenType>(initialScreen);
  const [section, setSection] = useState<SpacesSectionType>(SpacesSection.All);
  const [collapsed, setCollapsed] = useState(false);
  const [spaces, setSpaces] = useState(INITIAL_SPACES);
  const [query, setQuery] = useState("");
  const [visibility, setVisibility] = useState<VisibilityFilterType>(VisibilityFilter.All);
  const [view, setView] = useState<SpacesViewType>(SpacesView.List);
  const [selection, setSelection] = useState<ReadonlySet<string>>(new Set(INITIAL_SELECTION));
  const [detailsOpen, setDetailsOpen] = useState(true);
  const [detailsId, setDetailsId] = useState(DEFAULT_SPACE_ID);
  const [detailsTab, setDetailsTab] = useState<SpaceTabType>(SpaceTab.Details);
  const [deleteIds, setDeleteIds] = useState<ReadonlyArray<string> | null>(null);

  const [openSpaceId, setOpenSpaceId] = useState(DEFAULT_SPACE_ID);
  const [pageId, setPageId] = useState(initialPageId);
  const [pageQuery, setPageQuery] = useState("");
  const newPageCounter = useRef(0);

  const scoped = useMemo(() => {
    switch (section) {
      case SpacesSection.Recent:
        return [...spaces]
          .filter((space) => !space.archived)
          .sort((a, b) => b.modified.localeCompare(a.modified))
          .slice(0, RECENT_LIMIT);
      case SpacesSection.Mine:
        return spaces.filter((space) => space.mine && !space.archived);
      case SpacesSection.Archive:
        return spaces.filter((space) => space.archived);
      case SpacesSection.Private:
        return spaces.filter((space) => space.visibility === Visibility.Private && !space.archived);
      case SpacesSection.Public:
        return spaces.filter((space) => space.visibility === Visibility.Public && !space.archived);
      default:
        return spaces.filter((space) => !space.archived);
    }
  }, [spaces, section]);

  const detailsSpace =
    spaces.find((space) => space.id === detailsId) ?? spaces[0]!;
  const openSpace = spaces.find((space) => space.id === openSpaceId) ?? spaces[0]!;
  const nameOf = (id: string) => spaces.find((space) => space.id === id)?.name ?? id;
  const describe = (ids: ReadonlyArray<string>) =>
    ids.length === 1 ? `"${nameOf(ids[0] ?? "")}"` : plural(ids.length, "space");

  const notify = (message: string) =>
    toast.add({ type: ToastType.Info, message, timeout: 4000 });

  const confirmDelete = () => {
    const ids = deleteIds ?? [];
    setSpaces((current) => current.filter((space) => !ids.includes(space.id)));
    setSelection((current) => new Set([...current].filter((id) => !ids.includes(id))));
    toast.add({ type: ToastType.Success, message: `Deleted ${describe(ids)}.`, timeout: 4000 });
    setDeleteIds(null);
  };

  const openPageView = (id: string) => {
    setOpenSpaceId(id);
    setPageId(DEFAULT_PAGE_ID);
    setPageQuery("");
    setScreen(KnowledgeScreen.Page);
  };

  const showDetails = (id: string) => {
    setDetailsId(id);
    setDetailsOpen(true);
  };

  const onPage = screen === KnowledgeScreen.Page;

  return (
    <div
      style={{
        display: "flex",
        blockSize: FRAME_HEIGHT,
        fontFamily: "var(--font-family)",
        background: "var(--color-background-canvas)",
        border: "var(--stroke-default) solid var(--color-border-tertiary)",
        borderRadius: "var(--corner-radius-lg)",
        overflow: "hidden",
      }}
    >
      {collapsed ? (
        // Figma has no collapsed sidebar, so this is only the way back to the full one.
        <div style={{ padding: "var(--padding-lg)" }}>
          <Button
            variant={ButtonVariant.Text}
            color={ButtonColor.Neutral}
            size={ButtonSize.Medium}
            iconButton
            icon={<PanelExpansionIcon />}
            aria-label="Expand sidebar"
            onClick={() => setCollapsed(false)}
          />
        </div>
      ) : onPage ? (
        <PageSidebar
          spaceName={openSpace.name}
          pages={PAGE_TREE}
          currentId={pageId}
          query={pageQuery}
          onQueryChange={setPageQuery}
          onOpenPage={setPageId}
          onNewPage={() => {
            newPageCounter.current += 1;
            notify("The demo does not create pages.");
          }}
          onCollapse={() => setCollapsed(true)}
        />
      ) : (
        <SpacesSidebar
          current={section}
          onNavigate={(next) => {
            setSection(next);
            setSelection(new Set());
          }}
          onCollapse={() => setCollapsed(true)}
        />
      )}

      <main style={{ display: "flex", flex: 1, minInlineSize: 0, minBlockSize: 0 }}>
        {onPage ? (
          <PageScreen
            spaceName={openSpace.name}
            pages={PAGE_TREE}
            pageId={pageId}
            onOpenPage={setPageId}
            onOpenSpaces={() => setScreen(KnowledgeScreen.Spaces)}
            onAction={notify}
          />
        ) : (
          <SpacesScreen
            title={SECTION_TITLES[section]}
            icon={<Network4Icon />}
            spaces={scoped}
            query={query}
            onQueryChange={setQuery}
            visibility={visibility}
            onVisibilityChange={setVisibility}
            view={view}
            onViewChange={setView}
            selection={selection}
            onSelectionChange={setSelection}
            detailsOpen={detailsOpen}
            onToggleDetails={() => setDetailsOpen((open) => !open)}
            detailsSpace={detailsSpace}
            detailsTab={detailsTab}
            onDetailsTabChange={setDetailsTab}
            onOpenSpace={openPageView}
            onShowDetails={showDetails}
            onNewSpace={() => notify("The demo does not create spaces.")}
            onDownload={(ids) => notify(`Downloading ${describe(ids)}. The demo does not save a file.`)}
            onMove={(ids) => notify(`The demo does not move ${describe(ids)}.`)}
            onDelete={setDeleteIds}
            onManageAccess={() => notify("The demo does not manage access.")}
          />
        )}
      </main>

      <AlertDialog
        open={deleteIds !== null}
        onOpenChange={(open) => {
          if (!open) setDeleteIds(null);
        }}
        title={`Delete ${describe(deleteIds ?? [])}?`}
        footer={
          <>
            <Button
              variant={ButtonVariant.Text}
              color={ButtonColor.Neutral}
              onClick={() => setDeleteIds(null)}
            >
              Cancel
            </Button>
            <Button color={ButtonColor.Error} onClick={confirmDelete}>
              Delete
            </Button>
          </>
        }
      >
        The demo removes it from the list until the story is reloaded.
      </AlertDialog>
    </div>
  );
};

/**
 * The Knowledge demo: the spaces overview and the page view, wired together. Sample data only.
 */
export const KnowledgeApp = (props: KnowledgeAppProps) => (
  <ToastProvider>
    <KnowledgeDemo {...props} />
  </ToastProvider>
);
