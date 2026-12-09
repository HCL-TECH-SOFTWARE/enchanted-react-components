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
const showBadge = instance.getBoolean('showBadge');
const showTooltip = instance.getBoolean('showTooltip');
const disabled = instance.getEnum('disabled', { False: false, True: true });
// Not mapped, on purpose:
// - `orientation` is set once on Tabs, so the tab reads it from there.
// - `selected` is the Tabs `value` matching the tab's `value`, not a prop of the tab.
// - `state` (default, hover, focus, active) is expressed with CSS states.
// The Badge instance is shown as a `badge` prop, with its text read from the nested instance.
const badgeInstance = instance.findInstance('Badge');
const badgeText = badgeInstance.type === 'INSTANCE' ? badgeInstance.getString('text') : '1';

export default {
  example: figma.code`<Tab
  value="tab"
  disabled={${disabled}}
  showTooltip={${showTooltip}}
  startIcon={${showStartIcon ? startIcon : undefined}}
  badge={${showBadge ? figma.code`<Badge background="none">${badgeText}</Badge>` : undefined}}
>
  ${showLabel ? label : undefined}
</Tab>`,
  imports: ['import { Tab, Badge } from "@hcl-software/enchanted-react-components"'],
  id: 'tab',
  metadata: { nestable: true },
};
