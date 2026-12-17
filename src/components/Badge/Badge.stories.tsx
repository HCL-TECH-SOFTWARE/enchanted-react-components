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
import { Badge, BadgeBackground, BadgeColor, BadgeVariant } from './Badge';

const getEnumValues = <T extends Record<string, string>>(enumObj: T) =>
  Object.entries(enumObj)
    .filter(([key]) => key !== 'displayName' && key !== '__docgenInfo')
    .map(([, value]) => value as T[keyof T]);

const meta = {
  // Chromatic snapshots only the AllVariants stories, which cover this component in both themes.
  parameters: { chromatic: { disableSnapshot: true } },
  title: 'Components/Data Display/Badge',
  component: Badge,
  tags: ['autodocs'],
  args: { children: '1' },
  argTypes: {
    variant: { control: 'select', options: getEnumValues(BadgeVariant) },
    color: { control: 'select', options: getEnumValues(BadgeColor) },
    background: { control: 'select', options: getEnumValues(BadgeBackground) },
  },
} satisfies Meta<typeof Badge>;

export default meta;

type Story = StoryObj<typeof meta>;

const rowStyle = {
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: 'calc(var(--padding-sm) * 2)',
} as const;

/** A brand count badge with a ring that matches the primary background. Start here. */
export const Default: Story = {};

/** `standard` shows a count or short text in a pill, `dot` shows a small decorative dot without text. */
export const Variants: Story = {
  render: (args) => (
    <div style={rowStyle}>
      {getEnumValues(BadgeVariant).map((variant) => (
        <Badge key={variant} {...args} variant={variant} />
      ))}
    </div>
  ),
};

/**
 * `brand` and `error` follow the theme, `errorPersist` keeps the same red in light and dark mode, and the
 * `Inverse` colors are light, for dark surfaces.
 */
export const Colors: Story = {
  render: (args) => (
    <div style={rowStyle}>
      {getEnumValues(BadgeColor).map((color) => (
        <Badge key={color} {...args} color={color} />
      ))}
    </div>
  ),
};

/** `background` sets the ring color to the surface the badge sits on. `none` draws no ring. */
export const Backgrounds: Story = {
  render: (args) => (
    <div style={rowStyle}>
      {getEnumValues(BadgeBackground).map((background) => (
        <Badge key={background} {...args} background={background} />
      ))}
    </div>
  ),
};

/** Use longer text for a count that needs more room. The pill grows with its content. */
export const WithLongText: Story = { args: { children: '99+' } };

const renderMatrix: NonNullable<Story['render']> = (args) => (
  <div
    style={{
      display: 'flex',
      flexDirection: 'column',
      gap: 'calc(var(--padding-sm) * 4)',
    }}
  >
    {getEnumValues(BadgeVariant).map((variant) => (
      <div
        key={variant}
        style={{
          display: 'grid',
          gridTemplateColumns: `max-content repeat(${getEnumValues(BadgeBackground).length}, max-content)`,
          alignItems: 'center',
          justifyItems: 'start',
          gap: 'calc(var(--padding-sm) * 2) calc(var(--padding-sm) * 3)',
        }}
      >
        <strong>{variant}</strong>
        {getEnumValues(BadgeBackground).map((background) => (
          <span key={background}>{background}</span>
        ))}
        {getEnumValues(BadgeColor).flatMap((color) => [
          <span key={color}>{color}</span>,
          ...getEnumValues(BadgeBackground).map((background) => (
            <Badge key={`${color}-${background}`} {...args} variant={variant} color={color} background={background} />
          )),
        ])}
      </div>
    ))}
  </div>
);

/**
 * Every variant, color and background combination, in the light theme, for visual regression review. Not
 * documentation: learn from the axis stories above. One table per variant, with colors as rows and
 * backgrounds as columns.
 */
export const AllVariantsLight: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Light',
  tags: ['visual'],
  globals: { theme: ThemeMode.Light },
  render: renderMatrix,
};

/**
 * Every variant, color and background combination, in the dark theme, for visual regression review. Not
 * documentation: learn from the axis stories above. One table per variant, with colors as rows and
 * backgrounds as columns.
 */
export const AllVariantsDark: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Dark',
  tags: ['visual'],
  globals: { theme: ThemeMode.Dark },
  render: renderMatrix,
};

/**
 * Every variant, color and background combination, in the light theme, for visual regression review. Not
 * documentation: learn from the axis stories above. One table per variant, with colors as rows and
 * backgrounds as columns. Same as the left-to-right story, in right-to-left (RTL).
 */
export const AllVariantsLightRtl: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Light-RTL',
  tags: ['visual'],
  globals: { theme: ThemeMode.Light, direction: Direction.Rtl },
  render: renderMatrix,
};

/**
 * Every variant, color and background combination, in the dark theme, for visual regression review. Not
 * documentation: learn from the axis stories above. One table per variant, with colors as rows and
 * backgrounds as columns. Same as the left-to-right story, in right-to-left (RTL).
 */
export const AllVariantsDarkRtl: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Dark-RTL',
  tags: ['visual'],
  globals: { theme: ThemeMode.Dark, direction: Direction.Rtl },
  render: renderMatrix,
};
