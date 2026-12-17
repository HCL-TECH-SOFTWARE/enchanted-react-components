// url=https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=30605-7691
// source=src/components/SidebarListItem/SidebarListItem.tsx
// component=SidebarListItem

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

// Omitted on purpose: `state` (default, hover, focus, active) is CSS (`:hover`, `:active` and
// `:focus-visible` on the link). Not mapped: the `children` SLOT, because child items are written as
// JSX children; the `icon` swap, passed as a node; and the exposed `endAction` Button's icon, which is
// the code prop `endActionIcon`. The `level` and `showLevelLines` props come from the exposed
// `indent` instance.
import figma from 'figma';

const instance = figma.selectedInstance;
const indent = instance.findInstance('indent');
// `findInstance` returns an error handle when the layer is missing; fall back to level 1 then.
const hasIndent = indent.type === 'INSTANCE';
const level = hasIndent ? indent.getEnum('level', { '1': '1', '2': '2', '3': '3' }) : '1';
const showLevelLines = hasIndent ? indent.getBoolean('showLevelLines') : false;

// VARIANT properties (every option listed)
const current = instance.getEnum('current', { False: 'False', ancestor: 'ancestor', True: 'True' });
const expanded = instance.getEnum('expanded', { False: false, True: true });

// TEXT properties
const label = instance.getString('label');

// BOOLEAN properties
const showIcon = instance.getBoolean('showIcon');
const showExpandColumn = instance.getBoolean('showExpandColumn');
const showExpandButton = instance.getBoolean('showExpandButton');
const showEndAction = instance.getBoolean('showEndAction');

export default {
  example: figma.code`<SidebarListItem
  label="${label}"
  href="#"
  level="${level}"
  showLevelLines={${showLevelLines}}
  current="${current}"
  expanded={${expanded}}
  showIcon={${showIcon}}
  showExpandColumn={${showExpandColumn}}
  showExpandButton={${showExpandButton}}
  showEndAction={${showEndAction}}
/>`,
  imports: ['import { SidebarListItem } from "@hcl-software/enchanted-react-components"'],
  id: 'sidebar-list-item',
};
