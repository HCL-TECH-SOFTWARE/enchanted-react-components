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
import { expect, fn, userEvent, waitFor, within } from 'storybook/test';
import SearchIcon from '@hcl-software/enchanted-icons-react/carbon/es/search';
import { ShadowRootType, ThemeMode } from '../../theme';
import { Combobox, ComboboxSize } from './Combobox';
import type { ComboboxOption, ComboboxProps } from './Combobox';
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

/** Sample content for the list. The component only provides the slot. */
const fruits: ComboboxOption[] = [
  { value: 'apple', label: 'Apple' },
  { value: 'banana', label: 'Banana' },
  { value: 'cherry', label: 'Cherry' },
  { value: 'grape', label: 'Grape' },
  { value: 'mango', label: 'Mango' },
];

/** Lets a story with a list open reserve room below the field, so the popup is not clipped in the docs page. */
const Row = ({ children }: { children: ReactNode }) => (
  <div
    style={{
      display: 'flex',
      flexWrap: 'wrap',
      alignItems: 'flex-start',
      gap: 'calc(var(--padding-sm) * 2)',
    }}
  >
    {children}
  </div>
);

const meta = {
  title: 'Components/Inputs/Combobox',
  component: Combobox,
  tags: ['autodocs'],
  args: {
    label: 'Label',
    placeholder: 'Placeholder',
    options: fruits,
    style: { width: fieldWidth },
  },
  argTypes: {
    size: { control: 'select', options: values(ComboboxSize) },
    // Slots and data are not useful as controls.
    options: { control: false },
    startAdornment: { control: false },
  },
} satisfies Meta<typeof Combobox>;

export default meta;

type Story = StoryObj<typeof meta>;

// Stories render inside the ThemeProvider boundary, so `within(canvasElement)` cannot see the field:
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

/** A labelled, empty field with a list to choose from. Start here: every other story changes one thing about it. */
export const Default: Story = {};

/** `medium` is the default; `small` suits dense layouts such as table cells and toolbars. Figma `size`. */
export const Sizes: Story = {
  render: (args) => (
    <Row>
      {values(ComboboxSize).map((size) => (
        <Combobox key={size} {...args} size={size} label={size} />
      ))}
    </Row>
  ),
};

/**
 * Typing filters the list, and clicking or pressing Enter on a row chooses it. The list closes and the
 * field shows the choice. The play function types, then chooses, and checks the callback.
 */
export const FiltersAndSelects: Story = {
  args: { onValueChange: fn() },
  // The synthetic typing of `userEvent` does not reach React's input handler inside a shadow root, so the
  // list never filters. Render this story without the boundary; the unit tests do the same.
  globals: { shadowRootType: ShadowRootType.None },
  play: async ({ canvasElement, args }) => {
    const root = await findRoot(canvasElement);
    if (!root) return;
    const view = within(root);
    const input = await view.findByRole('combobox', { name: 'Label' });
    await userEvent.click(input);
    await userEvent.type(input, 'ch');
    // Fails here, with a clear message, if the keystrokes never reached the input.
    await waitFor(() => expect(input).toHaveValue('ch'), { timeout: 3000 });
    // Filtering is applied after the input event, so wait for the non-matching row to leave the list.
    // The longer timeout covers slower CI runners such as Chromatic.
    await waitFor(() => expect(view.queryByRole('option', { name: 'Apple' })).toBeNull(), { timeout: 3000 });
    // Query again so the click never lands on a node from before the re-render.
    await userEvent.click(await view.findByRole('option', { name: 'Cherry' }));
    await expect(args.onValueChange).toHaveBeenCalledWith('cherry');
  },
};

/** `defaultValue` (or `value`) chooses an option at the start. Hover and focus the field to see its states; the × clears it. */
export const Filled: Story = { args: { defaultValue: 'apple' } };

/**
 * `multiple` lets the user choose several options. Each choice becomes a chip with its own remove button, and
 * the × clears them all. `showClearIcon` hides that clear-all button. Figma `multiple` and `showClearIcon`.
 */
