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

import { Fragment, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button, ButtonVariant } from '../Button';
import { expect, fn, userEvent, waitFor, within } from 'storybook/test';
import AlignLeftIcon from '@hcl-software/enchanted-icons-react/carbon/es/text--align--left';
import AlignCenterIcon from '@hcl-software/enchanted-icons-react/carbon/es/text--align--center';
import AlignRightIcon from '@hcl-software/enchanted-icons-react/carbon/es/text--align--right';
import BoldIcon from '@hcl-software/enchanted-icons-react/carbon/es/text--bold';
import ItalicIcon from '@hcl-software/enchanted-icons-react/carbon/es/text--italic';
import UnderlineIcon from '@hcl-software/enchanted-icons-react/carbon/es/text--underline';
import { ToggleButton } from '../ToggleButton';
import { ToggleButtonGroup, ToggleButtonGroupSize } from './ToggleButtonGroup';
import { ThemeMode } from '../../theme/ThemeProvider';

/**
 * Extract enum values from const objects while filtering out Storybook's injected metadata
 * (`displayName` and `__docgenInfo`).
 */
const getEnumValues = <T extends Record<string, string>>(options: T): T[keyof T][] =>
  Object.entries(options)
    .filter(([key]) => key !== 'displayName' && key !== '__docgenInfo')
    .map(([, value]) => value as T[keyof T]);

const meta = {
  title: 'Components/Inputs/ToggleButtonGroup',
  component: ToggleButtonGroup,
  tags: ['autodocs'],
  args: { 'aria-label': 'Text alignment', defaultValue: ['left'] },
  argTypes: {
    size: { control: 'select', options: getEnumValues(ToggleButtonGroupSize) },
  },
  render: (args) => (
    <ToggleButtonGroup {...args}>
      <ToggleButton value="left" icon={<AlignLeftIcon />} aria-label="Align left" />
      <ToggleButton value="center" icon={<AlignCenterIcon />} aria-label="Align center" />
      <ToggleButton value="right" icon={<AlignRightIcon />} aria-label="Align right" />
    </ToggleButtonGroup>
  ),
} satisfies Meta<typeof ToggleButtonGroup>;

export default meta;

type Story = StoryObj<typeof meta>;

/** Three buttons that share one border, with one pressed at a time. Start here: use the arrow keys to move between them. */
export const Default: Story = {};

/** `medium` is 36px high and `small` is 24px. The size applies to every button in the group. */
export const Sizes: Story = {
  render: (args) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 'calc(var(--padding-sm) * 2)' }}>
      {getEnumValues(ToggleButtonGroupSize).map((size) => (
        <ToggleButtonGroup key={size} {...args} size={size}>
          <ToggleButton value="left" icon={<AlignLeftIcon />} aria-label="Align left" />
          <ToggleButton value="center" icon={<AlignCenterIcon />} aria-label="Align center" />
          <ToggleButton value="right" icon={<AlignRightIcon />} aria-label="Align right" />
        </ToggleButtonGroup>
      ))}
    </div>
  ),
};

/** `multiple` lets several buttons be pressed at once, such as text formatting. Without it one is pressed at a time. */
export const Multiple: Story = {
  args: { multiple: true, 'aria-label': 'Text formatting', defaultValue: ['bold', 'underline'] },
  render: (args) => (
    <ToggleButtonGroup {...args}>
      <ToggleButton value="bold" icon={<BoldIcon />} aria-label="Bold" />
      <ToggleButton value="italic" icon={<ItalicIcon />} aria-label="Italic" />
      <ToggleButton value="underline" icon={<UnderlineIcon />} aria-label="Underline" />
    </ToggleButtonGroup>
  ),
};

/** A group of two, and a group with labels instead of icons. */
export const WithLabels: Story = {
  args: { 'aria-label': 'View', defaultValue: ['day'] },
  render: (args) => (
    <ToggleButtonGroup {...args}>
      <ToggleButton value="day">Day</ToggleButton>
      <ToggleButton value="week">Week</ToggleButton>
    </ToggleButtonGroup>
  ),
};

/** `disablePadding` is the compact version: 24px for `medium` and 16px for `small`. */
export const DisablePadding: Story = {
  args: { disablePadding: true },
};

/** `disabled` turns off every button in the group. */
export const Disabled: Story = {
  args: { disabled: true },
};

/** `inverse` is for dark or colored surfaces. */
export const Inverse: Story = {
  decorators: [
    (Story) => (
      <div style={{ padding: 'calc(var(--padding-sm) * 2)', background: 'var(--color-background-primary-inverse)' }}>
        <Story />
      </div>
    ),
  ],
  args: { inverse: true },
};

