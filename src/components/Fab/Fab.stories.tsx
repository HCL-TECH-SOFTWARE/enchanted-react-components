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
import { Direction, ThemeMode } from '../../theme';
import { Fab, FabVariant } from './Fab';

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
  title: 'Components/Inputs/Fab',
  component: Fab,
  tags: ['autodocs'],
  // `label` is set for every story so the `extended` control shows the label on any page; it only renders while `extended` is on.
  args: { 'aria-label': 'Action', label: 'Label' },
  argTypes: {
    variant: { control: 'select', options: getEnumValues(FabVariant) },
    icon: { control: false },
  },
} satisfies Meta<typeof Fab>;

export default meta;

type Story = StoryObj<typeof meta>;

/** An icon-only contained FAB for the main action of a screen. Icon-only buttons need an `aria-label`. */
export const Default: Story = {};

/** `contained` for the main action of a screen, `outlined` where a filled button is too heavy, `ai` for an AI action. */
export const Variants: Story = {
  render: (args) => (
    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 'calc(var(--padding-sm) * 3)' }}>
      {getEnumValues(FabVariant).map((variant) => (
        <Fab key={variant} {...args} variant={variant} aria-label={variant} />
      ))}
    </div>
  ),
};

/** Adds a text label next to the icon with `extended`. The button then names itself, so no `aria-label` is needed. */
export const Extended: Story = {
  args: { extended: true, label: 'Label', 'aria-label': undefined },
};

/** Blocks interaction when the action is not available right now. */
export const Disabled: Story = {
  args: { disabled: true },
};

// Every variant, icon-only and extended, enabled and disabled.
const AllVariantsMatrix = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 'calc(var(--padding-sm) * 3)' }}>
    {getEnumValues(FabVariant).map((variant) => (
      <div key={variant} style={{ display: 'flex', alignItems: 'center', gap: 'calc(var(--padding-sm) * 3)' }}>
        {[false, true].map((disabled) =>
          [false, true].map((extended) => (
            <Fab
              key={`${disabled}-${extended}`}
              variant={variant}
              disabled={disabled}
              extended={extended}
              label="Label"
              aria-label={extended ? undefined : `${variant} icon only`}
            />
          )),
        )}
      </div>
    ))}
  </div>
);

/** Every variant, icon-only and extended, enabled and disabled, in the light theme, for visual regression review. */
export const AllVariantsLight: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Light',
  tags: ['visual'],
  globals: { theme: ThemeMode.Light },
  render: () => <AllVariantsMatrix />,
};

/** Every variant, icon-only and extended, enabled and disabled, in the dark theme, for visual regression review. */
export const AllVariantsDark: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Dark',
  tags: ['visual'],
  globals: { theme: ThemeMode.Dark },
  render: () => <AllVariantsMatrix />,
};

/** Every variant, icon-only and extended, enabled and disabled, in the light theme, for visual regression review. Same as the left-to-right story, in right-to-left (RTL). */
export const AllVariantsLightRtl: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Light-RTL',
  tags: ['visual'],
  globals: { theme: ThemeMode.Light, direction: Direction.Rtl },
  render: () => <AllVariantsMatrix />,
};

/** Every variant, icon-only and extended, enabled and disabled, in the dark theme, for visual regression review. Same as the left-to-right story, in right-to-left (RTL). */
export const AllVariantsDarkRtl: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Dark-RTL',
  tags: ['visual'],
  globals: { theme: ThemeMode.Dark, direction: Direction.Rtl },
  render: () => <AllVariantsMatrix />,
};
