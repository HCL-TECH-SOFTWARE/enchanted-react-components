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
import { Tabs as BaseTabs } from '@base-ui/react/tabs';
import { mergeClassName } from '../../utils/mergeClassName';

/**
 * Props of the {@link Tabs}. Extends the Base UI `Tabs.Root` props, which are passed through, so
 * `value`, `defaultValue`, `onValueChange` and `orientation` work as on the primitive. The tabs are
 * `children`.
 */
export interface TabsProps extends ComponentProps<typeof BaseTabs.Root> {
  /**
   * Draws a 1px line along the list: at the bottom of a horizontal list, where the selected tab's
   * underline sits, and at the end of a vertical list, between the tabs and the panel. Figma
   * `showDivider`.
   * @default true
   */
  showDivider?: boolean;
  /**
   * The panels, one {@link TabsPanel} per tab, rendered after the list: below it for
   * `orientation="horizontal"` and beside it for `orientation="vertical"`. Not a Figma property;
   * Figma places `Tabs.Panel` next to the list.
   */
  panels?: ReactNode;
}

/**
 * Groups {@link Tab}s in a list, with an indicator under or beside the selected one, for switching
 * between 2 to 5 views of the same object or dialog. For browser-like tabs users can open and
 * close, use {@link TabsDynamic}.
 *
 * It builds on the Base UI `Tabs.Root`, `Tabs.List` and `Tabs.Indicator`; the first tab is selected
 * by default. Arrow keys move focus between tabs, and Enter or Space selects the focused one.
 * Restyle it with design tokens, the `style` prop, or `::part(root)` on the `ThemeProvider` host.
 *
 * @example
 * ```tsx
 * <Tabs
 *   defaultValue="overview"
 *   panels={
 *     <>
 *       <TabsPanel value="overview">Overview content</TabsPanel>
 *       <TabsPanel value="activity">Activity content</TabsPanel>
 *     </>
 *   }
 * >
 *   <Tab value="overview">Overview</Tab>
 *   <Tab value="activity">Activity</Tab>
 * </Tabs>
 * ```
 */
export const Tabs = ({ showDivider = true, panels, children, className, ...props }: TabsProps) => (
  <BaseTabs.Root
    {...props}
    // React's DOM types have no `part` attribute, so it is passed through a spread.
    {...{ part: 'root' }}
    className={mergeClassName('tabsRoot', className)}
  >
    <BaseTabs.List className="tabsList" data-divider={showDivider || undefined}>
      {children}
      <BaseTabs.Indicator className="tabsIndicator" />
    </BaseTabs.List>
    {panels}
  </BaseTabs.Root>
);

/** Props of the {@link TabsPanel}. Extends the Base UI `Tabs.Panel` props, which are passed through. */
/** Props of {@link TabsPanel}. */
// The panel adds no props of its own; the interface is still exported as the guide requires.
// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface TabsPanelProps extends ComponentProps<typeof BaseTabs.Panel> {}

/**
 * The content shown when the {@link Tab} with the same `value` is selected. Pass it in the `panels`
 * prop of {@link Tabs}. It builds on the Base UI `Tabs.Panel` and has no styles of its own.
 *
 * @example
 * ```tsx
 * <TabsPanel value="overview">Overview content</TabsPanel>
 * ```
 */
export const TabsPanel = (props: TabsPanelProps) => <BaseTabs.Panel {...props} />;
