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
import { Menu as BaseMenu } from '@base-ui/react/menu';
import { ListItem } from '../ListItem';
import type { ListItemOwnProps } from '../ListItem';

/**
 * Props of the {@link MenuItem}. Extends the Base UI `Menu.Item` props (`onClick`, `closeOnClick`,
 * `disabled`, `label` for typeahead, ...) and the {@link ListItem} Figma properties. The visible
 * label is `children`.
 */
export interface MenuItemProps
  extends Omit<ComponentProps<typeof BaseMenu.Item>, 'render' | 'children'>,
    Omit<ListItemOwnProps, 'label' | 'disabled'> {
  /** Text of the item. Figma `label`. */
  children?: ReactNode;
  /**
   * Called when the checkbox of an item with `showCheckbox` is toggled. Pass `checked` to control
   * it; the item then has the menu item checkbox role.
   */
  onCheckedChange?: ComponentProps<typeof BaseMenu.CheckboxItem>['onCheckedChange'];
}

/**
 * One row of a {@link Menu}: a {@link ListItem} composed with the Base UI `Menu.Item`, so it has
 * the menu item role, keyboard navigation and highlight states. Use `showIndicator` and
 * `showSubmenuIndicator` for the checkmark column and the submenu arrow. With `showCheckbox` it is
 * a Base UI `Menu.CheckboxItem` and shows the Enchanted Checkbox, which follows `checked`.
 *
 * @example
 * ```tsx
 * <MenuItem showEndActions showShortcut shortcut="F2" onClick={rename}>Rename</MenuItem>
 * ```
 */
export const MenuItem = ({
  children,
  disabled,
  className,
  size,
  showIndicator,
  selected,
  showDraggable,
  showCheckbox,
  checked,
  onCheckedChange,
  showAvatar,
  avatar,
  showIcon,
  icon,
  showDescription,
  description,
  showDescriptionIcon,
  descriptionIcon,
  showEndActions,
  showShortcut,
  shortcut,
  showSubmenuIndicator,
  showDivider,
  ...itemProps
}: MenuItemProps) => (
  <ListItem
    render={
      showCheckbox ? (
        <BaseMenu.CheckboxItem {...itemProps} checked={checked} onCheckedChange={onCheckedChange} disabled={disabled} />
      ) : (
        <BaseMenu.Item {...itemProps} disabled={disabled} />
      )
    }
    className={typeof className === 'string' ? className : undefined}
    label={children}
    disabled={disabled}
    size={size}
    showIndicator={showIndicator}
    selected={selected}
    showDraggable={showDraggable}
    showCheckbox={showCheckbox}
    checked={checked}
    showAvatar={showAvatar}
    avatar={avatar}
    showIcon={showIcon}
    icon={icon}
    showDescription={showDescription}
    description={description}
    showDescriptionIcon={showDescriptionIcon}
    descriptionIcon={descriptionIcon}
    showEndActions={showEndActions}
    showShortcut={showShortcut}
    shortcut={shortcut}
    showSubmenuIndicator={showSubmenuIndicator}
    showDivider={showDivider}
  />
);
