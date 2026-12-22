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
import type { MouseEvent } from "react";
import FolderIcon from "@hcl-software/enchanted-icons-react/carbon/es/folder";
import PanelExpansionIcon from "@hcl-software/enchanted-icons-react/carbon/es/panel-expansion";
import RecentlyViewedIcon from "@hcl-software/enchanted-icons-react/carbon/es/recently-viewed";
import StarIcon from "@hcl-software/enchanted-icons-react/carbon/es/star";
import TrashCanIcon from "@hcl-software/enchanted-icons-react/carbon/es/trash-can";
import { AlertDialog } from "../../components/AlertDialog";
import { Breadcrumb } from "../../components/Breadcrumb";
import { Breadcrumbs } from "../../components/Breadcrumbs";
import { Button, ButtonColor, ButtonSize, ButtonVariant } from "../../components/Button";
import { Dialog } from "../../components/Dialog";
import { Header, HeaderSurface } from "../../components/Header";
import { Select } from "../../components/Select";
import { TextField } from "../../components/TextField";
import { ToastProvider, ToastType, useToast } from "../../components/Toast";
import { DetailsPanel, DetailsTab } from "./DetailsPanel";
import type { DetailsTabType } from "./DetailsPanel";
import { DamSidebar } from "./DamSidebar";
import { LibraryScreen } from "./LibraryScreen";
import {
  DEFAULT_DETAILS_ASSET_ID,
  DEFAULT_FOLDER_ID,
  INITIAL_ASSETS,
  INITIAL_FOLDERS,
  INITIAL_SELECTION,
  ROOT_FOLDER_ID,
  folderPath,
  folderTreeIds,
} from "./data";
import type { Asset, Folder } from "./data";
import { DamSection } from "./navigation";
import type { DamSectionType } from "./navigation";

// Height of the Figma frames (1280 × 720), which have no design token.
const FRAME_HEIGHT = 720;
// How many assets the Recent section lists.
const RECENT_LIMIT = 12;

const PLACEHOLDER_TITLES: Partial<Record<DamSectionType, string>> = {
  [DamSection.Approvals]: "Approvals",
  [DamSection.Channels]: "Channels",
  [DamSection.Settings]: "Settings",
  [DamSection.Archive]: "Archive",
};

/** Props of the {@link DamApp}. */
export interface DamAppProps {
  /** The section to start on. */
  initialSection?: DamSectionType;
}

const plural = (count: number, noun: string) =>
  `${count} ${noun}${count === 1 ? "" : "s"}`;

