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

import type { ComponentProps, CSSProperties, ReactElement, ReactNode } from 'react';
import { Menu as BaseMenu } from '@base-ui/react/menu';
import { cn } from '../../utils/cn';
import { usePortalContainer } from '../../theme/PortalContainerContext';

/** Height of the rows in a {@link Menu}. Maps to the Figma `size` property. */
export const MenuSize = {
  /** 36px rows with 14px text. The default. */
  Medium: 'medium',
  /** 30px rows with 12px text, for dense menus. */
  Small: 'small',
} as const;

/** Union of the {@link MenuSize} values. */
export type MenuSizeType = (typeof MenuSize)[keyof typeof MenuSize];

/**
 * Props of the {@link Menu}. Extends the Base UI `Menu.Root` props (`open`, `defaultOpen`,
 * `onOpenChange`, `modal`, ...), which are passed through, except `handle` (detached triggers; use
 * `trigger`). The rows are `children`.
 */
export interface MenuProps extends Omit<ComponentProps<typeof BaseMenu.Root>, 'children' | 'handle'> {
  /**
   * Size of the rows in the menu.
   * @default MenuSize.Medium
   */
  size?: MenuSizeType;
  /**
   * Element that opens the menu, such as a button. It is rendered as the Base UI `Menu.Trigger`.
   * Leave it out to control the menu with `open` and an anchor of your own.
   */
  trigger?: ReactElement;
  /** The rows: `MenuItem`s, `ListItem`-based rows and separators. Figma `ul` slot. */
  children?: ReactNode;
  /**
   * How the popup lines up with the trigger along the side it opens on. `start` aligns its start edge
   * with the trigger's, which suits a menu wider than its trigger. Passed to the Base UI positioner.
   * @default 'start'
   */
  align?: ComponentProps<typeof BaseMenu.Positioner>['align'];
  /**
   * Whether the open menu limits interaction to itself. While `true`, the page behind it cannot be
   * scrolled and clicks on the rest of the page are blocked, so the first click only closes the menu.
   * While `false`, the page stays scrollable and usable. It has no visual effect: Menu adds no backdrop.
   * Passed to the Base UI `Menu.Root`.
   * @default true
   */
  modal?: boolean;
  /**
   * Shows `footerAction` under a divider. Figma `showFooterAction`.
   * @default false
   */
  showFooterAction?: boolean;
  /**
   * Content of the footer, as in Figma a text `Button`. It sits inside `role="menu"`, where a plain
   * button is not allowed, so render the `Button` through a Base UI menu item. That gives it
   * `role="menuitem"` and arrow-key navigation:
   * `<BaseMenu.Item nativeButton render={<Button variant="text" />}>Action</BaseMenu.Item>`.
   */
  footerAction?: ReactNode;
  /** Class name for the menu popup. */
  className?: string;
  /** Inline style for the menu popup; use it to override tokens for one instance. */
  style?: CSSProperties;
}

/**
 * A temporary surface of actions, opened from a trigger such as a button. Fill it with `MenuItem`s.
 * Select uses the same surface for its list.
 *
 * It builds on the Base UI `Menu` and renders into the `ThemeProvider` boundary so it keeps its
 * tokens and styles. Restyle it with tokens, the `className` prop, or `::part(root)` on the
 * `ThemeProvider` host.
 *
 * @example
 * ```tsx
 * <Menu trigger={<Button variant="outlined">Actions</Button>}>
 *   <MenuItem onClick={rename}>Rename</MenuItem>
 *   <MenuItem onClick={remove}>Delete</MenuItem>
 * </Menu>
 * ```
 */
export const Menu = ({
  size = MenuSize.Medium,
  align = 'start',
  trigger,
  children,
  showFooterAction = false,
  footerAction,
  className,
  style,
  ...rootProps
}: MenuProps) => {
  // Null before the provider has mounted, or without one. Base UI treats an explicit `null` as
  // "render nowhere", so it is passed as `undefined` to fall back to `document.body`.
  const container = usePortalContainer() ?? undefined;

  return (
    <BaseMenu.Root {...rootProps}>
      {trigger && <BaseMenu.Trigger render={trigger} />}
      <BaseMenu.Portal container={container}>
        <BaseMenu.Positioner className="menuPositioner" align={align}>
          <BaseMenu.Popup
            // React's DOM types have no `part` attribute, so it is passed through a spread.
            {...{ part: 'root' }}
            className={cn('menuPopup', className)}
            style={style}
            data-size={size}
          >
            <div className="menuList">{children}</div>
            {showFooterAction && (
              <div role="none" className="menuFooter">
                <div role="separator" className="menuFooterDivider" />
                {footerAction}
              </div>
            )}
          </BaseMenu.Popup>
        </BaseMenu.Positioner>
      </BaseMenu.Portal>
    </BaseMenu.Root>
  );
};
