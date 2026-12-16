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
import { ThemeMode } from '../../theme/ThemeProvider';
import { TableHeaderCell, TableHeaderCellAlign, TableHeaderCellSort } from './TableHeaderCell';
import { withEventLogging } from '../../storybook/events';

const getEnumValues = <T extends Record<string, string>>(options: T): T[keyof T][] =>
  Object.entries(options)
    .filter(([key]) => key !== 'displayName' && key !== '__docgenInfo')
    .map(([, value]) => value as T[keyof T]);

// Width of the demo table around a header cell. A frame size for the story, not a design value.
const DEMO_WIDTH = 240;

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
  decorators: [
    withEventLogging,
    (Story) => (
      <table style={{ tableLayout: 'fixed', width: DEMO_WIDTH }}>
        <thead>
          <tr>
            <Story />
          </tr>
        </thead>
      </table>
    ),
  ],
} satisfies Meta<typeof TableHeaderCell>;

export default meta;

type Story = StoryObj<typeof meta>;

const tableStyle = { tableLayout: 'fixed', width: DEMO_WIDTH } as const;

const renderAllVariants: NonNullable<Story['render']> = (args) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--padding-xl)' }}>
    {getEnumValues(TableHeaderCellAlign).map((align) => (
      <table key={align} style={tableStyle}>
        <thead>
          {getEnumValues(TableHeaderCellSort).map((sort) => (
            <tr key={sort}>
              <TableHeaderCell {...args} align={align} sort={sort}>
                {align} / {sort}
              </TableHeaderCell>
            </tr>
          ))}
        </thead>
      </table>
    ))}
  </div>
);

/** The default TableHeaderCell: an unsorted column. The sort icon shows on hover and focus. Start here. */
export const Default: Story = {};

/** Left for text and identifiers, right for numbers. Hover a header to see where the sort icon sits. */
export const Alignments: Story = {
  decorators: [],
  render: (args) => (
    <table style={tableStyle}>
      <thead>
        {getEnumValues(TableHeaderCellAlign).map((align) => (
          <tr key={align}>
            <TableHeaderCell {...args} align={align}>
              {align}
            </TableHeaderCell>
          </tr>
        ))}
      </thead>
    </table>
  ),
};

/** The sort direction. A sorted column sets `aria-sort` and shows its arrow at all times. */
export const Sorts: Story = {
  decorators: [],
  render: (args) => (
    <table style={tableStyle}>
      <thead>
        {getEnumValues(TableHeaderCellSort).map((sort) => (
          <tr key={sort}>
            <TableHeaderCell {...args} sort={sort}>
              {sort}
            </TableHeaderCell>
          </tr>
        ))}
      </thead>
    </table>
  ),
};

/** A column that cannot be sorted has no sort icon. */
export const WithoutSortIcon: Story = { args: { showSortIcon: false } };

/** A right-aligned column sorted from high to low, for example a numeric column. */
export const SortedNumeric: Story = {
  args: { align: TableHeaderCellAlign.Right, sort: TableHeaderCellSort.Descending, children: 'Orders' },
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
