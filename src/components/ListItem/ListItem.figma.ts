// url=https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3--POC-?node-id=1341-549439
// source=src/components/ListItem/ListItem.tsx
// component=ListItem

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

// Omitted on purpose: `state` (default, hover, focus, active) is CSS, driven by `data-highlighted`,
// `:active` and `:focus-visible`. The `Checkbox` instance is the Enchanted Checkbox, drawn by `showCheckbox`; its checked state is the code-only `checked` prop. The `Avatar` instance and the `icon` and
// `descriptionIcon` swaps are slots passed as nodes, so they are not mapped here.
import figma from 'figma';

const instance = figma.selectedInstance;
const size = instance.getEnum('size', { medium: 'medium', small: 'small' });
const disabled = instance.getEnum('disabled', { False: false, True: true });
const label = instance.getString('label');
const description = instance.getString('description');
const shortcut = instance.getString('shortcut');
const selected = instance.getBoolean('selected');
const showIndicator = instance.getBoolean('showIndicator');
const showDraggable = instance.getBoolean('showDraggable');
const showCheckbox = instance.getBoolean('showCheckbox');
const showAvatar = instance.getBoolean('showAvatar');
const showIcon = instance.getBoolean('showIcon');
const showDescription = instance.getBoolean('showDescription');
const showDescriptionIcon = instance.getBoolean('showDescriptionIcon');
const showEndActions = instance.getBoolean('showEndActions');
const showShortcut = instance.getBoolean('showShortcut');
const showSubmenuIndicator = instance.getBoolean('showSubmenuIndicator');
const showDivider = instance.getBoolean('showDivider');

export default {
  example: figma.code`<ListItem
  label="${label}"
  size="${size}"
  disabled={${disabled}}
  showIndicator={${showIndicator}}
  selected={${selected}}
  showDraggable={${showDraggable}}
  showCheckbox={${showCheckbox}}
  showAvatar={${showAvatar}}
  showIcon={${showIcon}}
  showDescription={${showDescription}}
  description="${description}"
  showDescriptionIcon={${showDescriptionIcon}}
  showEndActions={${showEndActions}}
  showShortcut={${showShortcut}}
  shortcut="${shortcut}"
  showSubmenuIndicator={${showSubmenuIndicator}}
  showDivider={${showDivider}}
/>`,
  imports: ['import { ListItem } from "@hcl-software/enchanted-react-components"'],
  id: 'list-item',
};
