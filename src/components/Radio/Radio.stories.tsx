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
import { RadioGroup } from '@base-ui/react/radio-group';
import { Direction, ThemeMode } from '../../theme';
import { Radio, RadioDisablePadding, RadioInvalid } from './Radio';

/**
 * Entries of a const object without Storybook's injected metadata (`displayName` and
 * `__docgenInfo`), which docgen attaches as enumerable properties and would render as extra values.
 */
const getEntries = <T extends Record<string, unknown>>(options: T) =>
  Object.entries(options).filter(([key]) => key !== 'displayName' && key !== '__docgenInfo') as [
    string,
    T[keyof T],
  ][];

const getValues = <T extends Record<string, unknown>>(options: T) => getEntries(options).map(([, value]) => value);

const renderAllVariants: NonNullable<Story['render']> = (args) => (
  <div style={{ display: 'grid', gap: 'var(--gap-sm)', fontFamily: 'var(--font-family)' }}>
    {getValues(RadioInvalid).flatMap((invalid) =>
      getValues(RadioDisablePadding).flatMap((disablePadding) =>
        [false, true].map((disabled) => (
          <RadioGroup
            key={`${String(invalid)}-${String(disablePadding)}-${String(disabled)}`}
            aria-label="All variants"
            defaultValue="checked"
          >
            <Radio {...args} value="unchecked" label="Unchecked" {...{ invalid, disablePadding, disabled }} />
            <Radio {...args} value="checked" label="Checked" {...{ invalid, disablePadding, disabled }} />
            <Radio
              {...args}
              value="helper"
              label="With helper text"
              helperText="Helper text"
              showHelperText
              {...{ invalid, disablePadding, disabled }}
            />
          </RadioGroup>
        )),
      ),
    )}
  </div>
);

const meta = {
  // Chromatic snapshots only the AllVariants stories, which cover this component in both themes.
  parameters: { chromatic: { disableSnapshot: true } },
  title: 'Components/Inputs/Radio',
  component: Radio,
  tags: ['autodocs'],
  args: { value: 'option', label: 'Label' },
  argTypes: {
    invalid: { control: 'select', options: getValues(RadioInvalid) },
    disablePadding: { control: 'select', options: getValues(RadioDisablePadding) },
  },
  // A radio only makes sense inside a group, which owns the checked state. The Base UI group is
  // used so that the Radio stories do not depend on the RadioGroup component.
  decorators: [
    (Story) => (
      <RadioGroup aria-label="Options">
        <Story />
      </RadioGroup>
    ),
  ],
} satisfies Meta<typeof Radio>;

export default meta;

type Story = StoryObj<typeof meta>;

/** One unchecked radio with a label. Start here: every other story changes one thing about it. */
export const Default: Story = {};

/** `False` for a valid radio, `True` for an invalid one. Set it on every radio of an invalid group. */
export const Invalid: Story = {
  render: (args) => (
    <RadioGroup aria-label="Invalid">
      {getEntries(RadioInvalid).map(([name, invalid]) => (
        <Radio key={name} {...args} value={name} label={`invalid ${name}`} invalid={invalid} />
      ))}
    </RadioGroup>
  ),
};

/** `True` removes the vertical padding, for dense layouts such as tables and toolbars. */
export const DisablePadding: Story = {
  render: (args) => (
    <RadioGroup aria-label="Padding">
      {getEntries(RadioDisablePadding).map(([name, disablePadding]) => (
        <Radio key={name} {...args} value={name} label={`disablePadding ${name}`} disablePadding={disablePadding} />
      ))}
    </RadioGroup>
  ),
};

/** Use helper text for a short hint that the label alone does not carry. */
export const WithHelperText: Story = {
  args: { helperText: 'Helper text', showHelperText: true },
};

/** A disabled radio cannot be selected and is skipped by the keyboard. */
export const Disabled: Story = {
  args: { disabled: true },
};

/** Review the full Radio state matrix against the light theme during visual regression checks. */
export const AllVariantsLight: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Light',
  tags: ['visual'],
  globals: { theme: ThemeMode.Light },
  render: renderAllVariants,
};

/** Review the full Radio state matrix against the dark theme during visual regression checks. */
export const AllVariantsDark: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Dark',
  tags: ['visual'],
  globals: { theme: ThemeMode.Dark },
  render: renderAllVariants,
};

/** Review the full Radio state matrix against the light theme during visual regression checks. Same as the left-to-right story, in right-to-left (RTL). */
export const AllVariantsLightRtl: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Light-RTL',
  tags: ['visual'],
  globals: { theme: ThemeMode.Light, direction: Direction.Rtl },
  render: renderAllVariants,
};

/** Review the full Radio state matrix against the dark theme during visual regression checks. Same as the left-to-right story, in right-to-left (RTL). */
export const AllVariantsDarkRtl: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Dark-RTL',
  tags: ['visual'],
  globals: { theme: ThemeMode.Dark, direction: Direction.Rtl },
  render: renderAllVariants,
};
