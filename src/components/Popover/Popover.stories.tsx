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
import { Button, ButtonColor, ButtonSize, ButtonVariant } from '../Button';
import { ThemeMode, usePortalContainer } from '../../theme';
import { Popover, PopoverAlign, PopoverSide } from './Popover';
import type { PopoverProps } from './Popover';

/**
 * Values of an `as const` object. Storybook's docgen plugin adds `displayName` (a string) and
 * `__docgenInfo` (an object) to these exports, and `Object.values` would return both as extra values.
 */
const values = <T extends Record<string, string>>(options: T): T[keyof T][] =>
  Object.entries(options)
    .filter(([key]) => key !== 'displayName' && key !== '__docgenInfo')
    .map(([, value]) => value as T[keyof T]);

/** Lays the demos out in a wrapping row, with room around each trigger for a popover on any side. */
const Row = ({ children }: { children: ReactNode }) => (
  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 'calc(var(--padding-xl) * 7)' }}>
    {children}
  </div>
);

interface DemoProps extends PopoverProps {
  /** Text of the button the popover opens from. */
  triggerLabel?: string;
  /**
   * Opens the popover once the `ThemeProvider` boundary is ready, so a story shows the open state.
   * @default true
   */
  autoOpen?: boolean;
}

/**
 * A button that opens a {@link Popover}. It opens on load by default so every story shows the open
 * state, and stays controlled afterwards so the close button and Esc still work.
 */
const Demo = ({ triggerLabel = 'Show popover', autoOpen = true, ...popoverProps }: DemoProps) => {
  const container = usePortalContainer();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    // Wait for the portal container, or the popup would render outside the style boundary.
    if (autoOpen && container) setOpen(true);
  }, [autoOpen, container]);

  return (
    <Popover
      {...popoverProps}
      trigger={<Button>{triggerLabel}</Button>}
      open={autoOpen ? open : undefined}
      onOpenChange={autoOpen ? setOpen : undefined}
      // Several popovers open at once would each grab focus and scroll the page to the last one, and
      // would show a focus ring in snapshots. A popover opened on load needs no focus move.
      popupProps={autoOpen ? { initialFocus: false, ...popoverProps.popupProps } : popoverProps.popupProps}
    />
  );
};

