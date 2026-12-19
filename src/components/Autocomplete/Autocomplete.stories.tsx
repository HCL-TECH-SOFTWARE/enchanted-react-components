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
import InformationIcon from '@hcl-software/enchanted-icons-react/carbon/es/information';
import SearchIcon from '@hcl-software/enchanted-icons-react/carbon/es/search';
import { Autocomplete, AutocompleteSize } from './Autocomplete';
import type { AutocompleteProps } from './Autocomplete';
import { AutocompleteItem } from './AutocompleteItem';
import { Direction, ThemeMode } from '../../theme/ThemeProvider';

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
 * The suggestions of most stories: eight cities, where "B" matches five and "Ber" only one, so typing
 * visibly narrows the list. The longer `cities` list below is for scrolling and filtering.
 */
const items = ['Amsterdam', 'Barcelona', 'Berlin', 'Boston', 'Brussels', 'Dublin', 'Paris', 'Prague'];

/**
 * Sample data for the stories that need a realistic list: filtering, scrolling and text that matches
 * nothing. Many names share a start ("Ber", "San", "Port"), so typing narrows the list step by step.
 */
const cities = [
  'Amsterdam',
  'Athens',
  'Barcelona',
  'Basel',
  'Beijing',
  'Berlin',
  'Bern',
  'Birmingham',
  'Boston',
  'Brussels',
  'Budapest',
  'Cairo',
  'Copenhagen',
  'Dublin',
  'Frankfurt',
  'Geneva',
  'Hamburg',
  'Helsinki',
  'Lisbon',
  'London',
  'Madrid',
  'Munich',
  'Oslo',
  'Paris',
  'Porto',
  'Portland',
  'Prague',
  'Rome',
  'San Diego',
  'San Francisco',
  'San Jose',
  'Santiago',
  'Stockholm',
  'Vienna',
  'Zurich',
];

/** Lays fields out in a wrapping row with space between them. */
const Row = ({ children }: { children: ReactNode }) => (
  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-start', gap: 'calc(var(--padding-sm) * 2)' }}>
    {children}
  </div>
);

const meta = {
  // Chromatic snapshots only the AllVariants stories, which cover this component in both themes.
  parameters: { chromatic: { disableSnapshot: true } },
  title: 'Components/Inputs/Autocomplete',
  component: Autocomplete,
  tags: ['autodocs'],
  // Base UI opens the list only when the user types or presses the down arrow. The stories also open it on
  // a click (`openOnInputClick`), so the suggestions are easy to see while reviewing.
  args: {
    label: 'City',
    placeholder: 'Placeholder',
    items,
    openOnInputClick: true,
    style: { width: fieldWidth },
  },
  argTypes: {
    size: { control: 'select', options: values(AutocompleteSize) },
    // Suggestion lists, slots and objects are structured data, which has no useful control.
    items: { control: false },
    menu: { control: false },
    startAdornment: { control: false },
    labelProps: { control: false },
  },
} satisfies Meta<typeof Autocomplete>;

export default meta;

type Story = StoryObj<typeof meta>;

// Stories render inside the ThemeProvider boundary, so `within(canvasElement)` cannot see the field:
// with an open shadow root it lives under `host.shadowRoot`, and with `none` directly under the host.
// A closed root cannot be queried at all, so the play functions skip their checks in that mode.
const findInput = async (canvasElement: HTMLElement): Promise<HTMLElement | null> => {
  const host = canvasElement.firstElementChild as HTMLElement | null;
  if (!host) return null;
  await waitFor(() => expect(host.shadowRoot ?? host.firstElementChild).not.toBeNull(), { timeout: 1000 }).catch(
    () => undefined,
  );
  if (!host.shadowRoot && !host.firstElementChild) return null;
  return within((host.shadowRoot ?? host) as unknown as HTMLElement).findByRole('combobox');
};

/**
 * A labelled, empty text field with eight city suggestions. Type to filter the list; picking a suggestion
 * fills the input. Start here: every other story changes one thing about it.
 */
export const Default: Story = {};

/** `medium` is the default; `small` suits dense layouts such as table cells and toolbars. Figma `size`. */
export const Sizes: Story = {
  render: (args) => (
    <Row>
      {values(AutocompleteSize).map((size) => (
        <Autocomplete key={size} {...args} size={size} label={size} />
      ))}
    </Row>
  ),
};

/** `defaultValue` (or `value`) puts text in the field. While it is focused a clear button shows. */
export const Filled: Story = { args: { defaultValue: 'Berlin' } };

/** `defaultOpen` shows the suggestions. Figma `open`. */
export const Open: Story = { args: { defaultOpen: true } };

/** `invalid` switches to error colors, adds the warning icon and shows the `errorMessage`. Figma `invalid`. */
export const Invalid: Story = { args: { invalid: true, errorMessage: 'Error message' } };

/** `disabled` blocks interaction and dims the field and label. Figma `disabled`. */
export const Disabled: Story = { args: { disabled: true, defaultValue: 'Berlin' } };

/** `readOnly` shows the text without a border, fill or buttons, and it cannot be changed. Figma `readOnly`. */
export const ReadOnly: Story = { args: { readOnly: true, defaultValue: 'Berlin' } };

/** `required` adds the asterisk after the label and marks the input required. */
export const Required: Story = { args: { required: true } };

/** Supporting text under the field, for context the label alone cannot give. Figma `helperText`. */
export const WithHelperText: Story = { args: { helperText: 'This is a helper text.' } };

