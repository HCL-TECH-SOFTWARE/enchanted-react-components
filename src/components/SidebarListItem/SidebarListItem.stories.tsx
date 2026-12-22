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

import type { Decorator, Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import DashboardIcon from '@hcl-software/enchanted-icons-react/carbon/es/dashboard';
import DocumentIcon from '@hcl-software/enchanted-icons-react/carbon/es/document';
import SettingsIcon from '@hcl-software/enchanted-icons-react/carbon/es/settings';
import { ThemeMode } from '../../theme';
import { SidebarListItem, SidebarListItemCurrent, SidebarListItemLevel } from './SidebarListItem';

/**
 * Values of an `as const` object, without the keys Storybook's docgen adds to it.
 * Used so a new option shows up in the controls and the stories by itself.
 */
const getEnumValues = <T extends Record<string, string>>(options: T): T[keyof T][] =>
  Object.entries(options)
    .filter(([key]) => key !== 'displayName' && key !== '__docgenInfo')
    .map(([, value]) => value as T[keyof T]);

// Items are `li`s, so every story renders them in a sidebar-sized `nav` › `ul`, as Figma's anatomy shows.
// A decorator, so Show code shows the items without the story's frame.
const inSidebar: Decorator = (Story) => (
  <nav aria-label="Main" style={{ inlineSize: 240 }}>
    <ul style={{ margin: 0, padding: 0, display: 'flex', flexDirection: 'column' }}>
      <Story />
    </ul>
  </nav>
);

const meta = {
  // Chromatic snapshots only the AllVariants stories, which cover this component in both themes.
  parameters: { chromatic: { disableSnapshot: true } },
  decorators: [inSidebar],
  title: 'Components/Navigation/SidebarListItem',
  component: SidebarListItem,
  tags: ['autodocs'],
  // A child item, so the chevron has something to expand in every story that spreads `args`.
  args: {
    label: 'Item',
    href: '#',
    children: <SidebarListItem label="Child item" href="#" level={SidebarListItemLevel.Two} showExpandButton={false} />,
  },
  argTypes: {
    current: { control: 'select', options: getEnumValues(SidebarListItemCurrent) },
    level: { control: 'select', options: getEnumValues(SidebarListItemLevel) },
    icon: { control: false },
    endActionIcon: { control: false },
    children: { control: false },
  },
} satisfies Meta<typeof SidebarListItem>;

export default meta;

type Story = StoryObj<typeof meta>;

// Stories render inside the ThemeProvider boundary, so `within(canvasElement)` cannot see the items:
// with an open shadow root they live under `host.shadowRoot`, and with `none` directly under the host.
// A closed root cannot be queried at all, so the play functions skip their checks in that mode.
const findRoot = async (canvasElement: HTMLElement): Promise<HTMLElement | null> => {
  const host = canvasElement.firstElementChild as HTMLElement | null;
  if (!host) return null;
  await waitFor(() => expect(host.shadowRoot ?? host.firstElementChild).not.toBeNull(), { timeout: 1000 }).catch(
    () => undefined,
  );
  if (!host.shadowRoot && !host.firstElementChild) return null;
  return (host.shadowRoot ?? host) as unknown as HTMLElement;
};

/** A collapsed top-level item with an icon and the chevron column. Start here. */
export const Default: Story = {};

/**
 * `True` marks the page shown in the main area (once per sidebar), `ancestor` marks each of its
 * parents, and `False` every other item.
 */
export const Current: Story = {
  render: (args) => (
    <>
      {getEnumValues(SidebarListItemCurrent).map((current) => (
        <SidebarListItem key={current} {...args} label={current} current={current} />
      ))}
    </>
  ),
};

/** `expanded` turns the chevron down and shows the child items. This story sets only the initial state (`defaultExpanded`), so the chevrons still work. */
export const Expanded: Story = {
  render: (args) => (
    <>
      {[false, true].map((expanded) => (
        <SidebarListItem key={String(expanded)} {...args} label={expanded ? 'Expanded' : 'Collapsed'} defaultExpanded={expanded}>
          <SidebarListItem label="Child item" href="#" level={SidebarListItemLevel.Two} showExpandButton={false} />
        </SidebarListItem>
      ))}
    </>
  ),
};

/**
 * Each level adds 28px, so a child at its parent's level + 1 has its chevron under the parent's
 * icon. Prefer two levels in a 240px sidebar.
 */
export const Levels: Story = {
  render: () => (
    <>
      <SidebarListItem label="Level 1" href="#" level={SidebarListItemLevel.One} defaultExpanded>
        <SidebarListItem label="Level 2" href="#" level={SidebarListItemLevel.Two} defaultExpanded>
          <SidebarListItem label="Level 3" href="#" level={SidebarListItemLevel.Three} showExpandButton={false} />
        </SidebarListItem>
      </SidebarListItem>
    </>
  ),
};

/** Guide lines under each ancestor's chevron join into continuous lines across stacked rows. Off by default. */
export const WithLevelLines: Story = {
  render: () => (
    <>
      <SidebarListItem label="Content" href="#" defaultExpanded showLevelLines>
        <SidebarListItem label="Pages" href="#" level={SidebarListItemLevel.Two} defaultExpanded showLevelLines>
          <SidebarListItem label="Home" href="#" level={SidebarListItemLevel.Three} showExpandButton={false} showLevelLines />
          <SidebarListItem label="About" href="#" level={SidebarListItemLevel.Three} showExpandButton={false} showLevelLines />
        </SidebarListItem>
        <SidebarListItem label="Assets" href="#" level={SidebarListItemLevel.Two} showLevelLines />
      </SidebarListItem>
    </>
  ),
};

/**
 * Leaf items keep the chevron column and hide the button, so their labels line up with siblings
 * that have children. Turn the column off only when no item in the list has children.
 */
export const LeafItems: Story = {
  render: () => (
    <>
      <SidebarListItem label="With children" href="#" />
      <SidebarListItem label="Leaf, column kept" href="#" showExpandButton={false} />
      <SidebarListItem label="No column" href="#" showExpandColumn={false} />
    </>
  ),
};

/** Without icons, a child's chevron sits under its parent's label. Keep icons consistent per level. */
export const WithoutIcons: Story = {
  args: { showIcon: false },
};

/**
 * One quick action without leaving the page, such as "Create page". It has its own tab stop,
 * `aria-label` and Tooltip, and its hover does not tint the row.
 */
export const WithEndAction: Story = {
  args: { showEndAction: true, endActionLabel: 'Create page' },
};

/**
 * Long labels truncate with an ellipsis and show the full text in a Tooltip on hover and focus.
 * With `wrap`, the label wraps instead and the controls stay on the first line.
 */
export const LongLabel: Story = {
  render: () => (
    <>
      <SidebarListItem
        label="A very long navigation label that does not fit in the sidebar"
        href="#"
        showEndAction
        current={SidebarListItemCurrent.True}
      />
      <SidebarListItem
        label="A very long navigation label that wraps onto several lines"
        href="#"
        showEndAction
        current={SidebarListItemCurrent.True}
        wrap
      />
    </>
  ),
};

/**
 * A realistic sidebar: the current page, its expanded ancestor, and other items. The chevron
 * expands and collapses a group.
 */
export const Navigation: Story = {
  render: () => (
    <>
      <SidebarListItem label="Dashboard" href="#" icon={<DashboardIcon />} showExpandButton={false} />
      <SidebarListItem label="Content" href="#" icon={<DocumentIcon />} current={SidebarListItemCurrent.Ancestor} defaultExpanded>
        <SidebarListItem label="Pages" href="#" level={SidebarListItemLevel.Two} current={SidebarListItemCurrent.True} showIcon={false} showExpandButton={false} showEndAction endActionLabel="Create page" />
        <SidebarListItem label="Assets" href="#" level={SidebarListItemLevel.Two} showIcon={false} showExpandButton={false} />
      </SidebarListItem>
      <SidebarListItem label="Settings" href="#" icon={<SettingsIcon />}>
        <SidebarListItem label="Profile" href="#" level={SidebarListItemLevel.Two} showIcon={false} showExpandButton={false} />
      </SidebarListItem>
    </>
  ),
  play: async ({ canvasElement }) => {
    const root = await findRoot(canvasElement);
    if (!root) return;
    const canvas = within(root);
    const settings = (await canvas.findAllByRole('button', { name: 'Expand' })).at(-1);
    if (!settings) throw new Error('The Settings chevron is missing.');
    await userEvent.click(settings);
    await expect(settings).toHaveAttribute('aria-expanded', 'true');
    await expect(await canvas.findByRole('link', { name: 'Profile' })).toBeVisible();
    await expect(canvas.getByRole('link', { name: 'Pages' })).toHaveAttribute('aria-current', 'page');
  },
};

/** Visual regression matrix of `current` × `expanded`, light theme. */
export const AllVariantsLight: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Light',
  tags: ['visual', '!autodocs'],
  globals: { theme: ThemeMode.Light },
  render: () => (
    <>
      {getEnumValues(SidebarListItemCurrent).flatMap((current) =>
        [false, true].map((expanded) => (
          <SidebarListItem key={`${current}-${expanded}`} label={`${current}, ${expanded ? 'expanded' : 'collapsed'}`} href="#" current={current} expanded={expanded} showEndAction />
        )),
      )}
    </>
  ),
};

/** Visual regression matrix of `current` × `expanded`, dark theme. */
export const AllVariantsDark: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  ...AllVariantsLight,
  name: 'AllVariants-Dark',
  globals: { theme: ThemeMode.Dark },
};
