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

import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import InformationIcon from '@hcl-software/enchanted-icons-react/carbon/es/information';
import { Button } from '../Button';
import { usePortalContainer } from '../../theme';
import { Drawer, DrawerPlacement, DrawerSize } from './Drawer';
import type { DrawerProps } from './Drawer';

/**
 * Values of an `as const` object. Storybook's docgen plugin adds `displayName` (a string) and
 * `__docgenInfo` (an object) to these exports, and `Object.values` would return both as extra values.
 */
const values = <T extends Record<string, string>>(options: T): T[keyof T][] =>
  Object.entries(options)
    .filter(([key]) => key !== 'displayName' && key !== '__docgenInfo')
    .map(([, value]) => value as T[keyof T]);

/** Lays the trigger buttons out in a wrapping row. */
const Row = ({ children }: { children: ReactNode }) => (
  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 'calc(var(--padding-sm) * 2)' }}>
    {children}
  </div>
);

interface DemoProps extends DrawerProps {
  /** Text of the button that opens the drawer. */
  triggerLabel?: string;
  /** Opens the drawer once the `ThemeProvider` boundary is ready, for visual review. */
  autoOpen?: boolean;
}

/**
 * A button that opens a {@link Drawer}. A drawer is modal, so each story opens it on demand and
 * several of them can share a docs page.
 */
const Demo = ({ triggerLabel = 'Open drawer', autoOpen = false, ...drawerProps }: DemoProps) => {
  const container = usePortalContainer();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    // Wait for the portal container, or the popup would render outside the style boundary.
    if (autoOpen && container) setOpen(true);
  }, [autoOpen, container]);

  return (
    <>
      <Button onClick={() => setOpen(true)}>{triggerLabel}</Button>
      <Drawer {...drawerProps} open={open} onOpenChange={setOpen} />
    </>
  );
};

/** Enough paragraphs to make the drawer content scroll. */
const Paragraphs = () => (
  <>
    {Array.from({ length: 24 }, (_, index) => (
      <p key={index} style={{ margin: 0 }}>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et
        dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip.
      </p>
    ))}
  </>
);

const meta = {
  title: 'Components/Feedback/Drawer',
  component: Drawer,
  tags: ['autodocs'],
  args: {
    title: 'Title',
    description: 'Short description of what this drawer is for.',
    children: 'This is a copy text.',
  },
  argTypes: {
    placement: { control: 'select', options: values(DrawerPlacement) },
    size: { control: 'select', options: values(DrawerSize) },
    // Slots are ReactNode props, which have no useful control. `open` is owned by the demo button.
    footer: { control: false },
    headerActions: { control: false },
    icon: { control: false },
    open: { control: false },
    defaultOpen: { control: false },
  },
  render: (args) => <Demo {...args} />,
} satisfies Meta<typeof Drawer>;

export default meta;

type Story = StoryObj<typeof meta>;

/**
 * A drawer with a title, a short description, a line of content and the default Cancel and OK
 * buttons. Start here: it is the smallest use. Users close it with the close button, Esc, a click
 * on the backdrop or a swipe.
 */
export const Default: Story = {};

/**
 * `end` slides in from the right (the default) and `start` from the left. Both flip in
 * right-to-left layouts. Each button opens a drawer on that edge.
 */
export const Placements: Story = {
  render: (args) => (
    <Row>
      {values(DrawerPlacement).map((placement) => (
        <Demo key={placement} {...args} placement={placement} triggerLabel={placement} title={placement} />
      ))}
    </Row>
  ),
};

/** `small` (444px) suits short forms, `medium` (600px) richer forms and `large` (960px) dense content. */
export const Sizes: Story = {
  render: (args) => (
    <Row>
      {values(DrawerSize).map((size) => (
        <Demo key={size} {...args} size={size} triggerLabel={size} title={size} />
      ))}
    </Row>
  ),
};

/**
 * `disablePadding` removes the content padding, for full-bleed content such as lists, tables or
 * media. The content then brings its own spacing.
 */
export const DisablePadding: Story = {
  args: {
    disablePadding: true,
    children: (
      <div style={{ background: 'var(--color-background-canvas)', padding: 'var(--padding-xl)' }}>Full-bleed content</div>
    ),
  },
};

/** Use `showIcon` with `icon` to mark the kind of task or details, such as information. */
export const WithIcon: Story = {
  args: { showIcon: true, icon: <InformationIcon /> },
};

/** `showHelp` adds a help button after the title; `onHelpClick` reacts to it. */
export const WithHelp: Story = {
  args: { showHelp: true },
};

/**
 * Nested or drill-in views set `showBackButton`. The back button does not close the drawer: use
 * `onBackClick` to return to the previous view.
 */
