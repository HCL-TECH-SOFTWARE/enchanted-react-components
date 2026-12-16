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
import { Avatar, AvatarSize, AvatarVariant } from '../Avatar';
import type { AvatarProps } from '../Avatar';
import { Button, ButtonColor, ButtonVariant } from '../Button';
import type { ButtonProps } from '../Button';
import { Menu, MenuItem } from '../Menu';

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

/** A person listed in the overflow menu of an {@link AvatarGroup}. */
export interface AvatarGroupPerson {
  /** Name shown in the menu row. Also the source of the initials when `avatar` is not set. */
  name: string;
  /**
   * Avatar of the row, usually an {@link Avatar}. When omitted, an {@link Avatar} with the initials
   * of `name` shows.
   */
  avatar?: ReactNode;
  /** Called when the row is chosen, for example to open the profile of the person. */
  onSelect?: () => void;
}

/** First letters of the first and last word of a name, in upper case. */
const getInitials = (name: string): string => {
  const words = name.trim().split(/\s+/).filter(Boolean);
  const first = words[0]?.charAt(0) ?? '';
  const last = words.length > 1 ? words[words.length - 1]?.charAt(0) ?? '' : '';
  return (first + last).toUpperCase();
};

/**
 * Avatar of a menu row: circular, as for people, and without a border like the avatars in the group
 * unless the given {@link Avatar} sets `border` itself.
 */
const renderPersonAvatar = (person: AvatarGroupPerson): ReactNode => {
  const { avatar } = person;
  if (isValidElement<AvatarProps>(avatar) && avatar.type === Avatar) {
    return cloneElement(avatar, {
      size: AvatarSize.Size24,
      variant: avatar.props.variant ?? AvatarVariant.Circular,
      border: avatar.props.border ?? false,
    });
  }
  return (
    avatar ?? (
      <Avatar size={AvatarSize.Size24} variant={AvatarVariant.Circular} border={false}>
        {getInitials(person.name)}
      </Avatar>
    )
  );
};

/**
 * Props of the {@link AvatarGroup}. Extends the props of a `div` (Base UI has no avatar group
 * primitive), which are passed through to the root element.
 */
export interface AvatarGroupProps extends Omit<ComponentProps<'div'>, 'children'> {
  /**
   * Size of every avatar in the group and of the overflow count. It overrides the `size` of each
   * {@link Avatar} child.
   * @default AvatarGroupSize.Size32
   */
  size?: AvatarGroupSizeType;
  /**
   * Surface the group sits on. Set it to the background behind the group so the ring around each
   * avatar matches it; use `none` for no ring.
   * @default AvatarGroupSurface.Canvas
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
   * The people the group does not show. When it has items, the overflow button opens a
   * {@link Menu} with one row per person, showing their avatar and name. It is a code-only prop
   * with no Figma property, and `renderOverflow` takes precedence over it.
   */
  overflowPeople?: AvatarGroupPerson[];
  /**
   * Called when the overflow button is clicked. It is a code-only prop with no Figma property. To
   * open a {@link Menu} or {@link Popover}, use `overflowPeople` or `renderOverflow` instead.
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
 * interactive part. Pass `overflowPeople` to open a menu of the remaining people from it. Restyle it with design tokens, the `style` prop, or `::part(root)` on the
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
 *   overflowPeople={[{ name: 'Dennis Ritchie' }, { name: 'Barbara Liskov' }]}
 * >
 *   {avatars}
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
  size = AvatarGroupSize.Size32,
  surface = AvatarGroupSurface.Canvas,
  children,
  showOverflow = true,
  overflowLabel = '+99',
  overflowAriaLabel,
  overflowPeople,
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
                  cloneElement(child, {
                    size,
                    border: child.props.border ?? false,
                  })
                : child}
            </span>
          ))}
        </div>
      )}
      {showOverflow &&
        (renderOverflow ? (
          renderOverflow(overflowButton)
        ) : overflowPeople && overflowPeople.length > 0 ? (
          <Menu trigger={overflowButton}>
            {overflowPeople.map((person) => (
              <MenuItem
                key={person.name}
                showAvatar
                className="avatarGroupMenuItem"
                avatar={renderPersonAvatar(person)}
                onClick={person.onSelect}
              >
                {person.name}
              </MenuItem>
            ))}
          </Menu>
        ) : (
          overflowButton
        ))}
    </div>
  );
};
