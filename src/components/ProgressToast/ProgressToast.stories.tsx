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

import { Fragment, useEffect, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, waitFor, within } from 'storybook/test';
import { ThemeMode } from '../../theme/ThemeProvider';
import { ProgressListItem, ProgressListItemStatus } from '../ProgressListItem';
import { Link } from '../Link';
import { ProgressToast, ProgressToastStatus } from './ProgressToast';
import { Button, ButtonVariant } from '../Button';

const getEnumValues = <T extends Record<string, string>>(options: T): T[keyof T][] =>
  Object.entries(options)
    .filter(([key]) => key !== 'displayName' && key !== '__docgenInfo')
    .map(([, value]) => value as T[keyof T]);

const list = { margin: 0, padding: 0, listStyle: 'none' } as const;

/** The items of an upload with finished, failed, running and waiting files. */
const MixedItems = () => (
  <ul style={list}>
    <ProgressListItem status={ProgressListItemStatus.Success} fileName="Brochure.pdf" fileSize="1.2 MB" />
    <ProgressListItem
      status={ProgressListItemStatus.Error}
      fileName="Photo.png"
      fileSize="3.4 MB"
      link={<Link href="#learn-more">Learn more</Link>}
    />
    <ProgressListItem status={ProgressListItemStatus.Processing} fileName="Video.mp4" fileSize="48 MB" />
    <ProgressListItem status={ProgressListItemStatus.Pending} fileName="Archive.zip" fileSize="12 MB" />
  </ul>
);

type ToastArgs = Parameters<typeof ProgressToast>[0];

/**
 * Story wrapper. `ProgressToast` is controlled: it only calls `onExpandedChange` and never toggles
 * itself, so a story that passes a fixed `expanded` cannot expand or collapse. This keeps the state,
 * starts from the story's `expanded` value (so the first render and the snapshots are unchanged), follows
 * the Controls panel, and still reports to `onExpandedChange` so the Actions panel keeps logging.
 */
const InteractiveToast = ({ expanded: initialExpanded = true, onExpandedChange, ...props }: ToastArgs) => {
  const [expanded, setExpanded] = useState(initialExpanded);
  useEffect(() => setExpanded(initialExpanded), [initialExpanded]);
  return (
    <ProgressToast
      {...props}
      expanded={expanded}
      onExpandedChange={(next) => {
        setExpanded(next);
        onExpandedChange?.(next);
      }}
    />
  );
};

const meta = {
  title: 'Components/Feedback/ProgressToast',
  component: ProgressToast,
  tags: ['autodocs'],
  args: { durationLeft: '27 min 45 sec', children: <MixedItems /> },
  render: (args) => <InteractiveToast {...args} />,
  argTypes: {
    status: { control: 'select', options: getEnumValues(ProgressToastStatus) },
    onPause: { action: 'pause' },
    onCancelAll: { action: 'cancelAll' },
    onExpandedChange: { action: 'expandedChange' },
  },
  decorators: [
    (Story) => (
      <div style={{ fontFamily: 'var(--font-family)' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ProgressToast>;

export default meta;

type Story = StoryObj<typeof meta>;

/** An upload in progress, expanded, with the pause and expand buttons. Start here: every other story changes one thing about it. */
export const Default: Story = {};

/**
 * `processing` while items upload, `paused` after the user paused, `stopped` when it ended early,
 * `success` when every item finished, `mixed` when some finished and some failed, and `error` when it
 * failed. Each status has its own default title; the pause button shows for `processing` and `paused` only.
 */
export const Statuses: Story = {
  render: (args) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'calc(var(--padding-sm) * 3)' }}>
      {getEnumValues(ProgressToastStatus).map((status) => (
        <InteractiveToast key={status} {...args} status={status} />
      ))}
    </div>
  ),
};

/** `expanded` shows the subheader and the list; collapsed shows only the header. Figma `expanded`. */
export const Expanded: Story = {
  render: (args) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'calc(var(--padding-sm) * 3)' }}>
      {[true, false].map((expanded) => (
        <InteractiveToast key={String(expanded)} {...args} expanded={expanded} />
      ))}
    </div>
  ),
};

/** Use `title` to change the summary, such as when more items are added to the open toast. */
export const WithTitle: Story = { args: { title: 'Uploading 4 of 9 items...' } };

/** Set `showSubheader` to `false` when the total size and the time left are not known. */
export const WithoutSubheader: Story = { args: { showSubheader: false } };

/** Hide the pause button with `showPauseButton`, or the expand button with `showExpandButton`. */
export const WithoutButtons: Story = { args: { showPauseButton: false, showExpandButton: false } };

/** Set `onClose` to show a close button. What closing means depends on the product. */
export const WithClose: Story = { args: { onClose: fn() } };

/** The title wraps next to the buttons instead of being cut. */
export const LongTitle: Story = {
  args: { title: 'Uploading 128 of 312 items to the marketing campaign asset library...' },
};

