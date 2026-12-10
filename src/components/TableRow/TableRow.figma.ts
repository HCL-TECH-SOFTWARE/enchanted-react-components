// url=https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=30477-24621
// source=src/components/TableRow/TableRow.tsx
// component=TableRow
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

const content = instance.getSlot('content');
const showCheckbox = instance.getBoolean('showCheckbox');
const showCheckboxAtRest = instance.getBoolean('showCheckboxAtRest');
const size = instance.getEnum('size', {
  small: 'small',
  medium: 'medium',
  large: 'large',
});
const selected = instance.getEnum('selected', { False: false, True: true });

// `showCheckbox` is the presence of the `checkbox` slot prop. The nested Checkbox is rendered
// by its own template. The Figma `state` variant (default, hover, focus) is CSS, not a prop.
const checkboxHandle = showCheckbox ? instance.findInstance('checkbox') : null;
let checkbox;
if (checkboxHandle && checkboxHandle.type === 'INSTANCE') {
  checkbox = checkboxHandle.executeTemplate().example;
}

export default {
  example: figma.code`<TableRow
  size="${size}"
  ${selected ? 'selected' : ''}
  ${showCheckboxAtRest ? 'showCheckboxAtRest' : ''}
  ${checkbox ? figma.code`checkbox={${checkbox}}` : ''}
>
  ${content}
</TableRow>`,
  imports: [
    'import { TableRow } from "@hcl-software/enchanted-react-components"',
  ],
  id: 'tablerow',
};
