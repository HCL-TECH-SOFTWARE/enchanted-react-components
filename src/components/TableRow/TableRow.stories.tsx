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
import { Checkbox } from '../Checkbox';
import { TableCell, TableCellType } from '../TableCell';
import { Table, TableSize } from '../Table';
import { TableRow } from './TableRow';

const getEnumValues = <T extends Record<string, string>>(options: T): T[keyof T][] =>
  Object.entries(options)
    .filter(([key]) => key !== 'displayName' && key !== '__docgenInfo')
    .map(([, value]) => value as T[keyof T]);

const sampleCells = (
  <>
    <TableCell>Dave Jones</TableCell>
    <TableCell>Administrator</TableCell>
    <TableCell type={TableCellType.Number}>1,250</TableCell>
  </>
);

const meta = {
  // Chromatic snapshots only the AllVariants stories, which cover this component in both themes.
  parameters: { chromatic: { disableSnapshot: true } },
  title: 'Components/Data display/TableRow',
  component: TableRow,
  tags: ['autodocs'],
  args: { children: sampleCells },
  argTypes: {
    size: { control: 'select', options: getEnumValues(TableSize) },
  },
  // A row only makes sense inside a table.
  // Stories that render their own table set the `ownTable` parameter to skip this frame.
  decorators: [
    (Story, { parameters }) =>
      parameters.ownTable ? (
        <Story />
      ) : (
        <Table>
          <Story />
        </Table>
      ),
  ],
} satisfies Meta<typeof TableRow>;

export default meta;

type Story = StoryObj<typeof meta>;

const renderAllVariants: NonNullable<Story['render']> = (args) => (
  <Table>
    {getEnumValues(TableSize).flatMap((size) => [
      <TableRow key={`${size}-default`} {...args} size={size} />,
      <TableRow
        key={`${size}-selected`}
        {...args}
        size={size}
        selected
        showCheckboxAtRest
        checkbox={<Checkbox aria-label="Select Dave Jones" disablePadding checked />}
      />,
      <TableRow
        key={`${size}-checkbox`}
        {...args}
        size={size}
        showCheckboxAtRest
        checkbox={<Checkbox aria-label="Select Dave Jones" disablePadding />}
      />,
    ])}
  </Table>
);

/** The default TableRow: cells only. Hover the row to see its fill. Start here. */
export const Default: Story = {};

/** The row heights: small is 36px, medium 48px and large 56px. Set the same size on the table, the rows and the cells. */
export const Sizes: Story = {
  parameters: { ownTable: true },
  render: (args) => (
    <Table>
      {getEnumValues(TableSize).map((size) => (
        <TableRow key={size} {...args} size={size}>
          <TableCell>{size}</TableCell>
          <TableCell>Administrator</TableCell>
          <TableCell type={TableCellType.Number}>1,250</TableCell>
        </TableRow>
      ))}
    </Table>
  ),
};

/** A row with a checkbox. The checkbox shows on hover and focus, so hover the row to see it. */
export const WithCheckbox: Story = {
  args: {
    checkbox: <Checkbox aria-label="Select Dave Jones" disablePadding />,
  },
};

/** A selected row has a tinted fill and a checked checkbox. Never rely on the fill alone. */
export const Selected: Story = {
  args: {
    selected: true,
    checkbox: <Checkbox aria-label="Select Dave Jones" disablePadding checked />,
  },
};

/** Once any row is selected, show the checkbox of every row at rest. */
export const CheckboxAtRest: Story = {
  args: {
    showCheckboxAtRest: true,
    checkbox: <Checkbox aria-label="Select Dave Jones" disablePadding />,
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
