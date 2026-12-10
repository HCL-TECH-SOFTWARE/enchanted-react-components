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

import { createContext, useContext, useId, useState } from 'react';
import type { ComponentProps, KeyboardEvent, MouseEvent, ReactNode } from 'react';
import AddIcon from '@hcl-software/enchanted-icons-react/carbon/es/add';
import ChevronDownIcon from '@hcl-software/enchanted-icons-react/carbon/es/chevron--down';
import ChevronRightIcon from '@hcl-software/enchanted-icons-react/carbon/es/chevron--right';
import FolderIcon from '@hcl-software/enchanted-icons-react/carbon/es/folder';
import OverflowMenuVerticalIcon from '@hcl-software/enchanted-icons-react/carbon/es/overflow-menu--vertical';
import { Button, ButtonColor, ButtonSize, ButtonVariant } from '../Button';
import { Checkbox } from '../Checkbox';
import type { CheckboxProps } from '../Checkbox';
import { ListIndent, ListIndentLevel } from '../ListIndent';
import type { ListIndentLevelType } from '../ListIndent';
import { cn } from '../../utils/cn';

/** Selection look of a {@link TreeItem}. Maps to the Figma `selected` property. */
export const TreeItemSelected = {
  /** Not selected. Figma `False`. The default. */
  None: 'none',
  /**
   * The chosen item: tinted background, a 2px indicator at the start, brand label and icon in the
   * strong weight, and brand Buttons. Sets `aria-selected="true"`. Figma `True`.
   */
  Selected: 'selected',
  /**
   * A descendant affected by a selected parent, for example a folder moved, deleted or shared with
   * its contents. Same background and brand label as `selected`, in the regular weight and without
   * the indicator. Visual only: it keeps `aria-selected="false"`. Use it for single selection only,
   * and only when the action on the parent applies to its children. Figma `subSelection`.
   */
  SubSelection: 'subSelection',
} as const;

/** Union of the {@link TreeItemSelected} values. */
export type TreeItemSelectedType = (typeof TreeItemSelected)[keyof typeof TreeItemSelected];

// Whether an ancestor TreeItem is disabled, so a disabled branch disables all of its descendants.
const TreeItemDisabledContext = createContext(false);

/**
 * Props of the {@link TreeItem}. Extends the props of an `li` element, which are passed through to
 * the `treeitem` element. Base UI has no Tree primitive.
 */
