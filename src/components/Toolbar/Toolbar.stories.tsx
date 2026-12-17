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
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import AddIcon from '@hcl-software/enchanted-icons-react/carbon/es/add';
import { Direction, ThemeMode } from '../../theme';
import { Button, ButtonColor, ButtonVariant } from '../Button';
import { ToggleButton } from '../ToggleButton';
import { ToggleButtonGroup } from '../ToggleButtonGroup';
import type { ButtonSizeType } from '../Button';
import { Toolbar, ToolbarButton, ToolbarSeparator, ToolbarSize } from './Toolbar';
import type { ToolbarSizeType } from './Toolbar';

/**
 * Values of an `as const` object, without the keys Storybook's docgen adds to it.
 * Used so a new option shows up in the controls and the stories by itself.
 */
const getEnumValues = <T extends Record<string, string>>(options: T): T[keyof T][] =>
  Object.entries(options)
    .filter(([key]) => key !== 'displayName' && key !== '__docgenInfo')
    .map(([, value]) => value as T[keyof T]);

/** A text Button, as every control in the Figma toolbar is, rendered as a toolbar item. */
const iconItem = (size: ButtonSizeType, label: string, pressed?: boolean): ReactNode => (
  <ToolbarButton
    render={
      <Button
        variant={ButtonVariant.Text}
        color={ButtonColor.Neutral}
        size={size}
        iconButton
        icon={<AddIcon />}
        aria-label={label}
        pressed={pressed}
      />
    }
  />
);

/** An outlined ToggleButton as a toolbar item; the group sets its size. */
const toggleItem = (label: string, value: string): ReactNode => (
  <ToolbarButton render={<ToggleButton value={value} icon={<AddIcon />} aria-label={label} />} />
);

/** The content of the Figma toolbar: a group of three, two single buttons and a labelled button. */
const sampleItems = (size: ToolbarSizeType): ReactNode => (
  <>
    <ToggleButtonGroup aria-label="Group" size={size} multiple>
      {toggleItem('First', 'first')}
      {toggleItem('Second', 'second')}
      {toggleItem('Third', 'third')}
    </ToggleButtonGroup>
    <ToolbarSeparator />
    {iconItem(size, 'Fourth')}
    {iconItem(size, 'Fifth')}
    <ToolbarSeparator />
    <ToolbarButton
      render={
        <Button variant={ButtonVariant.Text} color={ButtonColor.Neutral} size={size}>
          Action
        </Button>
      }
    />
  </>
);

