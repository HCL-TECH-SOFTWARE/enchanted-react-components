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

// The show* booleans are the presence of the slot props. The nested Select, TextField and
// Buttons are rendered by their own templates.
const rowsPerPageHandle = showRowsPerPage
  ? instance.findInstance('rowsPerPageSelect')
  : null;
let rowsPerPage;
if (rowsPerPageHandle && rowsPerPageHandle.type === 'INSTANCE') {
  rowsPerPage = rowsPerPageHandle.executeTemplate().example;
}
const pageInputHandle = showPageInput
  ? instance.findInstance('pageField')
  : null;
let pageInput;
if (pageInputHandle && pageInputHandle.type === 'INSTANCE') {
  pageInput = pageInputHandle.executeTemplate().example;
}
const firstPageButtonHandle = showFirstLastButtons
  ? instance.findInstance('firstPage')
  : null;
let firstPageButton;
if (firstPageButtonHandle && firstPageButtonHandle.type === 'INSTANCE') {
  firstPageButton = firstPageButtonHandle.executeTemplate().example;
}
const lastPageButtonHandle = showFirstLastButtons
  ? instance.findInstance('lastPage')
  : null;
let lastPageButton;
if (lastPageButtonHandle && lastPageButtonHandle.type === 'INSTANCE') {
  lastPageButton = lastPageButtonHandle.executeTemplate().example;
}
const previousPageButtonHandle = instance.findInstance('previousPage');
let previousPageButton;
if (previousPageButtonHandle && previousPageButtonHandle.type === 'INSTANCE') {
  previousPageButton = previousPageButtonHandle.executeTemplate().example;
}
const nextPageButtonHandle = instance.findInstance('nextPage');
let nextPageButton;
if (nextPageButtonHandle && nextPageButtonHandle.type === 'INSTANCE') {
  nextPageButton = nextPageButtonHandle.executeTemplate().example;
}

export default {
  example: figma.code`<TablePagination
  aria-label="Table pagination"
  ${showSelectionCount ? figma.code`selectionCount="${selectionCount}"` : ''}
  rangeLabel="${rangeLabel}"
  pageCount="${pageCount}"
  ${rowsPerPage ? figma.code`rowsPerPage={${rowsPerPage}}` : ''}
  ${firstPageButton ? figma.code`firstPageButton={${firstPageButton}}` : ''}
  previousPageButton={${previousPageButton}}
  ${pageInput ? figma.code`pageInput={${pageInput}}` : ''}
  nextPageButton={${nextPageButton}}
  ${lastPageButton ? figma.code`lastPageButton={${lastPageButton}}` : ''}
/>`,
  imports: [
    'import { TablePagination } from "@hcl-software/enchanted-react-components"',
  ],
  id: 'tablepagination',
};
