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

import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, waitFor, within } from 'storybook/test';
import RocketIcon from '@hcl-software/enchanted-icons-react/carbon/es/rocket';
import WarningIcon from '@hcl-software/enchanted-icons-react/carbon/es/warning';
import { Direction, ThemeMode } from '../../theme';
import { Breadcrumb } from '../Breadcrumb';
import { Breadcrumbs } from '../Breadcrumbs';
import { Button, ButtonVariant } from '../Button';
import { Tab } from '../Tab';
import { Tabs } from '../Tabs';
import { Tag, TagType } from '../Tag';
import { Header, HeaderSize, HeaderSurface } from './Header';

/**
 * Values of an `as const` object, without the keys Storybook's docgen adds to it.
 * Used so a new option shows up in the controls and the stories by itself.
 */
const getEnumValues = <T extends Record<string, string>>(options: T): T[keyof T][] =>
  Object.entries(options)
    .filter(([key]) => key !== 'displayName' && key !== '__docgenInfo')
    .map(([, value]) => value as T[keyof T]);

// Stories render inside the ThemeProvider boundary, so `within(canvasElement)` cannot see the header:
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

/** The trail of the Figma header. */
const sampleBreadcrumbs = (
  <Breadcrumbs>
    <Breadcrumb href="#">Home</Breadcrumb>
    <Breadcrumb href="#">Category</Breadcrumb>
    <Breadcrumb>Subcategory</Breadcrumb>
  </Breadcrumbs>
);

/** An outlined and a contained Button, as in the Figma actions slot. */
const sampleActions = (
  <>
    <Button variant={ButtonVariant.Outlined}>Label</Button>
    <Button variant={ButtonVariant.Contained}>Label</Button>
  </>
);

/** Tabs without their own divider, because the header draws the line under the tabs. */
const sampleTabs = (
  <Tabs defaultValue="one" showDivider={false}>
    <Tab value="one">Tab</Tab>
    <Tab value="two">Tab</Tab>
    <Tab value="three">Tab</Tab>
    <Tab value="four">Tab</Tab>
  </Tabs>
);

