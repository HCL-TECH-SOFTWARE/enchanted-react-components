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
import StarIcon from '@hcl-software/enchanted-icons-react/carbon/es/star';
import StarFilledIcon from '@hcl-software/enchanted-icons-react/carbon/es/star--filled';
import { ToggleButton, ToggleButtonSize, ToggleButtonVariant } from './ToggleButton';
import { Direction, ThemeMode } from '../../theme/ThemeProvider';

/**
 * Extract enum values from const objects while filtering out Storybook's injected metadata
 * (`displayName` and `__docgenInfo`).
 */
const getEnumValues = <T extends Record<string, string>>(options: T): T[keyof T][] =>
  Object.entries(options)
    .filter(([key]) => key !== 'displayName' && key !== '__docgenInfo')
    .map(([, value]) => value as T[keyof T]);

const meta = {
  // Chromatic snapshots only the AllVariants stories, which cover this component in both themes.
  parameters: { chromatic: { disableSnapshot: true } },
  title: 'Components/Inputs/ToggleButton',
  component: ToggleButton,
  tags: ['autodocs'],
  args: { icon: <StarIcon />, pressedIcon: <StarFilledIcon />, 'aria-label': 'Favorite' },
  argTypes: {
    variant: { control: 'select', options: getEnumValues(ToggleButtonVariant) },
    size: { control: 'select', options: getEnumValues(ToggleButtonSize) },
    icon: { control: false },
    pressedIcon: { control: false },
  },
} satisfies Meta<typeof ToggleButton>;

export default meta;

type Story = StoryObj<typeof meta>;

/** An outlined toggle with an icon that fills in while it is pressed. Start here: click it to turn it on and off. */
export const Default: Story = {};

/** `outlined` draws a border, for toolbars and groups. `text` has none, for favorites, likes and other icon toggles. */
export const Variants: Story = {
  render: (args) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 'calc(var(--padding-sm) * 2)' }}>
      {getEnumValues(ToggleButtonVariant).map((variant) => (
        <ToggleButton key={variant} {...args} variant={variant} />
      ))}
    </div>
  ),
};

/** `medium` is 36px, `small` is 24px, and `extraSmall` is 16px with no padding, for a label inside another component. */
export const Sizes: Story = {
  args: { icon: undefined, pressedIcon: undefined, children: 'Label', 'aria-label': undefined },
  render: (args) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 'calc(var(--padding-sm) * 2)' }}>
      {getEnumValues(ToggleButtonSize).map((size) => (
        <ToggleButton key={size} {...args} size={size} variant={ToggleButtonVariant.Text} />
      ))}
    </div>
  ),
};

/** A label alone, or beside an icon. Keep the label the same in both states: `aria-pressed` announces on and off. */
export const WithLabel: Story = {
  args: { children: 'Bold', 'aria-label': undefined },
  render: (args) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 'calc(var(--padding-sm) * 2)' }}>
      <ToggleButton {...args} icon={undefined} pressedIcon={undefined} />
      <ToggleButton {...args} />
    </div>
  ),
};

/** `defaultPressed` starts the button on. Use `pressed` and `onPressedChange` to control it. */
export const Pressed: Story = { args: { defaultPressed: true } };

/** A disabled toggle ignores clicks and dims, whether or not it is pressed. */
export const Disabled: Story = {
  render: (args) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 'calc(var(--padding-sm) * 2)' }}>
      <ToggleButton {...args} disabled />
      <ToggleButton {...args} disabled defaultPressed />
    </div>
  ),
};

/** `disablePadding` is the compact version of the outlined variant: 24px for `medium` and 16px for `small`. */
export const DisablePadding: Story = {
  render: (args) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 'calc(var(--padding-sm) * 2)' }}>
      <ToggleButton {...args} disablePadding />
      <ToggleButton {...args} disablePadding size={ToggleButtonSize.Small} />
    </div>
  ),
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

const ROWS = [
  { name: 'rest', pressed: false, disabled: false },
  { name: 'pressed', pressed: true, disabled: false },
  { name: 'disabled', pressed: false, disabled: true },
  { name: 'disabled pressed', pressed: true, disabled: true },
];

