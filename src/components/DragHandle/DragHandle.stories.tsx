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
import type { ComponentProps } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import { Direction, ThemeMode } from '../../theme';
import { DragHandle, DragHandlePanelSide } from './DragHandle';

// Height of the demo frame; not a design value.
const DEMO_HEIGHT = 160;

/**
 * Values of an `as const` object, without the keys Storybook's docgen adds to it.
 * Used so a new option shows up in the controls and the stories by itself.
 */
const getEnumValues = <T extends Record<string, string>>(options: T): T[keyof T][] =>
  Object.entries(options)
    .filter(([key]) => key !== 'displayName' && key !== '__docgenInfo')
    .map(([, value]) => value as T[keyof T]);

const meta = {
  // Chromatic snapshots only the AllVariants stories, which cover this component in both themes.
  parameters: { chromatic: { disableSnapshot: true } },
  title: 'Components/Inputs/DragHandle',
  component: DragHandle,
  tags: ['autodocs'],
  args: { 'aria-label': 'Resize panel', min: 200, max: 600, defaultValue: 320 },
  argTypes: {
    panelSide: { control: 'select', options: getEnumValues(DragHandlePanelSide) },
  },
} satisfies Meta<typeof DragHandle>;

export default meta;

type Story = StoryObj<typeof meta>;

/** The grip on a panel divider. Hover, press and tab to it to see the hover, active and focus looks. */
export const Default: Story = {};

/** `panelSide` says which side the panel is on, so a drag toward the panel shrinks it and away grows it. */
export const PanelSides: Story = {
  render: (args) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 'calc(var(--padding-md) * 4)' }}>
      {getEnumValues(DragHandlePanelSide).map((side) => (
        <DragHandle key={side} {...args} panelSide={side} aria-label={`Resize panel on the ${side}`} />
      ))}
    </div>
  ),
};

/** Dims the grip and turns off dragging and keys. The handle leaves the tab order. */
export const Disabled: Story = {
  args: { disabled: true },
};

// The Figma `state` values. `data-state` forces the look that hover, focus and press give in the browser.
const forcedStates = ['default', 'hover', 'focus', 'active'] as const;

/**
 * The look of each Figma state, enabled and disabled. `data-state` forces the hover, focus and
 * active looks here only so they can be reviewed side by side; in use they come from the pointer and keyboard.
 */
export const States: Story = {
  render: (args) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 'calc(var(--padding-md) * 2)' }}>
      {forcedStates.map((state) => (
        <DragHandle key={state} {...args} data-state={state} aria-label={`Resize panel, ${state}`} />
      ))}
      <DragHandle {...args} disabled aria-label="Resize panel, disabled" />
    </div>
  ),
};

// A panel next to the handle, so the size can be seen changing.
const ResizablePanel = (args: ComponentProps<typeof DragHandle>) => {
  const [width, setWidth] = useState(args.defaultValue ?? args.min);
  return (
    <div style={{ display: 'flex', alignItems: 'stretch', blockSize: DEMO_HEIGHT, fontFamily: 'var(--font-family)' }}>
      <aside
        id="drag-handle-panel"
        style={{
          inlineSize: width,
          background: 'var(--color-background-secondary)',
          color: 'var(--color-text-primary)',
          padding: 'var(--padding-md)',
          boxSizing: 'border-box',
        }}
      >
        Panel, {width}px
      </aside>
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <DragHandle {...args} aria-controls="drag-handle-panel" value={width} onValueChange={setWidth} />
      </div>
    </div>
  );
};

/**
 * Resizes a panel from the keyboard and by drag. Arrow keys change the size by `step`, `Home` and
 * `End` go to the limits, `Enter` collapses or restores, and a double-click returns to `defaultValue`.
 */
export const ResizingAPanel: Story = {
  render: (args) => <ResizablePanel {...args} />,
  play: async ({ canvasElement }) => {
    // Stories render inside the ThemeProvider boundary, so `within(canvasElement)` cannot see the handle:
    // with an open shadow root it lives under `host.shadowRoot`, and with `none` directly under the host.
    const host = canvasElement.firstElementChild as HTMLElement | null;
    if (!host) return;
    await waitFor(() => expect(host.shadowRoot ?? host.firstElementChild).not.toBeNull(), { timeout: 1000 }).catch(
      () => undefined,
    );
    // A closed shadow root cannot be queried, so skip the checks in that mode.
    if (!host.shadowRoot && !host.firstElementChild) return;
    const root = (host.shadowRoot ?? host) as unknown as HTMLElement;
    const handle = await within(root).findByRole('separator', { name: 'Resize panel' });
    handle.focus();
    await userEvent.keyboard('{ArrowRight}');
    await expect(handle).toHaveAttribute('aria-valuenow', '336');
    await userEvent.keyboard('{End}');
    await expect(handle).toHaveAttribute('aria-valuenow', '600');
    await userEvent.keyboard('{Enter}');
    await expect(handle).toHaveAttribute('aria-valuenow', '200');
  },
};

// Every Figma state, then every panel side enabled and disabled.
const AllVariantsMatrix = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 'calc(var(--padding-md) * 2)' }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 'calc(var(--padding-md) * 2)' }}>
      {forcedStates.map((state) => (
        <DragHandle key={state} aria-label={`Resize ${state}`} min={200} max={600} data-state={state} />
      ))}
    </div>
    {getEnumValues(DragHandlePanelSide).map((side) => (
      <div key={side} style={{ display: 'flex', alignItems: 'center', gap: 'calc(var(--padding-md) * 2)' }}>
        {[false, true].map((disabled) => (
          <DragHandle
            key={String(disabled)}
            aria-label={`Resize ${side} ${disabled ? 'disabled' : 'enabled'}`}
            min={200}
            max={600}
            defaultValue={320}
            panelSide={side}
            disabled={disabled}
          />
        ))}
      </div>
    ))}
  </div>
);

/** Every state and panel side, enabled and disabled, in the light theme, for visual regression review. */
export const AllVariantsLight: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Light',
  tags: ['visual'],
  globals: { theme: ThemeMode.Light },
  render: () => <AllVariantsMatrix />,
};

/** Every state and panel side, enabled and disabled, in the dark theme, for visual regression review. */
export const AllVariantsDark: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Dark',
  tags: ['visual'],
  globals: { theme: ThemeMode.Dark },
  render: () => <AllVariantsMatrix />,
};

/** Every state and panel side, enabled and disabled, in the light theme, for visual regression review. Same as the left-to-right story, in right-to-left (RTL). */
export const AllVariantsLightRtl: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Light-RTL',
  tags: ['visual'],
  globals: { theme: ThemeMode.Light, direction: Direction.Rtl },
  render: () => <AllVariantsMatrix />,
};

/** Every state and panel side, enabled and disabled, in the dark theme, for visual regression review. Same as the left-to-right story, in right-to-left (RTL). */
export const AllVariantsDarkRtl: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Dark-RTL',
  tags: ['visual'],
  globals: { theme: ThemeMode.Dark, direction: Direction.Rtl },
  render: () => <AllVariantsMatrix />,
};