export const Multiple: Story = {
  args: {
    multiple: true,
    defaultValue: ['apple', 'banana', 'cherry'],
    onValueChange: fn(),
  },
  play: async ({ canvasElement, args }) => {
    const root = await findRoot(canvasElement);
    if (!root) return;
    await userEvent.click(await within(root).findByRole('button', { name: 'Remove Banana' }));
    await expect(args.onValueChange).toHaveBeenCalledWith(['apple', 'cherry']);
  },
};

/** `invalid` switches to error colors, adds the warning icon and shows the `errorMessage`. Figma `invalid`. */
export const Invalid: Story = {
  args: { invalid: true, errorMessage: 'Error message' },
};

/** With `multiple`, the warning icon moves to the label so the chips keep their room. Figma `invalid` with `multiple`. */
export const InvalidMultiple: Story = {
  args: {
    multiple: true,
    invalid: true,
    errorMessage: 'Error message',
    defaultValue: ['apple'],
  },
};

/** `disabled` blocks interaction and dims the field, label and helper text. Figma `disabled`. */
export const Disabled: Story = { args: { disabled: true } };

/** `readOnly` shows the chosen value without a border, fill, caret or hover state. A click does not focus the text box, and the list stays closed. */
export const ReadOnly: Story = {
  args: { readOnly: true, defaultValue: 'apple' },
  play: async ({ canvasElement }) => {
    const root = await findRoot(canvasElement);
    if (!root) return;
    const view = within(root);
    const input = await view.findByRole('combobox', { name: 'Label' });
    await userEvent.click(input);
    await userEvent.keyboard('x{ArrowDown}');
    await expect(input).toHaveValue('Apple');
    await expect(view.queryByRole('listbox')).toBeNull();
    await expect(getComputedStyle(input).caretColor).toBe('rgba(0, 0, 0, 0)');
    // Hiding the caret must not prevent selecting the value for copying.
    if (!(input instanceof HTMLInputElement)) throw new Error('Expected a Combobox input');
    input.select();
    await expect(input.selectionStart).toBe(0);
    await expect(input.selectionEnd).toBe(input.value.length);
  },
};

/** `readOnly` with `multiple` shows the chips without their remove buttons. */
export const ReadOnlyMultiple: Story = {
  args: { readOnly: true, multiple: true, defaultValue: ['apple', 'banana'] },
};

/** `required` adds the asterisk after the label and marks the field required. */
export const Required: Story = { args: { required: true } };

/** Supporting text under the field, for context the label alone cannot give. Figma `helperText`. */
export const WithHelperText: Story = {
  args: { helperText: 'This is a helper text.' },
};

/** `startAdornment` puts an icon before the text, such as a search icon. Figma `showStartAdornment`. */
export const WithStartAdornment: Story = {
  args: { startAdornment: <SearchIcon aria-hidden /> },
};

/** An option with `disabled: true` is dimmed and cannot be chosen. */
export const WithDisabledOption: Story = {
  args: {
    options: [
      { value: 'apple', label: 'Apple' },
      { value: 'banana', label: 'Banana', disabled: true },
      { value: 'cherry', label: 'Cherry' },
    ],
    defaultOpen: true,
  },
  render: (args) => (
    <div style={{ minBlockSize: 'calc(var(--padding-md) * 14)' }}>
      <Combobox {...args} />
    </div>
  ),
};

/**
 * `showItemIndicator` marks the chosen options with a check mark and reserves the space for it, which is
 * useful with `multiple`, where chosen rows stay in the list. Figma ListItem `showIndicator`.
 */
export const WithItemIndicator: Story = {
  args: {
    showItemIndicator: true,
    multiple: true,
    defaultValue: ['banana'],
    defaultOpen: true,
  },
  render: (args) => (
    <div style={{ minBlockSize: 'calc(var(--padding-md) * 14)' }}>
      <Combobox {...args} />
    </div>
  ),
};

/** `open` (or `defaultOpen`) shows the list, with the caret pointing up. Figma `open`. */
export const Open: Story = {
  args: { defaultOpen: true, defaultValue: 'apple' },
  render: (args) => (
    <div style={{ minBlockSize: 'calc(var(--padding-md) * 14)' }}>
      <Combobox {...args} />
    </div>
  ),
};

/**
 * Controlled use: the parent owns `value` and updates it from `onValueChange`. The buttons outside the field
 * stand for other code that sets or clears the choice, and the field follows.
 */