const AllVariantsTable = ({ inverse }: { inverse: boolean }) => {
  const sizes = getEnumValues(ToggleButtonSize);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'calc(var(--padding-sm) * 4)' }}>
      {getEnumValues(ToggleButtonVariant).map((variant) => (
        <div
          key={variant}
          style={{
            display: 'grid',
            gridTemplateColumns: `max-content repeat(${sizes.length + 1}, max-content)`,
            alignItems: 'center',
            justifyItems: 'start',
            gap: 'calc(var(--padding-sm) * 2) calc(var(--padding-sm) * 3)',
          }}
        >
          <strong>{variant}</strong>
          {sizes.map((size) => (
            <span key={size}>{size}</span>
          ))}
          <span>compact</span>
          {ROWS.map((row) => (
            <Fragment key={row.name}>
              <span>{row.name}</span>
              {sizes.map((size) => (
                <ToggleButton
                  key={size}
                  variant={variant}
                  size={size}
                  inverse={inverse}
                  defaultPressed={row.pressed}
                  disabled={row.disabled}
                  icon={size === ToggleButtonSize.ExtraSmall ? undefined : <StarIcon />}
                  pressedIcon={size === ToggleButtonSize.ExtraSmall ? undefined : <StarFilledIcon />}
                  aria-label={size === ToggleButtonSize.ExtraSmall ? undefined : 'Favorite'}
                >
                  {size === ToggleButtonSize.ExtraSmall ? 'Label' : undefined}
                </ToggleButton>
              ))}
              {variant === ToggleButtonVariant.Outlined ? (
                <ToggleButton
                  variant={variant}
                  disablePadding
                  inverse={inverse}
                  defaultPressed={row.pressed}
                  disabled={row.disabled}
                  icon={<StarIcon />}
                  aria-label="Favorite"
                />
              ) : (
                <span />
              )}
            </Fragment>
          ))}
        </div>
      ))}
    </div>
  );
};

/**
 * Every variant, size, state and the compact version, in the light theme, for visual regression review. Not
 * documentation: learn from the axis stories above. The inverse colors are in the table on a dark surface.
 * `extraSmall` shows a label, since Figma defines it as text only.
 */
export const AllVariantsLight: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Light',
  tags: ['visual', '!autodocs'],
  globals: { theme: ThemeMode.Light },
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'calc(var(--padding-sm) * 4)' }}>
      <AllVariantsTable inverse={false} />
      <div style={{ padding: 'calc(var(--padding-sm) * 2)', background: 'var(--color-background-primary-inverse)' }}>
        <AllVariantsTable inverse />
      </div>
    </div>
  ),
};

/** The same table in the dark theme, for visual regression review. */
export const AllVariantsDark: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Dark',
  tags: ['visual', '!autodocs'],
  globals: { theme: ThemeMode.Dark },
  render: AllVariantsLight.render,
};

/**
 * Every variant, size, state and the compact version, in the light theme, for visual regression review. Not
 * documentation: learn from the axis stories above. The inverse colors are in the table on a dark surface.
 * `extraSmall` shows a label, since Figma defines it as text only. Same as the left-to-right story, in right-to-left (RTL).
 */
export const AllVariantsLightRtl: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Light-RTL',
  tags: ['visual', '!autodocs'],
  globals: { theme: ThemeMode.Light, direction: Direction.Rtl },
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'calc(var(--padding-sm) * 4)' }}>
      <AllVariantsTable inverse={false} />
      <div style={{ padding: 'calc(var(--padding-sm) * 2)', background: 'var(--color-background-primary-inverse)' }}>
        <AllVariantsTable inverse />
      </div>
    </div>
  ),
};

/** The same table in the dark theme, for visual regression review. Same as the left-to-right story, in right-to-left (RTL). */
export const AllVariantsDarkRtl: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Dark-RTL',
  tags: ['visual', '!autodocs'],
  globals: { theme: ThemeMode.Dark, direction: Direction.Rtl },
  render: AllVariantsLight.render,
};
