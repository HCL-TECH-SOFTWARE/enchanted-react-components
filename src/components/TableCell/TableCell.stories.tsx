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

import type { ReactNode } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { ThemeMode } from '../../theme/ThemeProvider';
import EditIcon from '@hcl-software/enchanted-icons-react/carbon/es/edit';
import OverflowMenuIcon from '@hcl-software/enchanted-icons-react/carbon/es/overflow-menu--vertical';
import { Avatar, AvatarSize } from '../Avatar';
import { Button, ButtonColor, ButtonSize, ButtonVariant } from '../Button';
import { Switch } from '../Switch';
import { Tag, TagType } from '../Tag';
import { TextField, TextFieldSize } from '../TextField';
import { TableCell, TableCellSize, TableCellType } from './TableCell';
import type { TableCellSizeType, TableCellTypeType } from './TableCell';
import { withEventLogging } from '../../storybook/events';

const getEnumValues = <T extends Record<string, string>>(options: T): T[keyof T][] =>
  Object.entries(options)
    .filter(([key]) => key !== 'displayName' && key !== '__docgenInfo')
    .map(([, value]) => value as T[keyof T]);

// Widths of the demo tables that force a cell to truncate or wrap. Frame sizes for the stories, not design values.
const TRUNCATED_DEMO_WIDTH = 160;
const MULTILINE_DEMO_WIDTH = 200;

const meta = {
  // Chromatic snapshots only the AllVariants stories, which cover this component in both themes.
  parameters: { chromatic: { disableSnapshot: true } },
  title: 'Components/Data display/TableCell',
  component: TableCell,
  tags: ['autodocs'],
  args: { children: 'Quarterly report' },
  argTypes: {
    type: { control: 'select', options: getEnumValues(TableCellType) },
    size: { control: 'select', options: getEnumValues(TableCellSize) },
  },
  // A cell only makes sense inside a table row.
  decorators: [
    withEventLogging,
    (Story) => (
      <table style={{ tableLayout: 'fixed', width: '100%' }}>
        <tbody>
          <tr>
            <Story />
          </tr>
        </tbody>
      </table>
    ),
  ],
} satisfies Meta<typeof TableCell>;

export default meta;

type Story = StoryObj<typeof meta>;

const tableStyle = { tableLayout: 'fixed', width: '100%' } as const;

/** Sample content for each cell type. Select and combobox have no Enchanted component yet, so they are left out. */
const typeContent: Partial<Record<TableCellTypeType, ReactNode>> = {
  [TableCellType.Text]: 'Administrator',
  [TableCellType.TextMultiline]: 'A long description that does not fit on one line and wraps onto a second line',
  [TableCellType.Number]: '1,250',
  [TableCellType.Identifier]: 'Dave Jones',
  [TableCellType.Tag]: <Tag type={TagType.Info}>In progress</Tag>,
  [TableCellType.Switch]: <Switch label="Active" defaultChecked />,
  [TableCellType.TextField]: <TextField size={TextFieldSize.Small} aria-label="Name" defaultValue="Input text" />,
};

const typesTable = (args: Story['args'], size: TableCellSizeType = TableCellSize.Medium) => (
  <table style={tableStyle}>
    <tbody>
      {getEnumValues(TableCellType).map((type) => (
        <tr key={type}>
          <TableCell
            {...args}
            type={type}
            size={size}
            avatar={
              type === TableCellType.Identifier ? (
                <Avatar size={size === TableCellSize.Small ? AvatarSize.Size24 : AvatarSize.Size32}>DJ</Avatar>
              ) : undefined
            }
            action1={
              type === TableCellType.Actions ? (
                <Button
                  variant={ButtonVariant.Text}
                  color={ButtonColor.Neutral}
                  size={ButtonSize.Small}
                  iconButton
                  aria-label="Edit"
                  icon={<EditIcon />}
                />
              ) : undefined
            }
            overflowMenu={
              type === TableCellType.Actions ? (
                <Button
                  variant={ButtonVariant.Text}
                  color={ButtonColor.Neutral}
                  size={ButtonSize.Small}
                  iconButton
                  aria-label="More actions"
                  icon={<OverflowMenuIcon />}
                />
              ) : undefined
            }
          >
            {typeContent[type]}
          </TableCell>
        </tr>
      ))}
    </tbody>
  </table>
);

const renderAllVariants: NonNullable<Story['render']> = (args) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--padding-xl)' }}>
    {getEnumValues(TableCellSize).map((size) => (
      <div key={size}>{typesTable(args, size)}</div>
    ))}
  </div>
);

/** The default TableCell: one line of text. Start here. */
export const Default: Story = {};

/** Every cell type, each with the content it is made for. Numbers and actions align to the end. */
export const Types: Story = {
  decorators: [],
  render: (args) => typesTable(args),
};

/** The two cell sizes: medium is 48px high, small is 36px for dense tables. */
export const Sizes: Story = {
  decorators: [],
  render: (args) => (
    <table style={tableStyle}>
      <tbody>
        {getEnumValues(TableCellSize).map((size) => (
          <tr key={size}>
            <TableCell {...args} size={size}>
              {size}
            </TableCell>
          </tr>
        ))}
      </tbody>
    </table>
  ),
};

/** An identifier cell: an avatar, the name and a caption under it. Use it with the large table size. */
export const Identifier: Story = {
  args: {
    type: TableCellType.Identifier,
    avatar: <Avatar size={AvatarSize.Size32}>DJ</Avatar>,
    caption: 'dave.jones@example.com',
    children: 'Dave Jones',
  },
};

/** A text cell with a caption under the text. */
export const WithCaption: Story = { args: { caption: 'Updated today' } };

/** A long text on one line ends with an ellipsis. Keep the full value reachable, for example in a tooltip. */
export const Truncated: Story = {
  args: { children: 'A very long text that does not fit into the width of the column and is cut off' },
  decorators: [
    (Story) => (
      <table style={{ tableLayout: 'fixed', width: TRUNCATED_DEMO_WIDTH }}>
        <tbody>
          <tr>
            <Story />
          </tr>
        </tbody>
      </table>
    ),
  ],
};

/** A text that wraps onto two lines. Use it with the large table size; it exists in the medium size only. */
export const Multiline: Story = {
  args: {
    type: TableCellType.TextMultiline,
    children: 'A long description that does not fit on one line and wraps onto a second line',
  },
  decorators: [
    (Story) => (
      <table style={{ tableLayout: 'fixed', width: MULTILINE_DEMO_WIDTH }}>
        <tbody>
          <tr>
            <Story />
          </tr>
        </tbody>
      </table>
    ),
  ],
};

/** An actions cell: up to two inline actions, then the overflow menu. Icon-only buttons need an `aria-label`. */
export const WithActions: Story = {
  args: {
    type: TableCellType.Actions,
    children: null,
    action1: (
      <Button
        variant={ButtonVariant.Text}
        color={ButtonColor.Neutral}
        size={ButtonSize.Small}
        iconButton
        aria-label="Edit Dave Jones"
        icon={<EditIcon />}
      />
    ),
    overflowMenu: (
      <Button
        variant={ButtonVariant.Text}
        color={ButtonColor.Neutral}
        size={ButtonSize.Small}
        iconButton
        aria-label="More actions for Dave Jones"
        icon={<OverflowMenuIcon />}
      />
    ),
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
