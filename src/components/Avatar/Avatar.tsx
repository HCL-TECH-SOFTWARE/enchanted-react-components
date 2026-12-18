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
import { Avatar as BaseAvatar } from '@base-ui/react/avatar';
import UserIcon from '@hcl-software/enchanted-icons-react/carbon/es/user';
import { cn } from '../../utils/cn';
import { PresenceBadge, PresenceBadgeBackground, PresenceBadgeStatus } from '../PresenceBadge';
import type { PresenceBadgeBackgroundType, PresenceBadgeStatusType } from '../PresenceBadge';

/** Shape of an {@link Avatar}. Maps to the Figma `variant` property. */
export const AvatarVariant = {
  /** Circle. Use it for people. */
  Circular: 'circular',
  /** Rounded square. Use it for assets, files and content types. */
  Rounded: 'rounded',
} as const;

/** Union of the {@link AvatarVariant} values. */
export type AvatarVariantType = (typeof AvatarVariant)[keyof typeof AvatarVariant];

/**
 * Size of an {@link Avatar}. Maps to the Figma `size` property. The sizes are absolute pixel sizes
 * and do not follow the control sizes of other components.
 */
export const AvatarSize = {
  /** 16px. Has no badge. */
  Size16: '16px',
  /** 24px. */
  Size24: '24px',
  /** 32px. */
  Size32: '32px',
  /** 40px. */
  Size40: '40px',
  /** 56px. */
  Size56: '56px',
  /** 72px. */
  Size72: '72px',
  /**
   * 240 × 188px placeholder for asset thumbnails, such as in a tile card, when no preview image is
   * available. Rounded only, and has no badge.
   */
  Thumbnail: 'thumbnail',
} as const;

/** Union of the {@link AvatarSize} values. */
export type AvatarSizeType = (typeof AvatarSize)[keyof typeof AvatarSize];

/** Color of an {@link Avatar}. Maps to the Figma `color` property. */
export const AvatarColor = {
  /** Grey accent colors. The default. */
  Default: 'default',
  /** Green accent colors. */
  Green: 'green',
  /** Red accent colors. */
  Red: 'red',
  /** Teal accent colors. */
  Teal: 'teal',
  /** Orange accent colors. */
  Orange: 'orange',
  /** Blue accent colors. */
  Blue: 'blue',
  /** Yellow accent colors. */
  Yellow: 'yellow',
  /** Indigo accent colors. */
  Indigo: 'indigo',
  /** Lime accent colors. */
  Lime: 'lime',
  /** Purple accent colors. */
  Purple: 'purple',
  /** Magenta accent colors. */
  Magenta: 'magenta',
} as const;

/** Union of the {@link AvatarColor} values. */
export type AvatarColorType = (typeof AvatarColor)[keyof typeof AvatarColor];

/** Strength of the color of an {@link Avatar}. Maps to the Figma `emphasis` property. */
export const AvatarEmphasis = {
  /** Light background with a dark icon or letters. */
  Subtle: 'subtle',
  /** Solid background with a white icon or letters. */
  Bold: 'bold',
} as const;

/** Union of the {@link AvatarEmphasis} values. */
export type AvatarEmphasisType = (typeof AvatarEmphasis)[keyof typeof AvatarEmphasis];

/**
 * Props of the {@link Avatar}. Extends the Base UI `Avatar.Root` props, so `aria-*`, `style` and
 * event handlers pass through to the root element.
 */
