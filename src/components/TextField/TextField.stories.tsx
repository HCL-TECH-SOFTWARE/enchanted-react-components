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
import CloseIcon from '@hcl-software/enchanted-icons-react/carbon/es/close';
import DocumentIcon from '@hcl-software/enchanted-icons-react/carbon/es/document';
import QuotesIcon from '@hcl-software/enchanted-icons-react/carbon/es/quotes';
import SearchIcon from '@hcl-software/enchanted-icons-react/carbon/es/search';
import { ThemeMode } from '../../theme/ThemeProvider';
import { Button, ButtonColor, ButtonSize, ButtonVariant } from '../Button';
import { TextField, TextFieldSize } from './TextField';
import type { TextFieldProps } from './TextField';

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

/**
 * A quoted message above the input, as shown when replying: who wrote it, the text and a button to
 * remove the quote. Sample content for `contentTop`; the field only provides the slot.
 */
const ReplyQuote = () => (
  <div
    style={{
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--gap-xxs)',
      padding: 'var(--padding-xs) var(--padding-sm)',
      background: 'var(--color-background-secondary)',
    }}
  >
    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--gap-sm)' }}>
      <QuotesIcon aria-hidden style={{ width: 'var(--size-icon-sm)', height: 'var(--size-icon-sm)' }} />
      <strong
        style={{
          flex: 1,
          font: 'var(--type-caption-font-weight) var(--type-caption-font-size) var(--type-font-family)',
        }}
      >
        Name Surname
      </strong>
      <Button
        iconButton
        icon={<CloseIcon aria-hidden />}
        variant={ButtonVariant.Text}
        color={ButtonColor.Neutral}
        size={ButtonSize.Small}
        aria-label="Remove quote"
      />
    </div>
    <span>Lorem ipsum dolor sit amet</span>
  </div>
);

/**
 * An attached file under the input, as shown when sending a message: an icon, the file name and a
 * button to remove it. Sample content for `contentBottom`; the field only provides the slot.
 */
const Attachment = () => (
  <div
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: 'var(--gap-sm)',
      margin: 'var(--padding-sm)',
      padding: 'var(--padding-xs) var(--padding-sm)',
      border: 'var(--stroke-default) solid var(--color-border-secondary)',
      borderRadius: 'var(--corner-radius-md)',
    }}
  >
    <DocumentIcon aria-hidden style={{ width: 'var(--size-icon-md)', height: 'var(--size-icon-md)' }} />
    <span>project-brief.pdf</span>
    <Button
      iconButton
      icon={<CloseIcon aria-hidden />}
      variant={ButtonVariant.Text}
      color={ButtonColor.Neutral}
      size={ButtonSize.Small}
      aria-label="Remove attachment"
    />
  </div>
);

/** Lays fields out in a wrapping row with space between them. */
const Row = ({ children }: { children: ReactNode }) => (
  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-start', gap: 'calc(var(--padding-sm) * 2)' }}>
    {children}
  </div>
);

const meta = {
  title: 'Components/Inputs/TextField',
  component: TextField,
  tags: ['autodocs'],
  args: { label: 'Label', placeholder: 'Placeholder', style: { width: fieldWidth } },
  argTypes: {
    size: { control: 'select', options: values(TextFieldSize) },
    // A ref is an object or function, so a control would pass a plain value as the ref and break the story.
    ref: { control: false },
    // These only apply to a textarea, so their controls appear once `multiline` is on.
    showDragHandle: { if: { arg: 'multiline' } },
    rows: { if: { arg: 'multiline' } },
    // Slots are ReactNode props, which have no useful control.
    endAdornment: { control: false },
    contentTop: { control: false },
    contentBottom: { control: false },
  },
} satisfies Meta<typeof TextField>;

export default meta;

type Story = StoryObj<typeof meta>;

/** A labelled, empty single-line field. Start here: every other story changes one thing about it. */
export const Default: Story = {};

/** `medium` is the default; `small` suits dense layouts such as table cells and toolbars. Figma `size`. */
export const Sizes: Story = {
  render: (args) => (
    <Row>
      {values(TextFieldSize).map((size) => (
        <TextField key={size} {...args} size={size} label={size} />
      ))}
    </Row>
  ),
};

/** `multiline` renders a textarea for longer text; it grows as the user types. Figma `multiline`. */
export const Multiline: Story = {
  render: (args) => (
    <Row>
      <TextField {...args} label="Single line" multiline={false} />
      <TextField {...args} label="Multiline" multiline defaultValue={'A longer text\nthat spans\nseveral lines.'} />
    </Row>
  ),
};

/**
 * `showClearIcon` shows an × button while the field is focused and has a value; clicking it empties the field and
 * keeps focus there. The field starts focused with a value so the button is visible. Clicking in the Controls panel
 * moves focus out of the field and hides the button, so click back into the field after changing a control.
 * `clearLabel` is the button's accessible name, not visible text. Figma `showClearIcon`.
 */
export const WithClearButton: Story = { args: { defaultValue: 'Input text', autoFocus: true } };

/** `defaultValue` (or `value`) fills the field. Hover and focus the field to see its states, and the clear button while focused. */
export const Filled: Story = { args: { defaultValue: 'Input text' } };

/** `invalid` switches to error colors, adds the warning icon and shows the `errorMessage`. Figma `invalid`. */
export const Invalid: Story = { args: { invalid: true, errorMessage: 'Error message' } };

/** `disabled` blocks interaction and dims the field, label and helper text. Figma `disabled`. */
export const Disabled: Story = { args: { disabled: true } };

