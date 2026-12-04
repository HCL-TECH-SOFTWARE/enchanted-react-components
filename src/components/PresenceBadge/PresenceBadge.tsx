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

import CheckmarkIcon from '@hcl-software/enchanted-icons-react/carbon/es/checkmark';
import CloseIcon from '@hcl-software/enchanted-icons-react/carbon/es/close';
import SubtractIcon from '@hcl-software/enchanted-icons-react/carbon/es/subtract';
import TimeIcon from '@hcl-software/enchanted-icons-react/carbon/es/time';
import { cn } from '../../utils/cn';
import { BadgeBackground } from '../Badge';
import type { BadgeBackgroundType, BadgeProps } from '../Badge';

/** Availability a {@link PresenceBadge} shows. Maps to the Figma `status` property. */
export const PresenceBadgeStatus = {
  /** Green, with a check mark. */
  Available: 'available',
  /** Red, with no symbol yet (under review in Figma). */
  InMeeting: 'inMeeting',
  /** Red, with a minus. */
  DoNotDisturb: 'doNotDisturb',
  /** Grey, with a cross. */
  AppearOffline: 'appearOffline',
  /** Orange, with a clock hand. */
  Away: 'away',
} as const;

/** Union of the {@link PresenceBadgeStatus} values. */
export type PresenceBadgeStatusType = (typeof PresenceBadgeStatus)[keyof typeof PresenceBadgeStatus];

/**
 * Surface the {@link PresenceBadge} sits on, used for its ring. It is the {@link BadgeBackground} of
 * the Badge, as the Figma `background` property has the same values.
 */
export const PresenceBadgeBackground = BadgeBackground;

/** Union of the {@link PresenceBadgeBackground} values. */
export type PresenceBadgeBackgroundType = BadgeBackgroundType;

/**
 * Props of the {@link PresenceBadge}. Extends the props of the {@link Badge} (a `span`) without its
 * `variant`, `color` and `children`, because the status sets the fill and the symbol.
 */
export interface PresenceBadgeProps extends Omit<BadgeProps, 'variant' | 'color' | 'children' | 'background'> {
  /**
   * Availability to show. Each status has its own color and symbol.
   * @default PresenceBadgeStatus.Available
   */
  status?: PresenceBadgeStatusType;
  /**
   * Color of the 2px ring around the badge. Set it to the surface the avatar sits on. Use `none`
   * for no ring.
   * @default PresenceBadgeBackground.Canvas
   */
  background?: PresenceBadgeBackgroundType;
}

const statusIcons = {
  [PresenceBadgeStatus.Available]: CheckmarkIcon,
  [PresenceBadgeStatus.DoNotDisturb]: SubtractIcon,
  [PresenceBadgeStatus.AppearOffline]: CloseIcon,
  [PresenceBadgeStatus.Away]: TimeIcon,
} as const;

/**
 * Shows a person's availability on a circular avatar. It renders a decorative `span` that does not
 * position itself: place it at the bottom end of the avatar with `position: absolute`. Its size
 * follows the avatar and is set with the `--presence-badge-size` custom property (12px by default).
 *
 * The badge is hidden from assistive technology, so put the status in the accessible name of the
 * avatar, for example `aria-label="Jane Doe, Do not disturb"`, or in visible text next to it.
 *
 * @example
 * ```tsx
 * <PresenceBadge status={PresenceBadgeStatus.Away} />
 * ```
 */
export const PresenceBadge = ({
  status = PresenceBadgeStatus.Available,
  background = PresenceBadgeBackground.Canvas,
  className,
  ...props
}: PresenceBadgeProps) => {
  // `inMeeting` has no symbol in the design yet.
  const Icon = status === PresenceBadgeStatus.InMeeting ? null : statusIcons[status];

  return (
    <span
      aria-hidden="true"
      {...props}
      // React's DOM types have no `part` attribute, so it is passed through a spread.
      {...{ part: 'root' }}
      className={cn('presenceBadgeRoot', className)}
      data-status={status}
      data-background={background}
    >
      {Icon ? <Icon className="presenceBadgeIcon" /> : null}
    </span>
  );
};
