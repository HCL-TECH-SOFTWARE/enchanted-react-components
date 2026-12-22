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

import type { ReactNode } from "react";
import DocumentIcon from "@hcl-software/enchanted-icons-react/carbon/es/document";
import ImageIcon from "@hcl-software/enchanted-icons-react/carbon/es/image";
import VideoIcon from "@hcl-software/enchanted-icons-react/carbon/es/video";
import { AvatarColor } from "../../components/Avatar";
import type { AvatarColorType } from "../../components/Avatar";
import photo1 from "./assets/photo-1.jpg";
import photo2 from "./assets/photo-2.jpg";
import photo3 from "./assets/photo-3.jpg";
import photo4 from "./assets/photo-4.jpg";
import photo5 from "./assets/photo-5.jpg";

// Illustrative sample data for the DAM demo screens, not real files. The folders, the six assets of
// "Subfolder 2" and the three collections come from the Figma example; everything else is filled in so
// every folder, filter and action has something to work on. The photos are downscaled from the Figma
// preview images.

/** Kinds of asset. They drive the type filter, the preview icon and the preview color. */
export const AssetKind = {
  Image: "image",
  Document: "document",
  Video: "video",
} as const;

export type AssetKindType = (typeof AssetKind)[keyof typeof AssetKind];

/** Type choices of the filter. */
export const KindFilter = {
  All: "all",
  ...AssetKind,
} as const;

export type KindFilterType = (typeof KindFilter)[keyof typeof KindFilter];

interface KindInfo {
  label: string;
  plural: string;
  color: AvatarColorType;
  icon: ReactNode;
}

/** Label, color and icon of each kind. The image color and icon are the ones of the Figma placeholder preview. */
export const KIND_INFO: Record<AssetKindType, KindInfo> = {
  [AssetKind.Image]: {
    label: "Image",
    plural: "Images",
    color: AvatarColor.Purple,
    icon: <ImageIcon />,
  },
  [AssetKind.Document]: {
    label: "Document",
    plural: "Documents",
    color: AvatarColor.Blue,
    icon: <DocumentIcon />,
  },
  [AssetKind.Video]: {
    label: "Video",
    plural: "Videos",
    color: AvatarColor.Magenta,
    icon: <VideoIcon />,
  },
};

export interface Folder {
  id: string;
  name: string;
  /** `null` for the root, "All files". */
  parentId: string | null;
}

export interface Asset {
  id: string;
  name: string;
  kind: AssetKindType;
  folderId: string;
  /** ISO date; the screens format it in UTC so the demo reads the same everywhere. */
  modified: string;
  size: string;
  owner: string;
  /** Preview image. Assets without one show the content-type icon, as in Figma. */
  photo?: string;
}

export const ROOT_FOLDER_ID = "root";
/** The folder the Figma frame shows. */
export const DEFAULT_FOLDER_ID = "subfolder-2";
export const DEFAULT_DETAILS_ASSET_ID = "product-photo";
export const INITIAL_SELECTION: ReadonlyArray<string> = [
  "product-photo",
  "festival-rides",
];

export const INITIAL_FOLDERS: ReadonlyArray<Folder> = [
  { id: ROOT_FOLDER_ID, name: "All files", parentId: null },
  { id: "subfolder-1", name: "Subfolder 1", parentId: ROOT_FOLDER_ID },
  { id: "subfolder-2", name: "Subfolder 2", parentId: "subfolder-1" },
  { id: "backdrops", name: "Backdrops", parentId: "subfolder-2" },
  { id: "presentation", name: "Presentation", parentId: "subfolder-2" },
  { id: "marketing", name: "Marketing", parentId: "subfolder-2" },
  { id: "press-kit", name: "Press kit", parentId: "subfolder-1" },
  { id: "campaigns", name: "Campaigns", parentId: ROOT_FOLDER_ID },
];

const PHOTOS = [photo1, photo2, photo3, photo4, photo5];

