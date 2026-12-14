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

import { Children, cloneElement, isValidElement } from 'react';
import type { ComponentProps, ReactElement, ReactNode } from 'react';
import { cn } from '../../utils/cn';
import { Avatar } from '../Avatar';
import type { AvatarProps } from '../Avatar';
import { Button, ButtonColor, ButtonVariant } from '../Button';
import type { ButtonProps } from '../Button';

/**
 * Size of the avatars in an {@link AvatarGroup}. Maps to the Figma `size` property. The values match
 * the {@link AvatarSize} values of the same name.
 */
export const AvatarGroupSize = {
  /** 24px avatars. */
  Size24: '24px',
  /** 32px avatars. */
  Size32: '32px',
  /** 40px avatars. */
  Size40: '40px',
} as const;

/** Union of the {@link AvatarGroupSize} values. */
export type AvatarGroupSizeType = (typeof AvatarGroupSize)[keyof typeof AvatarGroupSize];

/**
 * Surface an {@link AvatarGroup} sits on. Maps to the Figma `surface` property. It colors the 2px
 * ring around each avatar so the avatars look cut out of each other, and it switches the overflow
 * count to inverse colors on the inverse surfaces. The values match {@link BadgeBackground}.
 */
export const AvatarGroupSurface = {
  /** Ring matches the primary background. */
  Primary: 'primary',
  /** Ring matches the canvas background. */
  Canvas: 'canvas',
  /** Ring matches the secondary background. */
  Secondary: 'secondary',
  /** Ring matches the tertiary background. */
  Tertiary: 'tertiary',
  /** Ring matches the inverse primary background, and the overflow count uses inverse colors. */
  PrimaryInverse: 'primaryInverse',
  /** Ring matches the inverse canvas background, and the overflow count uses inverse colors. */
  CanvasInverse: 'canvasInverse',
  /** No ring. */
  None: 'none',
} as const;

/** Union of the {@link AvatarGroupSurface} values. */
export type AvatarGroupSurfaceType = (typeof AvatarGroupSurface)[keyof typeof AvatarGroupSurface];

/**
 * Props of the {@link AvatarGroup}. Extends the props of a `div` (Base UI has no avatar group
 * primitive), which are passed through to the root element.
 */
export interface AvatarGroupProps extends Omit<ComponentProps<'div'>, 'children'> {
  /**
   * Size of every avatar in the group and of the overflow count. It overrides the `size` of each
   * {@link Avatar} child.
   * @default AvatarGroupSize.Size24
   */
  size?: AvatarGroupSizeType;
  /**
   * Surface the group sits on. Set it to the background behind the group so the ring around each
   * avatar matches it; use `none` for no ring.
   * @default AvatarGroupSurface.Primary
   */
  surface?: AvatarGroupSurfaceType;
  /**
   * The avatars, in order: the first one is drawn on top. Pass {@link Avatar} elements; each one
   * takes the group `size` and has no border unless it sets `border` itself, as in Figma. Maps to
   * the Figma `avatars` slot.
   */
  children?: ReactNode;
  /**
   * Shows the overflow count after the avatars, a button for the people the group does not show.
   * @default true
   */
  showOverflow?: boolean;
  /**
   * Text of the overflow count, such as `+5`. Keep it short.
   * @default '+99'
   */
  overflowLabel?: string;
  /**
   * Accessible name of the overflow button, such as `Show 5 more people`. Set it whenever the
   * overflow count is shown: without it, a screen reader reads only the count. It is a code-only
   * prop with no Figma property.
   */
  overflowAriaLabel?: string;
  /**
   * Called when the overflow button is clicked. It is a code-only prop with no Figma property. To
   * open a {@link Menu} or {@link Popover}, use `renderOverflow` instead.
   */
  onOverflowClick?: ButtonProps['onClick'];
  /**
   * Wraps the overflow button, for example to make it the `trigger` of a {@link Menu} or
   * {@link Popover} that lists the remaining people. It receives the button element and returns
   * what to render in its place. It is a code-only prop with no Figma property.
   */
  renderOverflow?: (overflowButton: ReactElement<ButtonProps>) => ReactNode;
}

/** Surfaces whose overflow count uses the inverse colors of the {@link Button}. */
const INVERSE_SURFACES: readonly AvatarGroupSurfaceType[] = [
  AvatarGroupSurface.PrimaryInverse,
  AvatarGroupSurface.CanvasInverse,
];

/**
 * Shows a stack of overlapping avatars, such as the people who work on a document, with an
 * optional overflow count for the rest. Use a single {@link Avatar} for one person.
 *
 * It renders a `div` (Base UI has no avatar group primitive) and builds on the library
 * {@link Avatar} and {@link Button}: the overflow count is a neutral contained `Button` and the only
 * interactive part. Restyle it with design tokens, the `style` prop, or `::part(root)` on the
 * `ThemeProvider` host.
 *
 * @example
 * ```tsx
 * <AvatarGroup size={AvatarGroupSize.Size32} overflowLabel="+3" overflowAriaLabel="Show 3 more people">
 *   <Avatar>AB</Avatar>
 *   <Avatar color={AvatarColor.Blue}>CD</Avatar>
 * </AvatarGroup>
 * ```
 *
 * @example
 * ```tsx
 * <AvatarGroup
 *   overflowLabel="+2"
 *   overflowAriaLabel="Show 2 more people"
 *   renderOverflow={(button) => <Menu trigger={button}>{remaining}</Menu>}
 * >
 *   {avatars}
 * </AvatarGroup>
 * ```
 */
export const AvatarGroup = ({
  size = AvatarGroupSize.Size24,
  surface = AvatarGroupSurface.Primary,
  children,
  showOverflow = true,
  overflowLabel = '+99',
  overflowAriaLabel,
  onOverflowClick,
  renderOverflow,
  className,
  ...props
}: AvatarGroupProps) => {
  const avatars = Children.toArray(children);

  const overflowButton = (
    <Button
      className="avatarGroupOverflow"
      variant={ButtonVariant.Contained}
      color={ButtonColor.Neutral}
      inverse={INVERSE_SURFACES.includes(surface)}
      aria-label={overflowAriaLabel}
      onClick={onOverflowClick}
    >
      {overflowLabel}
    </Button>
  );

  return (
    <div
      {...props}
      // React's DOM types have no `part` attribute, so it is passed through a spread.
      {...{ part: 'root' }}
      className={cn('avatarGroupRoot', className)}
      data-size={size}
      data-surface={surface}
    >
      {avatars.length > 0 && (
        <div className="avatarGroupAvatars">
          {avatars.map((child, index) => (
            <span
              // `Children.toArray` gives every element a key; text children fall back to the index.
              key={isValidElement(child) ? child.key : index}
              className="avatarGroupItem"
              // Figma stacks the first avatar on top, which is the reverse of the paint order.
              style={{ zIndex: avatars.length - index }}
            >
              {isValidElement<AvatarProps>(child) && child.type === Avatar
                ? // The Figma group sets `border=False` on its avatars; an explicit `border` still wins.
                  cloneElement(child, { size, border: child.props.border ?? false })
                : child}
            </span>
          ))}
        </div>
      )}
      {showOverflow && (renderOverflow ? renderOverflow(overflowButton) : overflowButton)}
    </div>
  );
};
