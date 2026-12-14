// url=https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3--POC-?node-id=1338-465763
// source=src/components/Button/Button.tsx
// component=Button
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

import figma from 'figma';

const instance = figma.selectedInstance;

const label = instance.getString('label');
const showLabel = instance.getBoolean('showLabel');
const startIcon = instance.getInstanceSwap('startIcon');
const showStartIcon = instance.getBoolean('showStartIcon');
const showClose = instance.getBoolean('showClose');
const showDivider = instance.getBoolean('showDivider');
const disabled = instance.getEnum('disabled', { False: false, True: true });
const width = instance.getEnum('width', { consistentWidth: 'consistentWidth', contentBased: 'contentBased' });
const surface = instance.getEnum('surface', { canvas: 'canvas', primary: 'primary' });
// Not mapped, on purpose:
// - `selected` is the Tabs value matching the tab's `value`, not a prop of the tab.
// - `state` (default, hover, focus, active) is expressed with CSS states.
// The closeButton instance is part of the component, so it is not mapped on its own.

export default {
  example: figma.code`<TabDynamic
  value="tab"
  width="${width}"
  surface="${surface}"
  disabled={${disabled}}
  showClose={${showClose}}
  showDivider={${showDivider}}
  startIcon={${showStartIcon ? startIcon : undefined}}
>
  ${showLabel ? label : undefined}
</TabDynamic>`,
  imports: ['import { TabDynamic } from "@hcl-software/enchanted-react-components"'],
  id: 'tab-dynamic',
  metadata: { nestable: true },
};
