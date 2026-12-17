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
import LaunchIcon from '@hcl-software/enchanted-icons-react/carbon/es/launch';
import RocketIcon from '@hcl-software/enchanted-icons-react/carbon/es/rocket';
import { Direction, ThemeMode } from '../../theme';
import { Button, ButtonColor, ButtonVariant } from '../Button';
import { TabDynamic } from '../TabDynamic';
import { TabsDynamic } from '../TabsDynamic';
import { SectionHeader, SectionHeaderSize, SectionHeaderSurface } from './SectionHeader';
import type { SectionHeaderSizeType, SectionHeaderSurfaceType } from './SectionHeader';

/**
 * Values of an `as const` object, without the keys Storybook's docgen adds to it.
 * Used so a new option shows up in the controls and the stories by itself.
 */
const getEnumValues = <T extends Record<string, string>>(options: T): T[keyof T][] =>
  Object.entries(options)
    .filter(([key]) => key !== 'displayName' && key !== '__docgenInfo')
    .map(([, value]) => value as T[keyof T]);

const titles = ['Dashboard', 'Q3 report', 'Pricing rules', 'Customers', 'Orders'];

/** The tab strip of the Figma header; its `surface` has to match the header's. */
const sampleTabs = (surface: SectionHeaderSurfaceType) => (
  <TabsDynamic surface={surface} defaultValue="Pricing rules">
    {titles.map((title, index) => (
      <TabDynamic key={title} value={title} surface={surface} showDivider={index < titles.length - 1}>
        {title}
      </TabDynamic>
    ))}
  </TabsDynamic>
);

/** Icon-only text Buttons, as in the Figma actions slot. */
const sampleActions = (
  <>
    <Button variant={ButtonVariant.Text} color={ButtonColor.Neutral} iconButton icon={<LaunchIcon />} aria-label="Maximize" />
    <Button variant={ButtonVariant.Text} color={ButtonColor.Neutral} iconButton icon={<LaunchIcon />} aria-label="Dock" />
  </>
);

const meta = {
  // Chromatic snapshots only the AllVariants stories, which cover this component in both themes.
  parameters: { chromatic: { disableSnapshot: true } },
  title: 'Components/Navigation/SectionHeader',
  component: SectionHeader,
  tags: ['autodocs'],
  args: { title: 'Title', icon: <RocketIcon />, actions: sampleActions },
  argTypes: {
    size: { control: 'select', options: getEnumValues(SectionHeaderSize) },
    surface: { control: 'select', options: getEnumValues(SectionHeaderSurface) },
    titleLevel: { control: 'select', options: [1, 2, 3, 4, 5, 6] },
    tabs: { control: false },
    actions: { control: false },
    icon: { control: false },
  },
  // Story-owned typography comes from the token, once, on the wrapper.
  decorators: [
    (Story) => (
      <div style={{ fontFamily: 'var(--font-family)' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof SectionHeader>;

export default meta;

type Story = StoryObj<typeof meta>;

/** A small header on the canvas surface with an icon, a title, actions and a close button. Start here. */
export const Default: Story = {};

/** `small` is 48px high and `medium` 68px, as the Panel header, so headers side by side line up. */
export const Sizes: Story = {
  render: (args) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      {getEnumValues(SectionHeaderSize).map((size) => (
        <SectionHeader key={size} {...args} size={size} title={`${size} header`} />
      ))}
    </div>
  ),
};

/** The header is `canvas` or `primary`; set the same `surface` on the `TabsDynamic` in the tabs slot. */
export const WithTabs: Story = {
  args: { showTitle: false, tabs: sampleTabs(SectionHeaderSurface.Canvas) },
};

/** Title with back and help buttons. */
export const WithBackAndHelp: Story = {
  args: { showBackButton: true, showHelp: true },
};

/** A long title wraps and the header grows, while the buttons stay beside the first line. */
export const LongTitle: Story = {
  args: {
    title: 'A very long section title that does not fit on one line next to the actions of the header',
  },
  decorators: [
    (Story) => (
      <div style={{ inlineSize: 420 }}>
        <Story />
      </div>
    ),
  ],
};

/** Every size and surface, with tabs, back and help buttons and the divider. */
const AllVariantsMatrix = () => (
  <div style={{ fontFamily: 'var(--font-family)', display: 'flex', flexDirection: 'column', gap: 16, padding: 16 }}>
    {getEnumValues(SectionHeaderSize).flatMap((size: SectionHeaderSizeType) =>
      getEnumValues(SectionHeaderSurface).map((surface: SectionHeaderSurfaceType) => (
        <SectionHeader
          key={`${size}-${surface}`}
          size={size}
          surface={surface}
          title="Title"
          icon={<RocketIcon />}
          showBackButton
          showHelp
          tabs={sampleTabs(surface)}
          actions={sampleActions}
        />
      )),
    )}
  </div>
);

/** Visual regression snapshot of every size and surface in the light theme. */
export const AllVariantsLight: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  tags: ['visual'],
  globals: { theme: ThemeMode.Light },
  render: () => <AllVariantsMatrix />,
};

/** Visual regression snapshot of every size and surface in the dark theme. */
export const AllVariantsDark: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  tags: ['visual'],
  globals: { theme: ThemeMode.Dark },
  render: () => <AllVariantsMatrix />,
};

/** Visual regression snapshot of every size and surface in the light theme. Same as the left-to-right story, in right-to-left (RTL). */
export const AllVariantsLightRtl: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  tags: ['visual'],
  globals: { theme: ThemeMode.Light, direction: Direction.Rtl },
  render: () => <AllVariantsMatrix />,
};

/** Visual regression snapshot of every size and surface in the dark theme. Same as the left-to-right story, in right-to-left (RTL). */
export const AllVariantsDarkRtl: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  tags: ['visual'],
  globals: { theme: ThemeMode.Dark, direction: Direction.Rtl },
  render: () => <AllVariantsMatrix />,
};
