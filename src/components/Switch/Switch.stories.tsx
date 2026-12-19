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
import { Direction, ThemeMode } from '../../theme';
import { Switch } from './Switch';

const meta = {
  // Chromatic snapshots only the AllVariants stories, which cover this component in both themes.
  parameters: { chromatic: { disableSnapshot: true } },
  title: 'Components/Inputs/Switch',
  component: Switch,
  tags: ['autodocs'],
  args: { label: 'Label' },
} satisfies Meta<typeof Switch>;

export default meta;

type Story = StoryObj<typeof meta>;

/**
 * Toggles a single setting on or off, taking effect immediately. Use Checkbox when the choice is
 * part of a form that is confirmed separately.
 */
export const Default: Story = {};

/** Starts in the on position. Use `defaultChecked` when the component keeps its own state. */
export const Checked: Story = {
  args: { defaultChecked: true },
};

/**
 * Hides the visible label (Figma `showLabel` off) by omitting `label`. Without a visible label the
 * switch has no accessible name, so pass `aria-label` or `aria-labelledby`.
 */
export const WithoutLabel: Story = {
  args: { label: undefined, 'aria-label': 'Label' },
};

/** Adds supporting text below the label, linked to the switch as its description. */
export const WithHelperText: Story = {
  args: { helperText: 'Helper text' },
};

/** Blocks interaction when the setting cannot be changed right now. */
export const Disabled: Story = {
  args: { disabled: true },
};

// Off and on side by side for every combination of disabled and helper text.
const AllVariantsMatrix = () => (
  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, max-content)', gap: 'var(--gap-xxs) var(--padding-lg)' }}>
    {[false, true].map((withHelperText) =>
      [false, true].map((disabled) =>
        [false, true].map((checked) => (
          <Switch
            key={`${withHelperText}-${disabled}-${checked}`}
            label="Label"
            helperText={withHelperText ? 'Helper text' : undefined}
            disabled={disabled}
            defaultChecked={checked}
          />
        )),
      ),
    )}
  </div>
);

/** Visual regression snapshot of every off/on, enabled/disabled and helper text combination in the light theme. */
export const AllVariantsLight: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  tags: ['visual'],
  globals: { theme: ThemeMode.Light },
  render: () => <AllVariantsMatrix />,
};

/** Visual regression snapshot of every off/on, enabled/disabled and helper text combination in the dark theme. */
export const AllVariantsDark: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  tags: ['visual'],
  globals: { theme: ThemeMode.Dark },
  render: () => <AllVariantsMatrix />,
};

/** Visual regression snapshot of every off/on, enabled/disabled and helper text combination in the light theme. Same as the left-to-right story, in right-to-left (RTL). */
export const AllVariantsLightRtl: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  tags: ['visual'],
  globals: { theme: ThemeMode.Light, direction: Direction.Rtl },
  render: () => <AllVariantsMatrix />,
};

/** Visual regression snapshot of every off/on, enabled/disabled and helper text combination in the dark theme. Same as the left-to-right story, in right-to-left (RTL). */
export const AllVariantsDarkRtl: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  tags: ['visual'],
  globals: { theme: ThemeMode.Dark, direction: Direction.Rtl },
  render: () => <AllVariantsMatrix />,
};