export const WithBackButton: Story = {
  args: { showBackButton: true, title: 'Edit shipping address', description: 'Changes apply to this order only.' },
};

/**
 * Read-only details need no footer or description: turn `showFooter` and `showDescription` off.
 */
export const ReadOnly: Story = {
  args: { showFooter: false, showDescription: false, showHelp: true, title: 'Activity' },
};

/** Content taller than the drawer scrolls inside it, while the header and footer stay in place. */
export const LongContent: Story = {
  args: { children: <Paragraphs /> },
};

/** A custom footer replaces the default Cancel and OK buttons. */
export const CustomFooter: Story = {
  args: {
    footer: <Button>Save order</Button>,
  },
};

/**
 * A drawer opened from a page. The page behind is inert and covered by the backdrop. Use the
 * description for a short purpose line.
 */
export const ModalOverPage: Story = {
  args: { title: 'Order #10234', description: 'Review the order details and update the shipping status.' },
  render: (args) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--gap-lg)', fontFamily: 'var(--font-family)' }}>
      <div style={{ fontSize: 'var(--heading-md-font-size)', fontWeight: 'var(--heading-md-font-weight)' }}>Orders</div>
      <Demo {...args} triggerLabel="Open order" />
    </div>
  ),
};

/**
 * A drawer inside a drawer for a drill-in step. The inner one has a back button that closes it and
 * returns to the outer one.
 */
export const Nested: Story = {
  render: (args) => {
    const NestedDemo = () => {
      const [inner, setInner] = useState(false);
      return (
        <Demo
          {...args}
          triggerLabel="Open order"
          title="Order #10234"
          footer={<Button onClick={() => setInner(true)}>Edit shipping address</Button>}
        >
          <Drawer
            open={inner}
            onOpenChange={setInner}
            showBackButton
            onBackClick={() => setInner(false)}
            title="Edit shipping address"
            description="Changes apply to this order only."
          >
            Address form
          </Drawer>
        </Demo>
      );
    };
    return <NestedDemo />;
  },
};

/** Behavior check: the drawer opens from its trigger and closes with Escape. */
export const OpensAndClosesWithKeyboard: Story = {
  parameters: { chromatic: { disableSnapshot: true } },
  play: async ({ canvasElement }) => {
    // The popup is portalled into the ThemeProvider boundary, so with an open shadow root it lives
    // under `host.shadowRoot`. A closed root cannot be queried, so the check is skipped then.
    const host = canvasElement.firstElementChild as HTMLElement | null;
    if (!host?.shadowRoot) return;
    const root = host.shadowRoot as unknown as HTMLElement;
    await userEvent.click(await within(root).findByRole('button', { name: 'Open drawer' }));
    await within(root).findByRole('dialog', { name: 'Title' });
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(within(root).queryByRole('dialog')).toBeNull());
  },
};

// The stories below open the drawer on load for visual regression review in Chromatic. Not
// documentation, so they stay out of the docs page. `autoOpen` belongs to the demo button, not to
// the Drawer, so the args are cast to the Drawer props.
const visual = { tags: ['visual', '!autodocs'] };

/** Visual review: `end` placement, `small`, open. */
export const PlacementEndOpen: Story = {
  ...visual,
  args: { autoOpen: true, placement: DrawerPlacement.End } as DrawerProps,
};

/** Visual review: `start` placement, open. */
export const PlacementStartOpen: Story = {
  ...visual,
  args: { autoOpen: true, placement: DrawerPlacement.Start } as DrawerProps,
};

/** Visual review: `medium`, open. */
export const SizeMediumOpen: Story = {
  ...visual,
  args: { autoOpen: true, size: DrawerSize.Medium } as DrawerProps,
};

/** Visual review: `large`, open. */
export const SizeLargeOpen: Story = {
  ...visual,
  args: { autoOpen: true, size: DrawerSize.Large } as DrawerProps,
};

/** Visual review: `disablePadding`, open. */
export const DisablePaddingOpen: Story = {
  ...visual,
  args: { autoOpen: true, disablePadding: true } as DrawerProps,
};

/** Visual review: back button, icon and help button, open. */
export const HeaderItemsOpen: Story = {
  ...visual,
  args: { autoOpen: true, showBackButton: true, showIcon: true, icon: <InformationIcon />, showHelp: true } as DrawerProps,
};

/** Visual review: read-only, no footer or description, open. */
export const ReadOnlyOpen: Story = {
  ...visual,
  args: { autoOpen: true, showFooter: false, showDescription: false } as DrawerProps,
};

/** Visual review: long content scrolling, open. */
export const LongContentOpen: Story = {
  ...visual,
  args: { autoOpen: true, children: <Paragraphs /> } as DrawerProps,
};
