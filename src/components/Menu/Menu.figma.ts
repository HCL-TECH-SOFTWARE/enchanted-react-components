// url=https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3--POC-?node-id=1343-550541
// source=src/components/Menu/Menu.tsx
// component=Menu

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

// Not mapped: the `ul` slot (the rows) and the footer action are content passed as children and
// `footerAction`; the rows are ListItems, see ListItem.figma.ts.
import figma from 'figma';

const instance = figma.selectedInstance;
const size = instance.getEnum('size', { medium: 'medium', small: 'small' });
const showFooterAction = instance.getBoolean('showFooterAction');

export default {
  example: figma.code`<Menu size="${size}" showFooterAction={${showFooterAction}} trigger={<Button variant="outlined">Open</Button>}>
  <MenuItem>Item 1</MenuItem>
  <MenuItem>Item 2</MenuItem>
</Menu>`,
  imports: ['import { Button, Menu, MenuItem } from "@hcl-software/enchanted-react-components"'],
  id: 'menu',
};