export interface TreeItemProps extends Omit<ComponentProps<'li'>, 'children' | 'onSelect'> {
  /** Text of the row. It truncates with an ellipsis when it does not fit. Figma `label`. */
  label: string;
  /**
   * Icon before the label, shown at 20px. Figma `icon`.
   * @default a Folder icon
   */
  icon?: ReactNode;
  /**
   * Shows the icon. Figma `showIcon`.
   * @default true
   */
  showIcon?: boolean;
  /**
   * Shows the chevron that expands and collapses the children, and sets `aria-expanded`. Turn it off
   * for leaf items: the 24px column stays, so labels line up. Figma `showExpandButton`.
   * @default true
   */
  showExpandButton?: boolean;
  /**
   * Shows the children (controlled) and turns the chevron down. Ignored when `showExpandButton` is
   * `false`. Figma `expanded`.
   */
  expanded?: boolean;
  /**
   * Initial `expanded` value when uncontrolled.
   * @default false
   */
  defaultExpanded?: boolean;
  /** Called with the new value when the chevron, `ArrowRight` or `ArrowLeft` expands or collapses the item. */
  onExpandedChange?: (expanded: boolean, event: MouseEvent | KeyboardEvent) => void;
  /**
   * Selection look. `selected` sets `aria-selected="true"`; `subSelection` is visual only.
   * Figma `selected` (`False`, `True`, `subSelection`).
   * @default TreeItemSelected.None
   */
  selected?: TreeItemSelectedType;
  /**
   * Called when the row is clicked, or `Enter` or `Space` is pressed on the focused item. The item
   * does not change `selected` itself; set it from this callback. Clicks on the chevron, the
   * checkbox and the actions do not call it.
   */
  onItemSelect?: (event: MouseEvent | KeyboardEvent) => void;
  /**
   * Dims the row and its Buttons and turns off selection and expansion. It also disables every
   * descendant item, whatever their own `disabled` value. Figma defines it only for unselected rows
   * at rest. Prefer hiding nodes the user cannot access. Figma `disabled`.
   * @default false
   */
  disabled?: boolean;
  /**
   * Nesting depth, from 1 (top level) to 5. Each level adds 28px of indent and sets `aria-level`.
   * Set children to the parent's level + 1. Figma `level` on the exposed `indent` instance.
   * @default ListIndentLevel.One
   */
  level?: ListIndentLevelType;
  /**
   * Draws a guide line under each ancestor's chevron. Rows stack without a gap, so the lines join
   * into continuous guides. Figma `showLevelLines` on the exposed `indent` instance.
   * @default false
   */
  showLevelLines?: boolean;
  /**
   * Shows a checkbox for multi-selection. Every checked row should be `selected`; a parent with only
   * some children checked is `indeterminate` and not selected. Figma `showCheckbox`.
   * @default false
   */
  showCheckbox?: boolean;
  /**
   * Whether the checkbox is checked (controlled). While `showCheckbox` is `true`, it also sets
   * `aria-checked` on the treeitem. Figma `checked` on the exposed Checkbox.
   */
  checked?: boolean;
  /**
   * Shows the checkbox as partly checked and sets `aria-checked="mixed"` on the treeitem. Figma
   * `indeterminate` on the exposed Checkbox.
   * @default false
   */
  indeterminate?: boolean;
  /** Called when the checkbox is toggled. */
  onCheckedChange?: CheckboxProps['onCheckedChange'];
  /**
   * Accessible name of the checkbox.
   * @default 'Select'
   */
  checkboxLabel?: string;
  /**
   * Shows `details` before the actions. Figma `showDetails`.
   * @default false
   */
  showDetails?: boolean;
  /** Short secondary text, such as an item count. Rendered only when `showDetails` is `true`. Figma `details`. */
  details?: string;
  /**
   * Shows the quick action Button (for example Add). In products, show it on row hover, focus and
   * selection, and offer the same action through a context menu or shortcut. Figma `showEndAction`.
   * @default false
   */
  showEndAction?: boolean;
  /**
   * Icon of the quick action. Figma `startIcon` on the exposed `endAction` Button.
   * @default an Add icon
   */
  endActionIcon?: ReactNode;
  /**
   * Accessible name of the quick action, which shows only an icon.
   * @default 'Add'
   */
  endActionLabel?: string;
  /** Called when the quick action is clicked. */
  onEndActionClick?: (event: MouseEvent<HTMLButtonElement>) => void;
  /**
   * Shows the overflow menu Button. It only calls `onMenuActionClick`; open your own menu from it.
   * Figma `showMenuAction`.
   * @default false
   */
  showMenuAction?: boolean;
  /**
   * Accessible name of the overflow menu Button.
   * @default 'More actions'
   */
  menuActionLabel?: string;
  /** Called when the overflow menu Button is clicked. */
  onMenuActionClick?: (event: MouseEvent<HTMLButtonElement>) => void;
  /**
   * Accessible name of the chevron while collapsed.
   * @default 'Expand'
   */
  expandLabel?: string;
  /**
   * Accessible name of the chevron while expanded.
   * @default 'Collapse'
   */
  collapseLabel?: string;
  /**
   * Child `TreeItem`s, rendered in a `role="group"` list while expanded. Figma `children` slot.
   */
  children?: ReactNode;
}

/** Selector of the elements inside the row that handle their own clicks and keys. */
const CONTROL_SELECTOR = 'button, input, label, a, [role="checkbox"]';

