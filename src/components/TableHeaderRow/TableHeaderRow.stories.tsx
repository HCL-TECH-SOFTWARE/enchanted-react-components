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

import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Checkbox } from '../Checkbox';
import { TableHeaderCell, TableHeaderCellAlign, TableHeaderCellSort } from '../TableHeaderCell';
import { TableSize } from '../Table';
import { TableHeaderRow } from './TableHeaderRow';

const getEnumValues = <T extends Record<string, string>>(options: T): T[keyof T][] =>
  Object.entries(options)
    .filter(([key]) => key !== 'displayName' && key !== '__docgenInfo')
    .map(([, value]) => value as T[keyof T]);

const sampleCells = (
  <>
    <TableHeaderCell sort={TableHeaderCellSort.Ascending} showSortIcon>
      Name
    </TableHeaderCell>
    <TableHeaderCell>Role</TableHeaderCell>
    <TableHeaderCell align={TableHeaderCellAlign.Right} showSortIcon>
      Orders
    </TableHeaderCell>
  </>
);

const meta = {
  title: 'Components/Data display/TableHeaderRow',
  component: TableHeaderRow,
  tags: ['autodocs'],
  args: { children: sampleCells },
  argTypes: {
    size: { control: 'select', options: getEnumValues(TableSize) },
  },
  // A header row only makes sense inside a table head.
  decorators: [
    (Story) => (
      <table style={{ tableLayout: 'fixed', width: '100%' }}>
        <thead>
          <Story />
        </thead>
      </table>
    ),
  ],
} satisfies Meta<typeof TableHeaderRow>;

export default meta;

type Story = StoryObj<typeof meta>;

/** The default TableHeaderRow: header cells and a divider under the row. Start here. */
export const Default: Story = {};

/** The row heights: small is 36px, medium and large are 48px. Use the same size as the table. */
export const Sizes: Story = {
  decorators: [],
  render: (args) => (
    <table style={{ tableLayout: 'fixed', width: '100%' }}>
      <thead>
        {getEnumValues(TableSize).map((size) => (
          <TableHeaderRow key={size} {...args} size={size} />
        ))}
      </thead>
    </table>
  ),
};

/** A header row with the select-all checkbox. It is always visible. */
export const WithCheckbox: Story = {
  args: { checkbox: <Checkbox aria-label="Select all rows" disablePadding /> },
};

/** The select-all checkbox is indeterminate while only some rows are selected. */
export const SomeSelected: Story = {
  args: { checkbox: <Checkbox aria-label="Select all rows" disablePadding indeterminate /> },
};

/** A controlled select-all checkbox. Click it to select or clear all rows. */
export const Controlled: Story = {
  render: (args) => {
    const [checked, setChecked] = useState(false);
    return (
      <TableHeaderRow
        {...args}
        checkbox={
          <Checkbox aria-label="Select all rows" disablePadding checked={checked} onCheckedChange={setChecked} />
        }
      />
    );
  },
};
