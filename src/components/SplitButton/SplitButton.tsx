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
import type { ComponentProps, ReactNode } from 'react';
import CaretDownIcon from '@hcl-software/enchanted-icons-react/carbon/es/caret--down';
import CaretUpIcon from '@hcl-software/enchanted-icons-react/carbon/es/caret--up';
import { Button } from '../Button';
import type { ButtonProps } from '../Button';
import { Menu } from '../Menu';
import type { MenuProps } from '../Menu';
import { cn } from '../../utils/cn';

/** Visual emphasis of a {@link SplitButton}. Maps to the Figma `variant` property. */
export const SplitButtonVariant = {
  /** Filled, with a divider between the two segments. Use for the primary action of a view. */
  Contained: 'contained',
  /** Outlined, with one border at the seam. Use for secondary actions. */
  Outlined: 'outlined',
} as const;

/** Union of the {@link SplitButtonVariant} values. */
export type SplitButtonVariantType = (typeof SplitButtonVariant)[keyof typeof SplitButtonVariant];

/** Color role of a {@link SplitButton}. Maps to the Figma `color` property. */
export const SplitButtonColor = {
  /** Brand color. */
  Brand: 'brand',
  /** Neutral color. */
  Neutral: 'neutral',
  /** Error color, for destructive actions. */
  Error: 'error',
} as const;

/** Union of the {@link SplitButtonColor} values. */
export type SplitButtonColorType = (typeof SplitButtonColor)[keyof typeof SplitButtonColor];

/** Size of a {@link SplitButton}. Maps to the Figma `size` property. */
export const SplitButtonSize = {
  /** Default size, 36px high. */
  Medium: 'medium',
  /** Compact size, 24px high. */
  Small: 'small',
} as const;

/** Union of the {@link SplitButtonSize} values. */
export type SplitButtonSizeType = (typeof SplitButtonSize)[keyof typeof SplitButtonSize];

/** Props of the {@link Menu} that a {@link SplitButton} passes through; it supplies the trigger and rows. */
export type SplitButtonMenuProps = Omit<MenuProps, 'trigger' | 'children'>;

/** Props of the main {@link Button} that a {@link SplitButton} passes through; it sets the look itself. */
export type SplitButtonButtonProps = Omit<
  ButtonProps,
  'variant' | 'color' | 'size' | 'inverse' | 'pressed' | 'iconButton' | 'icon' | 'children' | 'startIcon' | 'endIcon'
>;

/**
 * Props of the {@link SplitButton}. Extends the `div` props of the root, which has `role="group"`;
 * give it an `aria-label` when the label of the main action does not name the group. Hover, focus
 * and active looks are applied to each segment automatically and have no prop; the trigger keeps
 * its active look while the menu is open.
 */
export interface SplitButtonProps extends Omit<ComponentProps<'div'>, 'children' | 'color' | 'onClick'> {
  /**
   * How strongly the button stands out: `contained` (filled, with a divider between the segments)
   * or `outlined` (border only).
   * @default SplitButtonVariant.Contained
   */
  variant?: SplitButtonVariantType;
  /**
   * Color of both segments: `brand` for normal actions, `neutral` for quiet ones, `error` for
   * destructive ones.
   * @default SplitButtonColor.Brand
   */
  color?: SplitButtonColorType;
  /**
   * Height of the button: `medium` (36px) or `small` (24px).
   * @default SplitButtonSize.Medium
   */
  size?: SplitButtonSizeType;
  /**
   * Uses light colors so the button stays readable on a dark or colored background.
   * @default false
   */
  inverse?: boolean;
  /**
   * Disables both segments. To disable only the main action, for example while it is loading, pass
   * `buttonProps={{ disabled: true, focusableWhenDisabled: true }}` instead and keep the menu usable.
   * @default false
   */
  disabled?: boolean;
  /** Label of the main action. Figma: the `label` of the nested `button` instance. */
  children?: ReactNode;
  /** Called when the main action is clicked. */
  onClick?: ButtonProps['onClick'];
  /** Icon shown before the label of the main action. Figma: `startIcon` of the nested `button`. */
  startIcon?: ReactNode;
  /** Icon shown after the label of the main action. Figma: `endIcon` of the nested `button`. */
  endIcon?: ReactNode;
  /** Other props of the main action's `Button`, such as `type`, `disabled` or `focusableWhenDisabled`. */
  buttonProps?: SplitButtonButtonProps;
  /**
   * Accessible name of the menu trigger, which shows only an icon. Name the related actions, for
   * example "More save options".
   * @default 'More options'
   */
  triggerLabel?: string;
  /**
   * Icon of the menu trigger. Figma: `startIcon` of the nested `trigger`. A custom icon is shown
   * whether the menu is open or closed.
   * @default <CaretDownIcon /> while closed, <CaretUpIcon /> while open
   */
  triggerIcon?: ReactNode;
  /** The related actions: `MenuItem`s and separators. Do not repeat the main action. */
  menuItems?: ReactNode;
  /** Other props of the `Menu`, such as `open`, `defaultOpen`, `onOpenChange`, `size` or `align`. */
  menuProps?: SplitButtonMenuProps;
}

