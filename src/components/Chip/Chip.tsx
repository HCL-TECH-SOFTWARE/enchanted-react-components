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
import { Toggle as BaseToggle } from '@base-ui/react/toggle';
import CloseIcon from '@hcl-software/enchanted-icons-react/carbon/es/close';
// The XS icons are drawn for the 16px extraSmall ToggleButton, as the Chip design requires.
import ThumbsUpIcon from '@hcl-software/enchanted-icons-react/apps/es/thumbs-up--XS';
import ThumbsUpFilledIcon from '@hcl-software/enchanted-icons-react/apps/es/thumbs-up--filled--XS';
import { Avatar, AvatarSize } from '../Avatar';
import { Button, ButtonColor, ButtonSize, ButtonVariant } from '../Button';
import { ToggleButton, ToggleButtonSize, ToggleButtonVariant } from '../ToggleButton';
import { cn } from '../../utils/cn';

/** Look of a {@link Chip}. Maps to the Figma `variant` property. */
export const ChipVariant = {
  /** Filled with a subtle background. */
  Filled: 'filled',
  /** Transparent with a border. */
  Outlined: 'outlined',
} as const;

/** Union of the {@link ChipVariant} values. */
export type ChipVariantType = (typeof ChipVariant)[keyof typeof ChipVariant];

/**
 * Props of the {@link Chip}. Extends the props of a `div`, which are passed to the root element.
 * Hover, focus, and active looks (the Figma `state` property) are applied automatically and have no prop.
 */
export interface ChipProps extends Omit<ComponentProps<'div'>, 'children' | 'className'> {
  /** Extra class name for the root element. */
  className?: string;
  /**
   * Name of the shadow part on the root element. Components that contain a Chip, such as Combobox,
   * set their own name, so `::part(root)` on the field does not also restyle its chips.
   * @default 'root'
   */
  part?: string;
  /** Text of the chip. Figma `label`. */
  label?: string;
  /**
   * Look of the chip: `filled` or `outlined`. Figma `variant`.
   * @default ChipVariant.Filled
   */
  variant?: ChipVariantType;
  /**
   * Uses light colors so the chip stays readable on a dark or colored background. Figma `inverse`.
   * @default false
   */
  inverse?: boolean;
  /**
   * Makes the chip unavailable: it cannot be toggled, removed, or liked. Figma `disabled`.
   * @default false
   */
  disabled?: boolean;
  /**
   * Shows the chip as selected, for a filter chip. Setting it (or `defaultPressed` or
   * `onPressedChange`) turns the label into a toggle button that sets `aria-pressed`. Leave all
   * three out for a chip that is only a label. Figma `pressed`.
   */
  pressed?: boolean;
  /** Initial selected state when the chip is uncontrolled. Use `pressed` to control it instead. */
  defaultPressed?: boolean;
  /** Called with the new selected state when the user toggles the label. */
  onPressedChange?: (pressed: boolean) => void;
  /**
   * Shows the `avatar` before the label. Figma `showAvatar`.
   * @default false
   */
  showAvatar?: boolean;
  /**
   * Avatar rendered before the label while `showAvatar` is `true`, 16px in size. When omitted, a grey
   * placeholder circle with the initials "AA" is shown, as in Figma; pass your own avatar for real use.
   * Pass an `Avatar` with `size={AvatarSize.Size16}` and `border={false}` so letters and icons get the
   * same background as the placeholder.
   * Figma `avatar` (instance swap).
   */
  avatar?: ReactNode;
  /**
   * Shows the actions group after the label (the like action and the close button). Figma `showActions`.
   * @default true
   */
  showActions?: boolean;
  /**
   * Shows the close button inside the actions. Figma `showClose`.
   * @default true
   */
  showClose?: boolean;
  /** Called when the close button is clicked. Remove the chip from your own state here. */
  onClose?: () => void;
  /**
   * Accessible name of the close button. Defaults to `Remove <label>`.
   */
  closeLabel?: string;
  /**
   * Shows the like action inside the actions: a `ToggleButton` and a count button. Figma `showToggleButton`.
   * @default false
   */
  showToggleButton?: boolean;
  /** Whether the chip is liked, when controlled. Use `defaultLiked` for an uncontrolled chip. */
  liked?: boolean;
  /** Initial liked state when uncontrolled. */
  defaultLiked?: boolean;
  /** Called with the new liked state when the user toggles the like button. */
  onLikedChange?: (liked: boolean) => void;
  /**
   * Number shown on the count button next to the like button.
   * @default 0
   */
  likeCount?: number;
  /** Called when the count button is clicked, for example to open the list of people who liked the chip. */
  onLikeCountClick?: () => void;
  /**
   * Accessible name of the like button.
   * @default 'Like'
   */
  likeLabel?: string;
  /**
   * Accessible name of the count button. Defaults to `<likeCount> likes, show who liked this`.
   */
  likeCountLabel?: string;
}

