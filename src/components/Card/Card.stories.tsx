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
import type { ReactNode } from 'react';
import DownloadIcon from '@hcl-software/enchanted-icons-react/carbon/es/download';
import ReportIcon from '@hcl-software/enchanted-icons-react/carbon/es/report';
import { AvatarColor } from '../Avatar';
import { Button, ButtonColor, ButtonVariant } from '../Button';
import { RadioGroup } from '../RadioGroup';
import { Direction, ThemeMode } from '../../theme';
import { Card, CardSize } from './Card';

const getEnumValues = <T extends Record<string, string>>(options: T): T[keyof T][] =>
  Object.entries(options)
    .filter(([key]) => key !== 'displayName' && key !== '__docgenInfo')
    .map(([, value]) => value as T[keyof T]);

const headerActions = (
  <Button
    variant={ButtonVariant.Text}
    color={ButtonColor.Neutral}
    iconButton
    icon={<DownloadIcon aria-hidden />}
    aria-label="Download"
  />
);

const footerActions = (
  <>
    <Button variant={ButtonVariant.Outlined} color={ButtonColor.Neutral}>
      Secondary
    </Button>
    <Button>Primary</Button>
  </>
);

const content =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna.';

const meta = {
  // Chromatic snapshots only the AllVariants stories, which cover this component in both themes.
  parameters: { chromatic: { disableSnapshot: true } },
  title: 'Components/Surfaces/Card',
  component: Card,
  tags: ['autodocs'],
  args: {
    title: 'Title',
    children: content,
    headerActions,
    footerActions,
  },
  argTypes: {
    size: { control: 'select', options: getEnumValues(CardSize) },
    icon: { control: false },
    avatar: { control: false },
    headerActions: { control: false },
    footerActions: { control: false },
  },
} satisfies Meta<typeof Card>;

export default meta;

type Story = StoryObj<typeof meta>;

// Cards fill their container, so the stories give each one the 344px Figma width.
const Grid = ({ children }: { children: ReactNode }) => (
  <div
    style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, 344px)',
      gap: 'calc(var(--padding-sm) * 2)',
      alignItems: 'start',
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
    {getEnumValues(CardSize).flatMap((size) => [
      <Card key={`${size}`} {...args} size={size} showCheckbox title={size} />,
      <Card key={`${size}-selected`} {...args} size={size} showCheckbox selected title={`${size} selected`} />,
      <Card key={`${size}-disabled`} {...args} size={size} showCheckbox disabled title={`${size} disabled`} />,
      <Card
        key={`${size}-selected-disabled`}
        {...args}
        size={size}
        showCheckbox
        selected
        disabled
        title={`${size} selected disabled`}
      />,
    ])}
  </Grid>
);

/** A small card with a title, a download action, body text and secondary and primary actions. Start here: it is the Figma default. */
export const Default: Story = {
  render: (args) => (
    <Grid>
      <Card {...args} />
    </Grid>
  ),
};

/** `sm` (12px padding) for dense grids, `md` (16px) and `lg` (24px) for more prominent cards. Padding, gaps, avatar and type change together. Figma `size`. */
export const Sizes: Story = {
  render: (args) => (
    <Grid>
      {getEnumValues(CardSize).map((size) => (
        <Card key={size} {...args} size={size} title={size} />
      ))}
    </Grid>
  ),
};

/** Add a `description` under the title for secondary details such as a date or owner. Figma `showDescription`. */
export const WithDescription: Story = {
  args: { description: 'Updated 2 hours ago' },
  render: Default.render,
};

/** Add an `icon` before the title to show the type of the subject. Figma `showIcon`. */
export const WithIcon: Story = {
  args: { icon: <ReportIcon aria-hidden />, title: 'Weekly report' },
  render: Default.render,
};

/** Add an `avatar` for a person or team. The card sizes it to 32, 40 or 56px with its own `size`. Figma `showAvatar`. */
export const WithAvatar: Story = {
  args: {
    avatar: { children: 'UN', color: AvatarColor.Orange },
    title: 'User name',
    description: 'Product designer',
  },
  render: (args) => (
    <Grid>
      {getEnumValues(CardSize).map((size) => (
        <Card key={size} {...args} size={size} />
      ))}
    </Grid>
  ),
};

/** Use the checkbox when several cards can be selected. A click anywhere on the card toggles it, and the checkbox shows the state, so the outline is not the only cue. Figma `showCheckbox`. */
export const WithCheckbox: Story = {
  args: { showCheckbox: true, onSelectedChange: fn() },
  render: Default.render,
  play: async ({ canvasElement, args }) => {
    const root = await findRoot(canvasElement);
    if (!root) return;
    const checkbox = await within(root).findByRole('checkbox', { name: 'Title' });
    await userEvent.click(checkbox);
    await expect(args.onSelectedChange).toHaveBeenCalledWith(true);
    await expect(checkbox).toBeChecked();
  },
};

