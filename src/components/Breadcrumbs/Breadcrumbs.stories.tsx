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
import { expect, userEvent, waitFor, within } from 'storybook/test';
import HomeIcon from '@hcl-software/enchanted-icons-react/carbon/es/home';
import { Breadcrumb } from '../Breadcrumb';
import { Breadcrumbs } from './Breadcrumbs';
import type { BreadcrumbsProps } from './Breadcrumbs';
import { Direction, ThemeMode } from '../../theme/ThemeProvider';

const meta = {
  // Chromatic snapshots only the AllVariants stories, which cover this component in both themes.
  parameters: { chromatic: { disableSnapshot: true } },
  title: 'Components/Navigation/Breadcrumbs',
  component: Breadcrumbs,
  tags: ['autodocs'],
  args: {
    children: [
      <Breadcrumb key="home" href="#">
        Home
      </Breadcrumb>,
      <Breadcrumb key="category" href="#">
        Category
      </Breadcrumb>,
      <Breadcrumb key="sub">Subcategory</Breadcrumb>,
    ],
  },
  argTypes: {
    // Entries and the label function are structured data, which has no useful control.
    children: { control: false },
    overflowLabel: { control: false },
  },
  decorators: [
    (Story) => (
      <div style={{ fontFamily: 'var(--font-family)' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Breadcrumbs>;

export default meta;

type Story = StoryObj<typeof meta>;

const levels = ['Home', 'Products', 'Hardware', 'Laptops', 'Business', 'ThinkBook'];

/** Entries for the first `count` levels; the last one is the current page. */
const trail = (count: number) =>
  levels.slice(0, count).map((label) => (
    <Breadcrumb key={label} href="#">
      {label}
    </Breadcrumb>
  ));

// Stories render inside the ThemeProvider boundary, so `within(canvasElement)` cannot see the trail:
// with an open shadow root it lives under `host.shadowRoot`, and with `none` directly under the host.
// A closed root cannot be queried at all, so the play function skips its checks in that mode.
const findRoot = async (canvasElement: HTMLElement): Promise<HTMLElement | null> => {
  const host = canvasElement.firstElementChild as HTMLElement | null;
  if (!host) return null;
  await waitFor(() => expect(host.shadowRoot ?? host.firstElementChild).not.toBeNull(), { timeout: 1000 }).catch(
    () => undefined,
  );
  if (!host.shadowRoot && !host.firstElementChild) return null;
  return (host.shadowRoot ?? host) as unknown as HTMLElement;
};

/**
 * A trail of three levels. Start here: every other story changes one thing about it. The last entry is
 * the current page, without a link.
 */
export const Default: Story = {};

/** The first entry can carry an icon, such as a home icon for the top level. */
export const WithStartIcon: Story = {
  args: {
    children: [
      <Breadcrumb key="home" href="#" showStartIcon startIcon={<HomeIcon aria-hidden />}>
        Home
      </Breadcrumb>,
      <Breadcrumb key="category" href="#">
        Category
      </Breadcrumb>,
      <Breadcrumb key="sub">Subcategory</Breadcrumb>,
    ],
  },
};

/**
 * Past `maxItems` (5) entries the middle levels collapse into a menu: the first entry and the last two
 * stay. Open the menu from the button to reach the hidden levels.
 */
export const Collapsed: Story = { args: { children: trail(6) } };

/** Change how many entries show with `maxItems`, `itemsBeforeCollapse` and `itemsAfterCollapse`. */
export const CustomCollapse: Story = {
  args: { children: trail(6), maxItems: 3, itemsBeforeCollapse: 2, itemsAfterCollapse: 1 },
};

/** In a narrow space the trail never wraps: the ancestor labels are cut first, the current page last. */
export const Narrow: Story = {
  args: {
    children: [
      <Breadcrumb key="home" href="#">
        A very long name for the top level
      </Breadcrumb>,
      <Breadcrumb key="category" href="#">
        A very long name for the category
      </Breadcrumb>,
      <Breadcrumb key="sub">A very long name for the current page</Breadcrumb>,
    ],
  },
  decorators: [
    (Story) => (
      <div style={{ inlineSize: 'calc(var(--padding-md) * 25)' }}>
        <Story />
      </div>
    ),
  ],
};

/**
 * Opens the menu of a collapsed trail and checks that it lists the hidden levels as links, top to
 * bottom. It documents the behavior for developers, and Chromatic captures the open menu.
 */
export const OverflowMenu: Story = {
  args: { children: trail(6) },
  play: async ({ canvasElement }) => {
    const root = await findRoot(canvasElement);
    if (!root) return;
    const canvas = within(root);
    await userEvent.click(await canvas.findByRole('button', { name: 'Show 3 more levels' }));
    const items = await canvas.findAllByRole('menuitem');
    await expect(items.map((item) => item.textContent)).toEqual(['Products', 'Hardware', 'Laptops']);
  },
};

const trails: Array<{ name: string; props: BreadcrumbsProps; width?: string }> = [
  { name: 'Three levels', props: { children: trail(3) } },
  {
    name: 'Start icon',
    props: {
      children: [
        <Breadcrumb key="home" href="#" showStartIcon startIcon={<HomeIcon aria-hidden />}>
          Home
        </Breadcrumb>,
        ...trail(3).slice(1),
      ],
    },
  },
  { name: 'Five levels, no collapse', props: { children: trail(5) } },
  { name: 'Collapsed', props: { children: trail(6) } },
  {
    name: 'Custom collapse',
    props: { children: trail(6), maxItems: 3, itemsBeforeCollapse: 2, itemsAfterCollapse: 1 },
  },
  {
    name: 'Narrow',
    width: 'calc(var(--padding-md) * 25)',
    props: {
      children: [
        <Breadcrumb key="home" href="#">
          A very long name for the top level
        </Breadcrumb>,
        <Breadcrumb key="category" href="#">
          A very long name for the category
        </Breadcrumb>,
        <Breadcrumb key="sub">A very long name for the current page</Breadcrumb>,
      ],
    },
  },
];

const AllVariantsGrid = () => (
  <div
    style={{
      display: 'grid',
      gridTemplateColumns: 'max-content max-content',
      alignItems: 'center',
      gap: 'calc(var(--padding-sm) * 3) calc(var(--padding-sm) * 4)',
      fontFamily: 'var(--font-family)',
    }}
  >
    {trails.map(({ name, props, width }) => (
      <Fragment key={name}>
        <span>{name}</span>
        <div style={width ? { inlineSize: width } : undefined}>
          <Breadcrumbs {...props} />
        </div>
      </Fragment>
    ))}
  </div>
);

/**
 * Every trail configuration in the light theme, for visual regression review. Not documentation: learn
 * from the stories above. The open overflow menu, hover and focus are checked by hand.
 */
export const AllVariantsLight: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Light',
  tags: ['visual'],
  globals: { theme: ThemeMode.Light },
  render: () => <AllVariantsGrid />,
};

/**
 * Every trail configuration in the dark theme, for visual regression review. Not documentation: learn
 * from the stories above. The open overflow menu, hover and focus are checked by hand.
 */
export const AllVariantsDark: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Dark',
  tags: ['visual'],
  globals: { theme: ThemeMode.Dark },
  render: () => <AllVariantsGrid />,
};

/**
 * Every trail configuration in the light theme, for visual regression review. Not documentation: learn
 * from the stories above. The open overflow menu, hover and focus are checked by hand. Same as the left-to-right story, in right-to-left (RTL).
 */
export const AllVariantsLightRtl: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Light-RTL',
  tags: ['visual'],
  globals: { theme: ThemeMode.Light, direction: Direction.Rtl },
  render: () => <AllVariantsGrid />,
};

/**
 * Every trail configuration in the dark theme, for visual regression review. Not documentation: learn
 * from the stories above. The open overflow menu, hover and focus are checked by hand. Same as the left-to-right story, in right-to-left (RTL).
 */
export const AllVariantsDarkRtl: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Dark-RTL',
  tags: ['visual'],
  globals: { theme: ThemeMode.Dark, direction: Direction.Rtl },
  render: () => <AllVariantsGrid />,
};
