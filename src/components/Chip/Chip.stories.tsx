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

import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button, ButtonVariant } from '../Button';
import { expect, fn, userEvent, waitFor, within } from 'storybook/test';
import { Fragment, useState } from 'react';
import UserAvatarIcon from '@hcl-software/enchanted-icons-react/carbon/es/user--avatar';
import { ThemeMode } from '../../theme';
import { Avatar, AvatarSize } from '../Avatar';
import { Chip, ChipVariant } from './Chip';

const getEnumValues = <T extends Record<string, string>>(options: T): T[keyof T][] =>
  Object.entries(options)
    .filter(([key]) => key !== 'displayName' && key !== '__docgenInfo')
    .map(([, value]) => value as T[keyof T]);

const meta = {
  title: 'Components/Data display/Chip',
  component: Chip,
  tags: ['autodocs'],
  args: { label: 'Chip' },
  argTypes: {
    variant: { control: 'select', options: getEnumValues(ChipVariant) },
    avatar: { control: false },
  },
} satisfies Meta<typeof Chip>;

export default meta;

type Story = StoryObj<typeof meta>;

// Stories render inside the ThemeProvider boundary, so `within(canvasElement)` cannot see the chip:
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

const Row = ({ children }: { children: React.ReactNode }) => (
  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--gap-sm)', alignItems: 'center' }}>{children}</div>
);

/** A removable filled chip with a label and a close button. Start here: every other story changes one thing about it. */
export const Default: Story = {};

/** `filled` has a subtle background; `outlined` is transparent with a border. Figma `variant`. */
export const Variants: Story = {
  render: (args) => (
    <Row>
      {getEnumValues(ChipVariant).map((variant) => (
        <Chip key={variant} {...args} variant={variant} label={variant} />
      ))}
    </Row>
  ),
};

/**
 * Use a pressed chip as a filter the user can switch on and off. Setting `pressed` turns the label into a
 * toggle button. Figma `pressed`.
 */
export const Pressed: Story = {
  args: { pressed: false, onPressedChange: fn(), showClose: false },
  render: (args) => (
    <Row>
      <Chip {...args} label="Not pressed" pressed={false} />
      <Chip {...args} label="Pressed" pressed />
    </Row>
  ),
  play: async ({ canvasElement, args }) => {
    const root = await findRoot(canvasElement);
    if (!root) return;
    const toggle = await within(root).findByRole('button', { name: 'Not pressed' });
    await userEvent.click(toggle);
    await expect(args.onPressedChange).toHaveBeenCalledWith(true);
  },
};

/** Use `disabled` when the chip is unavailable. Its toggle, like, and close buttons cannot be used. Figma `disabled`. */
export const Disabled: Story = {
  render: (args) => (
    <Row>
      <Chip {...args} label="Enabled" disabled={false} />
      <Chip {...args} label="Disabled" disabled />
      <Chip {...args} label="Disabled pressed" disabled pressed />
    </Row>
  ),
};

/**
 * Use `showAvatar` to identify a person or an owner, such as an assignee. Without an `avatar` it shows the grey
 * placeholder from Figma; pass your own 16px `Avatar` for real content, with letters or an icon. Figma `showAvatar`
 * and `avatar`.
 */
export const WithAvatar: Story = {
  args: { showAvatar: true },
  render: (args) => (
    <Row>
      <Chip {...args} label="Placeholder" />
      <Chip
        {...args}
        label="Icon avatar"
        avatar={<Avatar size={AvatarSize.Size16} border={false} icon={<UserAvatarIcon aria-hidden />} aria-hidden="true" />}
      />
    </Row>
  ),
};

/** Use `showClose` and `onClose` for values the user can remove, such as selected items in a field. Figma `showClose`. */
export const Removable: Story = {
  args: { onClose: fn() },
  play: async ({ canvasElement, args }) => {
    const root = await findRoot(canvasElement);
    if (!root) return;
    await userEvent.click(await within(root).findByRole('button', { name: 'Remove Chip' }));
    await expect(args.onClose).toHaveBeenCalledTimes(1);
  },
};

/** Hide the actions with `showActions={false}`, or only the close button with `showClose={false}`, for a read-only chip. Figma `showActions` and `showClose`. */
export const WithoutActions: Story = {
  render: (args) => (
    <Row>
      <Chip {...args} label="Close only" />
      <Chip {...args} label="No close" showClose={false} showToggleButton />
      <Chip {...args} label="No actions" showActions={false} />
    </Row>
  ),
};

/**
 * Use the like action when people can endorse a value: a toggle button (`aria-pressed`) likes it and a count button opens the list of
 * people who liked it. Figma `showToggleButton`.
 */