const meta = {
  // Chromatic snapshots only the AllVariants stories, which cover this component in both themes.
  parameters: { chromatic: { disableSnapshot: true } },
  title: 'Components/Navigation/Toolbar',
  component: Toolbar,
  tags: ['autodocs'],
  args: { 'aria-label': 'Toolbar' },
  argTypes: {
    size: { control: 'select', options: getEnumValues(ToolbarSize) },
  },
  render: (args) => <Toolbar {...args}>{sampleItems(args.size ?? ToolbarSize.Medium)}</Toolbar>,
  // Story-owned typography comes from the token, once, on the wrapper.
  decorators: [
    (Story) => (
      <div style={{ fontFamily: 'var(--font-family)', padding: 'var(--padding-lg)' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Toolbar>;

export default meta;

type Story = StoryObj<typeof meta>;

/** A medium toolbar with a group of buttons, single buttons and a labelled button. Start here. */
export const Default: Story = {};

/**
 * `medium` pairs with medium Buttons and `small` with small ones, for dense layouts. Set the same
 * size on the Buttons inside, because the toolbar does not pass it down.
 */
export const Sizes: Story = {
  render: (args) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--padding-xl)', alignItems: 'flex-start' }}>
      {getEnumValues(ToolbarSize).map((size) => (
        <Toolbar key={size} {...args} size={size} aria-label={`${size} toolbar`}>
          {sampleItems(size)}
        </Toolbar>
      ))}
    </div>
  ),
};

/**
 * A toolbar is one tab stop and the arrow keys move between its items. Use it when a bar holds
 * many controls, so keyboard users do not tab through every one.
 */
export const KeyboardNavigation: Story = {
  play: async ({ canvasElement }) => {
    // Stories render inside the ThemeProvider boundary: with an open shadow root the toolbar lives
    // under `host.shadowRoot`, with `none` directly under the host. A closed root cannot be queried,
    // so the check is skipped in that mode.
    const host = canvasElement.firstElementChild as HTMLElement | null;
    if (!host) return;
    await waitFor(() => expect(host.shadowRoot ?? host.firstElementChild).not.toBeNull(), { timeout: 1000 }).catch(
      () => undefined,
    );
    if (!host.shadowRoot && !host.firstElementChild) return;
    const canvas = within((host.shadowRoot ?? host) as unknown as HTMLElement);
    // Focus the first item directly: a Tab from the document start can land elsewhere in Chromatic's
    // browser, and roving focus is what is under test, not the page tab order.
    const first = await canvas.findByRole('button', { name: 'First' });
    first.focus();
    // `toHaveFocus` reads `document.activeElement`, which is the shadow host for an element inside an
    // open shadow root, so the focused element is read from the root that contains it.
    const focused = () => (host.shadowRoot ?? document).activeElement;
    await waitFor(() => expect(focused()).toBe(first));
    await userEvent.keyboard('{ArrowRight}');
    await waitFor(() => expect(focused()).toBe(canvas.getByRole('button', { name: 'Second' })));
  },
};

/** A disabled item stays focusable, so keyboard users can still reach it and read its label. */
export const WithDisabledItem: Story = {
  render: (args) => (
    <Toolbar {...args}>
      {iconItem('medium', 'Enabled')}
      <ToolbarButton
        disabled
        render={
          <Button
            variant={ButtonVariant.Text}
            color={ButtonColor.Neutral}
            iconButton
            icon={<AddIcon />}
            aria-label="Disabled"
          />
        }
      />
    </Toolbar>
  ),
};

/** Every size with a pressed item and a disabled item, so one snapshot covers each visual state. */
const AllVariantsMatrix = () => (
  <div style={{ fontFamily: 'var(--font-family)', display: 'flex', flexDirection: 'column', gap: 'var(--padding-xl)', padding: 'var(--padding-lg)' }}>
    {getEnumValues(ToolbarSize).map((size) => (
      <div key={size} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--gap-md)', alignItems: 'flex-start' }}>
        <Toolbar size={size} aria-label={`${size} toolbar`}>
          {sampleItems(size)}
        </Toolbar>
        <Toolbar size={size} aria-label={`${size} toolbar with pressed and disabled items`}>
          {iconItem(size, 'Pressed', true)}
          <ToolbarButton
            disabled
            render={
              <Button
                variant={ButtonVariant.Text}
                color={ButtonColor.Neutral}
                size={size}
                iconButton
                icon={<AddIcon />}
                aria-label="Disabled"
              />
            }
          />
        </Toolbar>
      </div>
    ))}
  </div>
);

/** Visual regression snapshot of every toolbar size with pressed and disabled items in the light theme. */
export const AllVariantsLight: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  tags: ['visual'],
  globals: { theme: ThemeMode.Light },
  render: () => <AllVariantsMatrix />,
};

/** Visual regression snapshot of every toolbar size with pressed and disabled items in the dark theme. */
export const AllVariantsDark: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  tags: ['visual'],
  globals: { theme: ThemeMode.Dark },
  render: () => <AllVariantsMatrix />,
};

/** Visual regression snapshot of every toolbar size with pressed and disabled items in the light theme. Same as the left-to-right story, in right-to-left (RTL). */
export const AllVariantsLightRtl: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  tags: ['visual'],
  globals: { theme: ThemeMode.Light, direction: Direction.Rtl },
  render: () => <AllVariantsMatrix />,
};

/** Visual regression snapshot of every toolbar size with pressed and disabled items in the dark theme. Same as the left-to-right story, in right-to-left (RTL). */
export const AllVariantsDarkRtl: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  tags: ['visual'],
  globals: { theme: ThemeMode.Dark, direction: Direction.Rtl },
  render: () => <AllVariantsMatrix />,
};