const GroupTable = ({ inverse }: { inverse: boolean }) => (
  <div
    style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(2, max-content)',
      alignItems: 'center',
      justifyItems: 'start',
      gap: 'calc(var(--padding-sm) * 2) calc(var(--padding-sm) * 3)',
    }}
  >
    {getEnumValues(ToggleButtonGroupSize).map((size) => (
      <Fragment key={size}>
        {[false, true].map((disablePadding) => (
          <ToggleButtonGroup
            key={String(disablePadding)}
            aria-label={`${size} ${disablePadding ? 'compact' : 'standard'}`}
            size={size}
            disablePadding={disablePadding}
            inverse={inverse}
            multiple
            defaultValue={['center', 'right']}
          >
            <ToggleButton value="left" icon={<AlignLeftIcon />} aria-label="Align left" />
            <ToggleButton value="center" icon={<AlignCenterIcon />} aria-label="Align center" />
            <ToggleButton value="right" icon={<AlignRightIcon />} aria-label="Align right" />
          </ToggleButtonGroup>
        ))}
      </Fragment>
    ))}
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
 * Controlled use: the parent owns `value`, an array of the pressed buttons' values, and updates it from
 * `onValueChange`. The buttons outside the group stand for other code that sets the value, and the group follows
 * without calling `onValueChange`.
 */
export const Controlled: Story = {
  parameters: { chromatic: { disableSnapshot: true } },
  args: { onValueChange: fn() },
  render: (args) => {
    const [value, setValue] = useState<string[]>(['left']);
    return (
      <div style={{ display: 'grid', justifyItems: 'start', gap: 'var(--gap-sm)', fontFamily: 'var(--font-family)' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 'var(--gap-sm)' }}>
          <Button variant={ButtonVariant.Contained} onClick={() => setValue(['center'])}>Align center from outside</Button>
          <Button variant={ButtonVariant.Contained} onClick={() => setValue([])}>Clear from outside</Button>
          <output>Parent state: {value.length ? value.join(', ') : 'none'}</output>
        </div>
        <ToggleButtonGroup
          {...args}
          defaultValue={undefined}
          value={value}
          onValueChange={(next, details) => {
            setValue(next);
            args.onValueChange?.(next, details);
          }}
        >
          <ToggleButton value="left" icon={<AlignLeftIcon />} aria-label="Align left" />
          <ToggleButton value="center" icon={<AlignCenterIcon />} aria-label="Align center" />
          <ToggleButton value="right" icon={<AlignRightIcon />} aria-label="Align right" />
        </ToggleButtonGroup>
      </div>
    );
  },
  play: async ({ canvasElement, args }) => {
    const root = await findRoot(canvasElement);
    if (!root) return;
    const view = within(root);
    const left = await view.findByRole('button', { name: 'Align left' });
    const center = view.getByRole('button', { name: 'Align center' });
    const right = view.getByRole('button', { name: 'Align right' });
    await expect(left).toHaveAttribute('aria-pressed', 'true');

    // The parent changes the value: the group follows, and `onValueChange` is not called.
    await userEvent.click(view.getByRole('button', { name: 'Align center from outside' }));
    await expect(center).toHaveAttribute('aria-pressed', 'true');
    await expect(left).toHaveAttribute('aria-pressed', 'false');
    await expect(view.getByText('Parent state: center')).toBeInTheDocument();
    await userEvent.click(view.getByRole('button', { name: 'Clear from outside' }));
    await expect(center).toHaveAttribute('aria-pressed', 'false');
    await expect(args.onValueChange).not.toHaveBeenCalled();

    // The user changes the value: the callback runs and the parent state follows.
    await userEvent.click(right);
    await expect(args.onValueChange).toHaveBeenCalledWith(['right'], expect.anything());
    await expect(right).toHaveAttribute('aria-pressed', 'true');
    await expect(view.getByText('Parent state: right')).toBeInTheDocument();
  },
};

/**
 * Every size with and without `disablePadding`, with two neighbors pressed to show the shared border, in the light
 * theme, for visual regression review. The inverse colors are below on a dark surface. Not documentation.
 */
export const AllVariantsLight: Story = {
  name: 'AllVariants-Light',
  tags: ['visual', '!autodocs'],
  globals: { theme: ThemeMode.Light },
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'calc(var(--padding-sm) * 4)' }}>
      <GroupTable inverse={false} />
      <div style={{ padding: 'calc(var(--padding-sm) * 2)', background: 'var(--color-background-primary-inverse)' }}>
        <GroupTable inverse />
      </div>
    </div>
  ),
};

/** The same table in the dark theme, for visual regression review. */
export const AllVariantsDark: Story = {
  name: 'AllVariants-Dark',
  tags: ['visual', '!autodocs'],
  globals: { theme: ThemeMode.Dark },
  render: AllVariantsLight.render,
};
