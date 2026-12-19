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
import { Table } from '../Table';
import { TableHeaderRow } from '../TableHeaderRow';
import { TableHeaderCell, TableHeaderCellAlign, TableHeaderCellSort } from './TableHeaderCell';

const getEnumValues = <T extends Record<string, string>>(options: T): T[keyof T][] =>
  Object.entries(options)
    .filter(([key]) => key !== 'displayName' && key !== '__docgenInfo')
    .map(([, value]) => value as T[keyof T]);

// Width of the demo table around a header cell. A frame size for the story, not a design value.
const DEMO_WIDTH = 240;
// The Table frame adds side padding and a border around its rows, so add them back to keep the cell at the demo width.
const tableStyle = {
  inlineSize: `calc(${DEMO_WIDTH}px + 2 * var(--padding-md) + 2 * var(--stroke-default))`,
} as const;

const meta = {
  // Chromatic snapshots only the AllVariants stories, which cover this component in both themes.
  parameters: { chromatic: { disableSnapshot: true } },
  title: 'Components/Data display/TableHeaderCell',
  component: TableHeaderCell,
  tags: ['autodocs'],
  args: { children: 'Name', showSortIcon: true },
  argTypes: {
    align: { control: 'select', options: getEnumValues(TableHeaderCellAlign) },
    sort: { control: 'select', options: getEnumValues(TableHeaderCellSort) },
  },
  // A header cell only makes sense inside a header row.
  // Stories that render their own table set the `ownTable` parameter to skip this frame.
  decorators: [
    (Story, { parameters }) =>
      parameters.ownTable ? (
        <Story />
      ) : (
        <Table
          style={tableStyle}
          header={
            <TableHeaderRow>
              <Story />
            </TableHeaderRow>
          }
        />
      ),
  ],
} satisfies Meta<typeof TableHeaderCell>;

export default meta;

type Story = StoryObj<typeof meta>;

const renderAllVariants: NonNullable<Story['render']> = (args) => (
  <div
    style={{
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--padding-xl)',
    }}
  >
    {getEnumValues(TableHeaderCellAlign).map((align) => (
      <Table
        key={align}
        style={tableStyle}
        header={getEnumValues(TableHeaderCellSort).map((sort) => (
          <TableHeaderRow key={sort}>
            <TableHeaderCell {...args} align={align} sort={sort}>
              {align} / {sort}
            </TableHeaderCell>
          </TableHeaderRow>
        ))}
      />
    ))}
  </div>
);

/** The default TableHeaderCell: an unsorted column. The sort icon shows on hover and focus. Start here. */
export const Default: Story = {};

/** Left for text and identifiers, right for numbers. Hover a header to see where the sort icon sits. */
export const Alignments: Story = {
  parameters: { ownTable: true },
  render: (args) => (
    <Table
      style={tableStyle}
      header={getEnumValues(TableHeaderCellAlign).map((align) => (
        <TableHeaderRow key={align}>
          <TableHeaderCell {...args} align={align}>
            {align}
          </TableHeaderCell>
        </TableHeaderRow>
      ))}
    />
  ),
};

/** The sort direction. A sorted column sets `aria-sort` and shows its arrow at all times. */
export const Sorts: Story = {
  parameters: { ownTable: true },
  render: (args) => (
    <Table
      style={tableStyle}
      header={getEnumValues(TableHeaderCellSort).map((sort) => (
        <TableHeaderRow key={sort}>
          <TableHeaderCell {...args} sort={sort}>
            {sort}
          </TableHeaderCell>
        </TableHeaderRow>
      ))}
    />
  ),
};

/** A column that cannot be sorted has no sort icon. */
export const WithoutSortIcon: Story = { args: { showSortIcon: false } };

/** A right-aligned column sorted from high to low, for example a numeric column. */
export const SortedNumeric: Story = {
  args: {
    align: TableHeaderCellAlign.Right,
    sort: TableHeaderCellSort.Descending,
    children: 'Orders',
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
