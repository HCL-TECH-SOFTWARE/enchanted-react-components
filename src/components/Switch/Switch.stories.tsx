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
import { Switch } from './Switch';

const meta = {
  title: 'Components/Inputs/Switch',
  component: Switch,
  tags: ['autodocs'],
  args: { label: 'Label' },
} satisfies Meta<typeof Switch>;

export default meta;

type Story = StoryObj<typeof meta>;

/** A switch with a label that turns a single setting on or off immediately. Start here. */
export const Default: Story = {};

/** Starts in the on position. Use `defaultChecked` when the component keeps its own state. */
export const Checked: Story = {
  args: { defaultChecked: true },
};

/** Adds supporting text below the label, linked to the switch as its description. */
export const WithHelperText: Story = {
  args: { helperText: 'Helper text' },
};

/** Blocks interaction when the setting cannot be changed right now. Shown off and on. */
export const Disabled: Story = {
  render: (args) => (
    <div style={{ display: 'flex', gap: 24 }}>
      <Switch {...args} disabled />
      <Switch {...args} disabled defaultChecked />
    </div>
  ),
};

/** For dark surfaces. Shown off, on, and disabled on a surface that stays dark in every theme. */
export const OnDarkSurface: Story = {
  render: (args) => (
    <div
      style={{
        display: 'flex',
        gap: 24,
        padding: 16,
        background: 'var(--color-background-canvas-inverse)',
      }}
    >
      <Switch {...args} inverse />
      <Switch {...args} inverse defaultChecked />
      <Switch {...args} inverse disabled />
    </div>
  ),
};

/** Keeps the state in the parent with `checked` and `onCheckedChange`. Click or press Space to toggle. */
export const Controlled: Story = {
  render: (args) => {
    const [on, setOn] = useState(false);
    return <Switch {...args} checked={on} onCheckedChange={setOn} />;
  },
};
