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
import { Button, ButtonVariant } from '../Button';
import { expect, fn, userEvent, waitFor, within } from 'storybook/test';
import { ThemeMode } from '../../theme';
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

// Stories render inside the ThemeProvider boundary, so `within(canvasElement)` cannot see the component:
// with an open shadow root it lives under `host.shadowRoot`, and with `none` directly under the host.
// A closed root cannot be queried at all, so the play functions skip their checks in that mode.
const findRoot = async (canvasElement: HTMLElement): Promise<HTMLElement | null> => {
  const host = canvasElement.firstElementChild as HTMLElement | null;
  if (!host) return null;
  await waitFor(() => expect(host.shadowRoot ?? host.firstElementChild).not.toBeNull(), { timeout: 1000 }).catch(
    () => undefined,
  );
  if (!host.shadowRoot && !host.firstElementChild) return null;
  return (host.shadowRoot ?? host) as unknown as HTMLElement;
};

/**
 * Controlled use: the parent owns `value` and updates it from `onValueChange`. The buttons outside the group
 * stand for other code that chooses an option, and the group follows without calling `onValueChange`.
 */
export const Controlled: Story = {
  parameters: { chromatic: { disableSnapshot: true } },
  args: { onValueChange: fn() },
  render: (args) => {
    const [value, setValue] = useState('b');
    return (
      <div style={{ display: 'grid', gap: 'var(--gap-sm)', fontFamily: 'var(--font-family)' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 'var(--gap-sm)' }}>
          <Button variant={ButtonVariant.Contained} onClick={() => setValue('c')}>Choose C from outside</Button>
          <Button variant={ButtonVariant.Contained} onClick={() => setValue('a')}>Choose A from outside</Button>
          <output>Parent state: {value}</output>
        </div>
        <RadioGroup
          {...args}
          value={value}
          onValueChange={(next, event) => {
            setValue(String(next));
            args.onValueChange?.(next, event);
          }}
        />
      </div>
    );
  },
  play: async ({ canvasElement, args }) => {
    const root = await findRoot(canvasElement);
    if (!root) return;
    const view = within(root);
    // The four options have the same label, so they are told apart by their order: a, b, c, d.
    const radios = await view.findAllByRole('radio');
    const checked = () => radios.map((radio) => radio.getAttribute('aria-checked'));
    await expect(checked()).toEqual(['false', 'true', 'false', 'false']);

    // The parent changes the value: the group follows, and `onValueChange` is not called.
    await userEvent.click(view.getByRole('button', { name: 'Choose C from outside' }));
    await expect(checked()).toEqual(['false', 'false', 'true', 'false']);
    await expect(view.getByText('Parent state: c')).toBeInTheDocument();
    await userEvent.click(view.getByRole('button', { name: 'Choose A from outside' }));
    await expect(checked()).toEqual(['true', 'false', 'false', 'false']);
    await expect(args.onValueChange).not.toHaveBeenCalled();

    // The user changes the value: the callback runs and the parent state follows.
    const last = radios[3];
    if (!last) return;
    await userEvent.click(last);
    await expect(args.onValueChange).toHaveBeenCalledWith('d', expect.anything());
    await expect(checked()).toEqual(['false', 'false', 'false', 'true']);
    await expect(view.getByText('Parent state: d')).toBeInTheDocument();
  },
};

/** Review the full RadioGroup state matrix against the light theme during visual regression checks. */
export const AllVariantsLight: Story = {
  name: 'AllVariants-Light',
  tags: ['visual'],
  globals: { theme: ThemeMode.Light },
  render: renderAllVariants,
};

/** Review the full RadioGroup state matrix against the dark theme during visual regression checks. */
export const AllVariantsDark: Story = {
  name: 'AllVariants-Dark',
  tags: ['visual'],
  globals: { theme: ThemeMode.Dark },
  render: renderAllVariants,
};
