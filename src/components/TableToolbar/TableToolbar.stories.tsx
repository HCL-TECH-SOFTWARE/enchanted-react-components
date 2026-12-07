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
import { Toolbar } from '@base-ui/react/toolbar';
import CloseIcon from '@hcl-software/enchanted-icons-react/carbon/es/close';
import DeleteIcon from '@hcl-software/enchanted-icons-react/carbon/es/delete';
import DownloadIcon from '@hcl-software/enchanted-icons-react/carbon/es/download';
import MoveIcon from '@hcl-software/enchanted-icons-react/carbon/es/folder--move-to';
import OverflowMenuIcon from '@hcl-software/enchanted-icons-react/carbon/es/overflow-menu--horizontal';
import { Button, ButtonColor, ButtonSize, ButtonVariant } from '../Button';
import { TableToolbar } from './TableToolbar';

const iconButton = (
  label: string,
  icon: React.ReactNode,
  color: typeof ButtonColor.Neutral | typeof ButtonColor.Error = ButtonColor.Neutral
) => (
  <Toolbar.Button
    render={
      <Button
        variant={ButtonVariant.Text}
        color={color}
        size={ButtonSize.Medium}
        iconButton
        aria-label={label}
        icon={icon}
      />
    }
  />
);

const bulkActions = (
  <>
    {iconButton('Clear selection', <CloseIcon />)}
    <span role="status" style={{ padding: '0 var(--padding-md) 0 var(--padding-xxs)' }}>
      2 selected
    </span>
    <Toolbar.Separator
      style={{
        // Figma: a 24px high, 1px wide separator.
        height: 'var(--size-icon-lg)',
        width: 1,
        background: 'var(--color-border-secondary)',
      }}
    />
    {iconButton('Download', <DownloadIcon />)}
    {iconButton('Move', <MoveIcon />)}
    {iconButton('Delete', <DeleteIcon />, ButtonColor.Error)}
    {iconButton('More actions', <OverflowMenuIcon />)}
  </>
);

const meta = {
  title: 'Components/Data display/TableToolbar',
  component: TableToolbar,
  tags: ['autodocs'],
  args: { 'aria-label': 'Table actions', children: bulkActions },
} satisfies Meta<typeof TableToolbar>;

export default meta;

type Story = StoryObj<typeof meta>;

const labelledActions = (
  <>
    <Toolbar.Button
      render={
        <Button variant={ButtonVariant.Text} color={ButtonColor.Neutral}>
          Download
        </Button>
      }
    />
    <Toolbar.Button
      render={
        <Button variant={ButtonVariant.Text} color={ButtonColor.Neutral}>
          Move
        </Button>
      }
    />
    <Toolbar.Button
      render={
        <Button variant={ButtonVariant.Text} color={ButtonColor.Error}>
          Delete
        </Button>
      }
    />
  </>
);

const renderAllVariants: NonNullable<Story['render']> = (args) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--padding-xl)' }}>
    <TableToolbar {...args} aria-label="Icon actions" />
    <TableToolbar {...args} aria-label="Labelled actions">
      {labelledActions}
    </TableToolbar>
  </div>
);

/**
 * The bulk-action bar for the selected rows: clear selection, the selection count, a separator and
 * the actions. It is one tab stop, and the arrow keys move between the buttons. Start here.
 */
export const Default: Story = {};

/** Actions with text labels instead of icons. */
export const WithLabels: Story = { args: { children: labelledActions } };

/** A visual-regression matrix for the light theme. Not documentation: see the axis stories above. */
export const AllVariantsLight: Story = {
  name: 'AllVariants-Light',
  tags: ['visual'],
  globals: { theme: ThemeMode.Light },
  render: renderAllVariants,
};

/** A visual-regression matrix for the dark theme. Not documentation: see the axis stories above. */
export const AllVariantsDark: Story = {
  name: 'AllVariants-Dark',
  tags: ['visual'],
  globals: { theme: ThemeMode.Dark },
  render: renderAllVariants,
};
