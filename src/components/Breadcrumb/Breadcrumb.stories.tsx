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
import type { Decorator, Meta, StoryObj } from '@storybook/react-vite';
import HomeIcon from '@hcl-software/enchanted-icons-react/carbon/es/home';
import { Breadcrumb } from './Breadcrumb';
import type { BreadcrumbProps } from './Breadcrumb';
import { Direction, ThemeMode } from '../../theme/ThemeProvider';

// An entry must sit in a list, so every story renders it inside an `ol`. The AllVariants stories build
// their own lists in a grid, so they skip it.
const inList: Decorator = (Story, { tags }) =>
  tags.includes('visual') ? (
    <Story />
  ) : (
    <ol style={{ display: 'flex', margin: 0, padding: 0, listStyle: 'none', fontFamily: 'var(--font-family)' }}>
      <Story />
    </ol>
  );

const meta = {
  // Chromatic snapshots only the AllVariants stories, which cover this component in both themes.
  parameters: { chromatic: { disableSnapshot: true } },
  title: 'Components/Navigation/Breadcrumb',
  component: Breadcrumb,
  tags: ['autodocs'],
  decorators: [inList],
  args: { href: '#', children: 'Breadcrumb' },
  argTypes: {
    // Slots and the link element are structured data, which has no useful control.
    startIcon: { control: false },
    separator: { control: false },
    render: { control: false },
    linkProps: { control: false },
  },
} satisfies Meta<typeof Breadcrumb>;

export default meta;

type Story = StoryObj<typeof meta>;

/**
 * A link to a higher level, followed by a separator. Start here: every other story changes one thing
 * about it. Hover, Tab to it, or press it to see the other looks. Put entries in a {@link Breadcrumbs}.
 */
export const Default: Story = {};

/**
 * `current` marks the page the user is on: plain text with `aria-current="page"`, not a link, and
 * without a separator. Put it on the last entry of a trail. Figma `current`.
 */
export const Current: Story = { args: { current: true } };

/** `showStartIcon` with `startIcon` puts an icon before the label, such as a home icon for the top level. Figma `showStartIcon`. */
export const WithStartIcon: Story = {
  args: { showStartIcon: true, startIcon: <HomeIcon aria-hidden />, children: 'Home' },
};

/** `showSeparator` set to `false` removes the separator, for example to draw your own. Figma `showSeparator`. */
export const WithoutSeparator: Story = { args: { showSeparator: false } };

/** `separator` swaps the chevron. Use a slash only for technical paths such as a file location. Figma `separator`. */
export const WithCustomSeparator: Story = { args: { separator: <span>/</span> } };

/** A label longer than 240px is cut with an ellipsis, so the entry keeps its height. */
export const LongLabel: Story = {
  args: { children: 'A very long label that does not fit in the width an entry can take in a trail' },
};

/**
 * `showTooltip` shows the full label in a tooltip, so a label that is cut stays readable. Hover or
 * focus the entry to see it. It needs hover, so Chromatic does not snapshot it.
 */
export const WithTooltip: Story = {
  parameters: { chromatic: { disableSnapshot: true } },
  args: {
    showTooltip: true,
    children: 'A very long label that does not fit in the width an entry can take in a trail',
  },
};

const variants: Array<{ name: string; props: Partial<BreadcrumbProps>; label?: string }> = [
  { name: 'Link', props: {} },
  { name: 'Current', props: { current: true } },
  { name: 'Start icon', props: { showStartIcon: true, startIcon: <HomeIcon aria-hidden /> } },
  { name: 'Start icon, current', props: { current: true, showStartIcon: true, startIcon: <HomeIcon aria-hidden /> } },
  { name: 'Without separator', props: { showSeparator: false } },
  { name: 'Custom separator', props: { separator: <span>/</span> } },
  {
    name: 'Long label',
    props: {},
    label: 'A very long label that does not fit in the width an entry can take in a trail',
  },
];

const AllVariantsGrid = () => (
  <div
    style={{
      display: 'grid',
      gridTemplateColumns: 'max-content max-content',
      alignItems: 'center',
      gap: 'calc(var(--padding-sm) * 2) calc(var(--padding-sm) * 4)',
      fontFamily: 'var(--font-family)',
    }}
  >
    {variants.map(({ name, props, label }) => (
      <Fragment key={name}>
        <span>{name}</span>
        <ol style={{ display: 'flex', margin: 0, padding: 0, listStyle: 'none' }}>
          <Breadcrumb href="#" {...props}>
            {label ?? 'Breadcrumb'}
          </Breadcrumb>
        </ol>
      </Fragment>
    ))}
  </div>
);

/**
 * Every entry configuration in the light theme, for visual regression review. Not documentation: learn
 * from the stories above. Hover, focus and active are checked by hand.
 */
export const AllVariantsLight: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Light',
  tags: ['visual'],
  globals: { theme: ThemeMode.Light },
  render: () => <AllVariantsGrid />,
};

/**
 * Every entry configuration in the dark theme, for visual regression review. Not documentation: learn
 * from the stories above. Hover, focus and active are checked by hand.
 */
export const AllVariantsDark: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Dark',
  tags: ['visual'],
  globals: { theme: ThemeMode.Dark },
  render: () => <AllVariantsGrid />,
};

/**
 * Every entry configuration in the light theme, for visual regression review. Not documentation: learn
 * from the stories above. Hover, focus and active are checked by hand. Same as the left-to-right story, in right-to-left (RTL).
 */
export const AllVariantsLightRtl: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Light-RTL',
  tags: ['visual'],
  globals: { theme: ThemeMode.Light, direction: Direction.Rtl },
  render: () => <AllVariantsGrid />,
};

/**
 * Every entry configuration in the dark theme, for visual regression review. Not documentation: learn
 * from the stories above. Hover, focus and active are checked by hand. Same as the left-to-right story, in right-to-left (RTL).
 */
export const AllVariantsDarkRtl: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Dark-RTL',
  tags: ['visual'],
  globals: { theme: ThemeMode.Dark, direction: Direction.Rtl },
  render: () => <AllVariantsGrid />,
};
