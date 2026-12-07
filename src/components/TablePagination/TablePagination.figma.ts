// url=https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=30477-24739
// source=src/components/TablePagination/TablePagination.tsx
// component=TablePagination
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

const selectionCount = instance.getString('selectionCount');
const showSelectionCount = instance.getBoolean('showSelectionCount');
const rangeLabel = instance.getString('rangeLabel');
const pageCount = instance.getString('pageCount');
const showRowsPerPage = instance.getBoolean('showRowsPerPage');
const showPageInput = instance.getBoolean('showPageInput');
const showFirstLastButtons = instance.getBoolean('showFirstLastButtons');

// selectionCount, rangeLabel and pageCount are display strings in Figma; the real component
// will most likely derive them from numeric props (count, page, rowsPerPage). Revisit then.

// NOTE: The Table components are not implemented yet. Prop names mirror the Figma properties (as in
// Badge.figma.ts) and must be verified against the real props interface once the component exists.

export default {
  example: figma.code`<TablePagination
  selectionCount="${showSelectionCount ? selectionCount : ''}"
  rangeLabel="${rangeLabel}"
  pageCount="${pageCount}"
  ${showRowsPerPage ? 'showRowsPerPage' : ''}
  ${showPageInput ? 'showPageInput' : ''}
  ${showFirstLastButtons ? 'showFirstLastButtons' : ''}
/>`,
  imports: [
    'import { TablePagination } from "@hcl-software/enchanted-react-components"',
  ],
  id: 'tablepagination',
};
