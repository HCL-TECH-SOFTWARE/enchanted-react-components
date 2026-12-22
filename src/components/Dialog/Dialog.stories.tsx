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

import { useEffect, useRef } from 'react';
import type { Decorator, Meta, StoryObj } from '@storybook/react-vite';
import { expect, waitFor, within } from 'storybook/test';
import InformationIcon from '@hcl-software/enchanted-icons-react/carbon/es/information';
import { usePortalContainer } from '../../theme';
import { Dialog, DialogSize } from './Dialog';

/**
 * Values of an `as const` object. Storybook's docgen plugin adds `displayName` (a string) and
 * `__docgenInfo` (an object) to these exports, and `Object.values` would return both as extra values.
 */
const values = <T extends Record<string, string>>(options: T): T[keyof T][] =>
  Object.entries(options)
    .filter(([key]) => key !== 'displayName' && key !== '__docgenInfo')
    .map(([, value]) => value as T[keyof T]);

/**
 * Renders the story once the `ThemeProvider` boundary is ready. Without it the popup would portal
 * to `document.body`, outside the style boundary. A decorator is not part of **Show code**.
 */
const whenBoundaryReady: Decorator = (Story) => {
  const container = usePortalContainer();
  return container ? <Story /> : <></>;
};

/** Enough content to make the dialog scroll in every size. */
const longContent = () =>
  Array.from({ length: 14 }, (_, index) => (
    <p key={index}>
      Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et
      dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip
      ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore.
    </p>
  ));

/** {@link longContent} that scrolls itself to `scrollTo`; only the visual review stories need it. */
const Paragraphs = ({ scrollTo }: { scrollTo?: 'middle' | 'bottom' }) => {
  const endRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!scrollTo) return;
    // Scrolls the nearest scrollable ancestor, so the story needs no knowledge of the dialog internals.
    let scroller: HTMLElement | null = endRef.current?.parentElement ?? null;
    while (scroller && scroller.scrollHeight <= scroller.clientHeight) scroller = scroller.parentElement;
    if (!scroller) return;
    const max = scroller.scrollHeight - scroller.clientHeight;
    scroller.scrollTop = scrollTo === 'bottom' ? max : max / 2;
  }, [scrollTo]);

  return (
    <>
      {longContent()}
      <span ref={endRef} />
    </>
  );
};

const meta = {
  title: 'Components/Feedback/Dialog',
  component: Dialog,
  tags: ['autodocs'],
  args: { title: 'Title', children: 'This is a copy text.', defaultOpen: true },
  argTypes: {
    size: { control: 'select', options: values(DialogSize) },
    // Slots are ReactNode props, which have no useful control. `open` and `defaultOpen` are fixed so every story shows the popup.
    footer: { control: false },
    headerActions: { control: false },
    icon: { control: false },
    open: { control: false },
    defaultOpen: { control: false },
  },
  decorators: [whenBoundaryReady],
  // The popup is modal, so docs render each story in its own frame instead of covering the page.
  parameters: { docs: { story: { inline: false, height: '560px' } } },
} satisfies Meta<typeof Dialog>;

export default meta;

type Story = StoryObj<typeof meta>;

/**
 * A dialog with a title, a line of content and the default Cancel and OK buttons. Start here: it is
 * the smallest use. Users close it with the close button, Esc or a click outside.
 */
export const Default: Story = {};

/** Use `showIcon` with `icon` to mark the kind of task or message, such as information. */
export const WithIcon: Story = {
  args: { showIcon: true, icon: <InformationIcon /> },
};

/**
 * Content that is taller than the dialog scrolls inside it. A divider appears at the top while content
 * is hidden above and at the bottom while content is hidden below.
 */
export const LongContent: Story = {
  args: { children: longContent() },
};

