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
import { Autocomplete as BaseAutocomplete } from '@base-ui/react/autocomplete';
import { ListItem } from '../ListItem';
import type { ListItemOwnProps } from '../ListItem';

/**
 * Props of the {@link AutocompleteItem}. Extends the Base UI `Autocomplete.Item` props, so `value`
 * (the text that fills the input) and `disabled` work as documented there, and the {@link ListItem}
 * Figma properties (`showIcon`, `showDescription`, ...). The visible text of the suggestion is
 * `children`.
 */
export interface AutocompleteItemProps
  extends Omit<ComponentProps<typeof BaseAutocomplete.Item>, 'render' | 'children'>,
    Omit<ListItemOwnProps, 'label' | 'disabled'> {
  /** Text of the suggestion. */
  children: ReactNode;
}

/**
 * One suggestion in an {@link Autocomplete} list: a {@link ListItem} composed with the Base UI
 * `Autocomplete.Item`. Pass items through the Autocomplete `menu` prop when a suggestion needs more
 * than its text; for plain strings use the Autocomplete `items` prop instead.
 *
 * @example
 * ```tsx
 * <Autocomplete label="City" menu={<AutocompleteItem value="Berlin">Berlin</AutocompleteItem>} />
 * ```
 */
export const AutocompleteItem = ({
  children,
  disabled,
  className,
  size,
  showIndicator,
  selected,
  showDraggable,
  showCheckbox,
  checked,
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
}: AutocompleteItemProps) => (
  <ListItem
    render={<BaseAutocomplete.Item {...itemProps} disabled={disabled} />}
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