/**
 * One row of a hierarchical tree, such as folders, content or assets: an indent, a chevron, an
 * optional checkbox, an icon, the label, optional details and two optional actions, with its child
 * items below it while expanded. For flat lists and menus, use ListItem.
 *
 * Renders an `li` with `role="treeitem"`, `aria-level`, `aria-selected`, `aria-expanded` when it has
 * an expand button, and `aria-checked` when it shows a controlled checkbox. A selected, expanded item
 * with `subSelection` children renders with them as one block with rounded outer corners. Place items in a `ul` with `role="tree"` and an accessible name. Base UI
 * has no Tree primitive, and this component does not provide the tree container: every enabled
 * item is a tab stop, and `ArrowUp` and `ArrowDown` do not move focus. On the focused item,
 * `ArrowRight` expands it or moves to its first child, `ArrowLeft` collapses it or moves to its
 * parent, and `Enter` or `Space` call `onItemSelect`. `li` props are passed through.
 *
 * Built from ListIndent, Button and Checkbox. Styles live in the `ThemeProvider` boundary; override
 * with tokens or `::part(root)`.
 *
 * @example
 * ```tsx
 * <ul role="tree" aria-label="Files">
 *   <TreeItem label="Documents" defaultExpanded selected={TreeItemSelected.Selected}>
 *     <TreeItem label="Report.pdf" level={ListIndentLevel.Two} showExpandButton={false} />
 *   </TreeItem>
 * </ul>
 * ```
 */
