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

import type { Meta, StoryObj } from '@storybook/react-vite';
import AddIcon from '@hcl-software/enchanted-icons-react/carbon/es/add';
import { ThemeMode } from '../../theme';
import { Button, ButtonColor, ButtonVariant } from '../Button';
import { Tooltip, TooltipSize } from './Tooltip';

const meta = {
  title: 'Components/Feedback/Tooltip',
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
    size: { control: 'select', options: Object.values(TooltipSize) },
    side: { control: 'select', options: ['top', 'bottom', 'left', 'right'] },
    children: { control: false },
  },
  // Leaves room around the trigger so the tooltip has space on every side.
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

/** `top` is the default; `bottom`, `left` and `right` place it beside the trigger. Base UI flips the side when there is no room. */
export const Sides: Story = {
  render: (args) => (
    <div style={{ display: 'flex', gap: 'calc(var(--padding-xl) * 5)' }}>
      {(['top', 'bottom', 'left', 'right'] as const).map((side) => (
        <Tooltip key={side} {...args} side={side} title={side}>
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
  <div style={{ display: 'grid', gap: 'calc(var(--padding-xl) * 4)', fontFamily: 'var(--font-family)' }}>
    {Object.values(TooltipSize).map((size) => (
      <div key={size} style={{ display: 'flex', gap: 'calc(var(--padding-xl) * 5)' }}>
        {(['top', 'bottom', 'left', 'right'] as const).map((side) => (
          <Tooltip key={side} {...args} size={size} side={side} title={`${size} ${side}`}>
            {args.children}
          </Tooltip>
        ))}
      </div>
    ))}
    <Tooltip
      {...args}
      title="A longer explanation that wraps onto a second line because it is wider than three hundred pixels"
    >
      {args.children}
    </Tooltip>
  </div>
);

/** Review every Tooltip variant (size, side, long text) against the light theme during visual regression checks. */
export const AllVariantsLight: Story = {
  name: 'AllVariants-Light',
  tags: ['visual'],
  globals: { theme: ThemeMode.Light },
  render: renderAllVariants,
};

/** Review every Tooltip variant (size, side, long text) against the dark theme during visual regression checks. */
export const AllVariantsDark: Story = {
  name: 'AllVariants-Dark',
  tags: ['visual'],
  globals: { theme: ThemeMode.Dark },
  render: renderAllVariants,
};
