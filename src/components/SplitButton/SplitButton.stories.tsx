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

import { Fragment } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import SaveIcon from '@hcl-software/enchanted-icons-react/carbon/es/save';
import { SplitButton, SplitButtonColor, SplitButtonSize, SplitButtonVariant } from './SplitButton';
import { MenuItem } from '../Menu';
import { Direction, ThemeMode } from '../../theme/ThemeProvider';

/**
 * Extract enum values from const objects while filtering out Storybook's injected metadata
 * (`displayName` and `__docgenInfo`).
 */
const getEnumValues = <T extends Record<string, string>>(options: T): T[keyof T][] =>
  Object.entries(options)
    .filter(([key]) => key !== 'displayName' && key !== '__docgenInfo')
    .map(([, value]) => value as T[keyof T]);

const row = { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 'calc(var(--padding-sm) * 2)' } as const;

// Stories render inside the ThemeProvider boundary, so `within(canvasElement)` cannot see the button:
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

const meta = {
  // Chromatic snapshots only the AllVariants stories, which cover this component in both themes.
  parameters: { chromatic: { disableSnapshot: true } },
  title: 'Components/Inputs/SplitButton',
  component: SplitButton,
  tags: ['autodocs'],
  args: {
    children: 'Save',
    triggerLabel: 'More save options',
    menuItems: (
      <>
        <MenuItem>Save as draft</MenuItem>
        <MenuItem>Save as template</MenuItem>
      </>
    ),
  },
  argTypes: {
    variant: { control: 'select', options: getEnumValues(SplitButtonVariant) },
    color: { control: 'select', options: getEnumValues(SplitButtonColor) },
    size: { control: 'select', options: getEnumValues(SplitButtonSize) },
    startIcon: { control: false },
    endIcon: { control: false },
    triggerIcon: { control: false },
    menuItems: { control: false },
    menuProps: { control: false },
    buttonProps: { control: false },
  },
} satisfies Meta<typeof SplitButton>;

export default meta;

type Story = StoryObj<typeof meta>;

/** A filled brand split button. Start here: the main action is the common one, the menu holds close alternatives. */
export const Default: Story = {};

/** `contained` for the primary action of a view, `outlined` for secondary actions. */
export const Variants: Story = {
  render: (args) => (
    <div style={row}>
      {getEnumValues(SplitButtonVariant).map((variant) => (
        <SplitButton key={variant} {...args} variant={variant}>
          {variant}
        </SplitButton>
      ))}
    </div>
  ),
};

/** `brand` for normal actions, `neutral` for quiet ones, `error` for destructive ones. */
export const Colors: Story = {
  render: (args) => (
    <div style={row}>
      {getEnumValues(SplitButtonColor).map((color) => (
        <SplitButton key={color} {...args} color={color}>
          {color}
        </SplitButton>
      ))}
    </div>
  ),
};

/** `medium` is the default; `small` suits dense layouts such as toolbars and table rows. */
export const Sizes: Story = {
  render: (args) => (
    <div style={row}>
      {getEnumValues(SplitButtonSize).map((size) => (
        <SplitButton key={size} {...args} size={size}>
          {size}
        </SplitButton>
      ))}
    </div>
  ),
};

/** Use `startIcon` when an icon makes the main action quicker to recognize. */
export const WithStartIcon: Story = { args: { startIcon: <SaveIcon /> } };

/** Use `disabled` when neither the action nor its alternatives are available. Both segments are disabled. */
export const Disabled: Story = { args: { disabled: true } };

/**
 * Disable only the main action, for example while it is saving, and keep the alternatives
 * reachable. `focusableWhenDisabled` keeps the main action in the tab order.
 */
export const MainActionDisabled: Story = {
  args: { buttonProps: { disabled: true, focusableWhenDisabled: true } },
};

