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
import { Select as BaseSelect } from '@base-ui/react/select';
import { ListItem } from '../ListItem';
import type { ListItemOwnProps } from '../ListItem';

/**
 * Props of the {@link SelectItem}. Extends the Base UI `Select.Item` props, so `value`, `label`
 * (the text used for the trigger and typeahead) and `disabled` work as documented there, and the
 * {@link ListItem} Figma properties (`showIcon`, `showDescription`, `showIndicator`, ...). The
 * visible text of the option is `children`.
 */
export interface SelectItemProps
  extends Omit<ComponentProps<typeof BaseSelect.Item>, 'render' | 'children'>,
    Omit<ListItemOwnProps, 'label' | 'disabled'> {
  /** Text of the option, shown in the list and, once chosen, in the trigger. */
  children: ReactNode;
}

/**
 * One option in a {@link Select} list: a {@link ListItem} composed with the Base UI `Select.Item`.
 * Pass items through the Select `menu` prop when the options need more than a value and a label;
 * for plain options use the Select `options` prop instead.
 *
 * @example
 * ```tsx
 * <Select label="Fruit" menu={<SelectItem value="apple">Apple</SelectItem>} />
 * ```
 */
export const SelectItem = ({
  children,
  disabled,
  className,
  size,
  showIndicator,
  selected,
  showDraggable,
  showCheckbox,
  checkbox,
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
}: SelectItemProps) => (
  <ListItem
    render={<BaseSelect.Item {...itemProps} disabled={disabled} />}
    className={typeof className === 'string' ? className : undefined}
    // The item text is what the trigger shows once the option is chosen.
    label={<BaseSelect.ItemText>{children}</BaseSelect.ItemText>}
    disabled={disabled}
    size={size}
    showIndicator={showIndicator}
    selected={selected}
    showDraggable={showDraggable}
    showCheckbox={showCheckbox}
    checkbox={checkbox}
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
