// url=https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=30731-90084
// source=src/components/Header/Header.tsx
// component=Header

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

// Omitted on purpose: the breadcrumbs, avatar, back button, edit button and tag are nested instances
// without a component property, so they are not mapped. In code they are the `breadcrumbs`, `avatar`
// and `tag` props, `showBackButton` and `onEditClick`. `scrolled` is a code-only state.

import figma from 'figma';

const instance = figma.selectedInstance;

// VARIANT properties (every option listed)
const size = instance.getEnum('size', {
  medium: 'medium',
  small: 'small',
});
const surface = instance.getEnum('surface', {
  primary: 'primary',
  canvas: 'canvas',
});

// TEXT and BOOLEAN properties
const label = instance.getString('label');
const description = instance.getString('description');
const subheader = instance.getString('subheader');
const showBreadcrumbs = instance.getBoolean('showBreadcrumbs');
const showIcon = instance.getBoolean('showIcon');
const showAvatar = instance.getBoolean('showAvatar');
const showDescription = instance.getBoolean('showDescription');
const showEditButton = instance.getBoolean('showEditButton');
const showTag = instance.getBoolean('showTag');
const showActions = instance.getBoolean('showActions');
const showSubheader = instance.getBoolean('showSubheader');
const showTabs = instance.getBoolean('showTabs');
const showDivider = instance.getBoolean('showDivider');

// INSTANCE_SWAP property: resolved dynamically, only when the icon is shown
const icon = showIcon ? instance.getInstanceSwap('icon') : null;
let iconCode;
if (icon && icon.type === 'INSTANCE') {
  iconCode = icon.executeTemplate().example;
}

// SLOT properties
const actions = instance.getSlot('actions');
const tabs = instance.getSlot('tabs');

export default {
  example: figma.code`<Header
  size="${size}"
  surface="${surface}"
  label="${label}"
  description="${description}"
  subheader="${subheader}"
  showBreadcrumbs={${showBreadcrumbs}}
  showIcon={${showIcon}}${iconCode ? figma.code`
  icon={${iconCode}}` : ''}
  showAvatar={${showAvatar}}
  showDescription={${showDescription}}
  showEditButton={${showEditButton}}
  showTag={${showTag}}
  showActions={${showActions}}
  showSubheader={${showSubheader}}
  showTabs={${showTabs}}
  showDivider={${showDivider}}
  actions={${actions}}
  tabs={${tabs}}
/>`,
  imports: ['import { Header } from "@hcl-software/enchanted-react-components"'],
  id: 'header',
  metadata: { nestable: true },
};
