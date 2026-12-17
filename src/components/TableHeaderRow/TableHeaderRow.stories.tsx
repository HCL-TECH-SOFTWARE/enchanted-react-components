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
import { Direction, ThemeMode } from '../../theme/ThemeProvider';
import { expect, userEvent, within } from 'storybook/test';
import { Checkbox } from '../Checkbox';
import { TableHeaderCell, TableHeaderCellAlign, TableHeaderCellSort } from '../TableHeaderCell';
import { Table, TableSize } from '../Table';
import { TableHeaderRow } from './TableHeaderRow';

const getEnumValues = <T extends Record<string, string>>(options: T): T[keyof T][] =>
  Object.entries(options)
    .filter(([key]) => key !== 'displayName' && key !== '__docgenInfo')
    .map(([, value]) => value as T[keyof T]);

// Stories render inside the ThemeProvider boundary: with an open shadow root the content lives under
// `host.shadowRoot`, with `none` directly under the host, and a closed root cannot be queried, so play skips.
const queryRoot = (canvasElement: HTMLElement): HTMLElement | null => {
  const host = canvasElement.firstElementChild as HTMLElement | null;
  if (!host || (!host.shadowRoot && !host.firstElementChild)) return null;
  return (host.shadowRoot ?? host) as unknown as HTMLElement;
};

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
  // Chromatic snapshots only the AllVariants stories, which cover this component in both themes.
  parameters: { chromatic: { disableSnapshot: true } },
  title: 'Components/Data display/TableHeaderRow',
  component: TableHeaderRow,
  tags: ['autodocs'],
  args: { children: sampleCells },
  argTypes: {
    size: { control: 'select', options: getEnumValues(TableSize) },
  },
  // A header row only makes sense inside a table. Stories that render their own table set `ownTable`.
  decorators: [(Story, { parameters }) => (parameters.ownTable ? <Story /> : <Table header={<Story />} />)],
} satisfies Meta<typeof TableHeaderRow>;

export default meta;

type Story = StoryObj<typeof meta>;

const renderAllVariants: NonNullable<Story['render']> = (args) => (
  <Table
    header={getEnumValues(TableSize).flatMap((size) => [
      <TableHeaderRow key={`${size}-default`} {...args} size={size} />,
      <TableHeaderRow
        key={`${size}-checkbox`}
        {...args}
        size={size}
        checkbox={<Checkbox aria-label="Select all rows" disablePadding />}
      />,
      <TableHeaderRow
        key={`${size}-some`}
        {...args}
        size={size}
        checkbox={<Checkbox aria-label="Select all rows" disablePadding indeterminate />}
      />,
    ])}
  />
);

/** The default TableHeaderRow: header cells and a divider under the row. Start here. */
export const Default: Story = {};

/** The row heights: small is 36px, medium and large are 48px. Use the same size as the table. */
export const Sizes: Story = {
  parameters: { ownTable: true },
  render: (args) => (
    <Table
      header={getEnumValues(TableSize).map((size) => (
        <TableHeaderRow key={size} {...args} size={size} />
      ))}
    />
  ),
};

/** A header row with the select-all checkbox. It is always visible. */
export const WithCheckbox: Story = {
  args: { checkbox: <Checkbox aria-label="Select all rows" disablePadding /> },
};

/** The select-all checkbox is indeterminate while only some rows are selected. */
export const SomeSelected: Story = {
  args: {
    checkbox: <Checkbox aria-label="Select all rows" disablePadding indeterminate />,
  },
};

/** A controlled select-all checkbox. Click it to select or clear all rows. */
export const Controlled: Story = {
  play: async ({ canvasElement }) => {
    const root = queryRoot(canvasElement);
    if (!root) return;
    const checkbox = await within(root).findByRole('checkbox', {
      name: 'Select all rows',
    });
    await expect(checkbox).not.toBeChecked();
    await userEvent.click(checkbox);
    await expect(checkbox).toBeChecked();
    await userEvent.click(checkbox);
    await expect(checkbox).not.toBeChecked();
  },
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

/** A visual-regression matrix for the light theme. Not documentation: see the axis stories above. */
export const AllVariantsLight: Story = {
  parameters: { chromatic: { disableSnapshot: false }, ownTable: true },
  name: 'AllVariants-Light',
  tags: ['visual'],
  globals: { theme: ThemeMode.Light },
  render: renderAllVariants,
};

/** A visual-regression matrix for the dark theme. Not documentation: see the axis stories above. */
export const AllVariantsDark: Story = {
  parameters: { chromatic: { disableSnapshot: false }, ownTable: true },
  name: 'AllVariants-Dark',
  tags: ['visual'],
  globals: { theme: ThemeMode.Dark },
  render: renderAllVariants,
};

/** A visual-regression matrix for the light theme. Not documentation: see the axis stories above. Same as the left-to-right story, in right-to-left (RTL). */
export const AllVariantsLightRtl: Story = {
  parameters: { chromatic: { disableSnapshot: false }, ownTable: true },
  name: 'AllVariants-Light-RTL',
  tags: ['visual'],
  globals: { theme: ThemeMode.Light, direction: Direction.Rtl },
  render: renderAllVariants,
};

/** A visual-regression matrix for the dark theme. Not documentation: see the axis stories above. Same as the left-to-right story, in right-to-left (RTL). */
export const AllVariantsDarkRtl: Story = {
  parameters: { chromatic: { disableSnapshot: false }, ownTable: true },
  name: 'AllVariants-Dark-RTL',
  tags: ['visual'],
  globals: { theme: ThemeMode.Dark, direction: Direction.Rtl },
  render: renderAllVariants,
};
