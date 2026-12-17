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

import type { ReactNode } from 'react';
import { useRender } from '@base-ui/react/use-render';
import CaretRightIcon from '@hcl-software/enchanted-icons-react/carbon/es/caret--right';
import CheckmarkIcon from '@hcl-software/enchanted-icons-react/carbon/es/checkmark';
import DraggableIcon from '@hcl-software/enchanted-icons-react/carbon/es/draggable';
import UserIcon from '@hcl-software/enchanted-icons-react/carbon/es/user';
import { cn } from '../../utils/cn';
import { Checkbox } from '../Checkbox';

/** Height of a {@link ListItem}. Maps to the Figma `size` property. */
export const ListItemSize = {
  /** 36px row with 14px text. The default. */
  Medium: 'medium',
  /** 30px row with 12px text, for dense lists. */
  Small: 'small',
} as const;

/** Union of the {@link ListItemSize} values. */
export type ListItemSizeType = (typeof ListItemSize)[keyof typeof ListItemSize];

/**
 * The Figma properties of a {@link ListItem}. They are also the content props of `MenuItem` and
 * `SelectItem`, where the label is `children` and the Base UI `label` prop keeps its own meaning.
 * The Figma `state` property (default, hover, focus, active) has no prop: it is CSS, driven by
 * `data-highlighted`, `:active` and `:focus-visible`.
 */
export interface ListItemOwnProps {
  /**
   * Height and text size of the row.
   * @default ListItemSize.Medium
   */
  size?: ListItemSizeType;
  /** Text of the row. Figma `label`. */
  label?: ReactNode;
  /**
   * Dims the row and removes it from interaction. In a popup, also pass it to the Base UI item,
   * which `MenuItem` and `SelectItem` do for you.
   * @default false
   */
  disabled?: boolean;
  /**
   * Shows the checkmark column; the checkmark itself appears while `selected`, or while a Base UI
   * item inside a popup is selected or checked. Figma `showIndicator`.
   * @default false
   */
  showIndicator?: boolean;
  /**
   * Shows the checkmark while `showIndicator` is on. Figma `selected`.
   * @default false
   */
  selected?: boolean;
  /**
   * Shows the draggable handle at the start of the row. Figma `showDraggable`.
   * @default false
   */
  showDraggable?: boolean;
  /**
   * Shows a checkbox before the text. It is the Enchanted Checkbox, drawn for display only: the row
   * (or its Base UI item) is the control, so the checkbox is hidden from assistive technology and
   * ignores pointer input. Figma `showCheckbox`.
   * @default false
   */
  showCheckbox?: boolean;
  /**
   * Whether the checkbox is checked while `showCheckbox` is on. Not a Figma property: Figma sets it
   * on the nested Checkbox instance. In a `MenuItem` it is the checked state of the menu item.
   * @default false
   */
  checked?: boolean;
  /**
   * Shows `avatar` before the text. Figma `showAvatar`.
   * @default false
   */
  showAvatar?: boolean;
  /**
   * Content of the avatar tile. Figma `Avatar` instance.
   * @default <UserIcon />
   */
  avatar?: ReactNode;
  /**
   * Shows `icon` before the text. Figma `showIcon`.
   * @default false
   */
  showIcon?: boolean;
  /** Icon shown while `showIcon` is on. Figma `icon` (INSTANCE_SWAP). */
  icon?: ReactNode;
  /**
   * Shows `description` under the label. Figma `showDescription`.
   * @default false
   */
  showDescription?: boolean;
  /** Secondary text under the label. Figma `description`. */
  description?: ReactNode;
  /**
   * Shows `descriptionIcon` before the description. Figma `showDescriptionIcon`.
   * @default false
   */
  showDescriptionIcon?: boolean;
  /** Small icon before the description. Figma `descriptionIcon` (INSTANCE_SWAP). */
  descriptionIcon?: ReactNode;
  /**
   * Shows the end actions area, which holds the shortcut and the submenu indicator. Figma `showEndActions`.
   * @default false
   */
  showEndActions?: boolean;
  /**
   * Shows `shortcut` while `showEndActions` is on. Figma `showShortcut`.
   * @default false
   */
  showShortcut?: boolean;
  /** Keyboard shortcut text, for example `⇧⌘K`. Figma `shortcut`. */
  shortcut?: string;
  /**
   * Shows the submenu arrow while `showEndActions` is on. Figma `showSubmenuIndicator`.
   * @default false
   */
  showSubmenuIndicator?: boolean;
  /**
   * Shows a divider line under the row. Figma `showDivider`.
   * @default false
   */
  showDivider?: boolean;
}