export const WithLikeAction: Story = {
  args: { showToggleButton: true, likeCount: 3, onLikedChange: fn(), onLikeCountClick: fn() },
  play: async ({ canvasElement, args }) => {
    const root = await findRoot(canvasElement);
    if (!root) return;
    const like = await within(root).findByRole('button', { name: 'Like' });
    await expect(like).toHaveAttribute('aria-pressed', 'false');
    await userEvent.click(like);
    await expect(args.onLikedChange).toHaveBeenCalledWith(true);
    await expect(like).toHaveAttribute('aria-pressed', 'true');
    await userEvent.click(await within(root).findByRole('button', { name: '3 likes, show who liked this' }));
    await expect(args.onLikeCountClick).toHaveBeenCalledTimes(1);
  },
};

const renderAllVariants: NonNullable<Story['render']> = (args) => (
  <div style={{ display: 'grid', gap: 'var(--gap-sm)', fontFamily: 'var(--font-family)' }}>
    {getEnumValues(ChipVariant).map((variant) => (
      <Fragment key={variant}>
        {[false, true].map((disabled) => (
          <Row key={`${variant}-${disabled}`}>
            {[false, true].map((pressed) => (
              <Fragment key={String(pressed)}>
                <Chip {...args} variant={variant} disabled={disabled} pressed={pressed} label="Chip" />
                <Chip
                  {...args}
                  variant={variant}
                  disabled={disabled}
                  pressed={pressed}
                  label="Avatar"
                  showAvatar
                  avatar={
                    <Avatar size={AvatarSize.Size16} border={false} icon={<UserAvatarIcon aria-hidden />} aria-hidden="true" />
                  }
                />
                <Chip
                  {...args}
                  variant={variant}
                  disabled={disabled}
                  pressed={pressed}
                  label="Like"
                  showToggleButton
                  likeCount={3}
                />
              </Fragment>
            ))}
          </Row>
        ))}
      </Fragment>
    ))}
  </div>
);

/**
 * Use controlled state when the parent must coordinate a filter chip with other state. The buttons outside the
 * chip stand for that other code: they set `pressed`, and the chip follows without calling `onPressedChange`.
 */
export const Controlled: Story = {
  parameters: { chromatic: { disableSnapshot: true } },
  args: { onPressedChange: fn(), showClose: false },
  render: (args) => {
    const [pressed, setPressed] = useState(false);
    return (
      <div style={{ display: 'grid', justifyItems: 'start', gap: 'var(--gap-sm)', fontFamily: 'var(--font-family)' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 'var(--gap-sm)' }}>
          <Button variant={ButtonVariant.Contained} onClick={() => setPressed(true)}>Press from outside</Button>
          <Button variant={ButtonVariant.Contained} onClick={() => setPressed(false)}>Release from outside</Button>
          <output>Parent state: {pressed ? 'pressed' : 'not pressed'}</output>
        </div>
        <Chip
          {...args}
          label="Filter"
          pressed={pressed}
          onPressedChange={(value) => {
            setPressed(value);
            args.onPressedChange?.(value);
          }}
        />
      </div>
    );
  },
  play: async ({ canvasElement, args }) => {
    const root = await findRoot(canvasElement);
    if (!root) return;
    const view = within(root);
    const toggle = await view.findByRole('button', { name: 'Filter' });
    await expect(toggle).toHaveAttribute('aria-pressed', 'false');

    // The parent changes the value: the chip follows, and `onPressedChange` is not called.
    await userEvent.click(view.getByRole('button', { name: 'Press from outside' }));
    await expect(toggle).toHaveAttribute('aria-pressed', 'true');
    await expect(view.getByText('Parent state: pressed')).toBeInTheDocument();
    await userEvent.click(view.getByRole('button', { name: 'Release from outside' }));
    await expect(toggle).toHaveAttribute('aria-pressed', 'false');
    await expect(args.onPressedChange).not.toHaveBeenCalled();

    // The user changes the value: the callback runs and the parent state follows.
    await userEvent.click(toggle);
    await expect(args.onPressedChange).toHaveBeenCalledWith(true);
    await expect(toggle).toHaveAttribute('aria-pressed', 'true');
    await expect(view.getByText('Parent state: pressed')).toBeInTheDocument();
  },
};

/** Every variant, pressed and disabled combination, in the light theme, for visual regression review. Not documentation. */
export const AllVariantsLight: Story = {
  name: 'AllVariants-Light',
  tags: ['visual'],
  globals: { theme: ThemeMode.Light },
  render: renderAllVariants,
};

/** Every variant, pressed and disabled combination, in the dark theme, for visual regression review. Not documentation. */
export const AllVariantsDark: Story = {
  name: 'AllVariants-Dark',
  tags: ['visual'],
  globals: { theme: ThemeMode.Dark },
  render: renderAllVariants,
};
