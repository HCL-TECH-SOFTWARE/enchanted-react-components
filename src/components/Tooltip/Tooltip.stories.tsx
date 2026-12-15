// url=https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3--POC-?node-id=1338-465763
// source=src/components/Button/Button.tsx
// component=Button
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

import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import AddIcon from '@hcl-software/enchanted-icons-react/carbon/es/add';
import { ThemeMode } from '../../theme';
import { Button, ButtonColor, ButtonVariant } from '../Button';
import { Tooltip, TooltipSize } from './Tooltip';

// Not `Object.values(TooltipSize)`: Storybook's docgen attaches an enumerable `__docgenInfo` object to
// exported const objects, which would show up as an extra "size" and crash the render.
const SIZES = [TooltipSize.Small, TooltipSize.Medium];

const meta = {
  title: 'Components/Data Display/Tooltip',
  component: Tooltip,
  tags: ['autodocs'],
  args: {
    title: 'Add item',
    // Open on load so every story shows the tooltip itself.
    defaultOpen: true,
    children: (
      <Button variant={ButtonVariant.Text} color={ButtonColor.Neutral} iconButton icon={<AddIcon />} aria-label="Add item" />
    ),
  },
  argTypes: {
    size: { control: 'select', options: SIZES },
    children: { control: false },
  },
  // Leaves room around the trigger so the tooltip has space around it.
  decorators: [
    (Story) => (
      <div style={{ display: 'flex', justifyContent: 'center', padding: 'calc(var(--padding-xl) * 3)' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Tooltip>;

export default meta;

type Story = StoryObj<typeof meta>;

/** A tooltip on an icon-only button, shown open. Start here. The button still needs its own `aria-label`. */
export const Default: Story = {};

/** `small` and `medium` differ in vertical padding and corner radius. Figma `size`. */
export const Sizes: Story = {
  render: (args) => (
    <div style={{ display: 'flex', gap: 'calc(var(--padding-xl) * 5)' }}>
      {SIZES.map((size) => (
        <Tooltip key={size} {...args} size={size} title={size}>
          {args.children}
        </Tooltip>
      ))}
    </div>
  ),
};

/** A long text wraps at 300px. Keep tooltip text short: it is a label, not a description. */
export const LongText: Story = {
  args: { title: 'A longer explanation that wraps onto a second line because it is wider than three hundred pixels' },
};

const renderAllVariants: NonNullable<Story['render']> = (args) => (
  <div style={{ display: 'flex', gap: 'calc(var(--padding-xl) * 5)', fontFamily: 'var(--font-family)' }}>
    {SIZES.map((size) => (
      <Tooltip key={size} {...args} size={size} title={size}>
        {args.children}
      </Tooltip>
    ))}
    <Tooltip
      {...args}
      title="A longer explanation that wraps onto a second line because it is wider than three hundred pixels"
    >
      {args.children}
    </Tooltip>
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
 * Controlled use: the parent owns `open` and updates it from `onOpenChange`. The buttons outside the tooltip
 * stand for other code that shows or hides it, such as an onboarding step, and the tooltip follows. Hovering or
 * focusing the trigger still opens it through `onOpenChange`.
 */
export const Controlled: Story = {
  parameters: { chromatic: { disableSnapshot: true } },
  render: (args) => {
    const [open, setOpen] = useState(false);
    return (
      <div style={{ display: 'grid', justifyItems: 'start', gap: 'var(--gap-sm)', fontFamily: 'var(--font-family)' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 'var(--gap-sm)' }}>
          <Button variant={ButtonVariant.Contained} onClick={() => setOpen(true)}>Show from outside</Button>
          <Button variant={ButtonVariant.Contained} onClick={() => setOpen(false)}>Hide from outside</Button>
          <output>Parent state: {open ? 'open' : 'closed'}</output>
        </div>
        <Tooltip {...args} defaultOpen={undefined} open={open} onOpenChange={setOpen} />
      </div>
    );
  },
  play: async ({ canvasElement }) => {
    const root = await findRoot(canvasElement);
    if (!root) return;
    const view = within(root);
    await expect(await view.findByRole('button', { name: 'Show from outside' })).toBeInTheDocument();
    await expect(view.queryByRole('tooltip')).toBeNull();

    // The parent changes the value: the tooltip follows.
    await userEvent.click(view.getByRole('button', { name: 'Show from outside' }));
    await expect(await view.findByRole('tooltip')).toBeInTheDocument();
    await expect(view.getByText('Parent state: open')).toBeInTheDocument();
    await userEvent.click(view.getByRole('button', { name: 'Hide from outside' }));
    await waitFor(() => expect(view.queryByRole('tooltip')).toBeNull(), { timeout: 4000 });
    await expect(view.getByText('Parent state: closed')).toBeInTheDocument();

    // The user changes the value: the parent state follows.
    await userEvent.hover(view.getByRole('button', { name: 'Add item' }));
    await expect(await view.findByRole('tooltip', {}, { timeout: 4000 })).toBeInTheDocument();
    await expect(view.getByText('Parent state: open')).toBeInTheDocument();
  },
};

/** Review every Tooltip variant (size, long text) against the light theme during visual regression checks. */
export const AllVariantsLight: Story = {
  name: 'AllVariants-Light',
  tags: ['visual'],
  globals: { theme: ThemeMode.Light },
  render: renderAllVariants,
};

/** Review every Tooltip variant (size, long text) against the dark theme during visual regression checks. */
export const AllVariantsDark: Story = {
  name: 'AllVariants-Dark',
  tags: ['visual'],
  globals: { theme: ThemeMode.Dark },
  render: renderAllVariants,
};