/**
 * Represents a compact input, attribute, or action, such as a selected filter or a removable value.
 * For a plain label that is never interactive, use a tag instead.
 *
 * Base UI has no standalone chip, so the root is a `div` and only the parts that need behavior are
 * interactive: the label becomes a Base UI `Toggle` when `pressed`, `defaultPressed`, or
 * `onPressedChange` is set, and the like action is a `ToggleButton` and the close and count actions are `Button`s. A button cannot nest
 * inside another button, which is why the root is not the toggle. Styles live in the `ThemeProvider`
 * boundary; override with tokens or `::part(root)`.
 *
 * @example
 * ```tsx
 * <Chip label="Design" onClose={() => remove('design')} />
 * ```
 *
 * @example
 * ```tsx
 * // Filter chip
 * <Chip label="Open" pressed={filters.open} onPressedChange={(open) => setFilter('open', open)} showClose={false} />
 * ```
 */
export const Chip = ({
  label,
  variant = ChipVariant.Filled,
  inverse = false,
  disabled = false,
  pressed,
  defaultPressed,
  onPressedChange,
  showAvatar = false,
  avatar,
  showActions = true,
  showClose = true,
  onClose,
  closeLabel,
  showToggleButton = false,
  liked,
  defaultLiked = false,
  onLikedChange,
  likeCount = 0,
  onLikeCountClick,
  likeLabel = 'Like',
  likeCountLabel,
  className,
  part = 'root',
  ...props
}: ChipProps) => {
  const [pressedState, setPressedState] = useState(defaultPressed ?? false);
  const [likedState, setLikedState] = useState(defaultLiked);

  const isToggle = pressed !== undefined || defaultPressed !== undefined || onPressedChange !== undefined;
  const isPressed = pressed ?? pressedState;
  const isLiked = liked ?? likedState;

  const content = (
    <>
      {showAvatar && (
        <span className="chipAvatar">
          {avatar ?? (
            // Figma's default avatar: a 16px grey circle with placeholder initials. It has no border,
            // as in the Chip design, and is hidden from assistive technology.
            <Avatar size={AvatarSize.Size16} border={false} aria-hidden="true">
              AA
            </Avatar>
          )}
        </span>
      )}
      {label && <span className="chipLabel">{label}</span>}
    </>
  );

  return (
    <div
      {...props}
      // React's DOM types have no `part` attribute, so it is passed through a spread.
      {...{ part }}
      className={cn('chipRoot', className)}
      data-variant={variant}
      data-inverse={inverse || undefined}
      data-pressed={isPressed || undefined}
      data-disabled={disabled || undefined}
    >
      {isToggle ? (
        <BaseToggle
          className="chipMain chipToggle"
          pressed={isPressed}
          disabled={disabled}
          onPressedChange={(next) => {
            setPressedState(next);
            onPressedChange?.(next);
          }}
        >
          {content}
        </BaseToggle>
      ) : (
        <span className="chipMain">{content}</span>
      )}
      {showActions && (showToggleButton || showClose) && (
        <span className="chipActions">
          {showToggleButton && (
            <span className="chipLike">
              <ToggleButton
                variant={ToggleButtonVariant.Text}
                size={ToggleButtonSize.ExtraSmall}
                inverse={inverse}
                disabled={disabled}
                icon={<ThumbsUpIcon aria-hidden />}
                pressedIcon={<ThumbsUpFilledIcon aria-hidden />}
                pressed={isLiked}
                onPressedChange={(next) => {
                  setLikedState(next);
                  onLikedChange?.(next);
                }}
                aria-label={likeLabel}
              />
              <Button
                variant={ButtonVariant.Text}
                // Figma colors the count with the brand color while the chip is pressed (`brand/default`,
                // `brand/inverse` when inverse), like the close button; the like icon stays neutral.
                color={isPressed ? ButtonColor.Brand : ButtonColor.Neutral}
                size={ButtonSize.ExtraSmall}
                inverse={inverse}
                disabled={disabled}
                aria-label={likeCountLabel ?? `${likeCount} likes, show who liked this`}
                onClick={onLikeCountClick}
              >
                {likeCount}
              </Button>
            </span>
          )}
          {showClose && (
            <Button
              variant={ButtonVariant.Text}
              color={isPressed ? ButtonColor.Brand : ButtonColor.Neutral}
              size={ButtonSize.ExtraSmall}
              inverse={inverse}
              disabled={disabled}
              iconButton
              icon={<CloseIcon aria-hidden />}
              aria-label={closeLabel ?? (label ? `Remove ${label}` : 'Remove')}
              onClick={onClose}
            />
          )}
        </span>
      )}
    </div>
  );
};
