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

// Table/Toolbar has no component properties. Its content is a nested Toolbar instance
// (SLOT `items`) holding ToggleButtonGroup, Divider and Button children. The example keeps those
// as `children`; use `selectionLabel`, `clearSelectionLabel` and `actions` for the standard bulk bar.
const toolbar = instance.findInstance('toolbar');
let toolbarCode;
if (toolbar && toolbar.type === 'INSTANCE') {
  toolbarCode = toolbar.executeTemplate().example;
}

export default {
  example: figma.code`<TableToolbar aria-label="Table actions">
  ${toolbarCode}
</TableToolbar>`,
  imports: [
    'import { TableToolbar } from "@hcl-software/enchanted-react-components"',
  ],
  id: 'tabletoolbar',
};
