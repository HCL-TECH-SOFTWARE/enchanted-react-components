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

import { Fragment, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import FilterIcon from '@hcl-software/enchanted-icons-react/carbon/es/filter';
import { Menu, MenuItem } from '../Menu';
import { FilterButton, FilterButtonSize } from './FilterButton';
import type { FilterButtonProps } from './FilterButton';
import { Direction, ThemeMode } from '../../theme/ThemeProvider';

/**
 * Extract enum values from const objects while filtering out Storybook's injected metadata
 * (`displayName` and `__docgenInfo`).
 */
const getEnumValues = <T extends Record<string, string>>(options: T): T[keyof T][] =>
  Object.entries(options)
    .filter(([key]) => key !== 'displayName' && key !== '__docgenInfo')
    .map(([, value]) => value as T[keyof T]);

const meta = {
  // Chromatic snapshots only the AllVariants stories, which cover this component in both themes.
  parameters: { chromatic: { disableSnapshot: true } },
  title: 'Components/Inputs/FilterButton',
  component: FilterButton,
  tags: ['autodocs'],
  args: { children: 'Status' },
  argTypes: {
    size: { control: 'select', options: getEnumValues(FilterButtonSize) },
    startIcon: { control: false },
    endIcon: { control: false },
  },
} satisfies Meta<typeof FilterButton>;

export default meta;

type Story = StoryObj<typeof meta>;

const row = { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 'calc(var(--padding-sm) * 2)' } as const;

// Stories render inside the ThemeProvider boundary, so `within(canvasElement)` cannot see the button:
// with an open shadow root it lives under `host.shadowRoot`, and with `none` directly under the host.
// A closed root cannot be queried at all, so the play function skips its checks in that mode.
const findRoot = async (canvasElement: HTMLElement): Promise<HTMLElement | null> => {
  const host = canvasElement.firstElementChild as HTMLElement | null;
  if (!host) return null;
  await waitFor(() => expect(host.shadowRoot ?? host.firstElementChild).not.toBeNull(), { timeout: 1000 }).catch(
    () => undefined,
  );
  if (!host.shadowRoot && !host.firstElementChild) return null;
  return (host.shadowRoot ?? host) as unknown as HTMLElement;
};

/** A filter category with no active filter. Start here: every other story changes one thing about it. */
export const Default: Story = {};

/** `medium` is the default; `small` suits dense toolbars above a table. */
export const Sizes: Story = {
  args: { count: '2' },
  render: (args) => (
    <div style={row}>
      {getEnumValues(FilterButtonSize).map((size) => (
        <FilterButton key={size} {...args} size={size}>
          {size}
        </FilterButton>
      ))}
    </div>
  ),
};

/**
 * Use `count` to show how many filters of the category are active, and only when at least one is.
 * Name the count in `aria-label`, because the bare number does not say what it counts.
 */
export const WithCount: Story = { args: { count: '2', 'aria-label': 'Status, 2 filters applied' } };

/** Use `startIcon` when an icon helps users recognize the category at a glance. */
export const WithStartIcon: Story = { args: { startIcon: <FilterIcon /> } };

/** Set `showEndIcon` to `false` to hide the caret, for example in a very tight toolbar. */
export const WithoutEndIcon: Story = { args: { showEndIcon: false } };

/**
 * `pressed` shows the Selected look (blue outline and count badge) of an applied filter. Inside a
 * `Menu` or `Popover` the open panel holds the active state of the look: darker blue here, grey
 * without `pressed`, with an up caret, as in the `InFilterMenu` story.
 */
export const Pressed: Story = { args: { pressed: true, count: '2' } };

/** Use `disabled` when the category cannot be filtered right now. The button cannot be focused or clicked. */
export const Disabled: Story = { args: { disabled: true, count: '2' } };

/** A long label stays on one line; the button grows to fit it. */
export const LongLabel: Story = { args: { children: 'Last modified by a member of the team', count: '12' } };

/**
 * The common use: the trigger of a `Menu` of checkbox items. The count follows the checked items and
 * is hidden while none is checked, the button is selected while a filter is applied, and while the menu is open it shows the active state of its look (selected blue with a filter applied, grey without) with an up caret.
 */
export const InFilterMenu: Story = {
  render: function Render(args: FilterButtonProps) {
    const options = ['Open', 'In progress', 'Closed'];
    const [checked, setChecked] = useState<string[]>(['Open']);
    const count = checked.length;
    return (
      <Menu
        trigger={
          <FilterButton
            {...args}
            count={count > 0 ? String(count) : undefined}
            pressed={count > 0}
            aria-label={count > 0 ? `Status, ${count} ${count === 1 ? 'filter' : 'filters'} applied` : 'Status'}
          >
            Status
          </FilterButton>
        }
      >
        {options.map((option) => (
          <MenuItem
            key={option}
            showCheckbox
            checked={checked.includes(option)}
            closeOnClick={false}
            onCheckedChange={(next) =>
              setChecked((state) => (next ? [...state, option] : state.filter((value) => value !== option)))
            }
          >
            {option}
          </MenuItem>
        ))}
      </Menu>
    );
  },
  play: async ({ canvasElement }) => {
    const root = await findRoot(canvasElement);
    if (!root) return;
    const canvas = within(root);
    const button = await canvas.findByRole('button', { name: 'Status, 1 filter applied' });
    await userEvent.click(button);
    await userEvent.click(await canvas.findByRole('menuitemcheckbox', { name: 'Closed' }));
    await expect(button).toHaveAccessibleName('Status, 2 filters applied');
    await expect(button).toHaveAttribute('data-active');
    await expect(button).toHaveAttribute('data-pressed');
  },
};

const matrix = (args: FilterButtonProps) => {
  const sizes = getEnumValues(FilterButtonSize);
  const rows: Array<{ name: string; props: Partial<FilterButtonProps> }> = [
    { name: 'default', props: {} },
    { name: 'pressed', props: { pressed: true } },
    { name: 'disabled', props: { disabled: true } },
    { name: 'startIcon', props: { startIcon: <FilterIcon /> } },
    { name: 'no count', props: { count: undefined } },
  ];
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: `max-content repeat(${sizes.length}, max-content)`,
        alignItems: 'center',
        justifyItems: 'start',
        gap: `calc(var(--padding-sm) * 2) calc(var(--padding-sm) * 3)`,
        fontFamily: 'var(--font-family)',
      }}
    >
      <span />
      {sizes.map((size) => (
        <span key={size}>{size}</span>
      ))}
      {rows.map(({ name, props }) => (
        <Fragment key={name}>
          <span>{name}</span>
          {sizes.map((size) => (
            <FilterButton key={size} {...args} count="2" {...props} size={size}>
              Filter
            </FilterButton>
          ))}
        </Fragment>
      ))}
    </div>
  );
};

