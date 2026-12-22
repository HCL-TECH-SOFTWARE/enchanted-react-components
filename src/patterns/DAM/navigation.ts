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

/** The sections of the DAM demo. Only Files and its folders have a UI / UX design; the others reuse that screen or show a placeholder. */
export const DamSection = {
  Recent: "recent",
  Files: "files",
  Approvals: "approvals",
  Channels: "channels",
  Favorites: "favorites",
  Settings: "settings",
  Archive: "archive",
  Trash: "trash",
} as const;

export type DamSectionType = (typeof DamSection)[keyof typeof DamSection];
