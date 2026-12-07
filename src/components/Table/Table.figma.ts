// url=https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=30478-25803
// source=src/components/Table/Table.tsx
// component=Table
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

// Table is a component set with only a `size` variant (small, medium, large). Component
// properties: `rows` (SLOT), `showPagination` (BOOLEAN) and `size` (VARIANT).
const rows = instance.getSlot('rows');
const showPagination = instance.getBoolean('showPagination');
const size = instance.getEnum('size', {
  small: 'small',
  medium: 'medium',
  large: 'large',
});

// The header row and pagination are child instances without component properties, so they are
// resolved by layer name and rendered through their own Code Connect templates.
const headerRow = instance.findInstance('headerRow');
let headerRowCode;
if (headerRow && headerRow.type === 'INSTANCE') {
  headerRowCode = headerRow.executeTemplate().example;
}

const pagination = showPagination ? instance.findInstance('pagination') : null;
let paginationCode;
if (pagination && pagination.type === 'INSTANCE') {
  paginationCode = pagination.executeTemplate().example;
}

// NOTE: The Table components are not implemented yet. Prop names mirror the Figma properties (as in
// Badge.figma.ts) and must be verified against the real props interface once the component exists.

export default {
  example: figma.code`<Table
  aria-label="Table"
  size="${size}"
  header={${headerRowCode}}
  ${paginationCode ? figma.code`pagination={${paginationCode}}` : ''}
>
  ${rows}
</Table>`,
  imports: ['import { Table } from "@hcl-software/enchanted-react-components"'],
  id: 'table',
};