const asset = (
  id: string,
  name: string,
  kind: AssetKindType,
  folderId: string,
  modified: string,
  size: string,
  photo?: string
): Asset => ({
  id,
  name,
  kind,
  folderId,
  modified,
  size,
  owner: "Alex Morgan",
  photo,
});

// The 30 items of the "Backdrops" collection: a generated series that cycles through the sample photos.
const BACKDROPS = Array.from({ length: 30 }, (_, index) => {
  const number = String(index + 1).padStart(2, "0");
  return asset(
    `backdrop-${number}`,
    `Backdrop ${number}.jpg`,
    AssetKind.Image,
    "backdrops",
    `2023-04-${String((index % 28) + 1).padStart(2, "0")}T09:00:00Z`,
    `${(1.2 + (index % 7) * 0.3).toFixed(1)} MB`,
    PHOTOS[index % PHOTOS.length]
  );
});

export const INITIAL_ASSETS: ReadonlyArray<Asset> = [
  // The six assets of "Subfolder 2" in the Figma example. The first has no preview image.
  asset(
    "product-photo",
    "Product photo.jpg",
    AssetKind.Image,
    "subfolder-2",
    "2023-04-11T09:00:00Z",
    "2.4 MB"
  ),
  asset(
    "beach-holiday",
    "Beach holiday.jpg",
    AssetKind.Image,
    "subfolder-2",
    "2023-04-10T14:30:00Z",
    "1.8 MB",
    photo1
  ),
  asset(
    "reception-lobby",
    "Reception lobby.jpg",
    AssetKind.Image,
    "subfolder-2",
    "2023-04-09T11:15:00Z",
    "2.1 MB",
    photo2
  ),
  asset(
    "cloud-study",
    "Cloud study.jpg",
    AssetKind.Image,
    "subfolder-2",
    "2023-04-08T16:45:00Z",
    "1.2 MB",
    photo3
  ),
  asset(
    "festival-rides",
    "Festival rides.jpg",
    AssetKind.Image,
    "subfolder-2",
    "2023-04-07T10:05:00Z",
    "3.0 MB",
    photo4
  ),
  asset(
    "office-review",
    "Office review.jpg",
    AssetKind.Image,
    "subfolder-2",
    "2023-04-06T08:20:00Z",
    "1.9 MB",
    photo5
  ),
  ...BACKDROPS,
  asset("q1-review", "Q1 review.pptx", AssetKind.Document, "presentation", "2023-03-30T13:00:00Z", "6.4 MB"),
  asset("roadmap-deck", "Roadmap deck.pptx", AssetKind.Document, "presentation", "2023-03-28T09:40:00Z", "4.8 MB"),
  asset("pitch-notes", "Pitch notes.docx", AssetKind.Document, "presentation", "2023-03-21T15:10:00Z", "0.3 MB"),
  asset("speaker-brief", "Speaker brief.pdf", AssetKind.Document, "presentation", "2023-03-19T12:00:00Z", "0.9 MB"),
  asset("closing-slides", "Closing slides.pptx", AssetKind.Document, "presentation", "2023-03-15T17:25:00Z", "3.7 MB"),
  asset("launch-teaser", "Launch teaser.mp4", AssetKind.Video, "marketing", "2023-04-02T10:30:00Z", "48 MB", photo4),
  asset("campaign-banner", "Campaign banner.png", AssetKind.Image, "marketing", "2023-04-01T08:00:00Z", "1.1 MB", photo1),
  asset("press-release", "Press release.docx", AssetKind.Document, "press-kit", "2023-02-14T09:00:00Z", "0.2 MB"),
  asset("press-logo", "Press logo.png", AssetKind.Image, "press-kit", "2023-02-14T09:10:00Z", "0.4 MB", photo2),
  asset("spring-promo", "Spring promo.mp4", AssetKind.Video, "campaigns", "2023-03-05T11:00:00Z", "72 MB", photo3),
  asset("summer-moodboard", "Summer moodboard.jpg", AssetKind.Image, "campaigns", "2023-03-04T14:00:00Z", "2.6 MB", photo5),
  asset("campaign-plan", "Campaign plan.docx", AssetKind.Document, "campaigns", "2023-03-01T09:30:00Z", "0.5 MB"),
  asset("brand-guidelines", "Brand guidelines.pdf", AssetKind.Document, ROOT_FOLDER_ID, "2023-01-20T10:00:00Z", "12 MB"),
  asset("asset-policy", "Asset policy.docx", AssetKind.Document, ROOT_FOLDER_ID, "2023-01-12T10:00:00Z", "0.1 MB"),
  asset("readme-notes", "Readme notes.docx", AssetKind.Document, "subfolder-1", "2023-01-05T10:00:00Z", "0.1 MB"),
];

