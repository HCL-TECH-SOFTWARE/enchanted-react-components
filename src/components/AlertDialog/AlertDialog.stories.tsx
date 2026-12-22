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
import { usePortalContainer } from '../../theme';
import { AlertDialog, AlertDialogSize } from './AlertDialog';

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

/** Enough content to make the alert dialog scroll in every size. */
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
  title: 'Components/Feedback/AlertDialog',
  component: AlertDialog,
  tags: ['autodocs'],
  args: { title: 'Title', children: 'This is a copy text.', defaultOpen: true },
  argTypes: {
    size: { control: 'select', options: values(AlertDialogSize) },
    // Slots are ReactNode props, which have no useful control. `open` and `defaultOpen` are fixed so every story shows the popup.
    footer: { control: false },
    icon: { control: false },
    open: { control: false },
    defaultOpen: { control: false },
  },
  decorators: [whenBoundaryReady],
  // The popup is modal, so docs render each story in its own frame instead of covering the page.
  parameters: { docs: { story: { inline: false, height: '560px' } } },
} satisfies Meta<typeof AlertDialog>;

export default meta;

type Story = StoryObj<typeof meta>;

/**
 * An alert dialog with a warning icon, a title, a line of message and the default Cancel and Submit
 * buttons. Start here: it is the smallest use. Users must choose an action; Esc cancels.
 */
export const Default: Story = {};

// The stories below cover each size and scroll position for visual regression review in Chromatic.
const visual = { tags: ['visual', '!autodocs'] };

/** `extraSmall` suits short confirmations; content that fits shows no divider (Figma `scrollPosition=none`). */
export const ExtraSmallScrollNoneOpen: Story = {
  tags: ['visual'],
  args: { size: AlertDialogSize.ExtraSmall },
};

/** Visual review: `extraSmall`, at the top, bottom divider only (Figma `scrollPosition=top`). */
export const ExtraSmallScrollTopOpen: Story = {
  ...visual,
  args: { size: AlertDialogSize.ExtraSmall, children: <Paragraphs /> },
};

/** Visual review: `extraSmall`, in the middle, both dividers (Figma `scrollPosition=middle`). */
export const ExtraSmallScrollMiddleOpen: Story = {
  ...visual,
  args: { size: AlertDialogSize.ExtraSmall, children: <Paragraphs scrollTo="middle" /> },
};

/** Visual review: `extraSmall`, at the bottom, top divider only (Figma `scrollPosition=bottom`). */
export const ExtraSmallScrollBottomOpen: Story = {
  ...visual,
  args: { size: AlertDialogSize.ExtraSmall, children: <Paragraphs scrollTo="bottom" /> },
};

/** `small` gives a longer message more room (Figma `scrollPosition=none`). */
export const SmallScrollNoneOpen: Story = {
  tags: ['visual'],
  args: { size: AlertDialogSize.Small },
};

/** Visual review: `small`, at the top, bottom divider only (Figma `scrollPosition=top`). */
export const SmallScrollTopOpen: Story = {
  ...visual,
  args: { size: AlertDialogSize.Small, children: <Paragraphs /> },
};

/** Visual review: `small`, in the middle, both dividers (Figma `scrollPosition=middle`). */
export const SmallScrollMiddleOpen: Story = {
  ...visual,
  args: { size: AlertDialogSize.Small, children: <Paragraphs scrollTo="middle" /> },
};

/** Visual review: `small`, at the bottom, top divider only (Figma `scrollPosition=bottom`). */
export const SmallScrollBottomOpen: Story = {
  ...visual,
  args: { size: AlertDialogSize.Small, children: <Paragraphs scrollTo="bottom" /> },
};
