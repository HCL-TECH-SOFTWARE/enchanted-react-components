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

/** The screens of the Knowledge demo. Opening a space moves from the overview to its page view. */
export const KnowledgeScreen = {
  Spaces: "spaces",
  Page: "page",
} as const;

export type KnowledgeScreenType =
  (typeof KnowledgeScreen)[keyof typeof KnowledgeScreen];

/** The entries of the spaces sidebar. All spaces has the UI / UX design; the others filter that list. */
export const SpacesSection = {
  Recent: "recent",
  All: "all",
  Mine: "mine",
  Archive: "archive",
  Private: "private",
  Public: "public",
} as const;

export type SpacesSectionType =
  (typeof SpacesSection)[keyof typeof SpacesSection];
