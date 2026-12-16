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

import { useRef, useState } from 'react';
import type { ComponentProps, MouseEvent, ReactNode } from 'react';
import { Collapsible } from '@base-ui/react/collapsible';
import { useRender } from '@base-ui/react/use-render';
import AddIcon from '@hcl-software/enchanted-icons-react/carbon/es/add';
import ChevronDownIcon from '@hcl-software/enchanted-icons-react/carbon/es/chevron--down';
import ChevronRightIcon from '@hcl-software/enchanted-icons-react/carbon/es/chevron--right';
import RocketIcon from '@hcl-software/enchanted-icons-react/carbon/es/rocket';
import { Button, ButtonColor, ButtonSize, ButtonVariant } from '../Button';
import { ListIndent } from '../ListIndent';
import { Tooltip } from '../Tooltip';
import { cn } from '../../utils/cn';

/**
 * Where a {@link SidebarListItem} sits relative to the page shown in the main area. Maps to the
 * Figma `current` property, which is named after `aria-current`.
 */
export const SidebarListItemCurrent = {
  /** Any other item. The default. */
  False: 'False',
  /**
   * A parent of the current page, expanded or collapsed: brand label and icon in the strong weight,
   * with no background or indicator, so the look does not jump when the group opens or closes.
   */
  Ancestor: 'ancestor',
  /**
   * The page shown in the main area, once per sidebar: tinted background, a 2px indicator at the
   * start, and brand label, icon and Buttons in the strong weight. Sets `aria-current="page"` on the
   * link.
   */
  True: 'True',
} as const;

/** Union of the {@link SidebarListItemCurrent} values. */
export type SidebarListItemCurrentType = (typeof SidebarListItemCurrent)[keyof typeof SidebarListItemCurrent];

/**
 * Nesting depth of a {@link SidebarListItem}. Figma `level` on the exposed `indent` instance, which
 * a sidebar uses from 1 to 3. Each level adds a 24px column plus a 4px gap (28px) of indent.
 */
export const SidebarListItemLevel = {
  /** Top level, with no indent. */
  One: '1',
  /** A child of a top-level item. */
  Two: '2',
  /** A grandchild. Figma advises at most two levels in a 240px sidebar. */
  Three: '3',
} as const;

/** Union of the {@link SidebarListItemLevel} values. */
export type SidebarListItemLevelType = (typeof SidebarListItemLevel)[keyof typeof SidebarListItemLevel];

/**
 * Props of the {@link SidebarListItem}. Extends the props of an `li` element, which are passed
 * through to the root. The root and the child list are the Base UI `Collapsible.Root` and
 * `Collapsible.Panel`, and the chevron is its `Collapsible.Trigger`.
 */
