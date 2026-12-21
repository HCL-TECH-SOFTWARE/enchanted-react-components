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

import type { MouseEvent } from "react";
import PanelExpansionIcon from "@hcl-software/enchanted-icons-react/carbon/es/panel-expansion";
import {
  Button,
  ButtonColor,
  ButtonSize,
  ButtonVariant,
} from "../../components/Button";
import { Panel } from "../../components/Panel";
import {
  SidebarListItem,
  SidebarListItemCurrent,
} from "../../components/SidebarListItem";
import { SubscriptionsScreen } from "./navigation";
import type { SubscriptionsScreenType } from "./navigation";

// The Figma sidebar is 240px wide; the Panel defaults to 320px, so its width is set here.
const SIDEBAR_WIDTH = 240;

interface SubscriptionsSidebarProps {
  /** The sidebar entry to mark as the current page. The details screen belongs to "All subscriptions". */
  current: SubscriptionsScreenType;
  /** Called with the screen of the clicked entry. */
  onNavigate: (screen: SubscriptionsScreenType) => void;
  /** Called by the collapse button in the header. Without it the button is not shown. */
  onCollapse?: () => void;
}

const ITEMS = [
  { label: "Dashboard", screen: SubscriptionsScreen.Dashboard },
  { label: "All subscriptions", screen: SubscriptionsScreen.List },
  { label: "Customers", screen: SubscriptionsScreen.Customers },
] as const;

/** The section navigation shared by the Subscriptions screens. */
export const SubscriptionsSidebar = ({
  current,
  onNavigate,
  onCollapse,
}: SubscriptionsSidebarProps) => {
  const currentScreen =
    current === SubscriptionsScreen.Detail ? SubscriptionsScreen.List : current;
  return (
    <Panel
      title="Subscriptions"
      showClose={false}
      // The list carries its own inset so the item text lines up with the title.
      disablePadding
      showHeaderActions={Boolean(onCollapse)}
      style={{ inlineSize: SIDEBAR_WIDTH }}
      headerActions={
        <Button
          variant={ButtonVariant.Text}
          color={ButtonColor.Neutral}
          size={ButtonSize.Medium}
          iconButton
          icon={<PanelExpansionIcon />}
          aria-label="Collapse sidebar"
          onClick={onCollapse}
        />
      }
    >
      <nav aria-label="Subscriptions" style={{ padding: "var(--padding-md)" }}>
        <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
          {ITEMS.map((item) => (
            <SidebarListItem
              key={item.screen}
              label={item.label}
              href="#"
              current={
                item.screen === currentScreen
                  ? SidebarListItemCurrent.True
                  : SidebarListItemCurrent.False
              }
              showIcon={false}
              showExpandColumn={false}
              // The click bubbles from the link; the demo navigates instead of following the "#" href.
              onClick={(event: MouseEvent<HTMLLIElement>) => {
                event.preventDefault();
                onNavigate(item.screen);
              }}
            />
          ))}
        </ul>
      </nav>
    </Panel>
  );
};
