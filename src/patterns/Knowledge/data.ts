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

import person1 from "./assets/person-1.jpg";
import person2 from "./assets/person-2.jpg";
import person3 from "./assets/person-3.jpg";
import person4 from "./assets/person-4.jpg";
import person5 from "./assets/person-5.jpg";

// Illustrative sample data for the Knowledge demo screens, not real spaces, people or pages. The rows,
// the details of "Test space name" and the "Guidelines" page come from the Figma examples; everything else
// is filled in so every filter, sidebar entry and tree item has something to show. The photos are
// downscaled from the Figma preview images.

export interface Person {
  id: string;
  name: string;
  initials: string;
  /** A photo. People without one show their initials. */
  photo?: string;
}

export const PEOPLE: ReadonlyArray<Person> = [
  { id: "jordan", name: "Jordan Smith", initials: "JS", photo: person1 },
  { id: "priya", name: "Priya Patel", initials: "PP", photo: person2 },
  { id: "james", name: "James Carter", initials: "JC", photo: person3 },
  { id: "alex", name: "Alex Chen", initials: "AC", photo: person4 },
  { id: "sam", name: "Sam Rivera", initials: "SR", photo: person5 },
  { id: "dave", name: "Dave Jones", initials: "DJ" },
  { id: "anthony", name: "Anthony Jones", initials: "AJ" },
];

export const personById = (id: string): Person =>
  PEOPLE.find((person) => person.id === id) ?? PEOPLE[0]!;

export const Visibility = {
  Public: "public",
  Private: "private",
} as const;

export type VisibilityType = (typeof Visibility)[keyof typeof Visibility];

export interface Space {
  id: string;
  name: string;
  ownerId: string;
  /** ISO timestamp (UTC). */
  modified: string;
  created: string;
  modifiedBy: string;
  visibility: VisibilityType;
  archived: boolean;
  /** Spaces the signed-in demo user owns. */
  mine: boolean;
  /** People with access, in the order the avatar group shows them. */
  accessIds: ReadonlyArray<string>;
  /** People beyond `accessIds`, shown as "+N" after the avatars. */
  moreAccess: number;
}

export const INITIAL_SPACES: ReadonlyArray<Space> = [
  {
    id: "analytics",
    name: "Analytics & Reports",
    ownerId: "jordan",
    modified: "2026-03-03T22:21:00Z",
    created: "2025-11-04T09:00:00Z",
    modifiedBy: "jordan",
    visibility: Visibility.Public,
    archived: false,
    mine: false,
    accessIds: ["jordan", "priya", "james"],
    moreAccess: 0,
  },
  {
    id: "strategy",
    name: "Annual Strategy Folder",
    ownerId: "priya",
    modified: "2026-03-01T16:13:00Z",
    created: "2025-12-12T10:30:00Z",
    modifiedBy: "priya",
    visibility: Visibility.Private,
    archived: false,
    mine: false,
    accessIds: ["priya", "alex"],
    moreAccess: 0,
  },
  {
    id: "vendors",
    name: "Vendors & Partners",
    ownerId: "james",
    modified: "2026-03-11T09:12:00Z",
    created: "2025-10-20T14:00:00Z",
    modifiedBy: "james",
    visibility: Visibility.Public,
    archived: false,
    mine: false,
    accessIds: ["james", "jordan", "sam"],
    moreAccess: 0,
  },
  {
    id: "test-space",
    name: "Test space name",
    ownerId: "alex",
    modified: "2026-02-02T13:14:00Z",
    created: "2026-01-12T09:30:00Z",
    modifiedBy: "alex",
    visibility: Visibility.Public,
    archived: false,
    mine: true,
    accessIds: ["jordan", "priya", "james", "alex", "sam", "dave", "anthony"],
    moreAccess: 8,
  },
  {
    id: "workshop",
    name: "Office workshop video.mp4",
    ownerId: "jordan",
    modified: "2026-02-20T09:36:00Z",
    created: "2026-02-20T09:30:00Z",
    modifiedBy: "jordan",
    visibility: Visibility.Public,
    archived: false,
    mine: false,
    accessIds: ["jordan"],
    moreAccess: 0,
  },
  {
    id: "handbook",
    name: "Engineering handbook",
    ownerId: "alex",
    modified: "2026-01-18T11:05:00Z",
    created: "2025-09-02T08:15:00Z",
    modifiedBy: "sam",
    visibility: Visibility.Private,
    archived: false,
    mine: true,
    accessIds: ["alex", "sam"],
    moreAccess: 0,
  },
  {
    id: "legacy",
    name: "2024 Product launch",
    ownerId: "priya",
    modified: "2025-06-30T15:40:00Z",
    created: "2024-02-05T10:00:00Z",
    modifiedBy: "priya",
    visibility: Visibility.Public,
    archived: true,
    mine: false,
    accessIds: ["priya", "james"],
    moreAccess: 0,
  },
];