/**
 * Props of the {@link ListItem}: the Figma properties plus the `div` props (including `ref`) and
 * `render`, which composes the row with another element such as a Base UI `Menu.Item`.
 */
export interface ListItemProps extends ListItemOwnProps, Omit<useRender.ComponentProps<'div'>, 'children'> {}

/**
 * One row of a list or popup, with optional icon, avatar, checkbox, description, shortcut and
 * submenu arrow. On its own it is layout only. Inside a popup, compose it with the Base UI item
 * through `render` (`MenuItem` and `SelectItem` do this), which adds the role, keyboard handling
 * and the `data-highlighted`, `data-selected` and `data-disabled` states the styles rely on.
 *
 * Restyle it with tokens, the `className` prop, or `::part(root)` on the `ThemeProvider` host.
 *
 * @example
 * ```tsx
 * <ListItem label="Rename" showIcon icon={<EditIcon />} showEndActions showShortcut shortcut="F2" />
 * ```
 */
export const ListItem = ({
  size = ListItemSize.Medium,
  label,
  disabled = false,
  showIndicator = false,
  selected = false,
  showDraggable = false,
  showCheckbox = false,
  checked = false,
  showAvatar = false,
  avatar,
  showIcon = false,
  icon,
  showDescription = false,
  description,
  showDescriptionIcon = false,
  descriptionIcon,
  showEndActions = false,
  showShortcut = false,
  shortcut,
  showSubmenuIndicator = false,
  showDivider = false,
  className,
  render,
  ref,
  ...divProps
}: ListItemProps) => {
  const element = useRender({
    render,
    ref,
    defaultTagName: 'div',
    props: {
      ...divProps,
      // React's DOM types have no `part` attribute, so it is passed through a spread.
      ...{ part: 'root' },
      className: cn('listItem', className),
      'data-size': size,
      // Base UI items set these themselves; they are set here for a row used on its own. Left out,
      // not `undefined`, when off: an `undefined` key would overwrite the Base UI item's own value.
      ...(selected && { 'data-selected': '' }),
      ...(disabled && { 'data-disabled': '' }),
      children: (
        <>
          {showDraggable && (
            <span className="listItemDraggable">
              <DraggableIcon />
            </span>
          )}
          {showIndicator && (
            <span className="listItemIndicator">
              <CheckmarkIcon className="listItemCheckmark" />
            </span>
          )}
          {showCheckbox && (
            // `inert` takes the checkbox out of the tab order and the accessibility tree: the row is the control.
            <span className="listItemCheckbox" inert>
              <Checkbox showLabel={false} disablePadding checked={checked} disabled={disabled} />
            </span>
          )}
          {/* Figma groups the avatar, icon and text as "start", with a wider gap than the rest of the row. */}
          <span className="listItemStart">
            {showAvatar && (
              // The grey tile belongs to the placeholder icon; a given avatar, such as an Avatar, brings its own look.
              <span className="listItemAvatar" data-placeholder={avatar === undefined ? '' : undefined}>
                {avatar ?? <UserIcon />}
              </span>
            )}
            {showIcon && icon && <span className="listItemIcon">{icon}</span>}
            <span className="listItemTitle">
              <span className="listItemLabel">{label}</span>
              {showDescription && (
                <span className="listItemDescription">
                  {showDescriptionIcon && descriptionIcon && (
                    <span className="listItemDescriptionIcon">{descriptionIcon}</span>
                  )}
                  <span className="listItemDescriptionText">{description}</span>
                </span>
              )}
            </span>
          </span>
          {showEndActions && (
            <span className="listItemEndActions">
              {showShortcut && <span className="listItemShortcut">{shortcut}</span>}
              {showSubmenuIndicator && (
                <span className="listItemSubmenu">
                  <CaretRightIcon />
                </span>
              )}
            </span>
          )}
        </>
      ),
    },
  });

  return (
    <>
      {element}
      {showDivider && <div role="separator" className="listItemDivider" data-size={size} />}
    </>
  );
};