const meta = {
  // Chromatic snapshots only the AllVariants stories, which cover this component in both themes.
  parameters: { chromatic: { disableSnapshot: true } },
  title: 'Components/Navigation/Header',
  component: Header,
  tags: ['autodocs'],
  args: {
    label: 'Title/Name',
    icon: <RocketIcon />,
    breadcrumbs: sampleBreadcrumbs,
    actions: sampleActions,
  },
  argTypes: {
    size: { control: 'select', options: getEnumValues(HeaderSize) },
    surface: { control: 'select', options: getEnumValues(HeaderSurface) },
    labelLevel: { control: 'select', options: [1, 2, 3, 4, 5, 6] },
    breadcrumbs: { control: false },
    icon: { control: false },
    avatar: { control: false },
    tag: { control: false },
    actions: { control: false },
    tabs: { control: false },
  },
  // Story-owned typography comes from the token, once, on the wrapper.
  decorators: [
    (Story) => (
      <div style={{ fontFamily: 'var(--font-family)' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Header>;

export default meta;

type Story = StoryObj<typeof meta>;

/** The medium header on the primary surface, as the Figma default: breadcrumbs, back button, icon, title and two actions. Start here. */
export const Default: Story = {};

/** `medium` has a 20px title and `small` a 16px title with tighter spacing; pick `small` for dense layouts. */
export const Sizes: Story = {
  render: (args) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      {getEnumValues(HeaderSize).map((size) => (
        <Header key={size} {...args} size={size} />
      ))}
    </div>
  ),
};

/** Use `canvas` when the header sits directly on the page canvas and `primary` on a raised surface. */
export const Surfaces: Story = {
  render: (args) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      {getEnumValues(HeaderSurface).map((surface) => (
        <Header key={surface} {...args} surface={surface} />
      ))}
    </div>
  ),
};

/** A short line under the title, beside the icon, such as a count. Use it instead of a subheader. */
export const WithDescription: Story = {
  args: { showDescription: true, description: '16 participants' },
};

/** An avatar in place of the icon, for a page about a person or a team. It is a 32px circular Avatar. */
export const WithAvatar: Story = {
  args: { showAvatar: true },
};

/** The edit button renames the page and the tag shows its status. Both sit after the title. */
export const WithEditButtonAndTag: Story = {
  args: {
    showEditButton: true,
    showTag: true,
    tag: (
      <Tag type={TagType.Info} icon={<WarningIcon />}>
        Tag
      </Tag>
    ),
  },
};

/** Intro text of the page under the whole title row. It stays inside the header surface and divider. */
export const WithSubheader: Story = {
  args: {
    showSubheader: true,
    subheader: 'Subheader lorem ipsum dolor sit et amet',
  },
};

/** Tabs below the title row, with one divider under them. Scrolling does not stack a second line. */
export const WithTabs: Story = {
  args: { showTabs: true, tabs: sampleTabs },
};

/** `showDivider` draws a line along the bottom edge. Scrolling adds no second line. */
export const WithDivider: Story = {
  args: { showDivider: true },
};

/** Without the Figma breadcrumbs, back button, icon and actions: only a title. */
export const TitleOnly: Story = {
  args: { breadcrumbs: undefined, showBackButton: false, showIcon: false, showActions: false },
};

/** A long title is cut with an ellipsis and keeps the actions on the row. */
export const LongTitle: Story = {
  args: {
    label: 'A very long page title that does not fit on one line next to the actions of the header',
  },
  decorators: [
    (Story) => (
      <div style={{ inlineSize: 560 }}>
        <Story />
      </div>
    ),
  ],
};

/**
 * With `showDivider` off, the line appears once the content below scrolls under the header. The
 * story sets `scrolled` from the scroll position, as the Dialog does for its dividers.
 */
export const Scrolled: Story = {
  render: (args) => {
    const ScrollExample = () => {
      const [scrolled, setScrolled] = useState(false);
      return (
        <div style={{ display: 'flex', flexDirection: 'column', blockSize: 240 }}>
          <Header {...args} scrolled={scrolled} />
          <div
            data-testid="content"
            tabIndex={0}
            style={{ flex: 1, overflowY: 'auto' }}
            onScroll={(event) => setScrolled(event.currentTarget.scrollTop > 0)}
          >
            <div style={{ blockSize: 800, padding: 16 }}>Scroll this content</div>
          </div>
        </div>
      );
    };
    return <ScrollExample />;
  },
  play: async ({ canvasElement }) => {
    const root = await findRoot(canvasElement);
    if (!root) return;
    const canvas = within(root);
    const header = await canvas.findByRole('banner');
    await expect(header).not.toHaveAttribute('data-divider');
    const content = await canvas.findByTestId('content');
    content.scrollTop = 40;
    // The scroll event is asynchronous, so the attribute is awaited.
    await waitFor(() => expect(header).toHaveAttribute('data-divider'));
  },
};

/** Every size and surface with every part shown. */
const AllVariantsMatrix = () => (
  <div style={{ fontFamily: 'var(--font-family)', display: 'flex', flexDirection: 'column', gap: 16, padding: 16 }}>
    {getEnumValues(HeaderSize).flatMap((size) =>
      getEnumValues(HeaderSurface).map((surface) => (
        <Header
          key={`${size}-${surface}`}
          size={size}
          surface={surface}
          label="Title/Name"
          icon={<RocketIcon />}
          breadcrumbs={sampleBreadcrumbs}
          showAvatar
          showEditButton
          showTag
          tag={
            <Tag type={TagType.Info} icon={<WarningIcon />}>
              Tag
            </Tag>
          }
          showDescription
          description="Description lorem ipsum dolor sit et amet"
          showTabs
          tabs={sampleTabs}
          showDivider
          actions={sampleActions}
        />
      )),
    )}
  </div>
);

/** Visual regression snapshot of every size and surface in the light theme. */
export const AllVariantsLight: Story = {
  tags: ['visual'],
  parameters: { chromatic: { disableSnapshot: false } },
  globals: { theme: ThemeMode.Light },
  render: () => <AllVariantsMatrix />,
};

/** Visual regression snapshot of every size and surface in the dark theme. */
export const AllVariantsDark: Story = {
  tags: ['visual'],
  parameters: { chromatic: { disableSnapshot: false } },
  globals: { theme: ThemeMode.Dark },
  render: () => <AllVariantsMatrix />,
};

/** Visual regression snapshot of every size and surface in the light theme. Same as the left-to-right story, in right-to-left (RTL). */
export const AllVariantsLightRtl: Story = {
  tags: ['visual'],
  parameters: { chromatic: { disableSnapshot: false } },
  globals: { theme: ThemeMode.Light, direction: Direction.Rtl },
  render: () => <AllVariantsMatrix />,
};

/** Visual regression snapshot of every size and surface in the dark theme. Same as the left-to-right story, in right-to-left (RTL). */
export const AllVariantsDarkRtl: Story = {
  tags: ['visual'],
  parameters: { chromatic: { disableSnapshot: false } },
  globals: { theme: ThemeMode.Dark, direction: Direction.Rtl },
  render: () => <AllVariantsMatrix />,
};
