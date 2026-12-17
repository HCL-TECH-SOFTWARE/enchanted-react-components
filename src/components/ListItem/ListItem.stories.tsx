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

import type { ReactNode } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import InformationIcon from '@hcl-software/enchanted-icons-react/carbon/es/information';
import RocketIcon from '@hcl-software/enchanted-icons-react/carbon/es/rocket';
import type { ListItemProps } from './ListItem';
import { ListItem, ListItemSize } from './ListItem';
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
const rowWidth = 'calc(var(--padding-md) * 20)';

/** Stacks rows in a column with the Figma row width. */
const Column = ({ children }: { children: ReactNode }) => (
  <div style={{ display: 'flex', flexDirection: 'column', width: rowWidth }}>{children}</div>
);

const meta = {
  // Chromatic snapshots only the AllVariants stories, which cover this component in both themes.
  parameters: { chromatic: { disableSnapshot: true } },
  title: 'Components/Data display/ListItem',
  component: ListItem,
  tags: ['autodocs'],
  args: { label: 'Item 1' },
  argTypes: {
    size: { control: 'select', options: values(ListItemSize) },
    // Slots and the Base UI composition props are nodes or functions, which have no useful control.
    icon: { control: false },
    avatar: { control: false },
    descriptionIcon: { control: false },
    render: { control: false },
    ref: { control: false },
  },
  // The matrix stories (tag `visual`) lay out their own grid, so only the others get the narrow column.
  decorators: [(Story, { tags }) => (tags.includes('visual') ? Story() : <Column>{Story()}</Column>)],
} satisfies Meta<typeof ListItem>;

export default meta;

type Story = StoryObj<typeof meta>;

/**
 * A plain row with a label. Start here: every other story turns one Figma property on. The story gives
 * the row `tabIndex={0}` so you can Tab to it and see the focus ring, hover it, or hold the mouse down
 * to see the active state. A row inside a Menu or Select is focusable on its own.
 */
export const Default: Story = { args: { tabIndex: 0 } };

/** `medium` (36px, 14px text) is the default; `small` (30px, 12px text) suits dense lists. Figma `size`. */
export const Sizes: Story = {
  render: (args) => (
    <>
      {values(ListItemSize).map((size) => (
        <ListItem key={size} {...args} size={size} label={size} />
      ))}
    </>
  ),
};

/** `showIcon` shows the `icon` node before the label. Figma `showIcon`, `icon`. */
export const WithIcon: Story = {
  args: { showIcon: true, icon: <RocketIcon /> },
};

/** `showAvatar` shows the avatar tile before the label; pass `avatar` to replace its default icon. Figma `showAvatar`. */
export const WithAvatar: Story = { args: { showAvatar: true } };

/** `showDescription` adds secondary text under the label; `showDescriptionIcon` puts an icon before it. Figma `showDescription`. */
export const WithDescription: Story = {
  args: {
    showDescription: true,
    description: 'Optional',
    showDescriptionIcon: true,
    descriptionIcon: <InformationIcon />,
  },
};

/** `showIndicator` reserves the checkmark column and `selected` shows the checkmark. Figma `showIndicator`, `selected`. */
export const Selected: Story = {
  args: { showIndicator: true, selected: true },
};

/** `showDraggable` shows the drag handle at the start of the row. Figma `showDraggable`. */
export const WithDraggable: Story = { args: { showDraggable: true } };

/**
 * `showCheckbox` shows the Enchanted Checkbox before the label, and `checked` sets whether it is
 * checked. It only displays the state: the row is the control. Figma `showCheckbox`.
 */
export const WithCheckbox: Story = { args: { showCheckbox: true, checked: true } };

/** `showEndActions` shows the end area; `showShortcut` and `showSubmenuIndicator` fill it. Figma `showEndActions`. */
export const WithEndActions: Story = {
  args: {
    showEndActions: true,
    showShortcut: true,
    shortcut: '⇧⌘K',
    showSubmenuIndicator: true,
  },
};