/** `readOnly` shows a value the user can select but not change, without a border or fill. Figma `readOnly`. */
export const ReadOnly: Story = { args: { readOnly: true, defaultValue: 'Input text' } };

/** `required` adds the asterisk after the label and marks the input required. */
export const Required: Story = { args: { required: true } };

/** Supporting text under the field, for context the label alone cannot give. Figma `helperText`. */
export const WithHelperText: Story = { args: { helperText: 'This is a helper text.' } };

/** A short unit after the value, such as `px` or `kg`. Figma `unitLabel`. */
export const WithUnitLabel: Story = { args: { unitLabel: 'px', defaultValue: '16' } };

/** `endAdornment` puts a control or icon at the end of the field, such as a search or visibility toggle. Figma `endAdornment`. */
export const WithEndAdornment: Story = { args: { endAdornment: <SearchIcon aria-hidden /> } };

/**
 * `contentTop` adds content above the input row, inside the border. It is for a response or quote
 * while writing a reply, such as the message being answered. Figma `contentTop`.
 */
export const WithContentTop: Story = { args: { multiline: true, contentTop: <ReplyQuote /> } };

/**
 * `contentBottom` adds content below the input row, inside the border. It is for attachments while
 * writing a message, such as a file. Figma `contentBottom`.
 */
export const WithContentBottom: Story = { args: { multiline: true, contentBottom: <Attachment /> } };

/** `showDragHandle` lets the user resize a multiline field vertically by dragging its corner. Figma `showDragHandle`. */
export const WithDragHandle: Story = { args: { multiline: true, showDragHandle: true } };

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
 * Controlled use: the parent owns `value` and updates it from `onValueChange`. The buttons outside the field
 * stand for other code that sets the text, such as a reset or a suggestion, and the field follows.
 */
export const Controlled: Story = {
  parameters: { chromatic: { disableSnapshot: true } },
  render: (args) => {
    const [value, setValue] = useState('Input text');
    return (
      <div style={{ display: 'grid', justifyItems: 'start', gap: 'var(--gap-sm)', fontFamily: 'var(--font-family)' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 'var(--gap-sm)' }}>
          <Button variant={ButtonVariant.Contained} onClick={() => setValue('Set from outside')}>Set text from outside</Button>
          <Button variant={ButtonVariant.Contained} onClick={() => setValue('')}>Clear from outside</Button>
          <output>Parent state: {value === '' ? 'empty' : value}</output>
        </div>
        <TextField {...args} value={value} onValueChange={setValue} helperText={`${value.length} characters`} />
      </div>
    );
  },
  // Typing is not part of this check: the synthetic typing of `userEvent` does not reach React's input
  // handler inside a shadow root (see the Combobox `FiltersAndSelects` story). The unit tests cover typing.
  play: async ({ canvasElement }) => {
    const root = await findRoot(canvasElement);
    if (!root) return;
    const view = within(root);
    const input = await view.findByRole('textbox');
    await expect(input).toHaveValue('Input text');

    // The parent changes the value: the field and its helper text follow.
    await userEvent.click(view.getByRole('button', { name: 'Set text from outside' }));
    await expect(input).toHaveValue('Set from outside');
    await expect(view.getByText('16 characters')).toBeInTheDocument();
    await userEvent.click(view.getByRole('button', { name: 'Clear from outside' }));
    await expect(input).toHaveValue('');
    await expect(view.getByText('Parent state: empty')).toBeInTheDocument();
  },
};

const states: Array<{ name: string; props: Partial<TextFieldProps> }> = [
  { name: 'Default', props: {} },
  { name: 'Filled', props: { defaultValue: 'Input text' } },
  { name: 'Invalid', props: { invalid: true, errorMessage: 'Error message' } },
  { name: 'Invalid filled', props: { invalid: true, errorMessage: 'Error message', defaultValue: 'Input text' } },
  { name: 'Disabled', props: { disabled: true } },
  { name: 'Disabled filled', props: { disabled: true, defaultValue: 'Input text' } },
  { name: 'Read only', props: { readOnly: true, defaultValue: 'Input text' } },
];

const columns: Array<{ name: string; props: Partial<TextFieldProps> }> = [
  { name: 'Medium', props: { size: TextFieldSize.Medium } },
  { name: 'Small', props: { size: TextFieldSize.Small } },
  { name: 'Medium multiline', props: { size: TextFieldSize.Medium, multiline: true } },
  { name: 'Small multiline', props: { size: TextFieldSize.Small, multiline: true } },
];

const Matrix = ({ args }: { args: Partial<TextFieldProps> }) => (
  <div
    style={{
      display: 'grid',
      gridTemplateColumns: `repeat(${columns.length}, ${fieldWidth})`,
      gap: 'calc(var(--padding-sm) * 3) calc(var(--padding-sm) * 2)',
    }}
  >
    {states.map((state) =>
      columns.map((column) => (
        <TextField
          key={`${state.name}-${column.name}`}
          {...args}
          {...column.props}
          {...state.props}
          label={`${state.name}, ${column.name}`}
        />
      )),
    )}
  </div>
);

/** Every state, size and line mode in the light theme, for visual regression review. */
export const AllVariantsLight: Story = {
  name: 'AllVariants-Light',
  tags: ['visual'],
  globals: { theme: ThemeMode.Light },
  render: (args) => <Matrix args={args} />,
};

/** Every state, size and line mode in the dark theme, for visual regression review. */
export const AllVariantsDark: Story = {
  name: 'AllVariants-Dark',
  tags: ['visual'],
  globals: { theme: ThemeMode.Dark },
  render: (args) => <Matrix args={args} />,
};
