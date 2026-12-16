// url=https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=6009-65907
// source=src/components/ToggleButtonGroup/ToggleButtonGroup.tsx
// component=ToggleButtonGroup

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

const size = instance.getEnum('size', { medium: 'medium', small: 'small' });
const disablePadding = instance.getBoolean('disablePadding');
const inverse = instance.getBoolean('inverse');
// firstButton and lastButton close the group; the middle buttons are a slot, so they are children in code.
const middleButtons = instance.getInstanceSwap('middleButtons');
const showMiddleButtons = instance.getBoolean('showMiddleButtons');

export default {
  example: figma.code`<ToggleButtonGroup
  aria-label="Group label"
  size="${size}"
  disablePadding={${disablePadding}}
  inverse={${inverse}}
>
  <ToggleButton value="first" />
  ${showMiddleButtons ? middleButtons : undefined}
  <ToggleButton value="last" />
</ToggleButtonGroup>`,
  imports: ['import { ToggleButtonGroup, ToggleButton } from "@hcl-software/enchanted-react-components"'],
  id: 'toggle-button-group',
};
