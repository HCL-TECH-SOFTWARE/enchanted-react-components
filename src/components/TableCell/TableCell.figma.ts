// url=https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=30475-26589
// source=src/components/TableCell/TableCell.tsx
// component=TableCell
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

const text = instance.getString('text');
const caption = instance.getString('caption');
const showCaption = instance.getBoolean('showCaption');
const type = instance.getEnum('type', {
  text: 'text',
  textMultiline: 'textMultiline',
  number: 'number',
  identifier: 'identifier',
  tag: 'tag',
  switch: 'switch',
  textField: 'textField',
  select: 'select',
  combobox: 'combobox',
  actions: 'actions',
});
const size = instance.getEnum('size', { medium: 'medium', small: 'small' });

// Not mapped: showAvatar, showAction1, showAction2, showOverflowMenu and the nested
// tag/switch/textField/select/combobox/button instances (type-specific content). Map them
// via findInstance(...).executeTemplate() once the cell's content API is defined.

// NOTE: The Table components are not implemented yet. Prop names mirror the Figma properties (as in
// Badge.figma.ts) and must be verified against the real props interface once the component exists.

export default {
  example: figma.code`<TableCell type="${type}" size="${size}">
  ${text}
  ${showCaption ? caption : undefined}
</TableCell>`,
  imports: [
    'import { TableCell } from "@hcl-software/enchanted-react-components"',
  ],
  id: 'tablecell',
};