export const Controlled: Story = {
  parameters: { chromatic: { disableSnapshot: true } },
  render: (args) => {
    const [value, setValue] = useState<string | null>('apple');
    return (
      <div style={{ display: 'grid', gap: 'var(--gap-sm)', fontFamily: 'var(--font-family)' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 'var(--gap-sm)' }}>
          <Button variant={ButtonVariant.Contained} onClick={() => setValue('cherry')}>Choose Cherry from outside</Button>
          <Button variant={ButtonVariant.Contained} onClick={() => setValue(null)}>Clear from outside</Button>
          <output>Parent state: {value ?? 'none'}</output>
        </div>
        <Combobox
          label={args.label}
          placeholder={args.placeholder}
          style={args.style}
          options={fruits}
          value={value}
          onValueChange={setValue}
          helperText={value ? `Chosen: ${value}` : 'Nothing chosen'}
        />
      </div>
    );
  },
  play: async ({ canvasElement }) => {
    const root = await findRoot(canvasElement);
    if (!root) return;
    const view = within(root);
    const input = await view.findByRole('combobox', { name: 'Label' });
    await expect(input).toHaveValue('Apple');

    // The parent changes the value: the field and its helper text follow.
    await userEvent.click(view.getByRole('button', { name: 'Choose Cherry from outside' }));
    await waitFor(() => expect(input).toHaveValue('Cherry'));
    await expect(view.getByText('Chosen: cherry')).toBeInTheDocument();
    await userEvent.click(view.getByRole('button', { name: 'Clear from outside' }));
    await waitFor(() => expect(input).toHaveValue(''));
    await expect(view.getByText('Nothing chosen')).toBeInTheDocument();
    await expect(view.getByText('Parent state: none')).toBeInTheDocument();
  },
};

const states: Array<{ name: string; props: Partial<ComboboxProps> }> = [
  { name: 'Default', props: {} },
  { name: 'Filled', props: { defaultValue: 'apple' } },
  { name: 'Invalid', props: { invalid: true, errorMessage: 'Error message' } },
  {
    name: 'Invalid filled',
    props: {
      invalid: true,
      errorMessage: 'Error message',
      defaultValue: 'apple',
    },
  },
  { name: 'Disabled', props: { disabled: true } },
  { name: 'Disabled filled', props: { disabled: true, defaultValue: 'apple' } },
  { name: 'Read only', props: { readOnly: true, defaultValue: 'apple' } },
];

const columns: Array<{ name: string; props: Partial<ComboboxProps> }> = [
  { name: 'Medium', props: { size: ComboboxSize.Medium } },
  { name: 'Small', props: { size: ComboboxSize.Small } },
];

const Matrix = ({ args }: { args: ComboboxProps }) => (
  <div
    style={{
      display: 'grid',
      gridTemplateColumns: `repeat(${columns.length * 2}, ${fieldWidth})`,
      gap: 'calc(var(--padding-sm) * 3) calc(var(--padding-sm) * 2)',
    }}
  >
    {states.map((state) =>
      [false, true].flatMap((multiple) =>
        columns.map((column) => {
          // A `multiple` field takes a list for its value; the sample states hold one option.
          const defaultValue = state.props.defaultValue;
          const props = {
            ...args,
            ...column.props,
            ...state.props,
            multiple,
            defaultValue: multiple ? (typeof defaultValue === 'string' ? [defaultValue] : []) : defaultValue,
            label: `${state.name}, ${column.name}${multiple ? ', multiple' : ''}`,
          } as ComboboxProps;
          return <Combobox key={`${state.name}-${column.name}-${multiple}`} {...props} />;
        }),
      ),
    )}
  </div>
);

/** Every state, size and selection mode in the light theme, for visual regression review. */
export const AllVariantsLight: Story = {
  name: 'AllVariants-Light',
  tags: ['visual'],
  globals: { theme: ThemeMode.Light },
  render: (args) => <Matrix args={args as ComboboxProps} />,
};

/** Every state, size and selection mode in the dark theme, for visual regression review. */
export const AllVariantsDark: Story = {
  name: 'AllVariants-Dark',
  tags: ['visual'],
  globals: { theme: ThemeMode.Dark },
  render: (args) => <Matrix args={args as ComboboxProps} />,
};
