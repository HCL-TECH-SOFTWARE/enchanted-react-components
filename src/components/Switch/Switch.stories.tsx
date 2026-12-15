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
import { Button, ButtonVariant } from '../Button';
import { expect, fn, userEvent, waitFor, within } from 'storybook/test';
import { ThemeMode } from '../../theme';
import { Switch } from './Switch';

const meta = {
  title: 'Components/Inputs/Switch',
  component: Switch,
  tags: ['autodocs'],
  args: { label: 'Label' },
} satisfies Meta<typeof Switch>;

export default meta;

type Story = StoryObj<typeof meta>;

/**
 * Toggles a single setting on or off, taking effect immediately. Use Checkbox when the choice is
 * part of a form that is confirmed separately.
 */
export const Default: Story = {};

/** Starts in the on position. Use `defaultChecked` when the component keeps its own state. */
export const Checked: Story = {
  args: { defaultChecked: true },
};

/**
 * Hides the visible label (Figma `showLabel` off) by omitting `label`. Without a visible label the
 * switch has no accessible name, so pass `aria-label` or `aria-labelledby`.
 */
export const WithoutLabel: Story = {
  args: { label: undefined, 'aria-label': 'Label' },
};

/** Adds supporting text below the label, linked to the switch as its description. */
export const WithHelperText: Story = {
  args: { helperText: 'Helper text' },
};

/** Blocks interaction when the setting cannot be changed right now. */
export const Disabled: Story = {
  args: { disabled: true },
};

// Off and on side by side for every combination of disabled and helper text.
const AllVariantsMatrix = () => (
  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, max-content)', gap: 'var(--gap-xxs) var(--padding-lg)' }}>
    {[false, true].map((withHelperText) =>
      [false, true].map((disabled) =>
        [false, true].map((checked) => (
          <Switch
            key={`${withHelperText}-${disabled}-${checked}`}
            label="Label"
            helperText={withHelperText ? 'Helper text' : undefined}
            disabled={disabled}
            defaultChecked={checked}
          />
        )),
      ),
    )}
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
 * Use controlled state when the parent must coordinate the setting with other state. The buttons outside the
 * switch stand for that other code: they set the state, and the switch follows without calling `onCheckedChange`.
 */
export const Controlled: Story = {
  parameters: { chromatic: { disableSnapshot: true } },
  args: { onCheckedChange: fn() },
  render: (args) => {
    const [checked, setChecked] = useState(false);
    return (
      <div style={{ display: 'grid', justifyItems: 'start', gap: 'var(--gap-sm)', fontFamily: 'var(--font-family)' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 'var(--gap-sm)' }}>
          <Button variant={ButtonVariant.Contained} onClick={() => setChecked(true)}>Turn on from outside</Button>
          <Button variant={ButtonVariant.Contained} onClick={() => setChecked(false)}>Turn off from outside</Button>
          <output>Parent state: {checked ? 'on' : 'off'}</output>
        </div>
        <Switch
          {...args}
          checked={checked}
          onCheckedChange={(value, event) => {
            setChecked(value);
            args.onCheckedChange?.(value, event);
          }}
        />
      </div>
    );
  },
  play: async ({ canvasElement, args }) => {
    const root = await findRoot(canvasElement);
    if (!root) return;
    const view = within(root);
    const control = await view.findByRole('switch');
    await expect(control).not.toBeChecked();

    // The parent changes the value: the switch follows, and `onCheckedChange` is not called.
    await userEvent.click(view.getByRole('button', { name: 'Turn on from outside' }));
    await expect(control).toBeChecked();
    await expect(view.getByText('Parent state: on')).toBeInTheDocument();
    await userEvent.click(view.getByRole('button', { name: 'Turn off from outside' }));
    await expect(control).not.toBeChecked();
    await expect(args.onCheckedChange).not.toHaveBeenCalled();

    // The user changes the value: the callback runs and the parent state follows.
    await userEvent.click(control);
    await expect(args.onCheckedChange).toHaveBeenCalledWith(true, expect.anything());
    await expect(control).toBeChecked();
    await expect(view.getByText('Parent state: on')).toBeInTheDocument();
  },
};

/** Visual regression snapshot of every off/on, enabled/disabled and helper text combination in the light theme. */
export const AllVariantsLight: Story = {
  tags: ['visual'],
  globals: { theme: ThemeMode.Light },
  render: () => <AllVariantsMatrix />,
};

/** Visual regression snapshot of every off/on, enabled/disabled and helper text combination in the dark theme. */
export const AllVariantsDark: Story = {
  tags: ['visual'],
  globals: { theme: ThemeMode.Dark },
  render: () => <AllVariantsMatrix />,
};