/** A start adornment, such as an icon, shows before the text. Figma `showStartAdornment`. */
export const WithStartAdornment: Story = {
  args: { showStartAdornment: true, startAdornment: <InformationIcon aria-hidden /> },
};

/**
 * `showTrigger` adds a button that opens the suggestions, for fields where users may not know what to
 * type. The caret points up while the list is open. Figma `showTrigger`.
 */
export const WithTrigger: Story = { args: { showTrigger: true } };

/**
 * `showSearchButton` adds a submit button for a field that is a search form on its own. Pair it with
 * `submitOnItemClick` so picking a suggestion also submits. Figma `showSearchButton`.
 */
export const WithSearchButton: Story = {
  args: { showSearchButton: true, submitOnItemClick: true, startAdornment: <SearchIcon aria-hidden /> },
};

/**
 * Pass `menu` with {@link AutocompleteItem}s when a suggestion needs more than its text, such as a
 * description or an icon. You filter this list yourself. Figma `menu`.
 */
export const WithMenu: Story = {
  args: {
    defaultOpen: true,
    menu: (
      <>
        <AutocompleteItem value="Berlin" showDescription description="Germany">
          Berlin
        </AutocompleteItem>
        <AutocompleteItem value="Boston" showDescription description="United States">
          Boston
        </AutocompleteItem>
        <AutocompleteItem value="Paris" showDescription description="France">
          Paris
        </AutocompleteItem>
      </>
    ),
  },
};

/** A long value is cut at the end of the field, so the field keeps its height. */
export const LongValue: Story = {
  args: { defaultValue: 'A very long text that does not fit in the width of the field' },
};

/**
 * A long list of cities that scrolls inside the popup, so the list keeps a steady height. Use it to
 * check scrolling and keyboard navigation through many suggestions.
 */
export const LongList: Story = {
  args: { items: cities, defaultOpen: true },
};

/**
 * Text that matches no suggestion stays in the field: the value is the typed text, not a choice from
 * the list. The play function types a city that is not in the data.
 */
export const NoMatch: Story = {
  args: { items: cities },
  play: async ({ canvasElement }) => {
    const input = await findInput(canvasElement);
    if (!input) return;
    await userEvent.type(input, 'Atlantis');
    await expect(input).toHaveValue('Atlantis');
  },
};

/**
 * Controlled use: the parent owns `value` (the text) and updates it from `onValueChange`, for example
 * to search as the user types. It documents the API for developers and has no Figma state, so
 * Chromatic does not snapshot it.
 */
export const Controlled: Story = {
  parameters: { chromatic: { disableSnapshot: true } },
  args: { items: cities },
  render: (args) => {
    const [value, setValue] = useState('Berlin');
    return <Autocomplete {...args} value={value} onValueChange={setValue} helperText={`Text: ${value}`} />;
  },
};

const states: Array<{ name: string; props: Partial<AutocompleteProps> }> = [
  { name: 'Default', props: {} },
  { name: 'Filled', props: { defaultValue: 'Berlin' } },
  { name: 'Invalid', props: { invalid: true, errorMessage: 'Error message' } },
  { name: 'Invalid filled', props: { invalid: true, errorMessage: 'Error message', defaultValue: 'Berlin' } },
  { name: 'Disabled', props: { disabled: true } },
  { name: 'Disabled filled', props: { disabled: true, defaultValue: 'Berlin' } },
  { name: 'Read only', props: { readOnly: true, defaultValue: 'Berlin' } },
  { name: 'Trigger', props: { showTrigger: true } },
  { name: 'Search button', props: { showSearchButton: true } },
  { name: 'Start adornment', props: { showStartAdornment: true, startAdornment: <InformationIcon aria-hidden /> } },
];

const columns: Array<{ name: string; props: Partial<AutocompleteProps> }> = [
  { name: 'Medium', props: { size: AutocompleteSize.Medium } },
  { name: 'Small', props: { size: AutocompleteSize.Small } },
];

const AllVariantsGrid = (args: AutocompleteProps) => (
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
        <Autocomplete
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
);

/**
 * Every state and size in the light theme, for visual regression review. Not documentation: learn
 * from the stories above. The open popup, hover and focus are checked by hand.
 */
export const AllVariantsLight: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Light',
  tags: ['visual'],
  globals: { theme: ThemeMode.Light },
  render: (args) => <AllVariantsGrid {...args} />,
};

/**
 * Every state and size in the dark theme, for visual regression review. Not documentation: learn
 * from the stories above. The open popup, hover and focus are checked by hand.
 */
export const AllVariantsDark: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Dark',
  tags: ['visual'],
  globals: { theme: ThemeMode.Dark },
  render: (args) => <AllVariantsGrid {...args} />,
};

/**
 * Every state and size in the light theme, for visual regression review. Not documentation: learn
 * from the stories above. The open popup, hover and focus are checked by hand. Same as the left-to-right story, in right-to-left (RTL).
 */
export const AllVariantsLightRtl: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Light-RTL',
  tags: ['visual'],
  globals: { theme: ThemeMode.Light, direction: Direction.Rtl },
  render: (args) => <AllVariantsGrid {...args} />,
};

/**
 * Every state and size in the dark theme, for visual regression review. Not documentation: learn
 * from the stories above. The open popup, hover and focus are checked by hand. Same as the left-to-right story, in right-to-left (RTL).
 */
export const AllVariantsDarkRtl: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Dark-RTL',
  tags: ['visual'],
  globals: { theme: ThemeMode.Dark, direction: Direction.Rtl },
  render: (args) => <AllVariantsGrid {...args} />,
};
