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
const showAvatar = instance.getBoolean('showAvatar');
const showAction1 = instance.getBoolean('showAction1');
const showAction2 = instance.getBoolean('showAction2');
const showOverflowMenu = instance.getBoolean('showOverflowMenu');

// Avatar, actions and overflow menu are nested instances shown by a boolean, so each becomes
// the matching slot prop. The type-specific nested instances (tag, switch, textField, select,
// combobox) are not mapped yet: they have no Code Connect template to render.
const avatarHandle = showAvatar ? instance.findInstance('avatar') : null;
let avatar;
if (avatarHandle && avatarHandle.type === 'INSTANCE') {
  avatar = avatarHandle.executeTemplate().example;
}
const action1Handle = showAction1 ? instance.findInstance('action1') : null;
let action1;
if (action1Handle && action1Handle.type === 'INSTANCE') {
  action1 = action1Handle.executeTemplate().example;
}
const action2Handle = showAction2 ? instance.findInstance('action2') : null;
let action2;
if (action2Handle && action2Handle.type === 'INSTANCE') {
  action2 = action2Handle.executeTemplate().example;
}
const overflowMenuHandle = showOverflowMenu
  ? instance.findInstance('overflowMenu')
  : null;
let overflowMenu;
if (overflowMenuHandle && overflowMenuHandle.type === 'INSTANCE') {
  overflowMenu = overflowMenuHandle.executeTemplate().example;
}

export default {
  example: figma.code`<TableCell
  type="${type}"
  size="${size}"
  ${showCaption ? figma.code`caption="${caption}"` : ''}
  ${avatar ? figma.code`avatar={${avatar}}` : ''}
  ${action1 ? figma.code`action1={${action1}}` : ''}
  ${action2 ? figma.code`action2={${action2}}` : ''}
  ${overflowMenu ? figma.code`overflowMenu={${overflowMenu}}` : ''}
>
  ${text}
</TableCell>`,
  imports: [
    'import { TableCell } from "@hcl-software/enchanted-react-components"',
  ],
  id: 'tablecell',
};
