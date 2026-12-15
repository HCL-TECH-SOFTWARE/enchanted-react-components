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
import { useState } from 'react';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import SettingsIcon from '@hcl-software/enchanted-icons-react/carbon/es/settings';
import { ThemeMode } from '../../theme';
import { Badge, BadgeBackground } from '../Badge';
import { Tab } from '../Tab';
import { Tabs, TabsPanel } from './Tabs';
import { Button, ButtonVariant } from '../Button';

const meta = {
  title: 'Components/Navigation/Tabs',
  component: Tabs,
  tags: ['autodocs'],
  args: { defaultValue: 'overview' },
  argTypes: {
    orientation: { control: 'inline-radio', options: ['horizontal', 'vertical'] },
    panels: { control: false },
  },
  render: (args) => (
    <div style={{ fontFamily: 'var(--font-family)' }}>
      <Tabs
        {...args}
        panels={
          <>
            <TabsPanel value="overview">Overview content</TabsPanel>
            <TabsPanel value="activity">Activity content</TabsPanel>
            <TabsPanel value="settings">Settings content</TabsPanel>
          </>
        }
      >
        <Tab value="overview">Overview</Tab>
        <Tab value="activity">Activity</Tab>
        <Tab value="settings">Settings</Tab>
      </Tabs>
    </div>
  ),
} satisfies Meta<typeof Tabs>;

export default meta;

type Story = StoryObj<typeof meta>;

// Stories render inside the ThemeProvider boundary, so `within(canvasElement)` cannot see the tabs:
// with an open shadow root they live under `host.shadowRoot`, and with `none` directly under the host.
// A closed root cannot be queried at all, so the play functions skip their checks in that mode.
const findTab = async (canvasElement: HTMLElement, name: string): Promise<HTMLElement | null> => {
  const host = canvasElement.firstElementChild as HTMLElement | null;
  if (!host) return null;
  await waitFor(() => expect(host.shadowRoot ?? host.firstElementChild).not.toBeNull(), { timeout: 1000 }).catch(
    () => undefined,
  );
  if (!host.shadowRoot && !host.firstElementChild) return null;
  const root = (host.shadowRoot ?? host) as unknown as HTMLElement;
  return within(root).findByRole('tab', { name });
};

/** A horizontal list of three tabs with a panel for each. The first tab is selected by default. */
export const Default: Story = {};

/**
 * `horizontal` puts the tabs in a row above the content; `vertical` stacks them at the side, for
 * example in a side panel. Set it once on `Tabs`.
 */
export const Orientations: Story = {
  render: (args) => (
    <div style={{ display: 'grid', gap: 'calc(var(--padding-xl) * 2)', fontFamily: 'var(--font-family)' }}>
      {(['horizontal', 'vertical'] as const).map((orientation) => (
        <Tabs key={orientation} {...args} orientation={orientation}>
          <Tab value="overview">Overview</Tab>
          <Tab value="activity">Activity</Tab>
          <Tab value="settings">Settings</Tab>
        </Tabs>
      ))}
    </div>
  ),
};

/** Turn the divider off with `showDivider={false}` when the tabs sit on a surface that already has a boundary. */
export const WithoutDivider: Story = { args: { showDivider: false } };

/** Start icons make tabs easier to scan. Use them on every tab of a list or on none. */
export const WithIcons: Story = {
  render: (args) => (
    <Tabs {...args}>
      <Tab value="overview" startIcon={<SettingsIcon />}>
        Overview
      </Tab>
      <Tab value="activity" startIcon={<SettingsIcon />}>
        Activity
      </Tab>
    </Tabs>
  ),
};

/** A badge shows a count or status for a view. Put the count in the tab's `aria-label` too. */
export const WithBadges: Story = {
  render: (args) => (
    <Tabs {...args}>
      <Tab value="overview">Overview</Tab>
      <Tab
        value="activity"
        aria-label="Activity, 3 new"
        badge={<Badge background={BadgeBackground.None}>3</Badge>}
      >
        Activity
      </Tab>
    </Tabs>
  ),
};