export interface AvatarProps extends Omit<ComponentProps<typeof BaseAvatar.Root>, 'children'> {
  /**
   * Shape of the avatar: `circular` for people, `rounded` for assets.
   * @default AvatarVariant.Circular
   */
  variant?: AvatarVariantType;
  /**
   * Size of the avatar in pixels, or `thumbnail` for the 240 × 188px asset placeholder, which is
   * rounded only.
   * @default AvatarSize.Size40
   */
  size?: AvatarSizeType;
  /**
   * Color of the avatar.
   * @default AvatarColor.Default
   */
  color?: AvatarColorType;
  /**
   * `subtle` uses a light background, `bold` a solid one.
   * @default AvatarEmphasis.Subtle
   */
  emphasis?: AvatarEmphasisType;
  /**
   * Draws a 1px border around a `subtle` avatar. A `bold` avatar has no border.
   * @default true
   */
  border?: boolean;
  /**
   * URL of the image. While it loads, or when it fails, the letters or the icon show instead.
   * Omit it to show the letters or the icon only.
   */
  src?: string;
  /**
   * Text alternative of the image. Leave it empty when the avatar sits next to the name of the
   * person or asset, so a screen reader does not read it twice.
   * @default ''
   */
  alt?: string;
  /**
   * Letters shown in place of the icon, usually the initials of a name. Keep to one or two letters.
   */
  children?: ReactNode;
  /**
   * Icon shown when there are no letters. Replaces the default user icon. Pass an icon from
   * `@hcl-software/enchanted-icons-react`; it fills the icon area of the avatar size.
   */
  icon?: ReactNode;
  /**
   * Shows a {@link PresenceBadge} (set its status with `badgeStatus` and its ring with `badgeBackground`) at the bottom end of the avatar.
   * It applies to `circular` avatars of 24px to 72px and is ignored for the others. The badge is
   * decorative, so state the status in the text around the avatar too.
   * @default false
   */
  showBadge?: boolean;
  /**
   * Presence status the badge shows. It has no effect unless `showBadge` is set. It is a code-only
   * prop: the Figma avatar only toggles the badge.
   * @default PresenceBadgeStatus.Available
   */
  badgeStatus?: PresenceBadgeStatusType;
  /**
   * Ring color of the badge. Set it to the surface the avatar sits on. It has no effect unless
   * `showBadge` is set. It is a code-only prop: the Figma avatar only toggles the badge.
   * @default PresenceBadgeBackground.Canvas
   */
  badgeBackground?: PresenceBadgeBackgroundType;
}

/** Delay, in ms, before the fallback shows while an image loads. It avoids a flash (Figma guidance). */
const FALLBACK_DELAY = 600;

/**
 * Represents a person, content or a location with an image, letters or an icon. Use `circular` for
 * people and `rounded` for assets. When an image is set, the letters or the icon show while it
 * loads and if it fails.
 *
 * It builds on the Base UI `Avatar`. Restyle it with design tokens, the `style` prop, or
 * `::part(root)` on the `ThemeProvider` host.
 *
 * @example
 * ```tsx
 * <Avatar color={AvatarColor.Blue}>AB</Avatar>
 * ```
 *
 * @example
 * ```tsx
 * <Avatar src="/photo.jpg" alt="Ada Lovelace" showBadge>AL</Avatar>
 * ```
 */
export const Avatar = ({
  variant = AvatarVariant.Circular,
  size = AvatarSize.Size40,
  color = AvatarColor.Default,
  emphasis = AvatarEmphasis.Subtle,
  border = true,
  src,
  alt = '',
  children,
  icon,
  showBadge = false,
  badgeStatus = PresenceBadgeStatus.Available,
  badgeBackground = PresenceBadgeBackground.Canvas,
  className,
  ...props
}: AvatarProps) => {
  const hasLetters = children !== undefined && children !== null && children !== '';
  // The thumbnail is always rounded, and only circular avatars of 24px to 72px carry a badge.
  const rounded = variant === AvatarVariant.Rounded || size === AvatarSize.Thumbnail;
  const badgeShown =
    showBadge && !rounded && size !== AvatarSize.Size16;

  return (
    <BaseAvatar.Root
      {...props}
      // React's DOM types have no `part` attribute, so it is passed through a spread.
      {...{ part: 'root' }}
      // Base UI accepts a function for `className`, so the class is merged into either form.
      className={
        typeof className === 'function'
          ? (state) => cn('avatarRoot', className(state))
          : cn('avatarRoot', className)
      }
      data-variant={rounded ? AvatarVariant.Rounded : AvatarVariant.Circular}
      data-size={size}
      data-color={color}
      data-emphasis={emphasis}
      data-border={border && emphasis === AvatarEmphasis.Subtle ? '' : undefined}
    >
      <span className="avatarSurface">
        {src && <BaseAvatar.Image className="avatarImage" src={src} alt={alt} />}
        <BaseAvatar.Fallback className="avatarFallback" delay={src ? FALLBACK_DELAY : undefined}>
          {hasLetters ? (
            <span className="avatarLetters">{children}</span>
          ) : (
            <span className="avatarIcon" aria-hidden="true">
              {icon ?? <UserIcon />}
            </span>
          )}
        </BaseAvatar.Fallback>
      </span>
      {badgeShown && <PresenceBadge className="avatarBadge" status={badgeStatus} background={badgeBackground} />}
    </BaseAvatar.Root>
  );
};
