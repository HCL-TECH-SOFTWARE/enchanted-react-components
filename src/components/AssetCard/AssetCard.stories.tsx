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
import { expect, fn, userEvent, waitFor, within } from 'storybook/test';
import { useState } from 'react';
import ImageIcon from '@hcl-software/enchanted-icons-react/carbon/es/image';
import { Avatar, AvatarSize, AvatarVariant } from '../Avatar';
import { MenuItem } from '../Menu';
import { ThemeMode } from '../../theme';
import { AssetCard, AssetCardTitlePosition, AssetCardVariant } from './AssetCard';
import { Button, ButtonVariant } from '../Button';

const getEnumValues = <T extends Record<string, string>>(options: T): T[keyof T][] =>
  Object.entries(options)
    .filter(([key]) => key !== 'displayName' && key !== '__docgenInfo')
    .map(([, value]) => value as T[keyof T]);

const preview = <Avatar variant={AvatarVariant.Rounded} size={AvatarSize.Thumbnail} icon={<ImageIcon />} />;

const menuItems = (
  <>
    <MenuItem>Rename</MenuItem>
    <MenuItem>Delete</MenuItem>
  </>
);

const meta = {
  title: 'Components/Data Display/AssetCard',
  component: AssetCard,
  tags: ['autodocs'],
  args: {
    title: 'Product photo.jpg',
    description: 'JPG · Dec 31, 2026',
    onOpen: () => undefined,
    preview,
    menuItems,
  },
  argTypes: {
    variant: { control: 'select', options: getEnumValues(AssetCardVariant) },
    titlePosition: { control: 'select', options: getEnumValues(AssetCardTitlePosition) },
    preview: { control: false },
    menuItems: { control: false },
    timeIcon: { control: false },
  },
} satisfies Meta<typeof AssetCard>;

export default meta;

type Story = StoryObj<typeof meta>;

// A grid of cards that keeps each card at its Figma width.
const Grid = ({ children }: { children: React.ReactNode }) => (
  <div
    style={{
      display: 'flex',
      flexWrap: 'wrap',
      gap: 'calc(var(--padding-sm) * 2)',
      alignItems: 'flex-start',
      fontFamily: 'var(--font-family)',
    }}
  >
    {children}
  </div>
);

// Stories render inside the ThemeProvider boundary, so `within(canvasElement)` cannot see the card:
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

const renderAllVariants: NonNullable<Story['render']> = (args) => (
  <Grid>
    {getEnumValues(AssetCardTitlePosition).flatMap((titlePosition) =>
      getEnumValues(AssetCardVariant).flatMap((variant) => [
        <AssetCard key={`${titlePosition}-${variant}`} {...args} variant={variant} titlePosition={titlePosition} />,
        <AssetCard
          key={`${titlePosition}-${variant}-selected`}
          {...args}
          variant={variant}
          titlePosition={titlePosition}
          selected
        />,
        <AssetCard
          key={`${titlePosition}-${variant}-disabled`}
          {...args}
          variant={variant}
          titlePosition={titlePosition}
          disabled
        />,
      ]),
    )}
  </Grid>
);

/** A filled card with the title above an image preview, a checkbox, a favorite toggle and an actions menu. Start here: it is the default card. */
export const Default: Story = {};

/** `filled` on `background/primary` surfaces, `outlined` with a border on `background/canvas`, and `quiet` with no container. Figma `variant`. */
export const Variants: Story = {
  render: (args) => (
    <Grid>
      {getEnumValues(AssetCardVariant).map((variant) => (
        <AssetCard key={variant} {...args} variant={variant} title={variant} />
      ))}
    </Grid>
  ),
};

/** `top` puts the checkbox, title, description and actions above the preview; `bottom` shows the preview first. The DOM order is the same, so keyboard order does not change. Figma `titlePosition`. */
export const TitlePositions: Story = {
  render: (args) => (
    <Grid>
      {getEnumValues(AssetCardTitlePosition).map((titlePosition) => (
        <AssetCard key={titlePosition} {...args} titlePosition={titlePosition} title={titlePosition} />
      ))}
    </Grid>
  ),
};

/** Use the selected card to show items picked for a bulk action. The checkbox is checked too, so the tint is not the only cue. Figma `selected`. */
export const Selected: Story = {
  render: (args) => (
    <Grid>
      <AssetCard {...args} selected={false} title="Not selected" />
      <AssetCard {...args} selected title="Selected" />
    </Grid>
  ),
};

/** Use a disabled card for an asset the user cannot act on right now. It dims the card and disables every control. Figma `disabled`. */
export const Disabled: Story = {
  render: (args) => (
    <Grid>
      <AssetCard {...args} disabled={false} title="Enabled" />
      <AssetCard {...args} disabled title="Disabled" />
    </Grid>
  ),
};

/** Omit `description` on every card of a grid, or on none, so the cards stay aligned. Figma `showDescription`. */
export const WithoutDescription: Story = {
  args: { description: undefined },
};

/** Omit `preview` for a compact card, for example for a folder. Figma `showPreview`. */
export const WithoutPreview: Story = {
  args: { preview: undefined },
};