/** The space the details panel shows first: the selected row of the Figma frame. */
export const DEFAULT_SPACE_ID = "test-space";

/** Rows that start selected, as in the Figma frame. */
export const INITIAL_SELECTION: ReadonlyArray<string> = [DEFAULT_SPACE_ID];

const dateFormat = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  hour: "numeric",
  minute: "2-digit",
  timeZone: "UTC",
});

/** "Mar 3, 10:21 PM" in UTC, so the demo reads the same everywhere. */
export const formatDate = (iso: string) => dateFormat.format(new Date(iso));

/** A page of a space. Only the "Guidelines" page has a UI / UX design; the others show a placeholder. */
export interface KnowledgePage {
  id: string;
  title: string;
  children?: ReadonlyArray<KnowledgePage>;
}

export const PAGE_TREE: ReadonlyArray<KnowledgePage> = [
  {
    id: "getting-started",
    title: "Getting Started",
    children: [
      { id: "onboarding-hub", title: "Onboarding Hub" },
      { id: "new-hire", title: "New Hire Onboarding" },
      { id: "intern", title: "Intern Onboarding" },
      { id: "faqs", title: "FAQs" },
      { id: "guidelines", title: "Guidelines: Office, WFH & Remote" },
    ],
  },
  { id: "people-hr", title: "People & HR", children: [] },
  { id: "work-processes", title: "Work & Processes", children: [] },
  { id: "people-hr-2", title: "People & HR", children: [] },
  { id: "design-engineering", title: "Design & Engineering", children: [] },
  { id: "planning", title: "Planning & Collaboration", children: [] },
  { id: "knowledge-resources", title: "Knowledge & Resources", children: [] },
  { id: "news-ideas", title: "News & Ideas", children: [] },
  { id: "culture", title: "Culture & Community", children: [] },
];

export const DEFAULT_PAGE_ID = "guidelines";

/** The page with this id and the ids of its ancestors, from the root down. */
export const pagePath = (
  pages: ReadonlyArray<KnowledgePage>,
  id: string,
  trail: ReadonlyArray<KnowledgePage> = []
): ReadonlyArray<KnowledgePage> | null => {
  for (const page of pages) {
    const here = [...trail, page];
    if (page.id === id) return here;
    const inside = pagePath(page.children ?? [], id, here);
    if (inside) return inside;
  }
  return null;
};

/** Pages whose title matches the query, or that have a matching descendant, with their matching children. */
export const filterPages = (
  pages: ReadonlyArray<KnowledgePage>,
  query: string
): ReadonlyArray<KnowledgePage> => {
  const needle = query.trim().toLowerCase();
  if (!needle) return pages;
  return pages.flatMap((page) => {
    const children = filterPages(page.children ?? [], needle);
    if (page.title.toLowerCase().includes(needle) || children.length > 0) {
      return [{ ...page, children }];
    }
    return [];
  });
};