/** The demo itself, inside the toast provider that its actions report to. */
const DamDemo = ({ initialSection = DamSection.Files }: DamAppProps) => {
  const toast = useToast();
  const idCounter = useRef(0);
  const uploadCounter = useRef(0);

  const [section, setSection] = useState<DamSectionType>(initialSection);
  const [collapsed, setCollapsed] = useState(false);
  const [folders, setFolders] = useState<ReadonlyArray<Folder>>(INITIAL_FOLDERS);
  const [assets, setAssets] = useState<ReadonlyArray<Asset>>(INITIAL_ASSETS);
  const [trashed, setTrashed] = useState<ReadonlySet<string>>(new Set());
  const [favorites, setFavorites] = useState<ReadonlySet<string>>(new Set());
  const [currentFolderId, setCurrentFolderId] = useState(DEFAULT_FOLDER_ID);
  const [selection, setSelection] = useState<ReadonlySet<string>>(
    new Set(INITIAL_SELECTION)
  );

  const [detailsOpen, setDetailsOpen] = useState(true);
  const [detailsId, setDetailsId] = useState(DEFAULT_DETAILS_ASSET_ID);
  const [detailsTab, setDetailsTab] = useState<DetailsTabType>(DetailsTab.Insights);

  const [deleteIds, setDeleteIds] = useState<ReadonlyArray<string> | null>(null);
  const [moveIds, setMoveIds] = useState<ReadonlyArray<string> | null>(null);
  const [moveTarget, setMoveTarget] = useState("");
  const [newFolderOpen, setNewFolderOpen] = useState(false);
  const [newFolderName, setNewFolderName] = useState("");

  // Everything under a deleted folder is hidden with it, and comes back when the folder is restored.
  const hiddenFolderIds = useMemo(() => {
    const hidden = new Set<string>();
    for (const folder of folders) {
      if (trashed.has(folder.id)) {
        for (const id of folderTreeIds(folders, folder.id)) hidden.add(id);
      }
    }
    return hidden;
  }, [folders, trashed]);

  const liveFolders = useMemo(
    () => folders.filter((folder) => !hiddenFolderIds.has(folder.id)),
    [folders, hiddenFolderIds]
  );
  const liveAssets = useMemo(
    () =>
      assets.filter(
        (asset) => !trashed.has(asset.id) && !hiddenFolderIds.has(asset.folderId)
      ),
    [assets, trashed, hiddenFolderIds]
  );

  const itemCount = (folderId: string) =>
    folders.filter((f) => f.parentId === folderId && !trashed.has(f.id)).length +
    assets.filter((a) => a.folderId === folderId && !trashed.has(a.id)).length;

  const currentFolder =
    liveFolders.find((folder) => folder.id === currentFolderId) ??
    liveFolders.find((folder) => folder.id === ROOT_FOLDER_ID);

  // What the library screen lists for each section.
  const scope = useMemo(() => {
    switch (section) {
      case DamSection.Recent:
        return {
          folders: [] as Folder[],
          assets: [...liveAssets]
            .sort((a, b) => b.modified.localeCompare(a.modified))
            .slice(0, RECENT_LIMIT),
        };
      case DamSection.Favorites:
        return {
          folders: liveFolders.filter(
            (folder) => favorites.has(folder.id) && folder.id !== ROOT_FOLDER_ID
          ),
          assets: liveAssets.filter((asset) => favorites.has(asset.id)),
        };
      case DamSection.Trash:
        return {
          folders: folders.filter(
            (folder) =>
              trashed.has(folder.id) &&
              !(folder.parentId && hiddenFolderIds.has(folder.parentId))
          ),
          assets: assets.filter(
            (asset) =>
              trashed.has(asset.id) && !hiddenFolderIds.has(asset.folderId)
          ),
        };
      default:
        return {
          folders: liveFolders.filter(
            (folder) => folder.parentId === currentFolder?.id
          ),
          assets: liveAssets.filter(
            (asset) => asset.folderId === currentFolder?.id
          ),
        };
    }
  }, [
    section,
    folders,
    assets,
    liveFolders,
    liveAssets,
    favorites,
    trashed,
    hiddenFolderIds,
    currentFolder?.id,
  ]);

  const detailsAsset = liveAssets.find((asset) => asset.id === detailsId);
  const detailsLocation = detailsAsset
    ? folderPath(folders, detailsAsset.folderId)
        .map((folder) => folder.name)
        .join(" / ")
    : "";

  const clearSelection = () => setSelection(new Set());

  const navigate = (next: DamSectionType) => {
    setSection(next);
    clearSelection();
  };
  const openFolder = (id: string) => {
    setSection(DamSection.Files);
    setCurrentFolderId(id);
    clearSelection();
  };
  const openAsset = (id: string) => {
    setDetailsId(id);
    setDetailsOpen(true);
  };
  const toggleDetails = () => {
    if (detailsOpen) {
      setDetailsOpen(false);
      return;
    }
    // Reopening shows the last asset, or the first one in view when that one is gone.
    const candidate = detailsAsset ?? scope.assets[0] ?? liveAssets[0];
    if (!candidate) return;
    setDetailsId(candidate.id);
    setDetailsOpen(true);
  };

  const toggleFavorite = (id: string, favorite: boolean) =>
    setFavorites((current) => {
      const next = new Set(current);
      if (favorite) next.add(id);
      else next.delete(id);
      return next;
    });

  const nameOf = (id: string) =>
    folders.find((folder) => folder.id === id)?.name ??
    assets.find((asset) => asset.id === id)?.name ??
    id;
  const describe = (ids: ReadonlyArray<string>) =>
    ids.length === 1 ? `"${nameOf(ids[0] ?? "")}"` : plural(ids.length, "item");

  const download = (ids: ReadonlyArray<string>) =>
    toast.add({
      type: ToastType.Info,
      message: `Downloading ${describe(ids)}. The demo does not save a file.`,
      timeout: 4000,
    });

  const restore = (ids: ReadonlyArray<string>) => {
    setTrashed((current) => {
      const next = new Set(current);
      for (const id of ids) next.delete(id);
      return next;
    });
    clearSelection();
    toast.add({
      type: ToastType.Success,
      message: `Restored ${describe(ids)}.`,
      timeout: 4000,
    });
  };

  const confirmDelete = () => {
    const ids = deleteIds ?? [];
    setTrashed((current) => new Set([...current, ...ids]));
    setDeleteIds(null);
    clearSelection();
    toast.add({
      type: ToastType.Success,
      message: `Moved ${describe(ids)} to Trash.`,
      actionLabel: "Undo",
      onAction: () => restore(ids),
      timeout: 6000,
    });
  };

  // Folders a selection can move into: not the selection itself, nor anything below it.
  const moveTargets = useMemo(() => {
    const blocked = new Set<string>();
    for (const id of moveIds ?? []) {
      if (folders.some((folder) => folder.id === id)) {
        for (const treeId of folderTreeIds(folders, id)) blocked.add(treeId);
      }
    }
    return liveFolders
      .filter((folder) => !blocked.has(folder.id))
      .map((folder) => ({
        value: folder.id,
        label: folderPath(folders, folder.id)
          .map((part) => part.name)
          .join(" / "),
      }));
  }, [moveIds, folders, liveFolders]);

  const openMove = (ids: ReadonlyArray<string>) => {
    setMoveIds(ids);
    setMoveTarget("");
  };
  const confirmMove = () => {
    const ids = new Set(moveIds ?? []);
    if (!moveTarget) return;
    setFolders((current) =>
      current.map((folder) =>
        ids.has(folder.id) ? { ...folder, parentId: moveTarget } : folder
      )
    );
    setAssets((current) =>
      current.map((asset) =>
        ids.has(asset.id) ? { ...asset, folderId: moveTarget } : asset
      )
    );
    toast.add({
      type: ToastType.Success,
      message: `Moved ${describe([...ids])} to "${nameOf(moveTarget)}".`,
      timeout: 4000,
    });
    setMoveIds(null);
    clearSelection();
  };

  const nextId = (prefix: string) => `${prefix}-new-${++idCounter.current}`;

  const createFolder = () => {
    const name = newFolderName.trim();
    if (!name || !currentFolder) return;
    setFolders((current) => [
      ...current,
      { id: nextId("folder"), name, parentId: currentFolder.id },
    ]);
    setNewFolderOpen(false);
    setNewFolderName("");
    toast.add({
      type: ToastType.Success,
      message: `Created folder "${name}".`,
      timeout: 4000,
    });
  };

  const upload = () => {
    if (!currentFolder) return;
    const name = `Upload ${++uploadCounter.current}.png`;
    setAssets((current) => [
      ...current,
      {
        id: nextId("asset"),
        name,
        kind: "image",
        folderId: currentFolder.id,
        modified: new Date().toISOString(),
        size: "0.8 MB",
        owner: "Alex Morgan",
      },
    ]);
    toast.add({
      type: ToastType.Success,
      message: `Uploaded "${name}". The demo adds a sample file.`,
      timeout: 4000,
    });
  };

  const goTo = (id: string) => (event: MouseEvent) => {
    event.preventDefault();
    openFolder(id);
  };

  const trail = currentFolder ? folderPath(folders, currentFolder.id) : [];
  const breadcrumbs =
    section === DamSection.Files && trail.length > 1 ? (
      <Breadcrumbs aria-label="Folder path">
        {trail.map((folder, index) =>
          index === trail.length - 1 ? (
            <Breadcrumb key={folder.id} current>
              {folder.name}
            </Breadcrumb>
          ) : (
            <Breadcrumb
              key={folder.id}
              href="#"
              showStartIcon={index === 0}
              startIcon={index === 0 ? <FolderIcon /> : undefined}
              linkProps={{ onClick: goTo(folder.id) }}
            >
              {folder.name}
            </Breadcrumb>
          )
        )}
      </Breadcrumbs>
    ) : undefined;

  const screenByLibrarySection = {
    [DamSection.Files]: {
      title: currentFolder?.name ?? "All files",
      icon: <FolderIcon />,
      empty: "This folder is empty. Use New to add a folder or a file.",
    },
    [DamSection.Recent]: {
      title: "Recent",
      icon: <RecentlyViewedIcon />,
      empty: "Nothing here yet.",
    },
    [DamSection.Favorites]: {
      title: "Favorites",
      icon: <StarIcon />,
      empty: "No favorites yet. Star a folder or an asset to find it here.",
    },
    [DamSection.Trash]: {
      title: "Trash",
      icon: <TrashCanIcon />,
      empty: "The trash is empty.",
    },
  } as const;
  const libraryScreen =
    section in screenByLibrarySection
      ? screenByLibrarySection[section as keyof typeof screenByLibrarySection]
      : null;
  const placeholderTitle = PLACEHOLDER_TITLES[section];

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
      ) : (
        <DamSidebar
          current={section}
          onNavigate={navigate}
          onCollapse={() => setCollapsed(true)}
        />
      )}

      <main
        style={{
          display: "flex",
          flexDirection: "column",
          flex: 1,
          minInlineSize: 0,
          minBlockSize: 0,
        }}
      >
        {libraryScreen ? (
          <LibraryScreen
            title={libraryScreen.title}
            icon={libraryScreen.icon}
            breadcrumbs={breadcrumbs}
            canCreate={section === DamSection.Files}
            inTrash={section === DamSection.Trash}
            emptyMessage={libraryScreen.empty}
            folders={scope.folders}
            assets={scope.assets}
            itemCount={itemCount}
            selection={selection}
            onSelectionChange={setSelection}
            favorites={favorites}
            detailsOpen={detailsOpen && Boolean(detailsAsset)}
            onToggleDetails={toggleDetails}
            onOpenFolder={openFolder}
            onOpenAsset={openAsset}
            onMove={openMove}
            onDelete={setDeleteIds}
            onRestore={restore}
            onDownload={download}
            onToggleFavorite={toggleFavorite}
            onNewFolder={() => setNewFolderOpen(true)}
            onUpload={upload}
          />
        ) : null}
        {placeholderTitle ? (
          <Header
            surface={HeaderSurface.Canvas}
            label={placeholderTitle}
            showIcon={false}
            showBackButton={false}
            showBreadcrumbs={false}
            showActions={false}
            showDescription
            description="No demo screen has been designed for this page yet."
          />
        ) : null}
      </main>

      {detailsOpen && detailsAsset ? (
        <DetailsPanel
          asset={detailsAsset}
          location={detailsLocation}
          tab={detailsTab}
          onTabChange={setDetailsTab}
          onClose={() => setDetailsOpen(false)}
        />
      ) : null}

      <AlertDialog
        open={deleteIds !== null}
        onOpenChange={(open) => {
          if (!open) setDeleteIds(null);
        }}
        title={`Move ${describe(deleteIds ?? [])} to Trash?`}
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
              Move to Trash
            </Button>
          </>
        }
      >
        You can restore {(deleteIds?.length ?? 0) === 1 ? "it" : "them"} from
        the Trash.
      </AlertDialog>

      <Dialog
        open={moveIds !== null}
        onOpenChange={(open) => {
          if (!open) setMoveIds(null);
        }}
        title={`Move ${describe(moveIds ?? [])}`}
        footer={
          <>
            <Button
              variant={ButtonVariant.Text}
              color={ButtonColor.Neutral}
              onClick={() => setMoveIds(null)}
            >
              Cancel
            </Button>
            <Button disabled={!moveTarget} onClick={confirmMove}>
              Move
            </Button>
          </>
        }
        showFooter
      >
        <Select
          label="Destination folder"
          placeholder="Choose a folder"
          options={moveTargets}
          value={moveTarget}
          onValueChange={(value) => setMoveTarget(value ?? "")}
        />
      </Dialog>

      <Dialog
        open={newFolderOpen}
        onOpenChange={(open) => {
          setNewFolderOpen(open);
          if (!open) setNewFolderName("");
        }}
        title="New folder"
        footer={
          <>
            <Button
              variant={ButtonVariant.Text}
              color={ButtonColor.Neutral}
              onClick={() => setNewFolderOpen(false)}
            >
              Cancel
            </Button>
            <Button disabled={!newFolderName.trim()} onClick={createFolder}>
              Create
            </Button>
          </>
        }
        showFooter
      >
        <TextField
          label="Folder name"
          placeholder="Untitled folder"
          value={newFolderName}
          onValueChange={setNewFolderName}
          onKeyDown={(event) => {
            if (event.key === "Enter") createFolder();
          }}
        />
      </Dialog>
    </div>
  );
};

/**
 * The DAM (digital asset management) demo: the sidebar, the file library with its folders, search, filter,
 * grid and table views, selection and bulk actions, and the details panel, wired together. Sample data only.
 */
export const DamApp = (props: DamAppProps) => (
  <ToastProvider>
    <DamDemo {...props} />
  </ToastProvider>
);