/** A disabled tab stays in the list but cannot be selected, and arrow keys skip it. */
export const DisabledTab: Story = {
  render: (args) => (
    <Tabs {...args}>
      <Tab value="overview">Overview</Tab>
      <Tab value="activity" disabled>
        Activity
      </Tab>
      <Tab value="settings">Settings</Tab>
    </Tabs>
  ),
};

/**
 * Control the selected tab with `value` and `onValueChange`, for example to sync it with the URL. The buttons
 * outside the tabs stand for that other code: they change the tab from the parent, and the tabs follow.
 */
export const Controlled: Story = {
  parameters: { chromatic: { disableSnapshot: true } },
  render: (args) => {
    const [value, setValue] = useState('overview');
    return (
      <div style={{ display: 'grid', gap: 'var(--gap-sm)', fontFamily: 'var(--font-family)' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 'var(--gap-sm)' }}>
          <Button variant={ButtonVariant.Contained} onClick={() => setValue('overview')}>Show Overview from outside</Button>
          <Button variant={ButtonVariant.Contained} onClick={() => setValue('activity')}>Show Activity from outside</Button>
          <output>Parent state: {value}</output>
        </div>
        <Tabs
          {...args}
          value={value}
          onValueChange={(next) => setValue(String(next))}
          panels={
            <>
              <TabsPanel value="overview">Overview content</TabsPanel>
              <TabsPanel value="activity">Activity content</TabsPanel>
            </>
          }
        >
          <Tab value="overview">Overview</Tab>
          <Tab value="activity">Activity</Tab>
        </Tabs>
      </div>
    );
  },
  play: async ({ canvasElement }) => {
    const overview = await findTab(canvasElement, 'Overview');
    const activity = await findTab(canvasElement, 'Activity');
    if (!overview || !activity) return;
    // The outside buttons live in the same root as the tabs (shadow root, or the document for `none`).
    const outside = within(activity.getRootNode() as unknown as HTMLElement);
    await expect(overview).toHaveAttribute('aria-selected', 'true');

    // The parent changes the value: the tabs follow.
    await userEvent.click(outside.getByRole('button', { name: 'Show Activity from outside' }));
    await expect(activity).toHaveAttribute('aria-selected', 'true');
    await expect(outside.getByText('Parent state: activity')).toBeInTheDocument();
    await userEvent.click(outside.getByRole('button', { name: 'Show Overview from outside' }));
    await expect(overview).toHaveAttribute('aria-selected', 'true');

    // The user changes the value: the parent state follows.
    await userEvent.click(activity);
    await expect(activity).toHaveAttribute('aria-selected', 'true');
    await expect(outside.getByText('Parent state: activity')).toBeInTheDocument();
  },
};

const renderAllVariants: NonNullable<Story['render']> = (args) => (
  <div style={{ display: 'grid', gap: 'calc(var(--padding-xl) * 2)', fontFamily: 'var(--font-family)' }}>
    {(['horizontal', 'vertical'] as const).flatMap((orientation) =>
      [true, false].map((showDivider) => (
        <Tabs key={`${orientation}-${String(showDivider)}`} {...args} orientation={orientation} showDivider={showDivider}>
          <Tab value="overview" startIcon={<SettingsIcon />}>
            Overview
          </Tab>
          <Tab value="activity" aria-label="Activity, 3 new" badge={<Badge background={BadgeBackground.None}>3</Badge>}>
            Activity
          </Tab>
          <Tab value="settings" disabled>
            Settings
          </Tab>
        </Tabs>
      )),
    )}
  </div>
);

/** Review every Tabs variant (orientation, divider, icon, badge, disabled) against the light theme during visual regression checks. */
export const AllVariantsLight: Story = {
  name: 'AllVariants-Light',
  tags: ['visual'],
  globals: { theme: ThemeMode.Light },
  render: renderAllVariants,
};

/** Review every Tabs variant (orientation, divider, icon, badge, disabled) against the dark theme during visual regression checks. */
export const AllVariantsDark: Story = {
  name: 'AllVariants-Dark',
  tags: ['visual'],
  globals: { theme: ThemeMode.Dark },
  render: renderAllVariants,
};
