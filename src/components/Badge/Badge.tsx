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

import type { ComponentProps, ReactNode } from 'react';
import { cn } from '../../utils/cn';

/** Shape of a {@link Badge}. Maps to the Figma `variant` property. */
export const BadgeVariant = {
  /** A pill that shows a short count or text. */
  Standard: 'standard',
  /** A small 8px dot without text. It is decorative. */
  Dot: 'dot',
} as const;

/** Union of the {@link BadgeVariant} values. */
export type BadgeVariantType = (typeof BadgeVariant)[keyof typeof BadgeVariant];

/** Fill color of a {@link Badge}. Maps to the Figma `color` property. */
export const BadgeColor = {
  /** Error color. Follows the theme, so it is lighter in dark mode. */
  Error: 'error',
  /** Light error color, for dark surfaces. */
  ErrorInverse: 'errorInverse',
  /** Error color that stays the same in light and dark mode. */
  ErrorPersist: 'errorPersist',
  /** Brand color. */
  Brand: 'brand',
  /** Light brand color, for dark surfaces. */
  BrandInverse: 'brandInverse',
} as const;

/** Union of the {@link BadgeColor} values. */
export type BadgeColorType = (typeof BadgeColor)[keyof typeof BadgeColor];

/** Surface the {@link Badge} sits on, used for its ring. Maps to the Figma `background` property. */
export const BadgeBackground = {
  /** Ring matches the secondary background. */
  Secondary: 'secondary',
  /** Ring matches the tertiary background. */
  Tertiary: 'tertiary',
  /** No ring. */
  None: 'none',
  /** Ring matches the inverse primary background. */
  PrimaryInverse: 'primaryInverse',
  /** Ring matches the inverse canvas background. */
  CanvasInverse: 'canvasInverse',
  /** Ring matches the primary background. */
  Primary: 'primary',
  /** Ring matches the canvas background. */
  Canvas: 'canvas',
} as const;

/** Union of the {@link BadgeBackground} values. */
export type BadgeBackgroundType = (typeof BadgeBackground)[keyof typeof BadgeBackground];

/**
 * Props of the {@link Badge}. Extends the props of a `span`. The text is `children`.
 */
export interface BadgeProps extends ComponentProps<'span'> {
  /**
   * `standard` shows `children` in a pill, `dot` shows a small dot without text.
   * @default BadgeVariant.Standard
   */
  variant?: BadgeVariantType;
  /**
   * Fill color of the badge.
   * @default BadgeColor.Brand
   */
  color?: BadgeColorType;
  /**
   * Color of the 2px ring around the badge. Set it to the surface the badge sits on so the ring
   * separates it from the anchor. Use `none` for no ring.
   * @default BadgeBackground.Primary
   */
  background?: BadgeBackgroundType;
  /** Count or short text of a `standard` badge. Ignored for `dot`. */
  children?: ReactNode;
}

/**
 * Shows a small status dot or count, for example unread notifications on an icon. It renders a
 * `span` and does not position itself: place it on its anchor with `position: absolute`.
 *
 * A `dot` is decorative and hidden from assistive technology. Give a count an accessible name on
 * the anchor element, for example `aria-label="Notifications, 3 unread"`.
 *
 * @example
 * ```tsx
 * <Badge color={BadgeColor.Error}>3</Badge>
 * ```
 */
export const Badge = ({
  variant = BadgeVariant.Standard,
  color = BadgeColor.Brand,
  background = BadgeBackground.Primary,
  children,
  className,
  ...props
}: BadgeProps) => (
  <span
    aria-hidden={variant === BadgeVariant.Dot ? true : undefined}
    {...props}
    // React's DOM types have no `part` attribute, so it is passed through a spread.
    {...{ part: 'root' }}
    className={cn('badgeRoot', className)}
    data-variant={variant}
    data-color={color}
    data-background={background}
  >
    {variant === BadgeVariant.Standard ? children : null}
  </span>
);
