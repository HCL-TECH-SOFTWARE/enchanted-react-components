// url=https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=30477-24738
// source=src/components/TableHeaderRow/TableHeaderRow.tsx
// component=TableHeaderRow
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
const size = instance.getEnum('size', {
  small: 'small',
  medium: 'medium',
  large: 'large',
});

// `showCheckbox` is the presence of the `checkbox` slot prop.
const checkboxHandle = showCheckbox ? instance.findInstance('checkbox') : null;
let checkbox;
if (checkboxHandle && checkboxHandle.type === 'INSTANCE') {
  checkbox = checkboxHandle.executeTemplate().example;
}

export default {
  example: figma.code`<TableHeaderRow
  size="${size}"
  ${checkbox ? figma.code`checkbox={${checkbox}}` : ''}
>
  ${content}
</TableHeaderRow>`,
  imports: [
    'import { TableHeaderRow } from "@hcl-software/enchanted-react-components"',
  ],
  id: 'tableheaderrow',
};
