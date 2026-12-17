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
import { expect, userEvent, waitFor, within } from 'storybook/test';
import { AvatarGroup, AvatarGroupSize, AvatarGroupSurface } from './AvatarGroup';
import type { AvatarGroupSurfaceType } from './AvatarGroup';
import { Avatar, AvatarColor, AvatarSize } from '../Avatar';
import { Menu, MenuItem } from '../Menu';
import { Direction, ThemeMode } from '../../theme/ThemeProvider';

/**
 * Extract values from const objects while filtering out Storybook's injected metadata
 * (`displayName` and `__docgenInfo`).
 */
const getEnumValues = <T extends Record<string, string>>(options: T): T[keyof T][] =>
  Object.entries(options)
    .filter(([key]) => key !== 'displayName' && key !== '__docgenInfo')
    .map(([, value]) => value as T[keyof T]);

// Fixed sample people, so every story renders the same on every run.
const PEOPLE = [
  { initials: 'AL', color: AvatarColor.Blue },
  { initials: 'GH', color: AvatarColor.Green },
  { initials: 'AT', color: AvatarColor.Purple },
  { initials: 'KJ', color: AvatarColor.Orange },
  { initials: 'LT', color: AvatarColor.Teal },
  { initials: 'MH', color: AvatarColor.Magenta },
];

// People the group does not show; their menu avatars match the colored, borderless group avatars.
const REMAINING = [
  { name: 'Dennis Ritchie', initials: 'DR', color: AvatarColor.Red },
  { name: 'Barbara Liskov', initials: 'BL', color: AvatarColor.Yellow },
];

const remainingAvatar = ({ initials, color }: (typeof REMAINING)[number]) => (
  <Avatar size={AvatarSize.Size24} color={color} border={false}>
    {initials}
  </Avatar>
);

const avatars = PEOPLE.map((person) => (
  <Avatar key={person.initials} color={person.color}>
    {person.initials}
  </Avatar>
));

const meta = {
  // Chromatic snapshots only the AllVariants stories, which cover this component in both themes.
  parameters: { chromatic: { disableSnapshot: true } },
  title: 'Components/Data display/AvatarGroup',
  component: AvatarGroup,
  tags: ['autodocs'],
  args: {
    children: avatars,
    overflowLabel: '+2',
    overflowAriaLabel: 'Show 2 more people',
    // The overflow count is clickable, so by default it opens the list of the remaining people.
    overflowPeople: REMAINING.map((person) => ({ name: person.name, avatar: remainingAvatar(person) })),
  },
  argTypes: {
    size: { control: 'select', options: getEnumValues(AvatarGroupSize) },
    surface: { control: 'select', options: getEnumValues(AvatarGroupSurface) },
    children: { control: false },
    renderOverflow: { control: false },
    overflowPeople: { control: 'object' },
  },
} satisfies Meta<typeof AvatarGroup>;

export default meta;

type Story = StoryObj<typeof meta>;

/**
 * Six 32px avatars and an overflow count, on the canvas background. Start here. The overflow count
 * opens a menu of the remaining people.
 */
export const Default: Story = {};

const column = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  gap: 'calc(var(--padding-sm) * 2)',
} as const;

/** `24px`, `32px` and `40px`. Every avatar and the overflow count take the group size. */
export const Sizes: Story = {
  render: (args) => (
    <div style={column}>
      {getEnumValues(AvatarGroupSize).map((size) => (
        <AvatarGroup key={size} {...args} size={size} />
      ))}
    </div>
  ),
};

// The background token each surface stands for, so each group sits on the surface it matches.
const SURFACE_BACKGROUND: Record<AvatarGroupSurfaceType, string> = {
  [AvatarGroupSurface.Primary]: 'var(--color-background-primary)',
  [AvatarGroupSurface.Canvas]: 'var(--color-background-canvas)',
  [AvatarGroupSurface.Secondary]: 'var(--color-background-secondary)',
  [AvatarGroupSurface.Tertiary]: 'var(--color-background-tertiary)',
  [AvatarGroupSurface.PrimaryInverse]: 'var(--color-background-primary-inverse)',
  [AvatarGroupSurface.CanvasInverse]: 'var(--color-background-canvas-inverse)',
  [AvatarGroupSurface.None]: 'transparent',
};

