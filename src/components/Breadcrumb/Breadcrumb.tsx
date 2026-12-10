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
import ChevronRightIcon from '@hcl-software/enchanted-icons-react/carbon/es/chevron--right';
import { cn } from '../../utils/cn';
import { Link, LinkColor, LinkUnderline } from '../Link';
import type { LinkProps } from '../Link';
import { Tooltip } from '../Tooltip';

/**
 * Props of the {@link Breadcrumb}. Extends the props of a native `li`. The label is `children`. The
 * Figma `state` property (default, hover, focus, active) has no prop: it is CSS, as for {@link Link}.
 */
export interface BreadcrumbProps extends Omit<ComponentProps<'li'>, 'children'> {
  /**
   * Marks the entry as the current page. It then is plain text with `aria-current="page"`, not a
   * link, and has no separator. Put it on the last entry of a trail. Figma `current`.
   * @default false
   */
  current?: boolean;
  /** Text of the entry. Figma `label`. */
  children?: ReactNode;
  /**
   * Shows the label. Figma `showLabel`.
   * @default true
   */
  showLabel?: boolean;
  /**
   * Shows `startIcon` before the label. Figma `showStartIcon`.
   * @default false
   */
  showStartIcon?: boolean;
  /** Icon shown before the label while `showStartIcon` is on. Figma `startIcon` (INSTANCE_SWAP). */
  startIcon?: ReactNode;
  /**
   * Shows the separator after a link. The current entry never has one. Figma `showSeparator`.
   * @default true
   */
  showSeparator?: boolean;
  /**
   * The separator between this entry and the next. Defaults to a chevron; use a slash only for
   * technical paths. Figma `separator` (INSTANCE_SWAP).
   */
  separator?: ReactNode;
  /**
   * Shows the full label in a {@link Tooltip}, for a label that is cut at 240px.
   * @default false
   */
  showTooltip?: boolean;
  /** Where the link goes. Not used by the current entry. */
  href?: string;
  /**
   * Renders the link as another element, such as a router link: `render={<RouterLink to="/docs" />}`.
   * Not used by the current entry.
   */
  render?: LinkProps['render'];
  /** Extra props of the link, such as `onClick` or `target`. Not used by the current entry. */
  linkProps?: Omit<ComponentProps<'a'>, 'children' | 'href' | 'className' | 'color'>;
}

/**
 * One entry of a {@link Breadcrumbs} trail: a link to a higher level, or the current page. It has no
 * disabled state, because every level of a trail can be reached: render a level the user cannot open
 * as plain text.
 *
 * It renders a native `li` and builds on {@link Link} (brand color, underlined on hover). Restyle it
 * with design tokens, the `style` prop, or `::part(root)` on the `ThemeProvider` host.
 *
 * @example
 * ```tsx
 * <Breadcrumb href="/docs">Docs</Breadcrumb>
 * <Breadcrumb current>Getting started</Breadcrumb>
 * ```
 */
export const Breadcrumb = ({
  current = false,
  children,
  showLabel = true,
  showStartIcon = false,
  startIcon,
  showSeparator = true,
  separator,
  showTooltip = false,
  href,
  render,
  linkProps,
  className,
  ...liProps
}: BreadcrumbProps) => {
  const content = (
    <>
      {showStartIcon && startIcon && <span className="breadcrumbStartIcon">{startIcon}</span>}
      {showLabel && <span className="breadcrumbLabel">{children}</span>}
    </>
  );

  const entry = current ? (
    <span className="breadcrumbEntry breadcrumbCurrent" aria-current="page">
      {content}
    </span>
  ) : (
    <Link
      {...linkProps}
      className="breadcrumbEntry"
      color={LinkColor.Brand}
      underline={LinkUnderline.Hover}
      href={href}
      render={render}
    >
      {content}
    </Link>
  );

  return (
    <li
      {...liProps}
      // React's DOM types have no `part` attribute, so it is passed through a spread.
      {...{ part: 'root' }}
      className={cn('breadcrumbRoot', className)}
      data-current={current ? '' : undefined}
    >
      {showTooltip && showLabel && children ? <Tooltip title={children}>{entry}</Tooltip> : entry}
      {!current && showSeparator && (
        // The separator is decoration: the list already says how many levels there are.
        <span className="breadcrumbSeparator" aria-hidden="true">
          {separator ?? <ChevronRightIcon />}
        </span>
      )}
    </li>
  );
};
