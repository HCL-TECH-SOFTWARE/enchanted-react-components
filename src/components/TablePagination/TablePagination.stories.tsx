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
import ChevronLeftIcon from '@hcl-software/enchanted-icons-react/carbon/es/chevron--left';
import ChevronRightIcon from '@hcl-software/enchanted-icons-react/carbon/es/chevron--right';
import PageFirstIcon from '@hcl-software/enchanted-icons-react/carbon/es/page--first';
import PageLastIcon from '@hcl-software/enchanted-icons-react/carbon/es/page--last';
import { Button, ButtonColor, ButtonSize, ButtonVariant } from '../Button';
import { TextField, TextFieldSize } from '../TextField';
import { TablePagination } from './TablePagination';

const pageButton = (label: string, icon: React.ReactNode, disabled = false) => (
  <Button
    variant={ButtonVariant.Text}
    color={ButtonColor.Neutral}
    size={ButtonSize.Small}
    iconButton
    aria-label={label}
    icon={icon}
    disabled={disabled}
  />
);

const meta = {
  title: 'Components/Data display/TablePagination',
  component: TablePagination,
  tags: ['autodocs'],
  args: {
    'aria-label': 'Table pagination',
    rangeLabel: '1\u201310 of 21',
    pageCount: 'of 3',
    previousPageButton: pageButton('Previous page', <ChevronLeftIcon />, true),
    nextPageButton: pageButton('Next page', <ChevronRightIcon />),
  },
} satisfies Meta<typeof TablePagination>;

export default meta;

type Story = StoryObj<typeof meta>;

/** The default TablePagination: the range and the previous and next buttons, on the first page. Start here. */
export const Default: Story = {};

/** The selection count at the start. Show it in one place only: turn it off while the table toolbar is visible. */
export const WithSelectionCount: Story = { args: { selectionCount: '2 rows selected' } };

/** First and last page buttons next to the previous and next buttons. */
export const WithFirstAndLastButtons: Story = {
  args: {
    firstPageButton: pageButton('First page', <PageFirstIcon />, true),
    lastPageButton: pageButton('Last page', <PageLastIcon />),
  },
};

/** A page number input between the buttons, for jumping to a page. */
export const WithPageInput: Story = {
  args: {
    pageInput: (
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
        Page
        <TextField size={TextFieldSize.Small} aria-label="Page" defaultValue="1" style={{ width: 48 }} />
      </span>
    ),
  },
};

/** Every control: selection count, rows per page, range, first, previous, page input, next and last. */
export const AllControls: Story = {
  args: {
    selectionCount: '2 rows selected',
    rowsPerPage: <span>Rows per page: 10</span>,
    firstPageButton: pageButton('First page', <PageFirstIcon />, true),
    lastPageButton: pageButton('Last page', <PageLastIcon />),
    pageInput: (
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
        Page
        <TextField size={TextFieldSize.Small} aria-label="Page" defaultValue="1" style={{ width: 48 }} />
      </span>
    ),
  },
};