/**
 * Every size with each state prop, in the light theme, for visual regression review. Not documentation:
 * learn from the stories above. Hover, focus and active are CSS states and are not shown.
 */
export const AllVariantsLight: Story = {
  name: 'AllVariants-Light',
  tags: ['visual'],
  parameters: { chromatic: { disableSnapshot: false } },
  globals: { theme: ThemeMode.Light },
  render: matrix,
};

/**
 * Every size with each state prop, in the dark theme, for visual regression review. Not documentation:
 * learn from the stories above. Hover, focus and active are CSS states and are not shown.
 */
export const AllVariantsDark: Story = {
  name: 'AllVariants-Dark',
  tags: ['visual'],
  parameters: { chromatic: { disableSnapshot: false } },
  globals: { theme: ThemeMode.Dark },
  render: matrix,
};

/**
 * Every size with each state prop, in the light theme, for visual regression review. Not documentation:
 * learn from the stories above. Hover, focus and active are CSS states and are not shown. Same as the left-to-right story, in right-to-left (RTL).
 */
export const AllVariantsLightRtl: Story = {
  name: 'AllVariants-Light-RTL',
  tags: ['visual'],
  parameters: { chromatic: { disableSnapshot: false } },
  globals: { theme: ThemeMode.Light, direction: Direction.Rtl },
  render: matrix,
};

/**
 * Every size with each state prop, in the dark theme, for visual regression review. Not documentation:
 * learn from the stories above. Hover, focus and active are CSS states and are not shown. Same as the left-to-right story, in right-to-left (RTL).
 */
export const AllVariantsDarkRtl: Story = {
  name: 'AllVariants-Dark-RTL',
  tags: ['visual'],
  parameters: { chromatic: { disableSnapshot: false } },
  globals: { theme: ThemeMode.Dark, direction: Direction.Rtl },
  render: matrix,
};
