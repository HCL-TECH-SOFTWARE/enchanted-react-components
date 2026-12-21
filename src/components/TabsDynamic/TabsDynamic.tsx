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
import AddIcon from '@hcl-software/enchanted-icons-react/carbon/es/add';
import OverflowIcon from '@hcl-software/enchanted-icons-react/carbon/es/overflow-menu--horizontal';
import { Button, ButtonColor, ButtonVariant } from '../Button';
import { TabDynamicSurface, TabDynamicSurfaceContext } from '../TabDynamic/TabDynamicSurfaceContext';
import type { TabDynamicSurfaceType } from '../TabDynamic/TabDynamicSurfaceContext';
import { Tooltip } from '../Tooltip';
import { mergeClassName } from '../../utils/mergeClassName';

/**
 * Props of the {@link TabsDynamic}. Extends the Base UI `Tabs.Root` props, which are passed through,
 * so `value`, `defaultValue` and `onValueChange` work as on the primitive. The tabs are `children`.
 */
export interface TabsDynamicProps extends ComponentProps<typeof BaseTabs.Root> {
  /**
   * The background the strip sits on, passed to every {@link TabDynamic} inside it: `canvas` (the
   * selected tab is `background/primary`) or `primary` (the selected tab is tinted and its close
   * button is brand). Figma `surface`.
   * @default TabDynamicSurface.Canvas
   */
  surface?: TabDynamicSurfaceType;
  /**
   * Shows the overflow button after the tabs. Turn it on only when the tabs need more space than
   * they have. Figma `showOverflowButton`. The button only calls `onOverflowClick`: the component does
   * not render a menu, so listing the hidden tabs, for example in a `Menu`, is up to the app.
   * @default false
   */
  showOverflowButton?: boolean;
  /**
   * Shows the add button ("New tab") after the tabs. Figma `showAddButton`. The default is read
   * from the Figma example, which shows it, not from the property's stored default.
   * @default true
   */
  showAddButton?: boolean;
  /** Called when the user clicks the add button. Create the new tab here. */
  onAddClick?: () => void;
  /** Called when the user clicks the overflow button. */
  onOverflowClick?: () => void;
  /**
   * Accessible name of the add button. Figma names it "New tab".
   * @default 'New tab'
   */
  addLabel?: string;
  /**
   * Accessible name of the overflow button. Figma gives no text, so this is a default of the
   * library.
   * @default 'More tabs'
   */
  overflowLabel?: string;
  /**
   * The panels, one {@link TabsPanel} per tab, rendered below the strip. Not a Figma property;
   * Figma places `Tabs.Panel` below the strip.
   */
  panels?: ReactNode;
}

/**
 * A strip of {@link TabDynamic} tabs for documents or views that users open and close, with an
 * optional add button and overflow button, each with a {@link Tooltip}. For a fixed set of views, use {@link Tabs}. Put it in
 * the tabs slot of a section header, which provides the height, background and padding.
 *
 * It builds on the Base UI `Tabs.Root` and `Tabs.List`. The buttons sit beside the list, not in it,
 * so the list only holds tabs. Arrow keys move between tabs. The component keeps no list of tabs:
 * add and remove {@link TabDynamic} children yourself in `onAddClick` and each tab's `onClose`.
 * Restyle it with design tokens, the `style` prop, or `::part(root)` on the `ThemeProvider` host.
 *
 * @example
 * ```tsx
 * <TabsDynamic value={active} onValueChange={setActive} onAddClick={openNew}>
 *   {tabs.map((tab) => (
 *     <TabDynamic key={tab.id} value={tab.id} onClose={() => close(tab.id)}>{tab.title}</TabDynamic>
 *   ))}
 * </TabsDynamic>
 * ```
 */
export const TabsDynamic = ({
  surface = TabDynamicSurface.Canvas,
  showOverflowButton = false,
  showAddButton = true,
  onAddClick,
  onOverflowClick,
  addLabel = 'New tab',
  overflowLabel = 'More tabs',
  panels,
  children,
  className,
  ...props
}: TabsDynamicProps) => (
  <BaseTabs.Root
    {...props}
    // React's DOM types have no `part` attribute, so it is passed through a spread.
    {...{ part: 'root' }}
    className={mergeClassName('tabsDynamicRoot', className)}
    data-surface={surface}
  >
    <div className="tabsDynamicStrip">
      <BaseTabs.List className="tabsDynamicList">
        <TabDynamicSurfaceContext value={surface}>{children}</TabDynamicSurfaceContext>
      </BaseTabs.List>
      {showOverflowButton && (
        <Tooltip title={overflowLabel}>
          <Button
            variant={ButtonVariant.Text}
            color={ButtonColor.Neutral}
            iconButton
            icon={<OverflowIcon />}
            aria-label={overflowLabel}
            onClick={onOverflowClick}
          />
        </Tooltip>
      )}
      {showAddButton && (
        <Tooltip title={addLabel}>
          <Button
            variant={ButtonVariant.Text}
            color={ButtonColor.Neutral}
            iconButton
            icon={<AddIcon />}
            aria-label={addLabel}
            onClick={onAddClick}
          />
        </Tooltip>
      )}
    </div>
    {panels}
  </BaseTabs.Root>
);