/** A row of the Insights tab: where the asset is used. Sample data, the same for every asset. */
export interface InsightItem {
  id: string;
  name: string;
  path: string;
  /** The path shown in the tooltip, which is longer than the row can show. */
  fullPath: string;
  added: string;
  kind: "content" | "template";
}

export const INSIGHTS: ReadonlyArray<InsightItem> = [
  {
    id: "business-main-content",
    name: "Business-Main-Content",
    path: "Studio Content / Web Content",
    fullPath: "Studio Content / Web Content",
    added: "Apr 11, 2023, 9:00 AM",
    kind: "content",
  },
  {
    id: "content-manager-blog",
    name: "Content-Manager-Blog",
    path: "Studio Content / Web Content",
    fullPath: "Studio Content / Web Content",
    added: "Apr 11, 2023, 9:00 AM",
    kind: "content",
  },
  {
    id: "spring-campaign-landing",
    name: "Spring-Campaign-Landing",
    path: "Studio Content / Web Content / Campaigns",
    fullPath: "Studio Content / Web Content / Campaigns",
    added: "Apr 11, 2023, 9:00 AM",
    kind: "content",
  },
  {
    id: "page-template",
    name: "Manager-Application-Page-Template",
    path: "Studio Content / … / Web Studio / Business",
    fullPath:
      "Studio Content / Authoring Templates / Web Studio / Articles Templates / Article / Author / Business",
    added: "Apr 11, 2023, 9:00 AM",
    kind: "template",
  },
  {
    id: "page-templates",
    name: "Manager-Application-Page-Application-Web Resources-Templates",
    path: "Studio Content / … / Business Sub Content / Content",
    fullPath:
      "Studio Content / Authoring Templates / Web Studio / Articles Templates / Article / Author / Business Contents / Business Sub Content / Content",
    added: "Apr 11, 2023, 9:00 AM",
    kind: "template",
  },
];

/** Formats an ISO date as "Apr 11, 2023, 9:00 AM" in UTC. */
export const formatDate = (iso: string): string =>
  new Date(iso).toLocaleString("en-US", {
    timeZone: "UTC",
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });

/** Formats an ISO date as "Apr 11, 2023" in UTC. */
export const formatDay = (iso: string): string =>
  new Date(iso).toLocaleDateString("en-US", {
    timeZone: "UTC",
    month: "short",
    day: "numeric",
    year: "numeric",
  });

/** The ids of a folder and of every folder below it. */
export const folderTreeIds = (
  folders: ReadonlyArray<Folder>,
  id: string
): Set<string> => {
  const ids = new Set([id]);
  let grew = true;
  while (grew) {
    grew = false;
    for (const folder of folders) {
      if (folder.parentId && ids.has(folder.parentId) && !ids.has(folder.id)) {
        ids.add(folder.id);
        grew = true;
      }
    }
  }
  return ids;
};

/** The folders from the root down to this folder. */
export const folderPath = (
  folders: ReadonlyArray<Folder>,
  id: string
): Folder[] => {
  const path: Folder[] = [];
  let current = folders.find((folder) => folder.id === id);
  while (current) {
    path.unshift(current);
    const parentId: string | null = current.parentId;
    current = parentId
      ? folders.find((folder) => folder.id === parentId)
      : undefined;
  }
  return path;
};