export interface SidebarListItemProps extends Omit<ComponentProps<'li'>, 'children'> {
  /**
   * Text of the link. It stays on one line and truncates with an ellipsis, and the full text then
   * shows in a Tooltip on hover and focus. Set `wrap` to let it wrap instead. Figma `label`.
   */
  label: string;
  /** Where the link goes. The label is rendered as an `<a>` with this `href`. */
  href?: string;
  /**
   * Where the item sits relative to the current page. `True` sets `aria-current="page"` on the
   * link; `ancestor` is visual only. Figma `current`.
   * @default SidebarListItemCurrent.False
   */
  current?: SidebarListItemCurrentType;
  /**
   * Icon before the label, shown at 20px. It is decorative. Keep icons consistent per level: all
   * siblings show one, or none do. Figma `icon`.
   * @default a Rocket icon
   */
  icon?: ReactNode;
  /**
   * Shows the icon. Figma `showIcon`.
   * @default true
   */
  showIcon?: boolean;
  /**
   * Reserves the 24px chevron column. Keep it on for leaf items (with `showExpandButton` off) so
   * their labels line up with siblings that have children; turn it off only when no item in the
   * list has children. Figma `showExpandColumn`.
   * @default true
   */
  showExpandColumn?: boolean;
  /**
   * Shows the chevron that expands and collapses `children`, inside the expand column. It is its
   * own tab stop and sets `aria-expanded` and `aria-controls`. Ignored when `showExpandColumn` is
   * `false`. Figma `showExpandButton`.
   * @default true
   */
  showExpandButton?: boolean;
  /**
   * Shows `children` (controlled) and turns the chevron down. Figma `expanded`.
   */
  expanded?: boolean;
  /**
   * Initial `expanded` value when uncontrolled.
   * @default false
   */
  defaultExpanded?: boolean;
  /** Called with the new value when the chevron expands or collapses the item. */
  onExpandedChange?: (expanded: boolean, eventDetails: Collapsible.Root.ChangeEventDetails) => void;
  /**
   * Nesting depth, from 1 to 3. Each level adds 28px of indent, so a child's chevron sits under its
   * parent's icon. Set a child to its parent's level + 1. Figma `level` on the exposed `indent`
   * instance.
   * @default SidebarListItemLevel.One
   */
  level?: SidebarListItemLevelType;
  /**
   * Draws a guide line under each ancestor's chevron. Rows stack without a gap, so the lines join
   * into continuous guides. Figma `showLevelLines` on the exposed `indent` instance.
   * @default false
   */
  showLevelLines?: boolean;
  /**
   * Lets the label wrap onto several lines instead of truncating. The chevron, icon and action stay
   * aligned to the first line and the current indicator stretches with the row. Figma: truncation
   * turned off on the label.
   * @default false
   */
  wrap?: boolean;
  /**
   * Shows one quick action without leaving the page, such as "Create page". It is an icon-only
   * Button with its own tab stop, an `aria-label` and a Tooltip. Its width is always reserved while
   * shown, so labels do not reflow. Figma `showEndAction`.
   * @default false
   */
  showEndAction?: boolean;
  /**
   * Icon of the quick action. Figma `startIcon` on the exposed `endAction` Button.
   * @default an Add icon
   */
  endActionIcon?: ReactNode;
  /**
   * Accessible name and Tooltip text of the quick action.
   * @default 'Add'
   */
  endActionLabel?: string;
  /** Called when the quick action is clicked. */
  onEndActionClick?: (event: MouseEvent<HTMLButtonElement>) => void;
  /**
   * Accessible name of the chevron while collapsed. The chevron also sets `aria-expanded`.
   * @default 'Expand'
   */
  expandLabel?: string;
  /**
   * Accessible name of the chevron while expanded.
   * @default 'Collapse'
   */
  collapseLabel?: string;
  /**
   * Child `SidebarListItem`s, rendered in a nested `ul` while expanded. Give them this item's
   * `level` + 1. Figma `children` slot.
   */
  children?: ReactNode;
}

/**
 * The navigation row of a product sidebar: an indent, a chevron, an icon, the label link and an
 * optional quick action, with its child items below it while expanded. For menus and plain lists,
 * use ListItem; for hierarchical data such as files, use TreeItem.
 *
 * Renders an `li`. Place items in a `ul` inside a `nav` with an `aria-label`. The label is a link
 * whose hit area covers the row; the chevron and the quick action are Buttons with their own tab
 * stops and hover looks, and while one of them is hovered the row shows no hover. Built on the Base
 * UI `Collapsible` (the chevron is its trigger, the child list its panel), and composed from
 * ListIndent, Button and Tooltip. There is no disabled state: hide items the user cannot use.
 *
 * Styles live in the `ThemeProvider` boundary; override with tokens or `::part(root)`.
 *
 * @example
 * ```tsx
 * <nav aria-label="Main">
 *   <ul>
 *     <SidebarListItem label="Settings" href="/settings" current={SidebarListItemCurrent.Ancestor} defaultExpanded>
 *       <SidebarListItem label="Profile" href="/settings/profile" level={SidebarListItemLevel.Two} current={SidebarListItemCurrent.True} showExpandButton={false} />
 *     </SidebarListItem>
 *   </ul>
 * </nav>
 * ```
 */