/**
 * Browser check for `scrollIntoView`: it must scroll only the dialog body, never the page. jsdom has
 * no layout, so this runs in the Storybook UI, not in `npm test`. A temporary tall spacer makes the
 * page scrollable, so a stray page scroll would show. It is excluded from Chromatic snapshots: the
 * play function scrolls the dialog and mutates the page, so the captured frame differed from run to
 * run (an unstable build). `ScrollBottomOpen` already covers the scrolled look.
 */
export const ScrollIntoViewKeepsPageStill: Story = {
  parameters: { chromatic: { disableSnapshot: true } },
  args: { children: <Paragraphs /> },
  play: async ({ canvasElement }) => {
    // The popup is portalled into the ThemeProvider boundary, so it is not under `document.body`
    // as far as queries go: with an open shadow root it lives under `host.shadowRoot`.
    // A closed root cannot be queried, so the check is skipped in that mode.
    const host = canvasElement.firstElementChild as HTMLElement | null;
    if (!host) return;
    await waitFor(() => expect(host.shadowRoot ?? host.firstElementChild).not.toBeNull(), { timeout: 1000 }).catch(
      () => undefined,
    );
    if (!host.shadowRoot && !host.firstElementChild) return;
    const root = (host.shadowRoot ?? host) as unknown as HTMLElement;
    const dialog = await within(root).findByRole('dialog');
    // The scroll container has no role or name of its own, so it is found by its class.
    const viewport = dialog.querySelector<HTMLElement>('.dialogViewport');
    const paragraphs = dialog.querySelectorAll('p');
    const last = paragraphs[paragraphs.length - 1];
    if (!viewport || !last) throw new Error('Dialog body not found');

    const spacer = document.createElement('div');
    spacer.style.blockSize = '5000px';
    document.body.append(spacer);
    try {
      await waitFor(() => expect(viewport.scrollHeight).toBeGreaterThan(viewport.clientHeight));
      const pageBefore = window.scrollY;
      last.scrollIntoView({ block: 'end' });
      await waitFor(() => expect(viewport.scrollTop).toBeGreaterThan(0));
      await expect(window.scrollY).toBe(pageBefore);
    } finally {
      spacer.remove();
    }
  },
};

// The stories below cover each size and scroll position for visual regression review in Chromatic.
const visual = { tags: ['visual', '!autodocs'] };

/** `extraSmall` suits short confirmations. */
export const SizeExtraSmallOpen: Story = {
  tags: ['visual'],
  args: { size: DialogSize.ExtraSmall },
};

/** `small` suits simple forms. */
export const SizeSmallOpen: Story = {
  tags: ['visual'],
  args: { size: DialogSize.Small },
};

/** `medium` suits richer content. */
export const SizeMediumOpen: Story = {
  tags: ['visual'],
  args: { size: DialogSize.Medium },
};

/** `large` suits richer content with more room. */
export const SizeLargeOpen: Story = {
  tags: ['visual'],
  args: { size: DialogSize.Large },
};

/** `extraLarge` fills the screen. */
export const SizeExtraLargeOpen: Story = {
  tags: ['visual'],
  args: { size: DialogSize.ExtraLarge },
};

/** Visual review: content that fits, so no divider shows (Figma `scrollPosition=none`). */
export const ScrollNoneOpen: Story = {
  ...visual,
  args: {},
};

/** Visual review: scrolled to the top, bottom divider only (Figma `scrollPosition=top`). */
export const ScrollTopOpen: Story = {
  ...visual,
  args: { children: <Paragraphs /> },
};

/** Visual review: scrolled to the middle, both dividers (Figma `scrollPosition=middle`). */
export const ScrollMiddleOpen: Story = {
  ...visual,
  args: { children: <Paragraphs scrollTo="middle" /> },
};

/** Visual review: scrolled to the bottom, top divider only (Figma `scrollPosition=bottom`). */
export const ScrollBottomOpen: Story = {
  ...visual,
  args: { children: <Paragraphs scrollTo="bottom" /> },
};
