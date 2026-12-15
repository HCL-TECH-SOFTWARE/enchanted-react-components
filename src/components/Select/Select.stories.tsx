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
import type { ReactNode } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import { Select, SelectSize } from './Select';
import type { SelectOption, SelectProps } from './Select';
import { ThemeMode } from '../../theme/ThemeProvider';
import { Button, ButtonVariant } from '../Button';

/**
 * Values of an `as const` object. Storybook's docgen plugin adds `displayName` (a string) and
 * `__docgenInfo` (an object) to these exports, and `Object.values` would return both as extra values.
 */
const values = <T extends Record<string, string>>(options: T): T[keyof T][] =>
  Object.entries(options)
    .filter(([key]) => key !== 'displayName' && key !== '__docgenInfo')
    .map(([, value]) => value as T[keyof T]);

/** The Figma frame width (240px), built from a spacing token so the story hard-codes no length. */
const fieldWidth = 'calc(var(--padding-md) * 20)';

const options: SelectOption[] = [
  { value: 'item-1', label: 'Item 1' },
  { value: 'item-2', label: 'Item 2' },
  { value: 'item-3', label: 'Item 3' },
  { value: 'item-4', label: 'Item 4' },
];

/** Lays fields out in a wrapping row with space between them. */
const Row = ({ children }: { children: ReactNode }) => (
  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-start', gap: 'calc(var(--padding-sm) * 2)' }}>
    {children}
  </div>
);

const meta = {
  title: 'Components/Inputs/Select',
  component: Select,
  tags: ['autodocs'],
  args: { label: 'Label', placeholder: 'Placeholder', options, style: { width: fieldWidth } },
  argTypes: {
    size: { control: 'select', options: values(SelectSize) },
    // Option lists, slots and objects are structured data, which has no useful control.
    options: { control: false },
    menu: { control: false },
    labelProps: { control: false },
  },
} satisfies Meta<typeof Select>;

export default meta;

type Story = StoryObj<typeof meta>;

/** A labelled, empty select with four options. Start here: every other story changes one thing about it. */
export const Default: Story = {};

/** `medium` is the default; `small` suits dense layouts such as table cells and toolbars. Figma `size`. */
export const Sizes: Story = {
  render: (args) => (
    <Row>
      {values(SelectSize).map((size) => (
        <Select key={size} {...args} size={size} label={size} />
      ))}
    </Row>
  ),
};

/** `defaultValue` (or `value`) chooses an option, whose label then shows in the trigger. */
export const Filled: Story = { args: { defaultValue: 'item-2' } };

/** `defaultOpen` shows the popup list; the caret points up while it is open. Figma `open`. */
export const Open: Story = { args: { defaultOpen: true, defaultValue: 'item-2' } };

/** `invalid` switches to error colors, adds the warning icon and shows the `errorMessage`. Figma `invalid`. */
export const Invalid: Story = { args: { invalid: true, errorMessage: 'Error message' } };

/** `disabled` blocks interaction and dims the field and label. Figma `disabled`. */
export const Disabled: Story = { args: { disabled: true } };

/** `readOnly` shows the chosen option as plain text, without a border, fill or caret. Figma `readOnly`. */
export const ReadOnly: Story = { args: { readOnly: true, defaultValue: 'item-2' } };

/** `required` adds the asterisk after the label and marks the select required. */
export const Required: Story = { args: { required: true } };

/** Supporting text under the field, for context the label alone cannot give. Figma `helperText`. */
export const WithHelperText: Story = { args: { helperText: 'This is a helper text.' } };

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
 * Controlled use: the parent owns `value` and updates it from `onValueChange`, for example to validate
 * on change or enable an action once a value is chosen. The buttons outside the select stand for other code
 * that sets or clears the choice, and the select follows. It documents the API for developers and has no
 * Figma state, so Chromatic does not snapshot it.
 */