export const SidebarListItem = ({
  label,
  href,
  current = SidebarListItemCurrent.False,
  icon,
  showIcon = true,
  showExpandColumn = true,
  showExpandButton = true,
  expanded: expandedProp,
  defaultExpanded = false,
  onExpandedChange,
  level = SidebarListItemLevel.One,
  showLevelLines = false,
  wrap = false,
  showEndAction = false,
  endActionIcon,
  endActionLabel = 'Add',
  onEndActionClick,
  expandLabel = 'Expand',
  collapseLabel = 'Collapse',
  children,
  className,
  ...props
}: SidebarListItemProps) => {
  const [uncontrolledExpanded, setUncontrolledExpanded] = useState(defaultExpanded);
  const isControlled = expandedProp !== undefined;
  const expanded = isControlled ? expandedProp : uncontrolledExpanded;
  const [labelTooltipOpen, setLabelTooltipOpen] = useState(false);
  const labelRef = useRef<HTMLSpanElement>(null);
  // Figma: the Buttons switch to brand on the current page only; ancestor rows keep them neutral.
  const buttonColor = current === SidebarListItemCurrent.True ? ButtonColor.Brand : ButtonColor.Neutral;

  const handleOpenChange = (next: boolean, eventDetails: Collapsible.Root.ChangeEventDetails) => {
    if (!isControlled) setUncontrolledExpanded(next);
    onExpandedChange?.(next, eventDetails);
  };

  // Figma: the full label shows in a Tooltip only while it is cut off.
  const handleLabelTooltipOpenChange = (next: boolean) => {
    const labelElement = labelRef.current;
    const truncated = !wrap && labelElement !== null && labelElement.scrollWidth > labelElement.clientWidth;
    setLabelTooltipOpen(next && truncated);
  };

  const link = useRender({
    defaultTagName: 'a',
    props: {
      href,
      className: 'sidebarListItemLink',
      'aria-current': current === SidebarListItemCurrent.True ? 'page' : undefined,
      children: (
        <span ref={labelRef} className="sidebarListItemLabel">
          {label}
        </span>
      ),
    },
  });

  return (
    <Collapsible.Root
      open={expanded}
      onOpenChange={handleOpenChange}
      render={
        <li
          {...props}
          className={cn('sidebarListItemRoot', className)}
          // React's DOM types have no `part` attribute, so it is passed through a spread.
          {...{ part: 'root' }}
          data-current={current}
          data-expanded={expanded || undefined}
          data-wrap={wrap || undefined}
        />
      }
    >
      <div className="sidebarListItemSummary">
        <ListIndent className="sidebarListItemIndent" level={level} showLevelLines={showLevelLines} />
        <div className="sidebarListItemContent">
          {showExpandColumn && (
            <span className="sidebarListItemExpandColumn">
              {showExpandButton && (
                <Collapsible.Trigger
                  render={
                    <Button
                      className="sidebarListItemButton sidebarListItemExpandButton"
                      variant={ButtonVariant.Text}
                      color={buttonColor}
                      size={ButtonSize.Small}
                      iconButton
                      icon={expanded ? <ChevronDownIcon /> : <ChevronRightIcon />}
                      aria-label={expanded ? collapseLabel : expandLabel}
                    />
                  }
                />
              )}
            </span>
          )}
          <span className="sidebarListItemStart">
            {showIcon && (
              <span className="sidebarListItemIcon" aria-hidden="true">
                {icon ?? <RocketIcon />}
              </span>
            )}
            <span className="sidebarListItemText">
              <Tooltip title={label} open={labelTooltipOpen} onOpenChange={handleLabelTooltipOpenChange}>
                {link}
              </Tooltip>
            </span>
          </span>
          {showEndAction && (
            <Tooltip title={endActionLabel}>
              <Button
                className="sidebarListItemButton sidebarListItemEndAction"
                variant={ButtonVariant.Text}
                color={buttonColor}
                size={ButtonSize.Small}
                iconButton
                icon={endActionIcon ?? <AddIcon />}
                aria-label={endActionLabel}
                onClick={onEndActionClick}
              />
            </Tooltip>
          )}
        </div>
        {current === SidebarListItemCurrent.True && (
          <span className="sidebarListItemCurrentIndicator" aria-hidden="true" />
        )}
      </div>
      {children != null && (
        <Collapsible.Panel render={<ul className="sidebarListItemGroup" />}>{children}</Collapsible.Panel>
      )}
    </Collapsible.Root>
  );
};
