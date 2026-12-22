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

import type { ReactNode } from 'react';
import type { Decorator, Meta, StoryObj } from '@storybook/react-vite';
import { Button, ButtonSize, ButtonVariant, ButtonColor } from '../Button';
import { ThemeMode, usePortalContainer } from '../../theme';
import { Popover, PopoverAlign, PopoverSide } from './Popover';
import type { PopoverProps } from './Popover';

/**
 * Values of an `as const` object. Storybook's docgen plugin adds `displayName` (a string) and
 * `__docgenInfo` (an object) to these exports, and `Object.values` would return both as extra values.
 */
const values = <T extends Record<string, string>>(options: T): T[keyof T][] =>
  Object.entries(options)
    .filter(([key]) => key !== 'displayName' && key !== '__docgenInfo')
    .map(([, value]) => value as T[keyof T]);

/** Lays the demos out in a wrapping row, with room around each trigger for a popover on any side. */
const Row = ({ children }: { children: ReactNode }) => (
  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 'calc(var(--padding-xl) * 7)' }}>
    {children}
  </div>
);

/**
 * Renders the story once the `ThemeProvider` boundary is ready. Without it the popup would portal to
 * `document.body`, outside the style boundary. A decorator is not part of **Show code**.
 */
const whenBoundaryReady: Decorator = (Story) => {
  const container = usePortalContainer();
  return container ? <Story /> : <></>;
};

/** Lays several popovers out in a row. A decorator, so **Show code** shows only the popovers. */
const inRow: Decorator = (Story) => <Row><Story /></Row>;

// Annotated, not `satisfies`: the inferred type would reference a Base UI handle type that cannot be named.
const meta: Meta<typeof Popover> = {
  // Chromatic snapshots only the AllVariants stories, which cover this component in both themes.
  parameters: { chromatic: { disableSnapshot: true } },
  title: 'Components/Feedback/Popover',
  component: Popover,
  tags: ['autodocs'],
  args: {
    title: 'Title',
    description: 'Description text',
    trigger: <Button>Show popover</Button>,
    // Every story shows the open state. Several popovers open at once would each grab focus and scroll
    // the page to the last one, and a focus ring would show in snapshots, so none moves focus on open.
    defaultOpen: true,
    popupProps: { initialFocus: false },
  },
  argTypes: {
    side: { control: 'select', options: values(PopoverSide) },
    align: { control: 'select', options: values(PopoverAlign) },
    // Slots and the trigger are element props, which have no useful control. `open` and `defaultOpen` are fixed so every story shows the popup.
    trigger: { control: false },
    children: { control: false },
    open: { control: false },
    defaultOpen: { control: false },
  },
  // Leaves room around the trigger so the popover has space on every side.
  decorators: [
    whenBoundaryReady,
    (Story) => (
      <div style={{ display: 'flex', justifyContent: 'center', padding: 'calc(var(--padding-xl) * 5) calc(var(--padding-xl) * 7)' }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;

type Story = StoryObj<typeof meta>;

/**
 * A popover with a title, a line of description and a close button, shown open. Start here: it is
 * the smallest use. Users close it with the close button, Esc or a click outside.
 */
export const Default: Story = {};

/**
 * `bottom` places the popover below the trigger with the arrow on top, `top` above it, and `left`
 * and `right` beside it. Base UI flips the side when there is not enough room. Each trigger has a
 * popover on that side.
 */
export const Sides: Story = {
  decorators: [inRow],
  render: (args) => (
    <>
      {values(PopoverSide).map((side) => (
        <Popover key={side} {...args} side={side} trigger={<Button>{side}</Button>} />
      ))}
    </>
  ),
};

/** `start`, `center` and `end` align the popover along its side. Each trigger has one. */
export const Alignments: Story = {
  decorators: [inRow],
  render: (args) => (
    <>
      {values(PopoverAlign).map((align) => (
        <Popover key={align} {...args} align={align} trigger={<Button>{align}</Button>} />
      ))}
    </>
  ),
};

/**
 * The guided-tour layout from the design: a step count and Back and Next actions in the content
 * slot. Actions belong in `children`; the popover has no separate footer.
 */
export const WithActions: Story = {
  args: {
    title: 'Filter your results',
    description: 'Use filters to narrow the list.',
    children: (
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--gap-sm)' }}>
        <span style={{ flex: 1, font: 'var(--body-sm-font-weight) var(--body-sm-font-size)/var(--body-sm-line-height) var(--font-family)' }}>
          2 of 3
        </span>
        <Button variant={ButtonVariant.Text} color={ButtonColor.Neutral} size={ButtonSize.Small}>
          Back
        </Button>
        <Button variant={ButtonVariant.Outlined} size={ButtonSize.Small}>
          Next
        </Button>
      </div>
    ),
  },
};

/** Turn `showArrow` off when the popover should not point at one element, for example next to a group. */
export const WithoutArrow: Story = {
  args: { showArrow: false },
};

/** Turn `showClose` off for hints that go away on their own click-outside or Esc. */
export const WithoutClose: Story = {
  args: { showClose: false },
};

/** Long text wraps inside the popover instead of widening it past the viewport. */
export const LongContent: Story = {
  args: {
    title: 'A title that is long enough to wrap onto a second line',
    description:
      'Popovers hold content that is too long for a tooltip. This description wraps over several lines so the layout, the close button and the spacing can be reviewed with a realistic amount of text.',
  },
};

/**
 * Every side and alignment combination, with sides as rows and alignments as columns. Each cell has
 * room for the popover on any side, and every popover is open. `inverse` is not repeated here: the
 * guide asks for no inverse copy of the matrix.
 */
const renderMatrix = (args: PopoverProps) => (
  <div
    style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(3, calc(var(--padding-xl) * 14))',
      gridAutoRows: 'calc(var(--padding-xl) * 11)',
      alignItems: 'center',
      justifyItems: 'center',
    }}
  >
    {values(PopoverSide).flatMap((side) =>
      values(PopoverAlign).map((align) => (
        <Popover key={`${side}-${align}`} {...args} side={side} align={align} trigger={<Button>{`${side} ${align}`}</Button>} />
      )),
    )}
  </div>
);

/**
 * Every side and alignment combination in the light theme, for visual regression review. Not
 * documentation: learn from the axis stories above.
 */
export const AllVariantsLight: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Light',
  tags: ['visual', '!autodocs'],
  globals: { theme: ThemeMode.Light },
  render: renderMatrix,
};

/**
 * Every side and alignment combination in the dark theme, for visual regression review. Not
 * documentation: learn from the axis stories above.
 */
export const AllVariantsDark: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Dark',
  tags: ['visual', '!autodocs'],
  globals: { theme: ThemeMode.Dark },
  render: renderMatrix,
};
