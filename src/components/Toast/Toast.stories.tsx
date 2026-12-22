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
import { Button } from '../Button';
import { ThemeMode, usePortalContainer } from '../../theme';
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

/** The toast options plus the `limit` of the `ToastProvider`, which the controls set for the `Default` story. */
interface ToastStoryArgs extends ToastOptions {
  /**
   * Most toasts shown at once. This is the `limit` of the `ToastProvider`, which the story sets from this
   * control, and not an option of one toast. Press the button more than `limit` times to see the oldest hide.
   * @default 3
   */
  limit?: number;
}

/**
 * Shows the toasts once the `ThemeProvider` boundary is ready, so a story is not empty on load, and keeps
 * them open unless a toast sets its own `timeout`. Without the container they would render outside the
 * style boundary. A decorator, so it is not part of Show code: the story's own code is the button.
 */
const showOnLoad =
  (getToasts: (args: ToastStoryArgs) => ToastOptions[]): Decorator<ToastStoryArgs> =>
  (Story, { args }) => {
    const toast = useToast();
    const container = usePortalContainer();

    useEffect(() => {
      if (!container) return undefined;
      const ids = getToasts(args).map((options) => toast.add({ timeout: 0, ...options }));
      return () => ids.forEach((id) => toast.close(id));
      // The toasts are fixed for the story; only the container decides when to show them.
    }, [container]);

    return <Story />;
  };

/** Wraps a story in a `ToastProvider` with the given `limit`. A decorator, so it is not part of Show code. */
const withProvider =
  (getLimit: (args: ToastStoryArgs) => number): Decorator<ToastStoryArgs> =>
  (Story, { args }) => (
    <ToastProvider limit={getLimit(args)}>
      <Story />
    </ToastProvider>
  );

/**
 * Shows the `Default` story's toast on load and, while it is open, updates it in place when a control
 * changes. Not part of Show code.
 */
const showArgsOnLoad: Decorator<ToastStoryArgs> = (Story, { args }) => {
  const toast = useToast();
  const container = usePortalContainer();
  const openId = useRef<string | undefined>(undefined);
  const { message, type, actionLabel, showClose, timeout, priority } = args;

  useEffect(() => {
    if (!container) return;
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
    // Only the container decides when to show the first toast; the story's button shows more.
  }, [container]);

  useEffect(() => {
    if (openId.current === undefined) return;
    toast.update(openId.current, { message, type, actionLabel, showClose, timeout, priority });
    // Runs when a control changes, not when the toast opens or closes.
  }, [message, type, actionLabel, showClose, timeout, priority]);

  return <Story />;
};

// Annotated, not `satisfies`: the controls are the toast options, which no single component takes as props.
const meta: Meta<ToastStoryArgs> = {
  parameters: {
    // Chromatic snapshots only the AllVariants stories, which cover this component in both themes.
    chromatic: { disableSnapshot: true },
    // A toast is created from code (`useToast().add`), not written as JSX, so Show code prints the story's
    // own source, which calls the real API, instead of the elements it renders.
    docs: { source: { type: 'code' } },
  },
  title: 'Components/Feedback/Toast',
  component: ToastProvider,
  tags: ['autodocs'],
  args: { message: 'Alert message.', limit: 3, timeout: 0 },
  argTypes: {
    type: { control: 'select', options: getEnumValues(ToastType) },
    limit: { control: { type: 'number', min: 1, step: 1 } },
  },
};

export default meta;

type Story = StoryObj<typeof meta>;

/**
 * A toast with a message, shown on load. Wrap the app in a `ToastProvider` once, then call `toast.add`
 * from any component below it. Change the controls to try the other options, and press the button to
 * show it again.
 */
export const Default: Story = {
  decorators: [showArgsOnLoad, withProvider((args) => args.limit ?? 3)],
  render: function Render({ message, type, actionLabel, showClose, timeout, priority }) {
    const toast = useToast();
    return (
      <Button onClick={() => toast.add({ message, type, actionLabel, showClose, timeout, priority })}>Show toast</Button>
    );
  },
};

const typeToasts = (options?: Partial<ToastOptions>): ToastOptions[] =>
  getEnumValues(ToastType).map((type) => ({ type, message: 'Alert message.', ...options }));

// One toast per type is shown on load, so the provider `limit` is raised to the number of types.
const typesProvider = withProvider(() => getEnumValues(ToastType).length);

/** The four types: `warning`, `info`, `error` and `success` change the icon and the color. */
export const Types: Story = {
  decorators: [showOnLoad(() => typeToasts()), typesProvider],
  render: function Render() {
    const toast = useToast();
    return (
      <>
        {getEnumValues(ToastType).map((type) => (
          <Button key={type} onClick={() => toast.add({ type, message: 'Alert message.', timeout: 0 })}>
            {type}
          </Button>
        ))}
      </>
    );
  },
};

/** An `actionLabel` adds an action button. `onAction` runs when it is clicked, and the toast stays open. */
export const WithAction: Story = {
  decorators: [showOnLoad(() => typeToasts({ actionLabel: 'Undo' })), typesProvider],
  render: function Render() {
    const toast = useToast();
    return (
      <>
        {getEnumValues(ToastType).map((type) => (
          <Button
            key={type}
            onClick={() => toast.add({ type, message: 'Alert message.', actionLabel: 'Undo', timeout: 0 })}
          >
            {type}
          </Button>
        ))}
      </>
    );
  },
};

/** `showClose` adds a close button, for a toast that should stay until the user dismisses it. */
export const WithClose: Story = {
  decorators: [showOnLoad(() => typeToasts({ showClose: true })), typesProvider],
  render: function Render() {
    const toast = useToast();
    return (
      <>
        {getEnumValues(ToastType).map((type) => (
          <Button key={type} onClick={() => toast.add({ type, message: 'Alert message.', showClose: true, timeout: 0 })}>
            {type}
          </Button>
        ))}
      </>
    );
  },
};

/** `timeout: 0` keeps the toast open until it is closed, so a toast with an action does not vanish before it is used. */
export const Persistent: Story = {
  decorators: [showOnLoad(() => typeToasts({ timeout: 0, showClose: true, actionLabel: 'Undo' })), typesProvider],
  render: function Render() {
    const toast = useToast();
    return (
      <>
        {getEnumValues(ToastType).map((type) => (
          <Button
            key={type}
            onClick={() =>
              toast.add({ type, message: 'Alert message.', actionLabel: 'Undo', showClose: true, timeout: 0 })
            }
          >
            {type}
          </Button>
        ))}
      </>
    );
  },
};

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
  decorators: [showOnLoad(() => everyToast), withProvider(() => everyToast.length)],
  render: () => <></>,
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