/** A list taller than 231px scrolls inside the toast, so the toast keeps a steady height. */
export const ScrollingList: Story = {
  args: {
    children: (
      <ul style={list}>
        {Array.from({ length: 8 }, (_, index) => (
          <ProgressListItem
            key={index}
            status={index < 5 ? ProgressListItemStatus.Success : ProgressListItemStatus.Pending}
            fileName={`File ${index + 1}.pdf`}
            fileSize="1.2 MB"
          />
        ))}
      </ul>
    ),
  },
};

const ControlledToast = () => {
  const [expanded, setExpanded] = useState(true);
  return (
    <div style={{ display: 'grid', gap: 'var(--gap-sm)', fontFamily: 'var(--font-family)' }}>
      {/* Buttons outside the toast: they change the state the toast is given. */}
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 'var(--gap-sm)' }}>
        <Button variant={ButtonVariant.Contained} onClick={() => setExpanded(false)}>Collapse from outside</Button>
        <Button variant={ButtonVariant.Contained} onClick={() => setExpanded(true)}>Expand from outside</Button>
        <output>Parent state: {expanded ? 'expanded' : 'collapsed'}</output>
      </div>
      <ProgressToast durationLeft="27 min 45 sec" expanded={expanded} onExpandedChange={setExpanded}>
        <MixedItems />
      </ProgressToast>
    </div>
  );
};

/**
 * `expanded` is controlled: keep it in state and update it from `onExpandedChange`. The buttons outside the
 * toast stand for other code that collapses or expands it, and the toast follows. The expand button in the
 * toast still works and updates the same state.
 */
export const Controlled: Story = {
  parameters: { chromatic: { disableSnapshot: true } },
  render: () => <ControlledToast />,
  play: async ({ canvasElement }) => {
    // Stories render inside the ThemeProvider boundary, so `within(canvasElement)` cannot see the toast:
    // with an open shadow root it lives under `host.shadowRoot`, and with `none` directly under the host.
    // A closed root cannot be queried at all, so the check is skipped in that mode.
    const host = canvasElement.firstElementChild as HTMLElement | null;
    if (!host) return;
    await waitFor(() => expect(host.shadowRoot ?? host.firstElementChild).not.toBeNull(), { timeout: 1000 }).catch(
      () => undefined,
    );
    if (!host.shadowRoot && !host.firstElementChild) return;
    const canvas = within((host.shadowRoot ?? host) as unknown as HTMLElement);
    await expect(await canvas.findByRole('button', { name: 'Hide upload details' })).toHaveAttribute(
      'aria-expanded',
      'true',
    );

    // The parent changes the value: the toast follows.
    await userEvent.click(canvas.getByRole('button', { name: 'Collapse from outside' }));
    await expect(await canvas.findByRole('button', { name: 'View upload details' })).toHaveAttribute(
      'aria-expanded',
      'false',
    );
    await expect(canvas.getByText('Parent state: collapsed')).toBeInTheDocument();
    await userEvent.click(canvas.getByRole('button', { name: 'Expand from outside' }));
    await expect(await canvas.findByRole('button', { name: 'Hide upload details' })).toHaveAttribute(
      'aria-expanded',
      'true',
    );

    // The user changes the value: the parent state follows.
    await userEvent.click(canvas.getByRole('button', { name: 'Hide upload details' }));
    await expect(await canvas.findByRole('button', { name: 'View upload details' })).toHaveAttribute(
      'aria-expanded',
      'false',
    );
    await expect(canvas.getByText('Parent state: collapsed')).toBeInTheDocument();
  },
};

const AllVariantsGrid = (args: ToastArgs) => (
  <div
    style={{
      display: 'grid',
      gridTemplateColumns: 'max-content repeat(2, var(--toast-width))',
      alignItems: 'start',
      gap: 'calc(var(--padding-sm) * 3)',
      fontFamily: 'var(--font-family)',
    }}
  >
    <span />
    <strong>expanded</strong>
    <strong>collapsed</strong>
    {getEnumValues(ProgressToastStatus).map((status) => (
      <Fragment key={status}>
        <span>{status}</span>
        {[true, false].map((expanded) => (
          <InteractiveToast
            key={String(expanded)}
            {...args}
            status={status}
            expanded={expanded}
            onClose={() => undefined}
          />
        ))}
      </Fragment>
    ))}
  </div>
);

/**
 * Every status, expanded and collapsed, in the light theme, for visual regression review. Not
 * documentation: learn from the stories above. Statuses are rows and the two expanded values are columns.
 */
export const AllVariantsLight: Story = {
  name: 'AllVariants-Light',
  tags: ['visual'],
  globals: { theme: ThemeMode.Light },
  render: (args) => <AllVariantsGrid {...args} />,
};

/**
 * Every status, expanded and collapsed, in the dark theme, for visual regression review. Not
 * documentation: learn from the stories above. Statuses are rows and the two expanded values are columns.
 */
export const AllVariantsDark: Story = {
  name: 'AllVariants-Dark',
  tags: ['visual'],
  globals: { theme: ThemeMode.Dark },
  render: (args) => <AllVariantsGrid {...args} />,
};
