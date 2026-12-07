// url=https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=30475-23340
// source=src/components/TableHeaderCell/TableHeaderCell.tsx
// component=TableHeaderCell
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

const label = instance.getString('label');
const showSortIcon = instance.getBoolean('showSortIcon');
const align = instance.getEnum('align', { left: 'left', right: 'right' });
const sort = instance.getEnum('sort', {
  none: 'none',
  ascending: 'ascending',
  descending: 'descending',
});

// The Figma `state` variant (default, hover, focus) is interaction state, not a prop.

// NOTE: The Table components are not implemented yet. Prop names mirror the Figma properties (as in
// Badge.figma.ts) and must be verified against the real props interface once the component exists.

export default {
  example: figma.code`<TableHeaderCell
  align="${align}"
  sort="${sort}"
  ${showSortIcon ? 'showSortIcon' : ''}
>
  ${label}
</TableHeaderCell>`,
  imports: [
    'import { TableHeaderCell } from "@hcl-software/enchanted-react-components"',
  ],
  id: 'tableheadercell',
};
