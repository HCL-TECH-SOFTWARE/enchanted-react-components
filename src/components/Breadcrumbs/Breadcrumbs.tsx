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

import { Children, cloneElement, isValidElement } from 'react';
import type { ComponentProps, ReactElement, ReactNode } from 'react';
import { Menu as BaseMenu } from '@base-ui/react/menu';
import ChevronRightIcon from '@hcl-software/enchanted-icons-react/carbon/es/chevron--right';
import OverflowMenuIcon from '@hcl-software/enchanted-icons-react/carbon/es/overflow-menu--horizontal';
import { cn } from '../../utils/cn';
import type { BreadcrumbProps } from '../Breadcrumb';
import { Button, ButtonColor, ButtonSize, ButtonVariant } from '../Button';
import { ListItem } from '../ListItem';
import { Menu } from '../Menu';

/**
 * Props of the {@link Breadcrumbs}. Extends the props of a native `nav`. The entries are `children`.
 */
export interface BreadcrumbsProps extends Omit<ComponentProps<'nav'>, 'children'> {
  /**
   * The entries of the trail, from the top level to the current page: {@link Breadcrumb}s. The last one
   * is the current page, unless you set `current` on an entry yourself. Figma `items` slot.
   */
  children?: ReactNode;
  /**
   * The most entries shown before the middle ones collapse into a menu. Figma: the overflow shows when
   * the trail has more than 5 entries.
   * @default 5
   */
  maxItems?: number;
  /**
   * How many entries stay before the menu, from the top. Figma `itemsBeforeCollapse`.
   * @default 1
   */
  itemsBeforeCollapse?: number;
  /**
   * How many entries stay after the menu, counted from the current page back. Figma `itemsAfterCollapse`.
   * @default 2
   */
  itemsAfterCollapse?: number;
  /**
   * Accessible name of the button that opens the collapsed levels. It gets the number of levels.
   * Replace it to translate it.
   * @default (count) => `Show ${count} more levels`
   */
  overflowLabel?: (count: number) => string;
  /**
   * Accessible name of the trail. Replace it to translate it.
   * @default 'Breadcrumb'
   */
  'aria-label'?: string;
}

const defaultOverflowLabel = (count: number) => `Show ${count} more ${count === 1 ? 'level' : 'levels'}`;

/**
 * Shows where the current page is in a hierarchy and lets users go back to a higher level. Build it
 * from {@link Breadcrumb}s. Long trails collapse their middle levels into a menu, opened from a
 * button, and the entries never wrap to a second line.
 *
 * It renders a native `nav` with an `ol` and has no Base UI primitive; the overflow menu is the Base
 * UI `Menu`. The levels in the menu come from the `href` and the label of each collapsed
 * {@link Breadcrumb}, so a router link set with `render` is shown as a plain link there. The trail
 * does not yet collapse when it does not fit its width; only the number of entries decides. Restyle it
 * with design tokens, the `style` prop, or `::part(root)` on the `ThemeProvider` host.
 *
 * @example
 * ```tsx
 * <Breadcrumbs>
 *   <Breadcrumb href="/">Home</Breadcrumb>
 *   <Breadcrumb href="/docs">Docs</Breadcrumb>
 *   <Breadcrumb>Getting started</Breadcrumb>
 * </Breadcrumbs>
 * ```
 */
export const Breadcrumbs = ({
  children,
  maxItems = 5,
  itemsBeforeCollapse = 1,
  itemsAfterCollapse = 2,
  overflowLabel = defaultOverflowLabel,
  'aria-label': ariaLabel = 'Breadcrumb',
  className,
  ...navProps
}: BreadcrumbsProps) => {
  const items = Children.toArray(children).filter((child): child is ReactElement<BreadcrumbProps> =>
    isValidElement(child),
  );
  const lastIndex = items.length - 1;
  // The last entry is the current page, unless an entry says so itself.
  const entries = items.map((item, index) =>
    cloneElement(item, { current: item.props.current ?? index === lastIndex }),
  );

  const collapses = items.length > maxItems && itemsBeforeCollapse + itemsAfterCollapse < items.length;
  const before = collapses ? entries.slice(0, itemsBeforeCollapse) : entries;
  const hidden = collapses ? items.slice(itemsBeforeCollapse, items.length - itemsAfterCollapse) : [];
  const after = collapses ? entries.slice(items.length - itemsAfterCollapse) : [];

  return (
    <nav
      {...navProps}
      aria-label={ariaLabel}
      // React's DOM types have no `part` attribute, so it is passed through a spread.
      {...{ part: 'root' }}
      className={cn('breadcrumbsRoot', className)}
    >
      <ol className="breadcrumbsList">
        {before}
        {collapses && (
          <li className="breadcrumbsOverflow">
            <Menu
              trigger={
                <Button
                  variant={ButtonVariant.Text}
                  color={ButtonColor.Neutral}
                  size={ButtonSize.Small}
                  iconButton
                  icon={<OverflowMenuIcon aria-hidden />}
                  aria-label={overflowLabel(hidden.length)}
                />
              }
            >
              {hidden.map((item) => (
                <ListItem
                  key={item.key}
                  className="breadcrumbsMenuLink"
                  render={<BaseMenu.LinkItem href={item.props.href} />}
                  label={item.props.children}
                />
              ))}
            </Menu>
            <span className="breadcrumbsSeparator" aria-hidden="true">
              <ChevronRightIcon />
            </span>
          </li>
        )}
        {after}
      </ol>
    </nav>
  );
};
