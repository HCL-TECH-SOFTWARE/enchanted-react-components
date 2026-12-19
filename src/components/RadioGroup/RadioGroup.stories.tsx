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
import { Radio } from '../Radio';
import { RadioGroup, RadioGroupInvalid, RadioGroupOrientation } from './RadioGroup';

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
    {getValues(RadioGroupOrientation).flatMap((orientation) =>
      getValues(RadioGroupInvalid).flatMap((invalid) =>
        [false, true].map((disabled) => (
          <RadioGroup
            key={`${orientation}-${String(invalid)}-${String(disabled)}`}
            {...args}
            orientation={orientation}
            invalid={invalid}
            disabled={disabled}
            defaultValue="b"
            showHelperText
            label={`${orientation}, invalid ${String(invalid)}, disabled ${String(disabled)}`}
          />
        )),
      ),
    )}
  </div>
);

const meta = {
  // Chromatic snapshots only the AllVariants stories, which cover this component in both themes.
  parameters: { chromatic: { disableSnapshot: true } },
  title: 'Components/Inputs/RadioGroup',
  component: RadioGroup,
  tags: ['autodocs'],
  args: {
    label: 'Label',
    errorMessage: 'Error message',
    helperText: 'This is a helper text.',
    children: [
      <Radio key="a" value="a" label="Label" />,
      <Radio key="b" value="b" label="Label" />,
      <Radio key="c" value="c" label="Label" />,
      <Radio key="d" value="d" label="Label" />,
    ],
  },
  argTypes: {
    orientation: { control: 'select', options: getValues(RadioGroupOrientation) },
    invalid: { control: 'select', options: getValues(RadioGroupInvalid) },
  },
} satisfies Meta<typeof RadioGroup>;

export default meta;

type Story = StoryObj<typeof meta>;

/** A labelled group of radios where choosing one unchecks the others. Start here. */
export const Default: Story = {};

/** `vertical` stacks the radios, `horizontal` puts them in a row that wraps. */
export const Orientation: Story = {
  render: (args) => (
    <>
      {getValues(RadioGroupOrientation).map((orientation) => (
        <RadioGroup key={orientation} {...args} orientation={orientation} label={orientation} />
      ))}
    </>
  ),
};

/** `True` draws the group in the error colors with an error icon and its error message. */
export const Invalid: Story = {
  render: (args) => (
    <>
      {getEntries(RadioGroupInvalid).map(([name, invalid]) => (
        <RadioGroup key={name} {...args} invalid={invalid} label={`invalid ${name}`} />
      ))}
    </>
  ),
};

/** Use helper text for a short hint that applies to the whole group. */
export const WithHelperText: Story = {
  args: { showHelperText: true },
};

/** The checked radio comes from the group's `value` or `defaultValue`. */
export const Checked: Story = {
  args: { defaultValue: 'b' },
};

/** Disabling the group disables every radio in it. */
export const Disabled: Story = {
  args: { disabled: true, defaultValue: 'b' },
};

/** Without a visible label, name the group with `aria-label` instead. */
export const WithoutLabel: Story = {
  args: { showLabel: false, 'aria-label': 'Options' },
};

/** Review the full RadioGroup state matrix against the light theme during visual regression checks. */
export const AllVariantsLight: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Light',
  tags: ['visual'],
  globals: { theme: ThemeMode.Light },
  render: renderAllVariants,
};

/** Review the full RadioGroup state matrix against the dark theme during visual regression checks. */
export const AllVariantsDark: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Dark',
  tags: ['visual'],
  globals: { theme: ThemeMode.Dark },
  render: renderAllVariants,
};

/** Review the full RadioGroup state matrix against the light theme during visual regression checks. Same as the left-to-right story, in right-to-left (RTL). */
export const AllVariantsLightRtl: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Light-RTL',
  tags: ['visual'],
  globals: { theme: ThemeMode.Light, direction: Direction.Rtl },
  render: renderAllVariants,
};

/** Review the full RadioGroup state matrix against the dark theme during visual regression checks. Same as the left-to-right story, in right-to-left (RTL). */
export const AllVariantsDarkRtl: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Dark-RTL',
  tags: ['visual'],
  globals: { theme: ThemeMode.Dark, direction: Direction.Rtl },
  render: renderAllVariants,
};
