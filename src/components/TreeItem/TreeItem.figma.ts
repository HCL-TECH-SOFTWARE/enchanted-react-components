// url=https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=30614-7743
// source=src/components/TreeItem/TreeItem.tsx
// component=TreeItem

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

// Omitted on purpose: `state` (default, hover, focus, active) is CSS (`:hover`, `:active`,
// `:focus-visible`). Not mapped: the `children` SLOT, because child TreeItems are written as JSX
// children; the `icon` swap, passed as a node; and the exposed Checkbox's `checked` and
// `indeterminate` and the exposed Buttons' icons, which are code props (`checked`, `indeterminate`,
// `endActionIcon`). The `level` and `showLevelLines` props come from the exposed `indent` instance.
import figma from 'figma';

const instance = figma.selectedInstance;
const indent = instance.findInstance('indent');
// `findInstance` returns an error handle when the layer is missing; fall back to level 1 then.
const hasIndent = indent.type === 'INSTANCE';
const level = hasIndent ? indent.getEnum('level', { '1': '1', '2': '2', '3': '3', '4': '4', '5': '5' }) : '1';
const showLevelLines = hasIndent ? indent.getBoolean('showLevelLines') : false;

// VARIANT properties (every option listed)
const selected = instance.getEnum('selected', { False: 'none', True: 'selected', subSelection: 'subSelection' });
const expanded = instance.getEnum('expanded', { False: false, True: true });
const disabled = instance.getEnum('disabled', { False: false, True: true });

// TEXT properties
const label = instance.getString('label');
const details = instance.getString('details');

// BOOLEAN properties
const showIcon = instance.getBoolean('showIcon');
const showExpandButton = instance.getBoolean('showExpandButton');
const showCheckbox = instance.getBoolean('showCheckbox');
const showDetails = instance.getBoolean('showDetails');
const showEndAction = instance.getBoolean('showEndAction');
const showMenuAction = instance.getBoolean('showMenuAction');

export default {
  example: figma.code`<TreeItem
  label="${label}"
  level="${level}"
  showLevelLines={${showLevelLines}}
  selected="${selected}"
  expanded={${expanded}}
  disabled={${disabled}}
  showIcon={${showIcon}}
  showExpandButton={${showExpandButton}}
  showCheckbox={${showCheckbox}}
  showDetails={${showDetails}}
  details="${details}"
  showEndAction={${showEndAction}}
  showMenuAction={${showMenuAction}}
/>`,
  imports: ['import { TreeItem } from "@hcl-software/enchanted-react-components"'],
  id: 'tree-item',
};
