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
import { Progress, ProgressSize } from './Progress';

/**
 * Extract values from const objects while filtering out Storybook's injected metadata
 * (`displayName` and `__docgenInfo`).
 */
const getEnumValues = <T extends Record<string, string>>(options: T): T[keyof T][] =>
  Object.entries(options)
    .filter(([key]) => key !== 'displayName' && key !== '__docgenInfo')
    .map(([, value]) => value as T[keyof T]);

const meta = {
  // Chromatic snapshots only the AllVariants stories, which cover this component in both themes.
  parameters: { chromatic: { disableSnapshot: true } },
  title: 'Components/Feedback/Progress',
  component: Progress,
  tags: ['autodocs'],
  args: { 'aria-label': 'Progress' },
  argTypes: {
    size: { control: 'select', options: getEnumValues(ProgressSize) },
    value: { control: { type: 'range', min: 0, max: 100, step: 1 } },
  },
} satisfies Meta<typeof Progress>;

export default meta;

type Story = StoryObj<typeof meta>;

/** A determinate ring at 25%. Start here: set `value` to `null` for the turning arc. */
export const Default: Story = { args: { value: 25 } };

/** `showValue` shows the percentage inside the ring. The text grows with the size, and `small` never shows it. */
export const WithValue: Story = { args: { value: 25, showValue: true } };

const rowStyle = {
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: 'calc(var(--padding-sm) * 4)',
} as const;

/** The four sizes. `small` (16px) has no value text, so it also fits inside a button. */
export const Sizes: Story = {
  render: (args) => (
    <div style={rowStyle}>
      {getEnumValues(ProgressSize).map((size) => (
        <Progress key={size} {...args} size={size} />
      ))}
    </div>
  ),
};

/** Without a `value` the duration is unknown: a quarter arc turns around the ring until the task ends. */
export const Indeterminate: Story = {
  args: { value: null },
  render: (args) => (
    <div style={rowStyle}>
      {getEnumValues(ProgressSize).map((size) => (
        <Progress key={size} {...args} size={size} />
      ))}
    </div>
  ),
};

const renderMatrix: NonNullable<Story['render']> = (args) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 'calc(var(--padding-sm) * 4)' }}>
    {[25, 75, null].map((value) => (
      <div key={String(value)} style={rowStyle}>
        {getEnumValues(ProgressSize).map((size) => (
          <Progress key={size} {...args} size={size} value={value} showValue />
        ))}
      </div>
    ))}
  </div>
);

/** Every size and value (25%, 75%, indeterminate), in the light theme, for visual regression review. Not documentation. */
export const AllVariantsLight: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Light',
  tags: ['visual'],
  globals: { theme: ThemeMode.Light },
  render: renderMatrix,
};

/** Every size and value (25%, 75%, indeterminate), in the dark theme, for visual regression review. Not documentation. */
export const AllVariantsDark: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Dark',
  tags: ['visual'],
  globals: { theme: ThemeMode.Dark },
  render: renderMatrix,
};

/** Every size and value (25%, 75%, indeterminate), in the light theme, for visual regression review. Not documentation. Same as the left-to-right story, in right-to-left (RTL). */
export const AllVariantsLightRtl: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Light-RTL',
  tags: ['visual'],
  globals: { theme: ThemeMode.Light, direction: Direction.Rtl },
  render: renderMatrix,
};

/** Every size and value (25%, 75%, indeterminate), in the dark theme, for visual regression review. Not documentation. Same as the left-to-right story, in right-to-left (RTL). */
export const AllVariantsDarkRtl: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Dark-RTL',
  tags: ['visual'],
  globals: { theme: ThemeMode.Dark, direction: Direction.Rtl },
  render: renderMatrix,
};