/** Clicking the trigger opens the menu of related actions; while it is open the trigger keeps its active look and shows a caret up. */
export const OpenMenu: Story = {
  play: async ({ canvasElement }) => {
    const root = await findRoot(canvasElement);
    if (!root) return;
    const trigger = await within(root).findByRole('button', { name: 'More save options' });
    // Base UI opens the menu on mousedown and closes it again if the matching document mouseup lands
    // outside the trigger. Across the shadow boundary that mouseup is retargeted to the host, so Base UI
    // falls back to the pointer coordinates, which `userEvent.click` leaves at (0, 0). Press at the
    // trigger's centre, as a real mouse would, so the menu stays open.
    const { left, top, width, height } = trigger.getBoundingClientRect();
    await userEvent.pointer({
      keys: '[MouseLeft]',
      target: trigger,
      coords: { clientX: left + width / 2, clientY: top + height / 2 },
    });
    await waitFor(() => expect(trigger).toHaveAttribute('aria-expanded', 'true'));
    await expect(trigger).toHaveAttribute('data-active');
    // The trigger opens a menu and is not a toggle, so it is never pressed.
    await expect(trigger).not.toHaveAttribute('aria-pressed');
  },
};

/** A long label wraps and the trigger grows with it, as in Figma. */
export const LongLabel: Story = {
  args: { children: 'Save and publish to every connected workspace' },
  render: (args) => (
    <div style={{ maxInlineSize: 'calc(var(--padding-sm) * 24)' }}>
      <SplitButton {...args} />
    </div>
  ),
};

const matrix = (args: Story['args']) => {
  const sizes = getEnumValues(SplitButtonSize);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'calc(var(--padding-sm) * 4)' }}>
      {getEnumValues(SplitButtonVariant).map((variant) => (
        <div
          key={variant}
          style={{
            display: 'grid',
            gridTemplateColumns: `max-content repeat(${sizes.length * 2}, max-content)`,
            alignItems: 'center',
            justifyItems: 'start',
            gap: 'calc(var(--padding-sm) * 2) calc(var(--padding-sm) * 3)',
          }}
        >
          <strong>{variant}</strong>
          {sizes.map((size) => (
            <Fragment key={size}>
              <span>{size}</span>
              <span>{size} disabled</span>
            </Fragment>
          ))}
          {getEnumValues(SplitButtonColor).map((color) => (
            <Fragment key={color}>
              <span>{color}</span>
              {sizes.map((size) => (
                <Fragment key={size}>
                  <SplitButton {...args} variant={variant} color={color} size={size}>
                    Button
                  </SplitButton>
                  <SplitButton {...args} variant={variant} color={color} size={size} disabled>
                    Button
                  </SplitButton>
                </Fragment>
              ))}
            </Fragment>
          ))}
        </div>
      ))}
    </div>
  );
};

/**
 * Visual regression matrix for Chromatic in the light theme. Not documentation: use the axis stories
 * above. One table per variant, with colors as rows and sizes (rest and disabled) as columns.
 */
export const AllVariantsLight: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Light',
  tags: ['visual'],
  globals: { theme: ThemeMode.Light },
  render: (args) => matrix(args),
};

/**
 * Visual regression matrix for Chromatic in the dark theme. Not documentation: use the axis stories
 * above. One table per variant, with colors as rows and sizes (rest and disabled) as columns.
 */
export const AllVariantsDark: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Dark',
  tags: ['visual'],
  globals: { theme: ThemeMode.Dark },
  render: (args) => matrix(args),
};

/**
 * Visual regression matrix for Chromatic in the light theme. Not documentation: use the axis stories
 * above. One table per variant, with colors as rows and sizes (rest and disabled) as columns. Same as the left-to-right story, in right-to-left (RTL).
 */
export const AllVariantsLightRtl: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Light-RTL',
  tags: ['visual'],
  globals: { theme: ThemeMode.Light, direction: Direction.Rtl },
  render: (args) => matrix(args),
};

/**
 * Visual regression matrix for Chromatic in the dark theme. Not documentation: use the axis stories
 * above. One table per variant, with colors as rows and sizes (rest and disabled) as columns. Same as the left-to-right story, in right-to-left (RTL).
 */
export const AllVariantsDarkRtl: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Dark-RTL',
  tags: ['visual'],
  globals: { theme: ThemeMode.Dark, direction: Direction.Rtl },
  render: (args) => matrix(args),
};
