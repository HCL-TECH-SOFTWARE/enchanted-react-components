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

import { useCallback, useEffect, useRef } from 'react';
import type { ReactElement } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../Button';
import { Direction, ThemeMode, usePortalContainer } from '../../theme';
import { ToastProvider, ToastType, useToast } from './Toast';
import type { ToastOptions } from './Toast';

/**
 * Extract values from const objects while filtering out Storybook's injected metadata
 * (`displayName` and `__docgenInfo`).
 */
const getEnumValues = <T extends Record<string, string>>(options: T): T[keyof T][] =>
  Object.entries(options)
    .filter(([key]) => key !== 'displayName' && key !== '__docgenInfo')
    .map(([, value]) => value as T[keyof T]);

interface DemoProps extends ToastOptions {
  /** Text of the button that shows the toast. */
  triggerLabel?: string;
  /**
   * Most toasts shown at once. This is the `limit` of the `ToastProvider`, which the story sets from this
   * control, and not an option of one toast. Press the button more than `limit` times to see the oldest hide.
   * @default 3
   */
  limit?: number;
}

/**
 * A toast with the given options, shown on load. A toast is created from code, so the story also has a
 * button to show it again. While the toast is open, changing a control updates it in place.
 */
const Demo = ({ triggerLabel = 'Show toast', ...options }: DemoProps) => {
  const toast = useToast();
  const openId = useRef<string | undefined>(undefined);
  const { message, type, actionLabel, showClose, timeout, priority } = options;

  const show = useCallback(() => {
    const id = toast.add({
      message,
      type,
      actionLabel,
      showClose,
      timeout,
      priority,
      onClose: () => {
        // A toast closed to make room for its replacement must not clear the replacement's id.
        if (openId.current === id) openId.current = undefined;
      },
    });
    openId.current = id;
  }, [toast, message, type, actionLabel, showClose, timeout, priority]);

  // Show the toast once the `ThemeProvider` boundary is ready, so the story is not empty on load.
  const container = usePortalContainer();
  useEffect(() => {
    if (container) show();
    // Only the container decides when to show the first toast; the button shows more.
  }, [container]);

  useEffect(() => {
    if (openId.current === undefined) return;
    toast.update(openId.current, { message, type, actionLabel, showClose, timeout, priority });
    // Runs when a control changes, not when the toast opens or closes.
  }, [message, type, actionLabel, showClose, timeout, priority]);

  return <Button onClick={show}>{triggerLabel}</Button>;
};

const meta = {
  // Chromatic snapshots only the AllVariants stories, which cover this component in both themes.
  parameters: { chromatic: { disableSnapshot: true } },
  title: 'Components/Feedback/Toast',
  component: Demo,
  tags: ['autodocs'],
  args: { message: 'Alert message.', limit: 3, timeout: 0 },
  argTypes: {
    type: { control: 'select', options: getEnumValues(ToastType) },
    limit: { control: { type: 'number', min: 1, step: 1 } },
  },
  decorators: [
    (Story, { args }) => (
      <ToastProvider limit={args.limit}>
        <Story />
      </ToastProvider>
    ),
  ],
} satisfies Meta<typeof Demo>;

export default meta;

type Story = StoryObj<typeof meta>;

/** A toast with a message, shown on load. Change the controls to try the other options, and press the button to show it again. */
export const Default: Story = {};

/**
 * Shows the given toasts once the `ThemeProvider` boundary is ready, and keeps them open unless a toast sets its own `timeout`. Without the container the toasts would render outside the style boundary.
 */
const ShowToasts = ({ toasts }: { toasts: ToastOptions[] }) => {
  const toast = useToast();
  const container = usePortalContainer();

  useEffect(() => {
    if (!container) return undefined;
    const ids = toasts.map((options) => toast.add({ timeout: 0, ...options }));
    return () => ids.forEach((id) => toast.close(id));
    // The toasts are fixed for the story; only the container decides when to show them.
  }, [container]);

  return null;
};

const typeToasts = (options?: Partial<ToastOptions>): ToastOptions[] =>
  getEnumValues(ToastType).map((type) => ({ type, message: 'Alert message.', ...options }));

/** One toast per type, shown on load. The provider `limit` is raised so all of them fit. */
const typesStory = (options?: Partial<ToastOptions>): Story => ({
  decorators: [
    (Story: () => ReactElement) => (
      <ToastProvider limit={getEnumValues(ToastType).length}>
        <Story />
      </ToastProvider>
    ),
  ],
  render: () => <ShowToasts toasts={typeToasts(options)} />,
});

/** The four types: `warning`, `info`, `error` and `success` change the icon and the color. */
export const Types: Story = typesStory();

/** An `actionLabel` adds an action button. `onAction` runs when it is clicked, and the toast stays open. */
export const WithAction: Story = typesStory({ actionLabel: 'Undo' });

/** `showClose` adds a close button, for a toast that should stay until the user dismisses it. */
export const WithClose: Story = typesStory({ showClose: true });

/** `timeout: 0` keeps the toast open until it is closed, so a toast with an action does not vanish before it is used. */
export const Persistent: Story = typesStory({ timeout: 0, showClose: true, actionLabel: 'Undo' });

const everyToast: ToastOptions[] = getEnumValues(ToastType).flatMap((type) => [
  { type, message: 'Alert message.' },
  { type, message: 'Alert message.', actionLabel: 'Button', showClose: true },
]);

// The stories below show every type, with and without the action and close buttons, on load, for visual
// regression review in Chromatic. Not documentation, so they stay out of the docs page. All eight toasts
// fit because the provider `limit` is raised to eight.
const visual = {
  tags: ['visual', '!autodocs'],
  parameters: { chromatic: { delay: 500, disableSnapshot: false } },
  decorators: [
    (Story: () => ReactElement) => (
      <ToastProvider limit={everyToast.length}>
        <Story />
      </ToastProvider>
    ),
  ],
  render: () => <ShowToasts toasts={everyToast} />,
};

/** Every type, with and without the action and close buttons, in the light theme, for visual regression review. */
export const AllVariantsLight: Story = {
  ...visual,
  name: 'AllVariants-Light',
  globals: { theme: ThemeMode.Light },
};

/** Every type, with and without the action and close buttons, in the dark theme, for visual regression review. */
export const AllVariantsDark: Story = {
  ...visual,
  name: 'AllVariants-Dark',
  globals: { theme: ThemeMode.Dark },
};

/** Every type, with and without the action and close buttons, in the light theme, for visual regression review. Same as the left-to-right story, in right-to-left (RTL). */
export const AllVariantsLightRtl: Story = {
  ...visual,
  name: 'AllVariants-Light-RTL',
  globals: { theme: ThemeMode.Light, direction: Direction.Rtl },
};

/** Every type, with and without the action and close buttons, in the dark theme, for visual regression review. Same as the left-to-right story, in right-to-left (RTL). */
export const AllVariantsDarkRtl: Story = {
  ...visual,
  name: 'AllVariants-Dark-RTL',
  globals: { theme: ThemeMode.Dark, direction: Direction.Rtl },
};