/**
 * Set `surface` to the background behind the group, so the ring around each avatar matches it and
 * the avatars look cut out of each other. Use `none` for no ring. The inverse surfaces also switch
 * the overflow count to inverse colors.
 */
export const Surfaces: Story = {
  render: (args) => (
    <div style={column}>
      {getEnumValues(AvatarGroupSurface).map((surface) => (
        <div key={surface} style={{ background: SURFACE_BACKGROUND[surface], padding: 'var(--padding-sm)' }}>
          <AvatarGroup {...args} surface={surface} />
        </div>
      ))}
    </div>
  ),
};

/** Turn `showOverflow` off when the group shows everyone. */
export const WithoutOverflow: Story = { args: { children: avatars.slice(0, 3), showOverflow: false } };

// Stories render inside the ThemeProvider boundary, so `within(canvasElement)` cannot see the group:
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

/**
 * Use `renderOverflow` to make the overflow count the trigger of a `Menu` (or `Popover`) that
 * lists the people the group does not show, each row with the avatar and name of the person.
 */
export const WithOverflowMenu: Story = {
  args: {
    renderOverflow: (button) => (
      <Menu trigger={button}>
        {REMAINING.map((person) => (
          <MenuItem key={person.name} showAvatar avatar={remainingAvatar(person)}>
            {person.name}
          </MenuItem>
        ))}
      </Menu>
    ),
  },
  play: async ({ canvasElement }) => {
    const root = await findRoot(canvasElement);
    if (!root) return;
    const canvas = within(root);
    await userEvent.click(await canvas.findByRole('button', { name: 'Show 2 more people' }));
    const items = await canvas.findAllByRole('menuitem');
    await expect(items.map((item) => item.textContent)).toEqual(REMAINING.map((person) => `${person.initials}${person.name}`));
  },
};

const matrix = (args: Story['args']) => (
  <div style={column}>
    {getEnumValues(AvatarGroupSurface).flatMap((surface) =>
      getEnumValues(AvatarGroupSize).map((size) => (
        <div
          key={`${surface}-${size}`}
          style={{ background: SURFACE_BACKGROUND[surface], padding: 'var(--padding-sm)' }}
        >
          <AvatarGroup {...args} surface={surface} size={size} />
        </div>
      )),
    )}
  </div>
);

/**
 * Every size on every surface in the light theme, for visual regression review. Not
 * documentation: learn from the axis stories above.
 */
export const AllVariantsLight: Story = {
  name: 'AllVariants-Light',
  tags: ['visual'],
  parameters: { chromatic: { disableSnapshot: false } },
  globals: { theme: ThemeMode.Light },
  render: (args) => matrix(args),
};

/**
 * Every size on every surface in the dark theme, for visual regression review. Not
 * documentation: learn from the axis stories above.
 */
export const AllVariantsDark: Story = {
  name: 'AllVariants-Dark',
  tags: ['visual'],
  parameters: { chromatic: { disableSnapshot: false } },
  globals: { theme: ThemeMode.Dark },
  render: (args) => matrix(args),
};

/**
 * Every size on every surface in the light theme, for visual regression review. Not
 * documentation: learn from the axis stories above. Same as the left-to-right story, in right-to-left (RTL).
 */
export const AllVariantsLightRtl: Story = {
  name: 'AllVariants-Light-RTL',
  tags: ['visual'],
  parameters: { chromatic: { disableSnapshot: false } },
  globals: { theme: ThemeMode.Light, direction: Direction.Rtl },
  render: (args) => matrix(args),
};

/**
 * Every size on every surface in the dark theme, for visual regression review. Not
 * documentation: learn from the axis stories above. Same as the left-to-right story, in right-to-left (RTL).
 */
export const AllVariantsDarkRtl: Story = {
  name: 'AllVariants-Dark-RTL',
  tags: ['visual'],
  parameters: { chromatic: { disableSnapshot: false } },
  globals: { theme: ThemeMode.Dark, direction: Direction.Rtl },
  render: (args) => matrix(args),
};