export const Controlled: Story = {
  parameters: { chromatic: { disableSnapshot: true } },
  render: (args) => {
    const [value, setValue] = useState<string | null>('item-1');
    return (
      <div style={{ display: 'grid', gap: 'var(--gap-sm)', fontFamily: 'var(--font-family)' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 'var(--gap-sm)' }}>
          <Button variant={ButtonVariant.Contained} onClick={() => setValue('item-3')}>Choose Item 3 from outside</Button>
          <Button variant={ButtonVariant.Contained} onClick={() => setValue(null)}>Clear from outside</Button>
          <output>Parent state: {value ?? 'none'}</output>
        </div>
        <Select
          {...args}
          value={value}
          onValueChange={setValue}
          helperText={`Chosen: ${options.find((option) => option.value === value)?.label ?? 'none'}`}
        />
      </div>
    );
  },
  play: async ({ canvasElement }) => {
    const root = await findRoot(canvasElement);
    if (!root) return;
    const view = within(root);
    const trigger = await view.findByRole('combobox', { name: 'Label' });
    await expect(trigger).toHaveTextContent('Item 1');

    // The parent changes the value: the select and its helper text follow.
    await userEvent.click(view.getByRole('button', { name: 'Choose Item 3 from outside' }));
    await waitFor(() => expect(trigger).toHaveTextContent('Item 3'));
    await expect(view.getByText('Chosen: Item 3')).toBeInTheDocument();
    await userEvent.click(view.getByRole('button', { name: 'Clear from outside' }));
    await waitFor(() => expect(trigger).not.toHaveTextContent('Item 3'));
    await expect(view.getByText('Parent state: none')).toBeInTheDocument();

    // The user changes the value: the parent state follows.
    await userEvent.click(trigger);
    await userEvent.click(await view.findByRole('option', { name: 'Item 2' }));
    await waitFor(() => expect(trigger).toHaveTextContent('Item 2'));
    await expect(view.getByText('Parent state: item-2')).toBeInTheDocument();
  },
};

const states: Array<{ name: string; props: Partial<SelectProps> }> = [
  { name: 'Default', props: {} },
  { name: 'Filled', props: { defaultValue: 'item-2' } },
  { name: 'Invalid', props: { invalid: true, errorMessage: 'Error message' } },
  { name: 'Invalid filled', props: { invalid: true, errorMessage: 'Error message', defaultValue: 'item-2' } },
  { name: 'Disabled', props: { disabled: true } },
  { name: 'Disabled filled', props: { disabled: true, defaultValue: 'item-2' } },
  { name: 'Read only', props: { readOnly: true, defaultValue: 'item-2' } },
];

const columns: Array<{ name: string; props: Partial<SelectProps> }> = [
  { name: 'Medium', props: { size: SelectSize.Medium } },
  { name: 'Small', props: { size: SelectSize.Small } },
];

/**
 * Every state and size in the light theme, for visual regression review. Not
 * documentation: learn from the stories above. The open popup, hover and focus are checked by hand.
 */
export const AllVariantsLight: Story = {
  name: 'AllVariants-Light',
  tags: ['visual'],
  globals: { theme: ThemeMode.Light },
  render: (args) => (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: `repeat(${columns.length}, ${fieldWidth})`,
        gap: 'calc(var(--padding-sm) * 3) calc(var(--padding-sm) * 2)',
        alignItems: 'start',
      }}
    >
      {states.map((state) =>
        columns.map((column) => (
          <Select
            key={`${state.name}-${column.name}`}
            {...args}
            {...column.props}
            {...state.props}
            inverse={false}
            label={`${state.name}, ${column.name}`}
          />
        )),
      )}
    </div>
  ),
};

/**
 * Every state and size in the dark theme, for visual regression review. Not
 * documentation: learn from the stories above. The open popup, hover and focus are checked by hand.
 */
export const AllVariantsDark: Story = {
  name: 'AllVariants-Dark',
  tags: ['visual'],
  globals: { theme: ThemeMode.Dark },
  render: (args) => (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: `repeat(${columns.length}, ${fieldWidth})`,
        gap: 'calc(var(--padding-sm) * 3) calc(var(--padding-sm) * 2)',
        alignItems: 'start',
      }}
    >
      {states.map((state) =>
        columns.map((column) => (
          <Select
            key={`${state.name}-${column.name}`}
            {...args}
            {...column.props}
            {...state.props}
            inverse={false}
            label={`${state.name}, ${column.name}`}
          />
        )),
      )}
    </div>
  ),
};
