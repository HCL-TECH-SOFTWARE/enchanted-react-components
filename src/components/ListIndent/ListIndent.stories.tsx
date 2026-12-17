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
import { ListIndent, ListIndentLevel } from './ListIndent';

/**
 * Values of an `as const` object, without the keys Storybook's docgen adds to it.
 * Used so a new option shows up in the controls and the stories by itself.
 */
const getEnumValues = <T extends Record<string, string>>(options: T): T[keyof T][] =>
  Object.entries(options)
    .filter(([key]) => key !== 'displayName' && key !== '__docgenInfo')
    .map(([, value]) => value as T[keyof T]);

const meta = {
  // Chromatic snapshots only the AllVariants stories, which cover this component in both themes.
  parameters: { chromatic: { disableSnapshot: true } },
  title: 'Components/Navigation/ListIndent',
  component: ListIndent,
  tags: ['autodocs'],
  argTypes: {
    level: { control: 'select', options: getEnumValues(ListIndentLevel) },
    render: { control: false },
  },
} satisfies Meta<typeof ListIndent>;

export default meta;

type Story = StoryObj<typeof meta>;

// The indent is only the space before a row's content, so each story shows it in front of a label.
const Row = ({ level, showLevelLines }: { level: (typeof ListIndentLevel)[keyof typeof ListIndentLevel]; showLevelLines?: boolean }) => (
  <div style={{ display: 'flex', alignItems: 'center', fontFamily: 'var(--font-family)' }}>
    <ListIndent level={level} showLevelLines={showLevelLines} />
    <span>Level {level}</span>
  </div>
);

/** The indent of a top-level row. Level 1 takes no space, so the row content starts at the edge. */
export const Default: Story = {
  render: (args) => (
    <div style={{ display: 'flex', alignItems: 'center', fontFamily: 'var(--font-family)' }}>
      <ListIndent {...args} />
      <span>Row content</span>
    </div>
  ),
};

/**
 * Each level adds one 24px column and a 4px gap (28px). Sidebar rows use levels 1 to 3, tree rows
 * 1 to 5.
 */
export const Levels: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column' }}>
      {getEnumValues(ListIndentLevel).map((level) => (
        <Row key={level} level={level} />
      ))}
    </div>
  ),
};

/**
 * Turn on `showLevelLines` to draw a guide under each ancestor's chevron. The lines span the full
 * row height, so stacked rows form continuous guides.
 */
export const WithLevelLines: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column' }}>
      {getEnumValues(ListIndentLevel).map((level) => (
        <Row key={level} level={level} showLevelLines />
      ))}
    </div>
  ),
};

// Every level, with and without guide lines.
const AllVariantsMatrix = () => (
  <div style={{ display: 'flex', gap: 'calc(var(--padding-xl) * 2)' }}>
    {[false, true].map((showLevelLines) => (
      <div key={String(showLevelLines)} style={{ display: 'flex', flexDirection: 'column' }}>
        {getEnumValues(ListIndentLevel).map((level) => (
          <Row key={level} level={level} showLevelLines={showLevelLines} />
        ))}
      </div>
    ))}
  </div>
);

/** Every level, with and without level lines, in the light theme, for visual regression review. Not documentation: learn from `Levels`. */
export const AllVariantsLight: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Light',
  tags: ['visual'],
  globals: { theme: ThemeMode.Light },
  render: () => <AllVariantsMatrix />,
};

/** Every level, with and without level lines, in the dark theme, for visual regression review. Not documentation: learn from `Levels`. */
export const AllVariantsDark: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Dark',
  tags: ['visual'],
  globals: { theme: ThemeMode.Dark },
  render: () => <AllVariantsMatrix />,
};

/** Every level, with and without level lines, in the light theme, for visual regression review. Not documentation: learn from `Levels`. Same as the left-to-right story, in right-to-left (RTL). */
export const AllVariantsLightRtl: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Light-RTL',
  tags: ['visual'],
  globals: { theme: ThemeMode.Light, direction: Direction.Rtl },
  render: () => <AllVariantsMatrix />,
};

/** Every level, with and without level lines, in the dark theme, for visual regression review. Not documentation: learn from `Levels`. Same as the left-to-right story, in right-to-left (RTL). */
export const AllVariantsDarkRtl: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Dark-RTL',
  tags: ['visual'],
  globals: { theme: ThemeMode.Dark, direction: Direction.Rtl },
  render: () => <AllVariantsMatrix />,
};
