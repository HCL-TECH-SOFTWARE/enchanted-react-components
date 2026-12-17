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
import { PresenceBadge, PresenceBadgeBackground, PresenceBadgeStatus } from './PresenceBadge';

const getEnumValues = <T extends Record<string, string>>(enumObj: T) =>
  Object.entries(enumObj)
    .filter(([key]) => key !== 'displayName' && key !== '__docgenInfo')
    .map(([, value]) => value as T[keyof T]);

const meta = {
  // Chromatic snapshots only the AllVariants stories, which cover this component in both themes.
  parameters: { chromatic: { disableSnapshot: true } },
  title: 'Components/Data Display/PresenceBadge',
  component: PresenceBadge,
  tags: ['autodocs'],
  argTypes: {
    status: { control: 'select', options: getEnumValues(PresenceBadgeStatus) },
    background: { control: 'select', options: getEnumValues(PresenceBadgeBackground) },
  },
} satisfies Meta<typeof PresenceBadge>;

export default meta;

type Story = StoryObj<typeof meta>;

/** An available status with a ring that matches the canvas background. Start here. */
export const Default: Story = {};

const rowStyle = {
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: 'calc(var(--padding-sm) * 2)',
} as const;

/**
 * Each status has its own color and symbol, so color is never the only cue. `inMeeting` has no symbol
 * yet (under review in Figma).
 */
export const Statuses: Story = {
  render: (args) => (
    <div style={rowStyle}>
      {getEnumValues(PresenceBadgeStatus).map((status) => (
        <PresenceBadge key={status} {...args} status={status} />
      ))}
    </div>
  ),
};

/** `background` sets the ring color to the surface the avatar sits on. `none` draws no ring. */
export const Backgrounds: Story = {
  render: (args) => (
    <div style={rowStyle}>
      {getEnumValues(PresenceBadgeBackground).map((background) => (
        <PresenceBadge key={background} {...args} background={background} />
      ))}
    </div>
  ),
};

/**
 * Set `--presence-badge-size` to match the avatar, with the avatar badge size token for its size. There are
 * three badge sizes: `px24` (8px) on a 24px avatar, `px32` (12px) on 32px to 56px, and `px72` (16px) on a
 * 72px avatar.
 */
export const Sizes: Story = {
  render: (args) => (
    <div style={rowStyle}>
      {['px24', 'px32', 'px72'].map((avatarSize) => (
        <PresenceBadge
          key={avatarSize}
          {...args}
          style={{ '--presence-badge-size': `var(--avatar-badge-${avatarSize}-size)` } as object}
        />
      ))}
    </div>
  ),
};

const renderMatrix: NonNullable<Story['render']> = (args) => (
  <div
    style={{
      display: 'grid',
      gridTemplateColumns: `max-content repeat(${getEnumValues(PresenceBadgeBackground).length}, max-content)`,
      alignItems: 'center',
      justifyItems: 'start',
      gap: 'calc(var(--padding-sm) * 2) calc(var(--padding-sm) * 3)',
    }}
  >
    <span />
    {getEnumValues(PresenceBadgeBackground).map((background) => (
      <span key={background}>{background}</span>
    ))}
    {getEnumValues(PresenceBadgeStatus).flatMap((status) => [
      <span key={status}>{status}</span>,
      ...getEnumValues(PresenceBadgeBackground).map((background) => (
        <PresenceBadge key={`${status}-${background}`} {...args} status={status} background={background} />
      )),
    ])}
  </div>
);

/**
 * Every status and background combination, in the light theme, for visual regression review. Not
 * documentation: learn from the axis stories above. Statuses are rows, backgrounds are columns.
 */
export const AllVariantsLight: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Light',
  tags: ['visual'],
  globals: { theme: ThemeMode.Light },
  render: renderMatrix,
};

/**
 * Every status and background combination, in the dark theme, for visual regression review. Not
 * documentation: learn from the axis stories above. Statuses are rows, backgrounds are columns.
 */
export const AllVariantsDark: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Dark',
  tags: ['visual'],
  globals: { theme: ThemeMode.Dark },
  render: renderMatrix,
};

/**
 * Every status and background combination, in the light theme, for visual regression review. Not
 * documentation: learn from the axis stories above. Statuses are rows, backgrounds are columns. Same as the left-to-right story, in right-to-left (RTL).
 */
export const AllVariantsLightRtl: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Light-RTL',
  tags: ['visual'],
  globals: { theme: ThemeMode.Light, direction: Direction.Rtl },
  render: renderMatrix,
};

/**
 * Every status and background combination, in the dark theme, for visual regression review. Not
 * documentation: learn from the axis stories above. Statuses are rows, backgrounds are columns. Same as the left-to-right story, in right-to-left (RTL).
 */
export const AllVariantsDarkRtl: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Dark-RTL',
  tags: ['visual'],
  globals: { theme: ThemeMode.Dark, direction: Direction.Rtl },
  render: renderMatrix,
};
