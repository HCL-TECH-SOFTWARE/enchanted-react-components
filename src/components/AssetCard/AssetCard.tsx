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
import type { ComponentProps, ReactElement, ReactNode } from 'react';
import LockedIcon from '@hcl-software/enchanted-icons-react/carbon/es/locked';
import OverflowMenuHorizontalIcon from '@hcl-software/enchanted-icons-react/carbon/es/overflow-menu--horizontal';
import StarIcon from '@hcl-software/enchanted-icons-react/carbon/es/star';
import StarFilledIcon from '@hcl-software/enchanted-icons-react/carbon/es/star--filled';
import TimeIcon from '@hcl-software/enchanted-icons-react/carbon/es/time';
import { cn } from '../../utils/cn';
import { Button, ButtonColor, ButtonSize, ButtonVariant } from '../Button';
import { Checkbox } from '../Checkbox';
import { Menu } from '../Menu';
import type { MenuProps } from '../Menu';
import { ToggleButton, ToggleButtonSize, ToggleButtonVariant } from '../ToggleButton';

/** Surface of an {@link AssetCard}. Maps to the Figma `variant` property. */
export const AssetCardVariant = {
  /** Tinted container. Use it on `background/primary` surfaces. */
  Filled: 'filled',
  /** `background/primary` container with a border. Use it on `background/canvas`. */
  Outlined: 'outlined',
  /** No container: only the content shows. */
  Quiet: 'quiet',
} as const;

/** Union of the {@link AssetCardVariant} values. */
export type AssetCardVariantType = (typeof AssetCardVariant)[keyof typeof AssetCardVariant];

/** Where the title row sits relative to the preview. Maps to the Figma `titlePosition` property. */
export const AssetCardTitlePosition = {
  /** The checkbox, title, description and actions sit above the preview. */
  Top: 'top',
  /** The preview comes first and the title row sits below it. */
  Bottom: 'bottom',
} as const;

/** Union of the {@link AssetCardTitlePosition} values. */
export type AssetCardTitlePositionType = (typeof AssetCardTitlePosition)[keyof typeof AssetCardTitlePosition];

/**
 * Props of {@link AssetCard}. The root is a `div`, so pass `role="gridcell"` (or render the card inside
 * an `li`) as the surrounding list or grid needs.
 */
export interface AssetCardProps extends Omit<ComponentProps<'div'>, 'title'> {
  /**
   * Surface of the card: `filled`, `outlined` or `quiet`.
   * @default AssetCardVariant.Filled
   */
  variant?: AssetCardVariantType;
  /**
   * Whether the title row sits above (`top`) or below (`bottom`) the preview. The DOM order stays the
   * same, so keyboard and screen reader order do not change.
   * @default AssetCardTitlePosition.Top
   */
  titlePosition?: AssetCardTitlePositionType;
  /** Name of the asset, shown as the title. Figma `title`. It is also used in the accessible names of the controls. */
  title: string;
  /**
   * Description under the title, such as the file type and date. Omit it to hide it. Figma
   * `description` and `showDescription`: show it on all cards of a grid or on none.
   */
  description?: string;
  /**
   * Link target of the title. When set, the title is a link whose hit area covers the whole card.
   * Use it, or `onOpen`, to let users open the asset. Ignored while the card is disabled.
   */
  href?: string;
  /**
   * Called when the title is activated and `href` is not set. The title is then a button whose hit
   * area covers the whole card. Ignored while the card is disabled.
   */
  onOpen?: () => void;
  /**
   * Preview of the asset, usually an `Avatar` with `size="thumbnail"` that shows an image or the
   * content-type icon. Omit it for a compact card, for example for folders. Figma `preview` and
   * `showPreview`. It stretches to fill the preview area.
   */
  preview?: ReactNode;
  /**
   * Whether the card is selected. Makes the card controlled. Figma `selected`. Maps to
   * `data-selected` and checks the checkbox; the tint alone is not enough, so keep the checkbox visible.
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
   * Whether the card is disabled. Figma `disabled`. It dims the card and disables the checkbox,
   * favorite toggle, menu button and title.
   * @default false
   */
  disabled?: boolean;
  /**
   * Shows the selection checkbox. Figma `showCheckbox`.
   * @default true
   */
  showCheckbox?: boolean;
  /**
   * Shows the favorite toggle. Figma `showFavoriteToggle`.
   * @default true
   */
  showFavoriteToggle?: boolean;
  /** Whether the asset is a favorite. Makes the toggle controlled. */
  favorite?: boolean;
  /**
   * Initial favorite state of an uncontrolled toggle.
   * @default false
   */
  defaultFavorite?: boolean;
  /** Called with the new favorite state when the user presses the toggle. */
  onFavoriteChange?: (favorite: boolean) => void;
  /**
   * Items of the actions menu, for example `ListItem` rows. When set, a menu button shows in the
   * header. Figma `menuButton` and `showMenuButton`.
   */
  menuItems?: ReactNode;
  /** Props passed to the actions {@link Menu}, such as `onOpenChange` or `align`. */
  menuProps?: Omit<MenuProps, 'trigger' | 'children'>;
  /**
   * Name of the person who locked the asset. When set, a lock notice shows on the preview. Figma
   * `username` and `showLockNotice`.
   */
  lockedBy?: string;
  /** Time shown in a notice on the preview, such as a video duration. Figma `time` and `showTime`. */
  time?: string;
  /** Icon before the time. Defaults to a clock. Figma `timeIcon`. It is decorative. */
  timeIcon?: ReactNode;
}

