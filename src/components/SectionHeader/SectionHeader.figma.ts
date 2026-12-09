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

// url=https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=30692-6888
// source=src/components/SectionHeader/SectionHeader.tsx
// component=SectionHeader
// NOTE: the SectionHeader code component does not exist yet; the prop names below follow the Figma
// component properties (same approach as Dialog). Adjust them once the component API is defined.
// Omitted on purpose: the maximize and dock buttons have no Figma property (no visibility toggle),
// so they are not mapped.

import figma from 'figma';

const instance = figma.selectedInstance;

// VARIANT properties (every option listed)
const size = instance.getEnum('size', {
  small: 'small',
  medium: 'medium',
});
const surface = instance.getEnum('surface', {
  canvas: 'canvas',
  primary: 'primary',
});

// TEXT and BOOLEAN properties
const title = instance.getString('title');
const showTitle = instance.getBoolean('showTitle');
const showBackButton = instance.getBoolean('showBackButton');
const showIcon = instance.getBoolean('showIcon');
const showHelp = instance.getBoolean('showHelp');
const showActions = instance.getBoolean('showActions');
const showClose = instance.getBoolean('showClose');
const showDivider = instance.getBoolean('showDivider');

// INSTANCE_SWAP property: resolved dynamically, only when the icon is shown
const icon = showIcon ? instance.getInstanceSwap('icon') : null;
let iconCode;
if (icon && icon.type === 'INSTANCE') {
  iconCode = icon.executeTemplate().example;
}

// SLOT properties
const tabs = instance.getSlot('tabs');
const actions = instance.getSlot('actions');

export default {
  example: figma.code`<SectionHeader
  size="${size}"
  surface="${surface}"
  title="${title}"
  showTitle={${showTitle}}
  showBackButton={${showBackButton}}
  showIcon={${showIcon}}${iconCode ? figma.code`
  icon={${iconCode}}` : ''}
  showHelp={${showHelp}}
  showActions={${showActions}}
  showClose={${showClose}}
  showDivider={${showDivider}}
  tabs={${tabs}}
  actions={${actions}}
/>`,
  imports: ['import { SectionHeader } from "@hcl-software/enchanted-react-components"'],
  id: 'section-header',
  metadata: { nestable: true },
};
