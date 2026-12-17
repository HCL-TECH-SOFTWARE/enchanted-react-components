// url=https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3--POC-?node-id=1338-465763
// source=src/components/Button/Button.tsx
// component=Button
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
import SettingsIcon from '@hcl-software/enchanted-icons-react/carbon/es/settings';
import { Direction, ThemeMode } from '../../theme';
import { Badge, BadgeBackground } from '../Badge';
import { Tabs } from '../Tabs';
import { Tab } from './Tab';

const meta = {
  // Chromatic snapshots only the AllVariants stories, which cover this component in both themes.
  parameters: { chromatic: { disableSnapshot: true } },
  title: 'Components/Navigation/Tab',
  component: Tab,
  tags: ['autodocs'],
  args: { value: 'tab', children: 'Tab' },
  argTypes: { startIcon: { control: false }, badge: { control: false } },
  // A tab only works inside Tabs, which also draws the indicator under the selected one.
  render: (args) => (
    <Tabs defaultValue={args.value}>
      <Tab {...args} />
    </Tabs>
  ),
} satisfies Meta<typeof Tab>;

export default meta;

type Story = StoryObj<typeof meta>;

/** A selected tab with a label. Start here: every other story changes one thing about it. */
export const Default: Story = {};

/** Use `startIcon` to back up the label with a symbol. Icons are 20px. */
export const WithStartIcon: Story = { args: { startIcon: <SettingsIcon /> } };

/**
 * Use `badge` for a short count or status of that view, such as unread items. Give the tab an
 * `aria-label` that includes the count, because the badge is not part of the label.
 */
export const WithBadge: Story = {
  args: {
    'aria-label': 'Inbox, 3 new',
    badge: <Badge background={BadgeBackground.None}>3</Badge>,
    children: 'Inbox',
  },
};

/** Omit the label for an icon-only tab, and give it an `aria-label` so it has a name. */
export const IconOnly: Story = {
  args: { 'aria-label': 'Settings', startIcon: <SettingsIcon />, children: undefined },
};

/**
 * Turn on `showTooltip` for an icon-only tab in a vertical list, so the name shows beside the icon on
 * hover and focus. The tab still needs its `aria-label`.
 */
export const IconOnlyWithTooltip: Story = {
  args: { 'aria-label': 'Settings', startIcon: <SettingsIcon />, children: undefined, showTooltip: true },
  render: (args) => (
    <div style={{ paddingInlineEnd: 'calc(var(--padding-xl) * 4)' }}>
      <Tabs defaultValue={args.value} orientation="vertical">
        <Tab {...args} />
      </Tabs>
    </div>
  ),
};

/** A disabled tab cannot be selected. It keeps its place in the list. */
export const Disabled: Story = { args: { disabled: true } };

const renderAllVariants: NonNullable<Story['render']> = (args) => {
  const contents = [
    { key: 'label', props: {} },
    { key: 'icon-label', props: { startIcon: <SettingsIcon /> } },
    { key: 'badge-label', props: { badge: <Badge background={BadgeBackground.None}>3</Badge> } },
    { key: 'icon-only', props: { 'aria-label': 'Settings', startIcon: <SettingsIcon />, children: undefined } },
  ];
  return (
    <div style={{ display: 'grid', gap: 'var(--padding-lg)', justifyItems: 'start', fontFamily: 'var(--font-family)' }}>
      {(['horizontal', 'vertical'] as const).flatMap((orientation) =>
        contents.flatMap(({ key, props }) =>
          [false, true].map((disabled) => (
            <Tabs key={`${orientation}-${key}-${String(disabled)}`} defaultValue="selected" orientation={orientation}>
              <Tab {...args} {...props} value="selected" disabled={disabled}>
                Selected
              </Tab>
              <Tab {...args} {...props} value="unselected" disabled={disabled}>
                Unselected
              </Tab>
            </Tabs>
          )),
        ),
      )}
    </div>
  );
};

/** Review every Tab variant (orientation, content, selected, disabled) against the light theme during visual regression checks. */
export const AllVariantsLight: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Light',
  tags: ['visual'],
  globals: { theme: ThemeMode.Light },
  render: renderAllVariants,
};

/** Review every Tab variant (orientation, content, selected, disabled) against the dark theme during visual regression checks. */
export const AllVariantsDark: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Dark',
  tags: ['visual'],
  globals: { theme: ThemeMode.Dark },
  render: renderAllVariants,
};

/** Review every Tab variant (orientation, content, selected, disabled) against the light theme during visual regression checks. Same as the left-to-right story, in right-to-left (RTL). */
export const AllVariantsLightRtl: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Light-RTL',
  tags: ['visual'],
  globals: { theme: ThemeMode.Light, direction: Direction.Rtl },
  render: renderAllVariants,
};

/** Review every Tab variant (orientation, content, selected, disabled) against the dark theme during visual regression checks. Same as the left-to-right story, in right-to-left (RTL). */
export const AllVariantsDarkRtl: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Dark-RTL',
  tags: ['visual'],
  globals: { theme: ThemeMode.Dark, direction: Direction.Rtl },
  render: renderAllVariants,
};