export const TreeItem = ({
  label,
  icon,
  showIcon = true,
  showExpandButton = true,
  expanded: expandedProp,
  defaultExpanded = false,
  onExpandedChange,
  selected = TreeItemSelected.None,
  onItemSelect,
  disabled: disabledProp = false,
  level = ListIndentLevel.One,
  showLevelLines = false,
  showCheckbox = false,
  checked,
  indeterminate = false,
  onCheckedChange,
  checkboxLabel = 'Select',
  showDetails = false,
  details,
  showEndAction = false,
  endActionIcon,
  endActionLabel = 'Add',
  onEndActionClick,
  showMenuAction = false,
  menuActionLabel = 'More actions',
  onMenuActionClick,
  expandLabel = 'Expand',
  collapseLabel = 'Collapse',
  children,
  className,
  onClick,
  onKeyDown,
  tabIndex,
  ...props
}: TreeItemProps) => {
  const labelId = useId();
  const ancestorDisabled = useContext(TreeItemDisabledContext);
  const disabled = disabledProp || ancestorDisabled;
  const [uncontrolledExpanded, setUncontrolledExpanded] = useState(defaultExpanded);
  const isControlled = expandedProp !== undefined;
  // A leaf has no expanded state: it gets no `aria-expanded` and never shows its children slot.
  const expanded = showExpandButton && (isControlled ? expandedProp : uncontrolledExpanded);
  // Figma: the Buttons switch to brand on selected (and subSelection) rows.
  const buttonColor = selected === TreeItemSelected.None ? ButtonColor.Neutral : ButtonColor.Brand;
  // Figma: aria-checked (true / false / mixed) on checkable treeitems. It mirrors the controlled
  // checkbox state, so it is left out while the checkbox is uncontrolled.
  const ariaChecked = showCheckbox ? (indeterminate ? 'mixed' : checked) : undefined;

  const setExpanded = (next: boolean, event: MouseEvent | KeyboardEvent) => {
    if (disabled || !showExpandButton || next === expanded) return;
    if (!isControlled) setUncontrolledExpanded(next);
    onExpandedChange?.(next, event);
  };

  const handleRowClick = (event: MouseEvent<HTMLDivElement>) => {
    if (disabled) return;
    if ((event.target as HTMLElement).closest(CONTROL_SELECTOR)) return;
    onItemSelect?.(event);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLLIElement>) => {
    onKeyDown?.(event);
    // Only keys on the item itself: nested items and controls handle their own.
    if (event.defaultPrevented || event.target !== event.currentTarget || disabled) return;
    const item = event.currentTarget;
    const isRtl = getComputedStyle(item).direction === 'rtl';
    const forward = isRtl ? 'ArrowLeft' : 'ArrowRight';
    const back = isRtl ? 'ArrowRight' : 'ArrowLeft';

    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onItemSelect?.(event);
    } else if (event.key === forward && showExpandButton) {
      event.preventDefault();
      if (!expanded) {
        setExpanded(true, event);
      } else {
        item.querySelector<HTMLElement>(':scope > [role="group"] > [role="treeitem"]')?.focus();
      }
    } else if (event.key === back) {
      event.preventDefault();
      if (expanded) {
        setExpanded(false, event);
      } else {
        item.parentElement?.closest<HTMLElement>('[role="treeitem"]')?.focus();
      }
    }
  };

  return (
    <li
      {...props}
      role="treeitem"
      aria-labelledby={labelId}
      aria-level={Number(level)}
      aria-selected={selected === TreeItemSelected.Selected}
      aria-expanded={showExpandButton ? expanded : undefined}
      aria-checked={ariaChecked}
      aria-disabled={disabled || undefined}
      tabIndex={tabIndex ?? (disabled ? -1 : 0)}
      className={cn('treeItemRoot', className)}
      // React's DOM types have no `part` attribute, so it is passed through a spread.
      {...{ part: 'root' }}
      data-selected={selected}
      data-expanded={expanded || undefined}
      data-disabled={disabled || undefined}
      onClick={onClick}
      onKeyDown={handleKeyDown}
    >
      {/* The row's click target. Keyboard selection is on the treeitem itself, which holds focus. */}
      <div className="treeItemSummary" onClick={handleRowClick}>
        <ListIndent className="treeItemIndent" level={level} showLevelLines={showLevelLines} />
        <div className="treeItemContent">
          <span className="treeItemExpandColumn">
            {showExpandButton && (
              <Button
                className="treeItemExpandButton"
                variant={ButtonVariant.Text}
                color={buttonColor}
                size={ButtonSize.Small}
                iconButton
                icon={expanded ? <ChevronDownIcon /> : <ChevronRightIcon />}
                aria-label={expanded ? collapseLabel : expandLabel}
                // ArrowRight and ArrowLeft on the item do the same, so the chevron is not a tab stop.
                tabIndex={-1}
                disabled={disabled}
                onClick={(event) => setExpanded(!expanded, event)}
              />
            )}
          </span>
          {showCheckbox && (
            <span className="treeItemCheckbox">
              <Checkbox
                showLabel={false}
                disablePadding
                aria-label={checkboxLabel}
                checked={checked}
                indeterminate={indeterminate}
                onCheckedChange={onCheckedChange}
                disabled={disabled}
              />
            </span>
          )}
          <span className="treeItemStart">
            {showIcon && (
              <span className="treeItemIcon" aria-hidden="true">
                {icon ?? <FolderIcon />}
              </span>
            )}
            <span className="treeItemText">
              <span id={labelId} className="treeItemLabel">
                {label}
              </span>
            </span>
          </span>
          {showDetails && details && <span className="treeItemDetails">{details}</span>}
          {showEndAction && (
            <Button
              className="treeItemAction"
              variant={ButtonVariant.Text}
              color={buttonColor}
              size={ButtonSize.Small}
              iconButton
              icon={endActionIcon ?? <AddIcon />}
              aria-label={endActionLabel}
              disabled={disabled}
              onClick={onEndActionClick}
            />
          )}
          {showMenuAction && (
            <Button
              className="treeItemAction"
              variant={ButtonVariant.Text}
              color={buttonColor}
              size={ButtonSize.Small}
              iconButton
              icon={<OverflowMenuVerticalIcon />}
              aria-label={menuActionLabel}
              disabled={disabled}
              onClick={onMenuActionClick}
            />
          )}
        </div>
        {selected === TreeItemSelected.Selected && <span className="treeItemSelectedIndicator" aria-hidden="true" />}
      </div>
      {expanded && children != null && (
        <TreeItemDisabledContext value={disabled}>
          <ul role="group" className="treeItemGroup">
            {children}
          </ul>
        </TreeItemDisabledContext>
      )}
    </li>
  );
};