type OpenChangeArgs = Parameters<NonNullable<MenuProps['onOpenChange']>>;

/**
 * Pairs a primary action with a menu of related actions, such as Save with Save as draft in the
 * menu. Use it when one action is clearly the most common and the others are close alternatives.
 * For unrelated actions use a group of `Button`s; for a button that only opens a menu use a `Menu`
 * with a `Button` trigger.
 *
 * There is no Base UI split button: it composes the library `Button` for the main action and a
 * `Menu` whose trigger is an icon-only `Button`. Restyle it with design tokens, the `style` prop, or
 * `::part(root)` on the `ThemeProvider` host.
 *
 * @example
 * ```tsx
 * <SplitButton
 *   onClick={save}
 *   triggerLabel="More save options"
 *   menuItems={<MenuItem onClick={saveDraft}>Save as draft</MenuItem>}
 * >
 *   Save
 * </SplitButton>
 * ```
 */
export const SplitButton = ({
  variant = SplitButtonVariant.Contained,
  color = SplitButtonColor.Brand,
  size = SplitButtonSize.Medium,
  inverse = false,
  disabled = false,
  children,
  onClick,
  startIcon,
  endIcon,
  buttonProps,
  triggerLabel = 'More options',
  triggerIcon,
  menuItems,
  menuProps,
  className,
  ...rootProps
}: SplitButtonProps) => {
  const { open: controlledOpen, defaultOpen = false, onOpenChange, ...restMenuProps } = menuProps ?? {};
  // Tracked here, as well as by the Menu, because the trigger looks active and swaps its caret while open.
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen);
  const open = controlledOpen ?? uncontrolledOpen;

  const handleOpenChange = (...args: OpenChangeArgs) => {
    setUncontrolledOpen(args[0]);
    onOpenChange?.(...args);
  };

  const shared = { variant, color, size, inverse };
  const { className: buttonClassName, disabled: buttonDisabled, ...restButtonProps } = buttonProps ?? {};

  return (
    <div
      {...rootProps}
      role="group"
      // React's DOM types have no `part` attribute, so it is passed through a spread.
      {...{ part: 'root' }}
      className={cn('splitButtonRoot', className)}
      data-variant={variant}
      data-color={color}
      data-size={size}
      data-inverse={inverse || undefined}
      data-disabled={disabled || undefined}
    >
      <Button
        {...restButtonProps}
        {...shared}
        className={
          typeof buttonClassName === 'function'
            ? (state) => cn('splitButtonButton', buttonClassName(state))
            : cn('splitButtonButton', buttonClassName)
        }
        disabled={disabled || buttonDisabled}
        startIcon={startIcon}
        endIcon={endIcon}
        onClick={onClick}
      >
        {children}
      </Button>
      <Menu
        {...restMenuProps}
        open={open}
        onOpenChange={handleOpenChange}
        trigger={
          <Button
            {...shared}
            className="splitButtonTrigger"
            aria-label={triggerLabel}
            disabled={disabled}
            // The active look, not `pressed`: the trigger opens a menu and is not a toggle, so it
            // reports its state with `aria-expanded` only.
            data-active={open || undefined}
            startIcon={triggerIcon ?? (open ? <CaretUpIcon /> : <CaretDownIcon />)}
          />
        }
      >
        {menuItems}
      </Menu>
    </div>
  );
};
