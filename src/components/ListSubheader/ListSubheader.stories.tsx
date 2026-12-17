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
import { ListSubheader, ListSubheaderSize } from './ListSubheader';

// Width of the demo frame; not a design value.
const DEMO_WIDTH = 240;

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
  title: 'Components/Data display/ListSubheader',
  component: ListSubheader,
  tags: ['autodocs'],
  args: { children: 'Subheader label' },
  argTypes: {
    size: { control: 'select', options: getEnumValues(ListSubheaderSize) },
    render: { control: false },
  },
  // Figma shows a subheader 240px wide, like the list or menu it labels.
  decorators: [
    (Story) => (
      <div style={{ inlineSize: DEMO_WIDTH }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ListSubheader>;

export default meta;

type Story = StoryObj<typeof meta>;

/** A medium subheader labelling a group of items in a list or menu. */
export const Default: Story = {};

/**
 * `medium` for a medium list or menu, `small` for a small, dense one. Use the same size as the
 * list it labels so the label lines up with the rows.
 */
export const Sizes: Story = {
  render: (args) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--padding-sm)' }}>
      {getEnumValues(ListSubheaderSize).map((size) => (
        <ListSubheader key={size} {...args} size={size}>
          {size}
        </ListSubheader>
      ))}
    </div>
  ),
};

// Every size, stacked in one 240px column.
const AllVariantsMatrix = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--padding-sm)', inlineSize: DEMO_WIDTH }}>
    {getEnumValues(ListSubheaderSize).map((size) => (
      <ListSubheader key={size} size={size}>
        Subheader label
      </ListSubheader>
    ))}
  </div>
);

/** Every size in the light theme, for visual regression review. Not documentation: learn from `Sizes`. */
export const AllVariantsLight: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Light',
  tags: ['visual'],
  globals: { theme: ThemeMode.Light },
  render: () => <AllVariantsMatrix />,
};

/** Every size in the dark theme, for visual regression review. Not documentation: learn from `Sizes`. */
export const AllVariantsDark: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Dark',
  tags: ['visual'],
  globals: { theme: ThemeMode.Dark },
  render: () => <AllVariantsMatrix />,
};

/** Every size in the light theme, for visual regression review. Not documentation: learn from `Sizes`. Same as the left-to-right story, in right-to-left (RTL). */
export const AllVariantsLightRtl: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Light-RTL',
  tags: ['visual'],
  globals: { theme: ThemeMode.Light, direction: Direction.Rtl },
  render: () => <AllVariantsMatrix />,
};

/** Every size in the dark theme, for visual regression review. Not documentation: learn from `Sizes`. Same as the left-to-right story, in right-to-left (RTL). */
export const AllVariantsDarkRtl: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Dark-RTL',
  tags: ['visual'],
  globals: { theme: ThemeMode.Dark, direction: Direction.Rtl },
  render: () => <AllVariantsMatrix />,
};
