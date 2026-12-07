// url=https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=30498-26302
// source=src/components/TableToolbar/TableToolbar.tsx
// component=TableToolbar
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

// Table/Toolbar exposes no component properties. Its content is a nested Toolbar instance
// (SLOT `items`, size=medium) holding ToggleButtonGroup, Divider and Button children.
const toolbar = instance.findInstance('toolbar');
let toolbarCode;
if (toolbar && toolbar.type === 'INSTANCE') {
  toolbarCode = toolbar.executeTemplate().example;
}

// NOTE: The Table components are not implemented yet. Prop names mirror the Figma properties (as in
// Badge.figma.ts) and must be verified against the real props interface once the component exists.

export default {
  example: figma.code`<TableToolbar>
  ${toolbarCode}
</TableToolbar>`,
  imports: [
    'import { TableToolbar } from "@hcl-software/enchanted-react-components"',
  ],
  id: 'tabletoolbar',
};
