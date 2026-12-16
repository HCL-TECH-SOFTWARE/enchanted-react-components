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

import { useId, useState } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import { cn } from '../../utils/cn';
import { Avatar, AvatarSize, AvatarVariant } from '../Avatar';
import type { AvatarProps, AvatarSizeType } from '../Avatar';
import { Checkbox } from '../Checkbox';
import { Radio } from '../Radio';

/** Padding, gaps, avatar and type scale of a {@link Card}. Maps to the Figma `size` property. */
export const CardSize = {
  /** 12px padding, `heading/sm` title, `body/sm` description and a 32px avatar. Use for dense grids. */
  Small: 'sm',
  /** 16px padding, `heading/sm` title, `body/md` description and a 40px avatar. */
  Medium: 'md',
  /** 24px padding, `heading/md` title, `body/md` description and a 56px avatar. Use for prominent cards. */
  Large: 'lg',
} as const;

/** Union of the {@link CardSize} values. */
export type CardSizeType = (typeof CardSize)[keyof typeof CardSize];

/** Avatar size for each card size, as the Figma `size` variants set it. */
const AVATAR_SIZE: Record<CardSizeType, AvatarSizeType> = {
  [CardSize.Small]: AvatarSize.Size32,
  [CardSize.Medium]: AvatarSize.Size40,
  [CardSize.Large]: AvatarSize.Size56,
};

/**
 * Props of the {@link Card}. Extends the native `div` props, which are passed through (Base UI has no
 * card primitive). Hover, focus and active looks are CSS states and have no prop.
 */
export interface CardProps extends Omit<ComponentProps<'div'>, 'title'> {
  /**
   * Padding, gaps, avatar and type scale. Switching it updates all of them together.
   * @default CardSize.Small
   */
  size?: CardSizeType;
  /**
   * Title in the header. Figma `title`. It is also the accessible name of the selection checkbox or
   * radio, so set it whenever `showCheckbox` or `showRadio` is on.
   */
  title?: string;
  /** Text under the title. Omit it to hide it. Figma `description` and `showDescription`. */
  description?: string;
  /**
   * Icon before the title, shown at 16×16px. Omit it to hide it. It is decorative, so pass it with
   * `aria-hidden`. Figma `icon` and `showIcon`.
   */
  icon?: ReactNode;
  /**
   * Props of the {@link Avatar} shown at the start of the header, such as `children` (initials), `src`
   * or `color`. Omit it to hide the avatar. The card sets the avatar `size` from its own `size`, and
   * the avatar is rounded unless `variant` says otherwise. Figma `showAvatar`.
   */
  avatar?: Omit<AvatarProps, 'size'>;
  /**
   * Shows the header row (selection control, avatar, icon, title, description and header actions).
   * Figma `showHeader`.
   * @default true
   */
  showHeader?: boolean;
  /**
   * Shows a checkbox that selects the card. Use it when several cards can be selected. It is checked
   * while the card is selected, and its hit area covers the card. Figma `showCheckbox`.
   * @default false
   */
  showCheckbox?: boolean;
  /**
   * Shows a radio that selects the card. Use it when exactly one of several cards can be selected:
   * render the cards inside a `RadioGroup`, give each a `value`, and the group's value decides which
   * radio is checked and which card looks selected. Its hit area covers the card. Figma `showRadio`.
   * @default false
   */
  showRadio?: boolean;
  /**
   * Value of the radio inside its `RadioGroup`. Not a Figma property; the radio needs it to be
   * selectable. Defaults to an id generated per card.
   */
  value?: string;
  /**
   * Actions at the end of the header, usually medium text icon buttons with an `aria-label`. Omit it
   * to hide them. They stay above the card's selection hit area. Figma `headerActions` and
   * `showHeaderActions`.
   */
  headerActions?: ReactNode;
  /**
   * Body of the card. Omit it to hide the content area. Interactive elements in it (links, buttons,
   * inputs) stay above the card's selection hit area. Figma `content` and `showContent`.
   */
  children?: ReactNode;
  /**
   * Actions at the end of the footer, usually an outlined secondary and a contained primary
   * {@link Button}. Omit it to hide the footer. They stay above the card's selection hit area. Figma
   * `footerActions`, `showFooter` and `showFooterActions`.
   */
  footerActions?: ReactNode;
  /**
   * Whether the card is selected. Makes the selection controlled. Figma `selected`. It sets
   * `data-selected`, adds the 2px selected border and tint, and checks the checkbox; the outline alone
   * is not enough, so show the checkbox or radio too. A radio card takes its checked state from its
   * `RadioGroup` instead, and looks selected while its radio is checked.
   */
  selected?: boolean;
  /**
   * Initial selection of an uncontrolled card.
   * @default false
   */
  defaultSelected?: boolean;
  /** Called with the new selection when the user toggles the checkbox. */
  onSelectedChange?: (selected: boolean) => void;
  /**
   * Whether the card is disabled. Figma `disabled`. It dims the card and disables the checkbox or
   * radio. It does not disable the actions you pass in `headerActions`, `footerActions` or `children`:
   * set `disabled` on them too.
   * @default false
   */
  disabled?: boolean;
}

