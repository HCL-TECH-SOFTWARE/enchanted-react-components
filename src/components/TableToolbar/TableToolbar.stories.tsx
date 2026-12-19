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
import DeleteIcon from '@hcl-software/enchanted-icons-react/carbon/es/delete';
import DownloadIcon from '@hcl-software/enchanted-icons-react/carbon/es/download';
import MoveIcon from '@hcl-software/enchanted-icons-react/carbon/es/folder--move-to';
import OverflowMenuIcon from '@hcl-software/enchanted-icons-react/carbon/es/overflow-menu--horizontal';
import { ButtonColor } from '../Button';
import { TableToolbar } from './TableToolbar';
import type { TableToolbarAction } from './TableToolbar';

const iconActions: TableToolbarAction[] = [
  { label: 'Download', icon: <DownloadIcon /> },
  { label: 'Move', icon: <MoveIcon /> },
  { label: 'Delete', icon: <DeleteIcon />, color: ButtonColor.Error },
  { label: 'More actions', icon: <OverflowMenuIcon /> },
];

const labelledActions: TableToolbarAction[] = [
  { label: 'Download' },
  { label: 'Move' },
  { label: 'Delete', color: ButtonColor.Error },
];

const meta = {
  // Chromatic snapshots only the AllVariants stories, which cover this component in both themes.
  parameters: { chromatic: { disableSnapshot: true } },
  title: 'Components/Data display/TableToolbar',
  component: TableToolbar,
  tags: ['autodocs'],
  args: {
    'aria-label': 'Table actions',
    selectionLabel: '2 selected',
    clearSelectionLabel: 'Clear selection',
    actions: iconActions,
  },
} satisfies Meta<typeof TableToolbar>;

export default meta;

type Story = StoryObj<typeof meta>;

const renderAllVariants: NonNullable<Story['render']> = (args) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--padding-xl)' }}>
    <TableToolbar {...args} aria-label="Icon actions" />
    <TableToolbar {...args} aria-label="Labelled actions" actions={labelledActions} />
  </div>
);

/**
 * The bulk-action bar for the selected rows: clear selection, the selection count, a separator and
 * the actions. It is one tab stop, and the arrow keys move between the buttons. Start here.
 */
export const Default: Story = {};

/** Actions with text labels instead of icons. */
export const WithLabels: Story = { args: { actions: labelledActions } };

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
