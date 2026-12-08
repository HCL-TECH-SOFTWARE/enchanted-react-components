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

/**
 * Settings a `ToggleButtonGroup` hands to every `ToggleButton` inside it, so the buttons of one
 * group always share the same look. They win over the same props set on a single button.
 */
export interface ToggleButtonGroupContextValue {
  /** Size of every button in the group. */
  size: 'medium' | 'small';
  /** Compact version of every button in the group. */
  disablePadding: boolean;
  /** Light colors for every button in the group. */
  inverse: boolean;
}

/** `null` outside a `ToggleButtonGroup`, where a button uses its own props. */
export const ToggleButtonGroupContext = createContext<ToggleButtonGroupContextValue | null>(null);
