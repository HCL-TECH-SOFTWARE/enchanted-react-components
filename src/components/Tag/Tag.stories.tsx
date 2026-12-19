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

import { Fragment } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import WarningIcon from '@hcl-software/enchanted-icons-react/carbon/es/warning';
import { Tag, TagEmphasis, TagType } from './Tag';
import { Direction, ThemeMode } from '../../theme/ThemeProvider';

const getEnumValues = <T extends Record<string, string>>(options: T): T[keyof T][] =>
  Object.entries(options)
    .filter(([key]) => key !== 'displayName' && key !== '__docgenInfo')
    .map(([, value]) => value as T[keyof T]);

const meta = {
  // Chromatic snapshots only the AllVariants stories, which cover this component in both themes.
  parameters: { chromatic: { disableSnapshot: true } },
  title: 'Components/Data Display/Tag',
  component: Tag,
  tags: ['autodocs'],
  args: { children: 'Tag', icon: <WarningIcon /> },
  argTypes: {
    type: { control: 'select', options: getEnumValues(TagType) },
    emphasis: { control: 'select', options: getEnumValues(TagEmphasis) },
    icon: { control: false },
  },
} satisfies Meta<typeof Tag>;

export default meta;

type Story = StoryObj<typeof meta>;

/** A subtle warning tag with an icon and a short text. Start here: it is the default tag. */
export const Default: Story = {};

/** `warning` for things that need attention, `success` for completed states, `error` for failures, `info` for neutral information, `neutral` for plain categories, and `discovery` for something new. The color is not enough: say the meaning in the text too. */
export const Types: Story = {
  render: (args) => (
    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 'calc(var(--padding-sm) * 2)' }}>
      {getEnumValues(TagType).map((type) => (
        <Tag key={type} {...args} type={type}>
          {type}
        </Tag>
      ))}
    </div>
  ),
};

/** `subtle` (light fill with a border) suits most tags; `bold` (solid fill) draws attention. */
export const Emphasis: Story = {
  render: (args) => (
    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 'calc(var(--padding-sm) * 2)' }}>
      {getEnumValues(TagEmphasis).map((emphasis) => (
        <Tag key={emphasis} {...args} emphasis={emphasis}>
          {emphasis}
        </Tag>
      ))}
    </div>
  ),
};

/** Use `icon` to back up the meaning with a symbol before the text. Omit it for a text-only tag. */
export const WithIcon: Story = { args: { icon: <WarningIcon /> } };

/** Use `count` to show a number after the text, such as the number of items behind the tag. */
export const WithCount: Story = { args: { icon: undefined, count: '2' } };

/** A tag with only text, the simplest form. */
export const TextOnly: Story = { args: { icon: undefined } };

/**
 * Every type and emphasis combination, in the light theme, for visual regression review. Not documentation: learn
 * from the axis stories above. Types are rows and emphasis levels are columns.
 */
export const AllVariantsLight: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Light',
  tags: ['visual'],
  globals: { theme: ThemeMode.Light },
  render: (args) => {
    const emphases = getEnumValues(TagEmphasis);
    return (
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: `max-content repeat(${emphases.length}, max-content)`,
          alignItems: 'center',
          justifyItems: 'start',
          gap: 'calc(var(--padding-sm) * 2) calc(var(--padding-sm) * 3)',
        }}
      >
        <span />
        {emphases.map((emphasis) => (
          <strong key={emphasis}>{emphasis}</strong>
        ))}
        {getEnumValues(TagType).map((type) => (
          <Fragment key={type}>
            <span>{type}</span>
            {emphases.map((emphasis) => (
              <Tag key={emphasis} {...args} type={type} emphasis={emphasis}>
                Tag
              </Tag>
            ))}
          </Fragment>
        ))}
      </div>
    );
  },
};

/**
 * Every type and emphasis combination, in the dark theme, for visual regression review. Not documentation: learn
 * from the axis stories above. Types are rows and emphasis levels are columns.
 */
export const AllVariantsDark: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Dark',
  tags: ['visual'],
  globals: { theme: ThemeMode.Dark },
  render: (args) => {
    const emphases = getEnumValues(TagEmphasis);
    return (
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: `max-content repeat(${emphases.length}, max-content)`,
          alignItems: 'center',
          justifyItems: 'start',
          gap: 'calc(var(--padding-sm) * 2) calc(var(--padding-sm) * 3)',
        }}
      >
        <span />
        {emphases.map((emphasis) => (
          <strong key={emphasis}>{emphasis}</strong>
        ))}
        {getEnumValues(TagType).map((type) => (
          <Fragment key={type}>
            <span>{type}</span>
            {emphases.map((emphasis) => (
              <Tag key={emphasis} {...args} type={type} emphasis={emphasis}>
                Tag
              </Tag>
            ))}
          </Fragment>
        ))}
      </div>
    );
  },
};

/**
 * Every type and emphasis combination, in the light theme, for visual regression review. Not documentation: learn
 * from the axis stories above. Types are rows and emphasis levels are columns. Same as the left-to-right story, in right-to-left (RTL).
 */
export const AllVariantsLightRtl: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Light-RTL',
  tags: ['visual'],
  globals: { theme: ThemeMode.Light, direction: Direction.Rtl },
  render: (args) => {
    const emphases = getEnumValues(TagEmphasis);
    return (
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: `max-content repeat(${emphases.length}, max-content)`,
          alignItems: 'center',
          justifyItems: 'start',
          gap: 'calc(var(--padding-sm) * 2) calc(var(--padding-sm) * 3)',
        }}
      >
        <span />
        {emphases.map((emphasis) => (
          <strong key={emphasis}>{emphasis}</strong>
        ))}
        {getEnumValues(TagType).map((type) => (
          <Fragment key={type}>
            <span>{type}</span>
            {emphases.map((emphasis) => (
              <Tag key={emphasis} {...args} type={type} emphasis={emphasis}>
                Tag
              </Tag>
            ))}
          </Fragment>
        ))}
      </div>
    );
  },
};

/**
 * Every type and emphasis combination, in the dark theme, for visual regression review. Not documentation: learn
 * from the axis stories above. Types are rows and emphasis levels are columns. Same as the left-to-right story, in right-to-left (RTL).
 */
export const AllVariantsDarkRtl: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Dark-RTL',
  tags: ['visual'],
  globals: { theme: ThemeMode.Dark, direction: Direction.Rtl },
  render: (args) => {
    const emphases = getEnumValues(TagEmphasis);
    return (
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: `max-content repeat(${emphases.length}, max-content)`,
          alignItems: 'center',
          justifyItems: 'start',
          gap: 'calc(var(--padding-sm) * 2) calc(var(--padding-sm) * 3)',
        }}
      >
        <span />
        {emphases.map((emphasis) => (
          <strong key={emphasis}>{emphasis}</strong>
        ))}
        {getEnumValues(TagType).map((type) => (
          <Fragment key={type}>
            <span>{type}</span>
            {emphases.map((emphasis) => (
              <Tag key={emphasis} {...args} type={type} emphasis={emphasis}>
                Tag
              </Tag>
            ))}
          </Fragment>
        ))}
      </div>
    );
  },
};
