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

import type { ComponentProps, ReactNode } from "react";
import { Tabs as BaseTabs } from "@base-ui/react/tabs";
import { Tooltip } from "../Tooltip";
import { mergeClassName } from "../../utils/mergeClassName";

/**
 * Props of the {@link Tab}. Extends the Base UI `Tabs.Tab` props, which are passed through, so
 * `value`, `disabled`, `onClick` and `aria-*` work as on the primitive. The label is `children`.
 *
 * Not implemented from Figma, with the reason:
 * - `orientation`: set once on {@link Tabs} (`orientation`); the tab reads it from there.
 * - `selected`: the selected tab is the one whose `value` matches the `value` of {@link Tabs}.
 * - `state` (`default`, `hover`, `focus`, `active`): CSS states, not props.
 */
export interface TabProps extends ComponentProps<typeof BaseTabs.Tab> {
  /**
   * Icon shown before the label. Omit it to show none. Figma `startIcon` with `showStartIcon`.
   */
  startIcon?: ReactNode;
  /**
   * A {@link Badge} shown after the label, such as an unread count. Omit it to show none. Figma
   * `showBadge`. Pass `background={BadgeBackground.None}` so the badge has no ring. Give the tab an
   * `aria-label` that includes the count, for example "Inbox, 3 new".
   */
  badge?: ReactNode;
  /**
   * Shows a {@link Tooltip} beside the tab on hover and focus, with the tab's `aria-label` as its
   * text (or the label, when the tab has no `aria-label`). Figma `showTooltip`. Figma uses it only
   * on vertical tabs, for icon-only tabs; the component does not enforce that. It does not replace
   * the `aria-label`, which an icon-only tab still needs.
   * @default false
   */
  showTooltip?: boolean;
  /**
   * Label of the tab. Figma `label` with `showLabel`. Omit it for an icon-only tab, which needs an
   * `aria-label`.
   */
  children?: ReactNode;
}

/**
 * A single tab of a {@link Tabs} list. Selecting it shows the matching panel. Use it for 2 to 5
 * views of the same object or dialog; for browser-like tabs users can open and close, use
 * {@link TabDynamic}.
 *
 * It builds on the Base UI `Tabs.Tab`, which receives all other props, and must be rendered inside
 * {@link Tabs}. Restyle it with design tokens, the `style` prop, or `::part(root)` on the
 * `ThemeProvider` host.
 *
 * @example
 * ```tsx
 * <Tabs defaultValue="overview">
 *   <Tab value="overview">Overview</Tab>
 *   <Tab value="activity" badge={<Badge background={BadgeBackground.None}>3</Badge>}>Activity</Tab>
 * </Tabs>
 * ```
 */
export const Tab = ({
  startIcon,
  badge,
  showTooltip = false,
  children,
  className,
  ...props
}: TabProps) => {
  const tab = (
    <BaseTabs.Tab
      {...props}
      // React's DOM types have no `part` attribute, so it is passed through a spread.
      {...{ part: "root" }}
      className={mergeClassName("tabRoot", className)}
    >
      {startIcon && <span className="tabStartIcon">{startIcon}</span>}
      {children && (
        <span className="tabText">
          <span className="tabLabel">{children}</span>
        </span>
      )}
      {badge && <span className="tabBadge">{badge}</span>}
    </BaseTabs.Tab>
  );

  if (!showTooltip) return tab;
  const ariaLabel = props["aria-label"];
  return (
    // Figma places the tooltip beside the tab, so it opens on the right.
    <Tooltip
      title={typeof ariaLabel === "string" ? ariaLabel : children}
      side="right"
    >
      {tab}
    </Tooltip>
  );
};