/** Use radios when exactly one of several cards can be selected: put the cards in a `RadioGroup` and give each a `value`. The checked card looks selected. Figma `showRadio`. */
export const WithRadio: Story = {
  render: (args) => (
    <RadioGroup label="Plan" defaultValue="basic">
      <Grid>
        <Card {...args} showRadio value="basic" title="Basic" footerActions={undefined} />
        <Card {...args} showRadio value="standard" title="Standard" footerActions={undefined} />
        <Card {...args} showRadio value="premium" title="Premium" footerActions={undefined} />
      </Grid>
    </RadioGroup>
  ),
  play: async ({ canvasElement }) => {
    const root = await findRoot(canvasElement);
    if (!root) return;
    const premium = await within(root).findByRole('radio', { name: 'Premium' });
    await userEvent.click(premium);
    await expect(premium).toBeChecked();
    await expect(within(root).getByRole('radio', { name: 'Basic' })).not.toBeChecked();
  },
};

/** A selected card has a 2px selected border and a tint, and its checkbox is checked. Figma `selected`. */
export const Selected: Story = {
  render: (args) => (
    <Grid>
      <Card {...args} showCheckbox selected={false} title="Not selected" />
      <Card {...args} showCheckbox selected title="Selected" />
    </Grid>
  ),
};

/** A disabled card dims its content and disables its checkbox or radio. Disable the actions you pass in too. Figma `disabled`. */
export const Disabled: Story = {
  render: (args) => (
    <Grid>
      <Card {...args} showCheckbox title="Enabled" />
      <Card
        {...args}
        showCheckbox
        disabled
        title="Disabled"
        headerActions={
          <Button
            variant={ButtonVariant.Text}
            color={ButtonColor.Neutral}
            iconButton
            icon={<DownloadIcon aria-hidden />}
            aria-label="Download"
            disabled
          />
        }
        footerActions={
          <>
            <Button variant={ButtonVariant.Outlined} color={ButtonColor.Neutral} disabled>
              Secondary
            </Button>
            <Button disabled>Primary</Button>
          </>
        }
      />
    </Grid>
  ),
};

/** Omit `children` and `footerActions` for a compact, header-only card. Figma `showContent` and `showFooter`. */
export const HeaderOnly: Story = {
  args: { children: undefined, footerActions: undefined, showCheckbox: true, description: 'Updated 2 hours ago' },
  render: Default.render,
};

/** Long titles and descriptions stay on one line and end in an ellipsis; body text wraps. */
export const LongText: Story = {
  args: {
    title: 'A very long card title that cannot fit on one line of the card',
    description: 'A long description that also cannot fit on one line of the card',
    children: `${content} ${content}`,
  },
  render: Default.render,
};

/** Use controlled selection when the parent must coordinate it with other state, such as a bulk-action bar. */
export const Controlled: Story = {
  args: { showCheckbox: true, onSelectedChange: fn() },
  render: (args) => {
    const [selected, setSelected] = useState(false);
    return (
      <Grid>
        <Card
          {...args}
          selected={selected}
          onSelectedChange={(value) => {
            setSelected(value);
            args.onSelectedChange?.(value);
          }}
        />
      </Grid>
    );
  },
  play: async ({ canvasElement, args }) => {
    const root = await findRoot(canvasElement);
    if (!root) return;
    const checkbox = await within(root).findByRole('checkbox', { name: 'Title' });
    await userEvent.click(checkbox);
    await expect(args.onSelectedChange).toHaveBeenCalledWith(true);
    await expect(checkbox).toBeChecked();
  },
};

/** Review every size in the default, selected, disabled and selected-disabled states against the light theme during visual regression checks. */
export const AllVariantsLight: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Light',
  tags: ['visual'],
  globals: { theme: ThemeMode.Light },
  render: renderAllVariants,
};

/** Review every size in the default, selected, disabled and selected-disabled states against the dark theme during visual regression checks. */
export const AllVariantsDark: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Dark',
  tags: ['visual'],
  globals: { theme: ThemeMode.Dark },
  render: renderAllVariants,
};

/** Review every size in the default, selected, disabled and selected-disabled states against the light theme during visual regression checks. Same as the left-to-right story, in right-to-left (RTL). */
export const AllVariantsLightRtl: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Light-RTL',
  tags: ['visual'],
  globals: { theme: ThemeMode.Light, direction: Direction.Rtl },
  render: renderAllVariants,
};

/** Review every size in the default, selected, disabled and selected-disabled states against the dark theme during visual regression checks. Same as the left-to-right story, in right-to-left (RTL). */
export const AllVariantsDarkRtl: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Dark-RTL',
  tags: ['visual'],
  globals: { theme: ThemeMode.Dark, direction: Direction.Rtl },
  render: renderAllVariants,
};
