// url=https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=1509-110864
// source=src/components/Panel/Panel.tsx
// component=Panel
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

import type { ReactNode } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import InformationIcon from '@hcl-software/enchanted-icons-react/carbon/es/information';
import SettingsIcon from '@hcl-software/enchanted-icons-react/carbon/es/settings';
import { Button, ButtonColor, ButtonVariant } from '../Button';
import { ThemeMode } from '../../theme/ThemeProvider';
import { Tab } from '../Tab';
import { Tabs } from '../Tabs';
import { Panel, PanelPlacement, PanelSize, PanelSurface } from './Panel';

// Height of the demo frame; not a design value.
const DEMO_HEIGHT = 387;

/**
 * Values of an `as const` object. Storybook's docgen plugin adds `displayName` (a string) and
 * `__docgenInfo` (an object) to these exports, and `Object.values` would return both as extra values.
 */
const values = <T extends Record<string, string>>(options: T): T[keyof T][] =>
  Object.entries(options)
    .filter(([key]) => key !== 'displayName' && key !== '__docgenInfo')
    .map(([, value]) => value as T[keyof T]);

/** Lays panels out side by side at a fixed height, since a panel fills its container. */
const Row = ({ children }: { children: ReactNode }) => (
  <div
    style={{
      display: 'flex',
      flexWrap: 'wrap',
      gap: 'calc(var(--padding-md) * 4)',
      blockSize: DEMO_HEIGHT,
      fontFamily: 'var(--font-family)',
    }}
  >
    {children}
  </div>
);

