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

import type { Meta, StoryObj } from '@storybook/react-vite';
import { Direction, ThemeMode } from '../../theme/ThemeProvider';
import { TablePagination } from './TablePagination';

const rowsPerPageOptions = [10, 25, 50].map((count) => ({ value: String(count), label: String(count) }));

const meta = {
  // Chromatic snapshots only the AllVariants stories, which cover this component in both themes.
  parameters: { chromatic: { disableSnapshot: true } },
  title: 'Components/Data display/TablePagination',
  component: TablePagination,
  tags: ['autodocs'],
  args: {
    'aria-label': 'Table pagination',
    rangeLabel: '1\u201310 of 21',
    totalPages: 3,
  },
} satisfies Meta<typeof TablePagination>;

export default meta;

type Story = StoryObj<typeof meta>;

const renderAllVariants: NonNullable<Story['render']> = (args) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--padding-xl)' }}>
    <TablePagination {...args} />
    <TablePagination {...args} selectionCount="2 rows selected" />
    <TablePagination {...args} showFirstLastButtons />
    <TablePagination {...args} showPageInput pageInputLabel="Page" />
    <TablePagination {...args} defaultPage={2} showFirstLastButtons />
    <TablePagination
      {...args}
      selectionCount="2 rows selected"
      rowsPerPageLabel="Rows per page"
      rowsPerPageOptions={rowsPerPageOptions}
      defaultRowsPerPageValue="10"
      showFirstLastButtons
      showPageInput
      pageInputLabel="Page"
    />
  </div>
);

/** The default TablePagination: the range and the previous and next buttons, on the first page. Start here. */
export const Default: Story = {};

/** The selection count at the start. Show it in one place only: turn it off while the table toolbar is visible. */
export const WithSelectionCount: Story = { args: { selectionCount: '2 rows selected' } };

/** First and last page buttons next to the previous and next buttons. All buttons work and disable at the ends. */
export const WithFirstAndLastButtons: Story = { args: { showFirstLastButtons: true } };

/** A rows-per-page select before the range, for choosing how many rows a page shows. */
export const WithRowsPerPage: Story = {
  args: { rowsPerPageLabel: 'Rows per page', rowsPerPageOptions, defaultRowsPerPageValue: '10' },
};

/** A page combobox between the buttons, for jumping to a page. Choose a page from the list or type its number. */
export const WithPageInput: Story = { args: { showPageInput: true, pageInputLabel: 'Page' } };

/** Every control: selection count, rows per page, range, first, previous, page input, next and last. */
export const AllControls: Story = {
  args: {
    selectionCount: '2 rows selected',
    rowsPerPageLabel: 'Rows per page',
    rowsPerPageOptions,
    defaultRowsPerPageValue: '10',
    showFirstLastButtons: true,
    showPageInput: true,
    pageInputLabel: 'Page',
  },
};

/** A visual-regression matrix for the light theme. Not documentation: see the axis stories above. */
export const AllVariantsLight: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Light',
  tags: ['visual'],
  globals: { theme: ThemeMode.Light },
  render: renderAllVariants,
};

/** A visual-regression matrix for the dark theme. Not documentation: see the axis stories above. */
export const AllVariantsDark: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Dark',
  tags: ['visual'],
  globals: { theme: ThemeMode.Dark },
  render: renderAllVariants,
};

/** A visual-regression matrix for the light theme. Not documentation: see the axis stories above. Same as the left-to-right story, in right-to-left (RTL). */
export const AllVariantsLightRtl: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Light-RTL',
  tags: ['visual'],
  globals: { theme: ThemeMode.Light, direction: Direction.Rtl },
  render: renderAllVariants,
};

/** A visual-regression matrix for the dark theme. Not documentation: see the axis stories above. Same as the left-to-right story, in right-to-left (RTL). */
export const AllVariantsDarkRtl: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Dark-RTL',
  tags: ['visual'],
  globals: { theme: ThemeMode.Dark, direction: Direction.Rtl },
  render: renderAllVariants,
};