// Annotated, not `satisfies`: the inferred type would reference a Base UI handle type that cannot be named.
const meta: Meta<typeof Popover> = {
  title: 'Components/Feedback/Popover',
  component: Popover,
  tags: ['autodocs'],
  args: {
    title: 'Title',
    description: 'Description text',
  },
  argTypes: {
    side: { control: 'select', options: values(PopoverSide) },
    align: { control: 'select', options: values(PopoverAlign) },
    // Slots and the trigger are element props, which have no useful control. `open` is owned by the trigger.
    trigger: { control: false },
    children: { control: false },
    open: { control: false },
    defaultOpen: { control: false },
  },
  render: (args) => <Demo {...args} />,
  // Leaves room around the trigger so the popover has space on every side.
  decorators: [
    (Story) => (
      <div style={{ display: 'flex', justifyContent: 'center', padding: 'calc(var(--padding-xl) * 5) calc(var(--padding-xl) * 7)' }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;

type Story = StoryObj<typeof meta>;

/**
 * A popover with a title, a line of description and a close button, shown open. Start here: it is
 * the smallest use. Users close it with the close button, Esc or a click outside.
 */
export const Default: Story = {};

/**
 * `bottom` places the popover below the trigger with the arrow on top, `top` above it, and `left`
 * and `right` beside it. Base UI flips the side when there is not enough room. Each trigger has a
 * popover on that side.
 */
export const Sides: Story = {
  render: (args) => (
    <Row>
      {values(PopoverSide).map((side) => (
        <Demo key={side} {...args} side={side} triggerLabel={side} />
      ))}
    </Row>
  ),
};

/** `start`, `center` and `end` align the popover along its side. Each trigger has one. */
export const Alignments: Story = {
  render: (args) => (
    <Row>
      {values(PopoverAlign).map((align) => (
        <Demo key={align} {...args} align={align} triggerLabel={align} />
      ))}
    </Row>
  ),
};

/**
 * The guided-tour layout from the design: a step count and Back and Next actions in the content
 * slot. Actions belong in `children`; the popover has no separate footer.
 */
export const WithActions: Story = {
  args: {
    title: 'Filter your results',
    description: 'Use filters to narrow the list.',
    children: (
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--gap-sm)' }}>
        <span style={{ flex: 1, font: 'var(--body-sm-font-weight) var(--body-sm-font-size)/var(--body-sm-line-height) var(--font-family)' }}>
          2 of 3
        </span>
        <Button variant={ButtonVariant.Text} color={ButtonColor.Neutral} size={ButtonSize.Small}>
          Back
        </Button>
        <Button variant={ButtonVariant.Outlined} size={ButtonSize.Small}>
          Next
        </Button>
      </div>
    ),
  },
};

/** Turn `showArrow` off when the popover should not point at one element, for example next to a group. */
export const WithoutArrow: Story = {
  args: { showArrow: false },
};

/** Turn `showClose` off for hints that go away on their own click-outside or Esc. */
export const WithoutClose: Story = {
  args: { showClose: false },
};

/** Long text wraps inside the popover instead of widening it past the viewport. */
export const LongContent: Story = {
  args: {
    title: 'A title that is long enough to wrap onto a second line',
    description:
      'Popovers hold content that is too long for a tooltip. This description wraps over several lines so the layout, the close button and the spacing can be reviewed with a realistic amount of text.',
  },
};

/**
 * Every side and alignment combination, with sides as rows and alignments as columns. Each cell has
 * room for the popover on any side, and every popover is open. `inverse` is not repeated here: the
 * guide asks for no inverse copy of the matrix.
 */
const renderMatrix = (args: PopoverProps) => (
  <div
    style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(3, calc(var(--padding-xl) * 14))',
      gridAutoRows: 'calc(var(--padding-xl) * 11)',
      alignItems: 'center',
      justifyItems: 'center',
    }}
  >
    {values(PopoverSide).flatMap((side) =>
      values(PopoverAlign).map((align) => (
        <Demo key={`${side}-${align}`} {...args} side={side} align={align} triggerLabel={`${side} ${align}`} />
      )),
    )}
  </div>
);

// Stories render inside the ThemeProvider boundary, so `within(canvasElement)` cannot see the component:
// with an open shadow root it lives under `host.shadowRoot`, and with `none` directly under the host.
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

/**
 * Controlled use: the parent owns `open` and updates it from `onOpenChange`. The buttons outside the popover
 * stand for other code that shows or hides it, and the popover follows. Esc, the close button and a click
 * outside still close it through `onOpenChange`.
 */
export const Controlled: Story = {
  parameters: { chromatic: { disableSnapshot: true } },
  render: (args) => {
    const [open, setOpen] = useState(false);
    return (
      <div style={{ display: 'grid', justifyItems: 'start', gap: 'var(--gap-sm)', fontFamily: 'var(--font-family)' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 'var(--gap-sm)' }}>
          <Button variant={ButtonVariant.Contained} onClick={() => setOpen(true)}>Open from outside</Button>
          <Button variant={ButtonVariant.Contained} onClick={() => setOpen(false)}>Close from outside</Button>
          <output>Parent state: {open ? 'open' : 'closed'}</output>
        </div>
        <Popover {...args} trigger={<Button>Show popover</Button>} open={open} onOpenChange={setOpen} />
      </div>
    );
  },
  play: async ({ canvasElement }) => {
    const root = await findRoot(canvasElement);
    if (!root) return;
    const view = within(root);
    await expect(await view.findByRole('button', { name: 'Open from outside' })).toBeInTheDocument();
    await expect(view.queryByRole('dialog')).toBeNull();

    // The parent changes the value: the popover follows.
    await userEvent.click(view.getByRole('button', { name: 'Open from outside' }));
    await expect(await view.findByRole('dialog')).toBeInTheDocument();
    await expect(view.getByText('Parent state: open')).toBeInTheDocument();
    await userEvent.click(view.getByRole('button', { name: 'Close from outside' }));
    await waitFor(() => expect(view.queryByRole('dialog')).toBeNull(), { timeout: 4000 });
    await expect(view.getByText('Parent state: closed')).toBeInTheDocument();

    // The user changes the value: the parent state follows.
    await userEvent.click(view.getByRole('button', { name: 'Show popover' }));
    await expect(await view.findByRole('dialog')).toBeInTheDocument();
    await expect(view.getByText('Parent state: open')).toBeInTheDocument();
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(view.queryByRole('dialog')).toBeNull(), { timeout: 4000 });
    await expect(view.getByText('Parent state: closed')).toBeInTheDocument();
  },
};

/**
 * Every side and alignment combination in the light theme, for visual regression review. Not
 * documentation: learn from the axis stories above.
 */
export const AllVariantsLight: Story = {
  name: 'AllVariants-Light',
  tags: ['visual'],
  globals: { theme: ThemeMode.Light },
  render: renderMatrix,
};

/**
 * Every side and alignment combination in the dark theme, for visual regression review. Not
 * documentation: learn from the axis stories above.
 */
export const AllVariantsDark: Story = {
  name: 'AllVariants-Dark',
  tags: ['visual'],
  globals: { theme: ThemeMode.Dark },
  render: renderMatrix,
};
