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

import { useContext } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import { Toggle as BaseToggle } from '@base-ui/react/toggle';
import { cn } from '../../utils/cn';
import { ToggleButtonGroupContext } from './ToggleButtonContext';

/** Look of a {@link ToggleButton}. Maps to the Figma `variant` property. */
export const ToggleButtonVariant = {
  /** Bordered. Use it in toolbars and inside a `ToggleButtonGroup`. */
  Outlined: 'outlined',
  /** No border, like a text `Button`. Use it for favorites, likes and other icon toggles. */
  Text: 'text',
} as const;

/** Union of the {@link ToggleButtonVariant} values. */
export type ToggleButtonVariantType = (typeof ToggleButtonVariant)[keyof typeof ToggleButtonVariant];

/** Size of a {@link ToggleButton}. Maps to the Figma `size` property. */
export const ToggleButtonSize = {
  /** Default size, 36px high. */
  Medium: 'medium',
  /** Compact size, 24px high. */
  Small: 'small',
  /**
   * 16px high with no padding, for a label inside another component such as a chip. Keep a 24×24px
   * target or 24px clearance to other targets (WCAG 2.5.8).
   */
  ExtraSmall: 'extraSmall',
} as const;

/** Union of the {@link ToggleButtonSize} values. */
export type ToggleButtonSizeType = (typeof ToggleButtonSize)[keyof typeof ToggleButtonSize];

/**
 * Props of the {@link ToggleButton}. Extends the Base UI `Toggle` props, so `pressed`,
 * `defaultPressed`, `onPressedChange`, `disabled`, `value` and `aria-*` work as documented there.
 * The label is `children`. Hover, focus and active looks are applied automatically and have no prop.
 */
export interface ToggleButtonProps extends ComponentProps<typeof BaseToggle> {
  /**
   * `outlined` draws a border, `text` has none.
   * @default ToggleButtonVariant.Outlined
   */
  variant?: ToggleButtonVariantType;
  /**
   * Height of the button: `medium` (36px), `small` (24px) or `extraSmall` (16px, for a label inside
   * another component). Inside a `ToggleButtonGroup` the group's size is used instead.
   * @default ToggleButtonSize.Medium
   */
  size?: ToggleButtonSizeType;
  /**
   * Compact version with less padding: 24px for `medium` and 16px for `small`. Only the `outlined`
   * variant has it. Inside a `ToggleButtonGroup` the group's value is used instead.
   * @default false
   */
  disablePadding?: boolean;
  /**
   * Uses light colors so the button stays readable on a dark or colored background. Inside a
   * `ToggleButtonGroup` the group's value is used instead.
   * @default false
   */
  inverse?: boolean;
  /**
   * Icon shown before the label. A button with an icon and no label needs an `aria-label`.
   */
  icon?: ReactNode;
  /**
   * Icon shown instead of `icon` while the button is pressed, such as a filled star. Omit it to keep
   * `icon` in both states.
   */
  pressedIcon?: ReactNode;
  /**
   * Label of the button. Keep it the same in both states: `aria-pressed` announces on and off. Keep
   * an icon or a label visible.
   */
  children?: ReactNode;
}

/**
 * Turns one option on or off, such as marking a favorite or setting text to bold. Use `Switch` for
 * a setting that takes effect immediately and `Button` for a one-off action.
 *
 * It builds on the Base UI `Toggle`, which receives all other props and sets `aria-pressed` and
 * `data-pressed`. Restyle it with design tokens, the `style` prop, or `::part(root)` on the
 * `ThemeProvider` host.
 *
 * @example
 * ```tsx
 * <ToggleButton icon={<StarIcon />} pressedIcon={<StarFilledIcon />} aria-label="Favorite" />
 * ```
 */
export const ToggleButton = ({
  variant = ToggleButtonVariant.Outlined,
  size = ToggleButtonSize.Medium,
  disablePadding = false,
  inverse = false,
  icon,
  pressedIcon,
  children,
  className,
  ...props
}: ToggleButtonProps) => {
  const group = useContext(ToggleButtonGroupContext);
  const resolvedSize = group ? group.size : size;
  // Only the outlined variant has the compact version.
  const resolvedDisablePadding = group
    ? group.disablePadding
    : disablePadding && variant === ToggleButtonVariant.Outlined;
  const resolvedInverse = group ? group.inverse : inverse;

  return (
    <BaseToggle
      {...props}
      // React's DOM types have no `part` attribute, so it is passed through a spread.
      {...{ part: 'root' }}
      // Base UI accepts a function for `className`, so the class is merged into either form.
      className={
        typeof className === 'function'
          ? (state) => cn('toggleButtonRoot', className(state))
          : cn('toggleButtonRoot', className)
      }
      data-variant={group ? ToggleButtonVariant.Outlined : variant}
      data-size={resolvedSize}
      data-disable-padding={resolvedDisablePadding || undefined}
      data-inverse={resolvedInverse || undefined}
    >
      {icon && (
        // With a `pressedIcon`, both icons render and CSS shows the one for the current state.
        <span className="toggleButtonIcon" data-state={pressedIcon ? 'rest' : undefined}>
          {icon}
        </span>
      )}
      {pressedIcon && (
        <span className="toggleButtonIcon" data-state="pressed">
          {pressedIcon}
        </span>
      )}
      {children && <span className="toggleButtonLabel">{children}</span>}
    </BaseToggle>
  );
};
