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

// The show* booleans are the matching props. The rows-per-page options and the paging state are not
// in Figma, so the example shows a placeholder list and leaves the paging to the consumer.
export default {
  example: figma.code`<TablePagination
  aria-label="Table pagination"
  ${showSelectionCount ? figma.code`selectionCount="${selectionCount}"` : ''}
  rangeLabel="${rangeLabel}"
  pageCount="${pageCount}"
  ${
    showRowsPerPage
      ? figma.code`rowsPerPageLabel="Rows per page" rowsPerPageOptions={[{ value: '10', label: '10' }]}`
      : ''
  }
  ${showFirstLastButtons ? 'showFirstLastButtons' : ''}
  ${showPageInput ? figma.code`showPageInput pageInputLabel="Page"` : ''}
/>`,
  imports: ['import { TablePagination } from "@hcl-software/enchanted-react-components"'],
  id: 'tablepagination',
};