/** Roles on which `aria-selected` is valid. */
const SELECTABLE_ROLES = new Set(['gridcell', 'option', 'row', 'tab', 'treeitem', 'columnheader', 'rowheader']);

/** Uncontrolled-or-controlled state for one value. */
const useControllableState = <T,>(value: T | undefined, defaultValue: T): [T, (next: T) => void] => {
  const [inner, setInner] = useState<T>(defaultValue);
  const controlled = value !== undefined;
  return [controlled ? value : inner, setInner];
};

/**
 * A card that shows an asset or folder in a grid: preview, title, description and actions. Use a table
 * for the list view of the same items.
 *
 * The title is the one interactive element that opens the asset (`href` or `onOpen`); its hit area
 * stretches over the card while the checkbox, favorite toggle and menu button stay above it, so no
 * interactive control is nested in another.
 *
 * @example
 * ```tsx
 * <AssetCard title="Quarterly report" description="Updated 2 hours ago" href="/assets/42" />
 * ```
 */
export const AssetCard = ({
  variant = AssetCardVariant.Filled,
  titlePosition = AssetCardTitlePosition.Top,
  title,
  description,
  href,
  onOpen,
  preview,
  selected,
  defaultSelected = false,
  onSelectedChange,
  disabled = false,
  showCheckbox = true,
  showFavoriteToggle = true,
  favorite,
  defaultFavorite = false,
  onFavoriteChange,
  menuItems,
  menuProps,
  lockedBy,
  time,
  timeIcon,
  className,
  role,
  ...props
}: AssetCardProps) => {
  const [isSelected, setSelected] = useControllableState(selected, defaultSelected);
  const [isFavorite, setFavorite] = useControllableState(favorite, defaultFavorite);

  const hasPreview = preview !== undefined && preview !== null && preview !== false;
  const hasMenu = menuItems !== undefined && menuItems !== null && menuItems !== false;
  const hasLockNotice = hasPreview && Boolean(lockedBy);
  const hasTimeNotice = hasPreview && Boolean(time);

  const titleProps = {
    className: 'assetCardTitleAction',
    title,
  };
  let titleElement: ReactElement;
  if (href && !disabled) {
    titleElement = (
      <a {...titleProps} href={href}>
        {title}
      </a>
    );
  } else if (onOpen && !disabled) {
    titleElement = (
      <button {...titleProps} type="button" onClick={onOpen}>
        {title}
      </button>
    );
  } else {
    titleElement = <span {...titleProps}>{title}</span>;
  }

  const menuTrigger = (
    <Button
      variant={ButtonVariant.Text}
      color={ButtonColor.Neutral}
      size={ButtonSize.Small}
      iconButton
      icon={<OverflowMenuHorizontalIcon aria-hidden />}
      disabled={disabled}
      aria-label={`More actions for ${title}`}
    />
  );

  return (
    <div
      {...props}
      // React's DOM types have no `part` attribute, so it is passed through a spread.
      {...{ part: 'root' }}
      role={role}
      aria-selected={role && SELECTABLE_ROLES.has(role) ? isSelected : undefined}
      aria-disabled={role && SELECTABLE_ROLES.has(role) && disabled ? true : undefined}
      className={cn('assetCardRoot', className)}
      data-variant={variant}
      data-title-position={titlePosition}
      data-selected={isSelected ? '' : undefined}
      data-disabled={disabled ? '' : undefined}
      data-has-preview={hasPreview ? '' : undefined}
    >
      <div className="assetCardHeader">
        {showCheckbox && (
          <Checkbox
            className="assetCardCheckbox"
            disablePadding
            checked={isSelected}
            onCheckedChange={(checked) => {
              setSelected(checked);
              onSelectedChange?.(checked);
            }}
            disabled={disabled}
            aria-label={`Select ${title}`}
          />
        )}
        <div className="assetCardText">
          <p className="assetCardTitle">{titleElement}</p>
          {description && <p className="assetCardDescription">{description}</p>}
        </div>
        {(showFavoriteToggle || hasMenu) && (
          <div className="assetCardActions">
            {showFavoriteToggle && (
              <ToggleButton
                variant={ToggleButtonVariant.Text}
                size={ToggleButtonSize.Small}
                icon={<StarIcon aria-hidden />}
                pressedIcon={<StarFilledIcon aria-hidden />}
                pressed={isFavorite}
                disabled={disabled}
                aria-label={`Favorite ${title}`}
                onPressedChange={(pressed) => {
                  setFavorite(pressed);
                  onFavoriteChange?.(pressed);
                }}
              />
            )}
            {hasMenu && (
              <Menu {...menuProps} trigger={menuTrigger}>
                {menuItems}
              </Menu>
            )}
          </div>
        )}
      </div>
      {hasPreview && (
        <div className="assetCardPreviewWrapper">
          <div className="assetCardPreviewArea">
            <div className="assetCardPreview">{preview}</div>
            {hasLockNotice && (
              <div className="assetCardNotice assetCardLockNotice">
                <span className="assetCardNoticeIcon" aria-hidden="true">
                  <LockedIcon />
                </span>
                <span className="assetCardNoticeText">{lockedBy}</span>
              </div>
            )}
            {hasTimeNotice && (
              <div className="assetCardNotice assetCardTimeNotice">
                <span className="assetCardNoticeIcon" aria-hidden="true">
                  {timeIcon ?? <TimeIcon />}
                </span>
                <span className="assetCardNoticeText">{time}</span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