/** Uncontrolled-or-controlled state for one value. */
const useControllableState = <T,>(value: T | undefined, defaultValue: T): [T, (next: T) => void] => {
  const [inner, setInner] = useState<T>(defaultValue);
  const controlled = value !== undefined;
  return [controlled ? value : inner, setInner];
};

/** Whether a slot was given something to render. */
const hasContent = (node: ReactNode): boolean => node !== undefined && node !== null && node !== false;

/**
 * Groups content and actions about one subject on a single surface: a header with an optional
 * selection control, avatar, icon, title, description and header actions, a content area, and a
 * footer with actions. For an asset or folder in a grid, use AssetCard; for supplementary content
 * next to the main view, use Panel.
 *
 * It is a custom component rendered as a `div` (Base UI has no card primitive), composed from the
 * library's {@link Checkbox}, {@link Radio} and {@link Avatar}; other props are passed to the `div`.
 * The card is interactive as a whole only while it shows a checkbox or radio: then a click anywhere
 * on it toggles the selection, and it gets the hover, active and focus looks. Restyle it with tokens,
 * the `className` or `style` props, or `::part(root)` on the `ThemeProvider` host.
 *
 * @example
 * ```tsx
 * <Card
 *   title="Weekly report"
 *   description="Updated 2 hours ago"
 *   headerActions={<Button variant="text" color="neutral" iconButton icon={<DownloadIcon />} aria-label="Download" />}
 *   footerActions={<Button>Open</Button>}
 * >
 *   Revenue grew 4% week over week.
 * </Card>
 * ```
 */
export const Card = ({
  size = CardSize.Small,
  title,
  description,
  icon,
  avatar,
  showHeader = true,
  showCheckbox = false,
  showRadio = false,
  value,
  headerActions,
  children,
  footerActions,
  selected,
  defaultSelected = false,
  onSelectedChange,
  disabled = false,
  className,
  ...props
}: CardProps) => {
  const id = useId();
  const titleId = `${id}-title`;
  const [isSelected, setSelected] = useControllableState(selected, defaultSelected);

  const hasTitle = Boolean(title);
  // The title is the accessible name of the selection control, so the control points at it.
  const selectionLabelledBy = hasTitle ? titleId : undefined;
  const hasCheckbox = showHeader && showCheckbox;
  // Figma treats the checkbox and the radio as alternatives; the checkbox wins if both are on.
  const hasRadio = showHeader && showRadio && !showCheckbox;
  const interactive = (hasCheckbox || hasRadio) && !disabled;
  const hasHeaderActions = hasContent(headerActions);
  const hasBody = hasContent(children);
  const hasFooter = hasContent(footerActions);

  return (
    <div
      {...props}
      // React's DOM types have no `part` attribute, so it is passed through a spread.
      {...{ part: 'root' }}
      className={cn('cardRoot', className)}
      data-size={size}
      data-selected={isSelected ? '' : undefined}
      data-disabled={disabled ? '' : undefined}
      data-interactive={interactive ? '' : undefined}
    >
      {showHeader && (
        <div className="cardHeader">
          {hasCheckbox && (
            <div className="cardSelection">
              <Checkbox
                checked={isSelected}
                onCheckedChange={(checked) => {
                  setSelected(checked);
                  onSelectedChange?.(checked);
                }}
                disabled={disabled}
                aria-labelledby={selectionLabelledBy}
              />
            </div>
          )}
          {hasRadio && (
            <div className="cardSelection">
              <Radio value={value ?? id} disabled={disabled} aria-labelledby={selectionLabelledBy} />
            </div>
          )}
          {avatar && (
            <div className="cardAvatar">
              <Avatar variant={AvatarVariant.Rounded} {...avatar} size={AVATAR_SIZE[size]} />
            </div>
          )}
          <div className="cardText">
            <div className="cardLabel">
              {hasContent(icon) && <span className="cardIcon">{icon}</span>}
              <p id={titleId} className="cardTitle">
                {title}
              </p>
            </div>
            {description && <p className="cardDescription">{description}</p>}
          </div>
          {hasHeaderActions && <div className="cardHeaderActions">{headerActions}</div>}
        </div>
      )}
      {hasBody && <div className="cardContent">{children}</div>}
      {hasFooter && (
        <div className="cardFooter">
          <div className="cardFooterActions">{footerActions}</div>
        </div>
      )}
    </div>
  );
};