/** `showDivider` draws a line under the row to separate groups. Figma `showDivider`. */
export const WithDivider: Story = {
  render: (args) => (
    <>
      <ListItem {...args} showDivider />
      <ListItem {...args} label="Item 2" />
    </>
  ),
};

/** `disabled` dims the row and removes it from interaction. Figma `disabled`. */
export const Disabled: Story = { args: { disabled: true } };

const states: Array<{ name: string; props: Partial<ListItemProps> }> = [
  { name: 'Default', props: {} },
  // Base UI sets `data-highlighted` on hover and keyboard focus; it is set by hand to show the state.
  {
    name: 'Highlighted',
    props: { 'data-highlighted': '' } as Partial<ListItemProps>,
  },
  { name: 'Selected', props: { showIndicator: true, selected: true } },
  { name: 'Indicator reserved', props: { showIndicator: true } },
  { name: 'Icon', props: { showIcon: true, icon: <RocketIcon /> } },
  { name: 'Avatar', props: { showAvatar: true } },
  {
    name: 'Description',
    props: {
      showDescription: true,
      description: 'Optional',
      showDescriptionIcon: true,
      descriptionIcon: <InformationIcon />,
    },
  },
  {
    name: 'End actions',
    props: {
      showEndActions: true,
      showShortcut: true,
      shortcut: '⇧⌘K',
      showSubmenuIndicator: true,
    },
  },
  { name: 'Draggable', props: { showDraggable: true } },
  {
    name: 'Checkbox',
    props: {
      showCheckbox: true,
      checked: true,
    },
  },
  { name: 'Divider', props: { showDivider: true } },
  { name: 'Disabled', props: { disabled: true } },
];

const columns = values(ListItemSize);

/**
 * Every state and size in the light theme, for visual regression review. Not
 * documentation: learn from the stories above. Focus is checked by hand.
 */
export const AllVariantsLight: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Light',
  tags: ['visual'],
  globals: { theme: ThemeMode.Light },
  render: (args) => (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: `repeat(${columns.length}, ${rowWidth})`,
        gap: 'calc(var(--padding-sm) * 2)',
        alignItems: 'start',
      }}
    >
      {states.map((state) =>
        columns.map((size) => (
          // A row with a divider renders two siblings; the wrapper keeps them in one grid cell.
          <div key={`${state.name}-${size}`}>
            <ListItem {...args} {...state.props} size={size} label={`${state.name}, ${size}`} />
          </div>
        )),
      )}
    </div>
  ),
};

/**
 * Every state and size in the dark theme, for visual regression review. Not
 * documentation: learn from the stories above. Focus is checked by hand.
 */
export const AllVariantsDark: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Dark',
  tags: ['visual'],
  globals: { theme: ThemeMode.Dark },
  render: AllVariantsLight.render,
};

/**
 * Every state and size in the light theme, for visual regression review. Not
 * documentation: learn from the stories above. Focus is checked by hand. Same as the left-to-right story, in right-to-left (RTL).
 */
export const AllVariantsLightRtl: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Light-RTL',
  tags: ['visual'],
  globals: { theme: ThemeMode.Light, direction: Direction.Rtl },
  render: (args) => (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: `repeat(${columns.length}, ${rowWidth})`,
        gap: 'calc(var(--padding-sm) * 2)',
        alignItems: 'start',
      }}
    >
      {states.map((state) =>
        columns.map((size) => (
          // A row with a divider renders two siblings; the wrapper keeps them in one grid cell.
          <div key={`${state.name}-${size}`}>
            <ListItem {...args} {...state.props} size={size} label={`${state.name}, ${size}`} />
          </div>
        )),
      )}
    </div>
  ),
};

/**
 * Every state and size in the dark theme, for visual regression review. Not
 * documentation: learn from the stories above. Focus is checked by hand. Same as the left-to-right story, in right-to-left (RTL).
 */
export const AllVariantsDarkRtl: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Dark-RTL',
  tags: ['visual'],
  globals: { theme: ThemeMode.Dark, direction: Direction.Rtl },
  render: AllVariantsLight.render,
};