/** Use `lockedBy` to show who locked the asset. The notice sits on the preview, so it needs a `preview`. Figma `showLockNotice` and `username`. */
export const WithLockNotice: Story = {
  args: { lockedBy: 'Username' },
};

/** Use `time` for a duration or time on the preview, such as a video length. Swap `timeIcon` to change the clock. Figma `showTime`, `time` and `timeIcon`. */
export const WithTime: Story = {
  args: { time: '2:52:24' },
};

/** Show both notices when an asset is locked and has a duration. They sit on opposite corners and swap sides in RTL. */
export const WithNotices: Story = {
  args: { lockedBy: 'Username', time: '2:52:24' },
};

/** Hide the controls the view does not need: a read-only grid shows neither the checkbox, the favorite toggle nor the menu. Figma `showCheckbox`, `showFavoriteToggle` and `showMenuButton`. */
export const WithoutActions: Story = {
  args: { showCheckbox: false, showFavoriteToggle: false, menuItems: undefined },
};

/** Long titles stay on one line and end in an ellipsis. The full name stays in the accessible name and the `title` attribute. */
export const LongTitle: Story = {
  args: {
    title: 'A very long product photo file name that cannot fit on one line of the card (final, v2).jpg',
    description: 'A long description of the asset that also cannot fit on one line of the card',
  },
};

/** Use `href` when opening the asset is navigation. The title is the link and its hit area covers the whole card. */
export const AsLink: Story = {
  args: { onOpen: undefined, href: '#asset' },
};

/**
 * Use controlled selection when the parent must coordinate it with other state, such as a bulk-action bar. The
 * buttons outside the card stand for that other code: they select or clear the card, and it follows without
 * calling `onSelectedChange`.
 */
export const Controlled: Story = {
  parameters: { chromatic: { disableSnapshot: true } },
  args: { onSelectedChange: fn() },
  render: (args) => {
    const [selected, setSelected] = useState(false);
    return (
      <div style={{ display: 'grid', justifyItems: 'start', gap: 'var(--gap-sm)', fontFamily: 'var(--font-family)' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 'var(--gap-sm)' }}>
          <Button variant={ButtonVariant.Contained} onClick={() => setSelected(true)}>Select from outside</Button>
          <Button variant={ButtonVariant.Contained} onClick={() => setSelected(false)}>Clear from outside</Button>
          <output>Parent state: {selected ? 'selected' : 'not selected'}</output>
        </div>
        <AssetCard
          {...args}
          selected={selected}
          onSelectedChange={(value) => {
            setSelected(value);
            args.onSelectedChange?.(value);
          }}
        />
      </div>
    );
  },
  play: async ({ canvasElement, args }) => {
    const root = await findRoot(canvasElement);
    if (!root) return;
    const view = within(root);
    const checkbox = await view.findByRole('checkbox', { name: 'Select Product photo.jpg' });
    await expect(checkbox).not.toBeChecked();

    // The parent changes the value: the card follows, and `onSelectedChange` is not called.
    await userEvent.click(view.getByRole('button', { name: 'Select from outside' }));
    await expect(checkbox).toBeChecked();
    await expect(view.getByText('Parent state: selected')).toBeInTheDocument();
    await userEvent.click(view.getByRole('button', { name: 'Clear from outside' }));
    await expect(checkbox).not.toBeChecked();
    await expect(args.onSelectedChange).not.toHaveBeenCalled();

    // The user changes the value: the callback runs and the parent state follows.
    await userEvent.click(checkbox);
    await expect(args.onSelectedChange).toHaveBeenCalledWith(true);
    await expect(checkbox).toBeChecked();
    await expect(view.getByText('Parent state: selected')).toBeInTheDocument();
  },
};

/** Use the favorite toggle to let users pin an asset. It is a toggle button: pressing it fills the star and sets `aria-pressed`. */
export const Favorite: Story = {
  args: { onFavoriteChange: fn() },
  play: async ({ canvasElement, args }) => {
    const root = await findRoot(canvasElement);
    if (!root) return;
    const toggle = await within(root).findByRole('button', { name: 'Favorite Product photo.jpg' });
    await expect(toggle).toHaveAttribute('aria-pressed', 'false');
    await userEvent.click(toggle);
    await expect(args.onFavoriteChange).toHaveBeenCalledWith(true);
    await expect(toggle).toHaveAttribute('aria-pressed', 'true');
  },
};

/** Review the card state matrix (every variant and title position, default, selected and disabled) against the light theme during visual regression checks. */
export const AllVariantsLight: Story = {
  name: 'AllVariants-Light',
  tags: ['visual'],
  globals: { theme: ThemeMode.Light },
  render: renderAllVariants,
};

/** Review the card state matrix (every variant and title position, default, selected and disabled) against the dark theme during visual regression checks. */
export const AllVariantsDark: Story = {
  name: 'AllVariants-Dark',
  tags: ['visual'],
  globals: { theme: ThemeMode.Dark },
  render: renderAllVariants,
};