const meta = {
  // Chromatic snapshots only the AllVariants stories, which cover this component in both themes.
  parameters: { chromatic: { disableSnapshot: true } },
  title: 'Components/Data Display/Panel',
  component: Panel,
  tags: ['autodocs'],
  args: { title: 'Title', children: 'Panel content' },
  argTypes: {
    size: { control: 'select', options: values(PanelSize) },
    placement: { control: 'select', options: values(PanelPlacement) },
    surface: { control: 'select', options: values(PanelSurface) },
    // The slots take React elements, which the controls panel cannot build: its "Set object"
    // button would pass `{}` as a child and React would throw "Objects are not valid as a React child".
    children: { control: 'text' },
    footer: { control: false },
    headerActions: { control: false },
    icon: { control: false },
    tabs: { control: false },
    style: { control: false },
    ref: { control: false },
  },
  decorators: [
    (Story) => (
      <div style={{ blockSize: DEMO_HEIGHT, inlineSize: 'fit-content', fontFamily: 'var(--font-family)' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Panel>;

export default meta;

type Story = StoryObj<typeof meta>;

/** A panel next to the main view for supplementary content. Start here: other stories change one thing about it. */
export const Default: Story = {};

/** `medium` for the main panel of a view, `small` for dense or secondary panels. Headers match SectionHeader heights. */
export const Sizes: Story = {
  render: (args) => (
    <Row>
      {values(PanelSize).map((size) => (
        <Panel key={size} {...args} size={size} title={size} />
      ))}
    </Row>
  ),
};

/** `start` places the panel before the main view and `end` after it. The divider faces the main view and flips in RTL. */
export const Placements: Story = {
  render: (args) => (
    <Row>
      {values(PanelPlacement).map((placement) => (
        <Panel key={placement} {...args} placement={placement} title={placement} />
      ))}
    </Row>
  ),
};

/** Turn `resizable` on when users should change the width. Drag the handle, use the arrow keys, or double-click to reset. */
export const Resizable: Story = {
  render: (args) => (
    <Row>
      <Panel {...args} resizable={false} title="Fixed width" />
      <Panel {...args} resizable title="Resizable" />
    </Row>
  ),
};

/** Resizable panels on both sides: the drag handle sits on the divider facing the main view and flips with `placement`. */
export const ResizablePlacements: Story = {
  render: (args) => (
    <Row>
      {values(PanelPlacement).map((placement) => (
        <Panel key={placement} {...args} resizable placement={placement} title={placement} />
      ))}
    </Row>
  ),
};

/** Use `disablePadding` for full-bleed content such as lists, trees or media. */
export const DisablePadding: Story = {
  render: (args) => (
    <Row>
      <Panel {...args} disablePadding={false} title="With padding" />
      <Panel {...args} disablePadding title="No padding" />
    </Row>
  ),
};

/** A back button supports drill-in views inside the panel. */
export const WithBackButton: Story = {
  args: { showBackButton: true, title: 'Item details' },
};

/** An icon before the title shows what kind of content the panel holds. */
export const WithIcon: Story = {
  args: { showIcon: true, icon: <InformationIcon />, title: 'Information' },
};

/** A help button after the title opens context help; pass `onHelpClick`. */
export const WithHelp: Story = {
  args: { showHelp: true },
};

/** Header actions sit before the close button for actions tied to the whole panel. */
export const WithHeaderActions: Story = {
  args: {
    headerActions: (
      <Button variant={ButtonVariant.Text} color={ButtonColor.Neutral} iconButton icon={<SettingsIcon />} aria-label="Settings" />
    ),
  },
};

/** Turn `showHeaderActions` off to remove the launch button, or the actions you pass in `headerActions`. */
export const WithoutHeaderActions: Story = {
  args: { showHeaderActions: false },
};

/** Turn `showClose` off for a panel that cannot be closed. Not a Figma property. */
export const WithoutClose: Story = {
  args: { showClose: false },
};

/** Every header item at once: back button, icon, help button, header actions and close button, in both sizes. */
export const AllHeaderItems: Story = {
  render: (args) => (
    <Row>
      {values(PanelSize).map((size) => (
        <Panel
          key={size}
          {...args}
          size={size}
          title={size}
          showBackButton
          showIcon
          icon={<InformationIcon />}
          showHelp
          headerActions={
            <Button variant={ButtonVariant.Text} color={ButtonColor.Neutral} iconButton icon={<SettingsIcon />} aria-label="Settings" />
          }
        />
      ))}
    </Row>
  ),
};

/** The small size with a footer: the footer padding follows the size, like the header and content. */
export const SmallWithFooter: Story = {
  args: {
    size: PanelSize.Small,
    showFooter: true,
    footer: (
      <>
        <Button variant={ButtonVariant.Text} color={ButtonColor.Neutral}>
          Cancel
        </Button>
        <Button>Save</Button>
      </>
    ),
  },
};

/** A footer holds actions when changes need explicit saving. */
export const WithFooter: Story = {
  args: {
    showFooter: true,
    footer: (
      <>
        <Button variant={ButtonVariant.Text} color={ButtonColor.Neutral}>
          Cancel
        </Button>
        <Button>Save</Button>
      </>
    ),
  },
};

/** Without the header the panel is only its content; give it an `aria-label` because there is no title. */
export const WithoutHeader: Story = {
  args: { showHeader: false, 'aria-label': 'Filters' },
};

/** Without the divider the panel blends into the main view. */
export const WithoutDivider: Story = {
  args: { showDivider: false },
};

/** `canvas` for panels directly on the page canvas, `primary` for a panel on a raised surface such as next to content cards. */
export const Surfaces: Story = {
  render: (args) => (
    <Row>
      {values(PanelSurface).map((surface) => (
        <Panel key={surface} {...args} surface={surface} title={surface} />
      ))}
    </Row>
  ),
};

/** The header divider is off by default and appears once the content scrolls under the header; `showHeaderDivider` keeps it on. */
export const HeaderDivider: Story = {
  render: (args) => {
    const lines = Array.from({ length: 30 }, (_, index) => <p key={index}>Line {index + 1}</p>);
    return (
      <Row>
        <Panel {...args} title="Off, scroll to show">
          {lines}
        </Panel>
        <Panel {...args} showHeaderDivider title="Always on">
          {lines}
        </Panel>
      </Row>
    );
  },
};

/** `showTabs` puts a `Tabs` strip under the title row. The tabs draw their own line, so the header divider is not added. */
export const WithTabs: Story = {
  args: {
    showTabs: true,
    tabs: (
      <Tabs defaultValue="overview">
        <Tab value="overview">Overview</Tab>
        <Tab value="activity">Activity</Tab>
        <Tab value="settings">Settings</Tab>
      </Tabs>
    ),
  },
};

/** A long title wraps while the icon and buttons stay on its first line. */
export const LongTitle: Story = {
  args: {
    showIcon: true,
    icon: <InformationIcon />,
    showHelp: true,
    title: 'A very long panel title that needs to wrap onto several lines',
  },
};

/** Content taller than the panel scrolls while the header and footer stay in place. */
export const ScrollingContent: Story = {
  args: {
    showFooter: true,
    footer: <Button>Save</Button>,
    children: Array.from({ length: 30 }, (_, index) => <p key={index}>Line {index + 1}</p>),
  },
};

/** Renders every combination of `surface`, `disablePadding`, `size`, `resizable` and `placement` (the 32 Figma variants). */
const renderMatrix: Story['render'] = (args) => (
  <Row>
    {values(PanelSurface).flatMap((surface) =>
      [false, true].flatMap((disablePadding) =>
        values(PanelSize).flatMap((size) =>
          [false, true].flatMap((resizable) =>
            values(PanelPlacement).map((placement) => (
              <Panel
                key={`${surface}-${disablePadding}-${size}-${resizable}-${placement}`}
                {...args}
                surface={surface}
                disablePadding={disablePadding}
                size={size}
                resizable={resizable}
                placement={placement}
                title={`${size}, ${placement}`}
              >
                {disablePadding ? 'No padding' : 'With padding'}
                {resizable ? ', resizable' : ''}
              </Panel>
            )),
          ),
        ),
      ),
    )}
  </Row>
);

/**
 * Visual-regression matrix in the light theme: every `surface`, `disablePadding`, `size`, `resizable` and
 * `placement` combination (32 panels). It is for Chromatic review, not documentation; learn from
 * the axis stories above.
 */
export const AllVariantsLight: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Light',
  tags: ['visual'],
  globals: { theme: ThemeMode.Light },
  render: renderMatrix,
};

/**
 * Visual-regression matrix in the dark theme: every `surface`, `disablePadding`, `size`, `resizable` and
 * `placement` combination (32 panels). It is for Chromatic review, not documentation; learn from
 * the axis stories above.
 */
export const AllVariantsDark: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Dark',
  tags: ['visual'],
  globals: { theme: ThemeMode.Dark },
  render: renderMatrix,
};
