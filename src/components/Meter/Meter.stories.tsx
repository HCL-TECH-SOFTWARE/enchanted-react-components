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
import { Meter, MeterStatus } from './Meter';

const meta = {
  // Chromatic snapshots only the AllVariants stories, which cover this component in both themes.
  parameters: { chromatic: { disableSnapshot: true } },
  title: 'Components/Feedback/Meter',
  component: Meter,
  tags: ['autodocs'],
  args: { label: 'Label', value: 40, valueLabel: 'Text' },
} satisfies Meta<typeof Meter>;

export default meta;

type Story = StoryObj<typeof meta>;

/** A brand colored meter with a label and a value text. */
export const Default: Story = {};

/** Calls out a critical remaining value: error colored indicator, error icon and red helper text. */
export const Critical: Story = {
  args: { status: MeterStatus.Critical, showHelperText: true, helperText: 'Helper text' },
};

/** Use when the value approaches a limit: warning colored indicator and icon. */
export const Warning: Story = {
  args: { status: MeterStatus.Warning },
};

/** Use when the value is in a good range. */
export const Success: Story = {
  args: { status: MeterStatus.Success },
};

/** Dims the value and helper text when no value is available yet. */
export const NoValue: Story = {
  args: { status: MeterStatus.NoValue, value: 0, 'aria-valuetext': 'Not available', showHelperText: true, helperText: 'Helper text' },
};

/** Adds supporting text below the value. */
export const WithHelperText: Story = {
  args: { showHelperText: true, helperText: 'Helper text' },
};

// Every status with and without helper text, stacked.
const AllVariantsMatrix = () => (
  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, max-content)', gap: 'var(--gap-md)' }}>
    {Object.values(MeterStatus).map((status) =>
      [false, true].map((withHelperText) => (
        <Meter
          key={`${status}-${withHelperText}`}
          label="Label"
          value={status === MeterStatus.NoValue ? 0 : 40}
          valueLabel="Text"
          status={status}
          showHelperText={withHelperText}
          helperText="Helper text"
        />
      )),
    )}
  </div>
);

/** Visual regression snapshot of every status, with and without helper text, in the light theme. */
export const AllVariantsLight: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  tags: ['visual'],
  globals: { theme: ThemeMode.Light },
  render: () => <AllVariantsMatrix />,
};

/** Visual regression snapshot of every status, with and without helper text, in the dark theme. */
export const AllVariantsDark: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  tags: ['visual'],
  globals: { theme: ThemeMode.Dark },
  render: () => <AllVariantsMatrix />,
};

/** Visual regression snapshot of every status, with and without helper text, in the light theme. Same as the left-to-right story, in right-to-left (RTL). */
export const AllVariantsLightRtl: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  tags: ['visual'],
  globals: { theme: ThemeMode.Light, direction: Direction.Rtl },
  render: () => <AllVariantsMatrix />,
};

/** Visual regression snapshot of every status, with and without helper text, in the dark theme. Same as the left-to-right story, in right-to-left (RTL). */
export const AllVariantsDarkRtl: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  tags: ['visual'],
  globals: { theme: ThemeMode.Dark, direction: Direction.Rtl },
  render: () => <AllVariantsMatrix />,
};
