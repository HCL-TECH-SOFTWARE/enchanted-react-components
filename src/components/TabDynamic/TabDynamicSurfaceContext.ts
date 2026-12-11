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

import { createContext } from 'react';

/** Background a tab sits on. Maps to the Figma `surface` property of TabDynamic and TabsDynamic. */
export const TabDynamicSurface = {
  /** Tabs on the canvas background: the selected tab is `background/primary`. */
  Canvas: 'canvas',
  /** Tabs on the primary background: the selected tab is tinted with the selected color. */
  Primary: 'primary',
} as const;

/** Union of the {@link TabDynamicSurface} values. */
export type TabDynamicSurfaceType = (typeof TabDynamicSurface)[keyof typeof TabDynamicSurface];

/**
 * Carries the `surface` of a {@link TabsDynamic} strip to its {@link TabDynamic} tabs, so it is set
 * once for the strip. It is internal: consumers set `surface` on the strip or on a single tab.
 */
export const TabDynamicSurfaceContext = createContext<TabDynamicSurfaceType | undefined>(undefined);
