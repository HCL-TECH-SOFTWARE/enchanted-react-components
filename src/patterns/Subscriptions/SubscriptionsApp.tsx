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

import { useState } from "react";
import PanelExpansionIcon from "@hcl-software/enchanted-icons-react/carbon/es/panel-expansion";
import {
  Button,
  ButtonColor,
  ButtonSize,
  ButtonVariant,
} from "../../components/Button";
import { Header, HeaderSurface } from "../../components/Header";
import { DetailScreen } from "./DetailScreen";
import { ListScreen, ListView } from "./ListScreen";
import type { ListViewType } from "./ListScreen";
import { DEFAULT_SUBSCRIPTION, StatusFilter, SUBSCRIPTIONS } from "./data";
import type { StatusFilterType } from "./data";
import { SubscriptionsScreen } from "./navigation";
import type { SubscriptionsScreenType } from "./navigation";
import { SubscriptionsSidebar } from "./SubscriptionsSidebar";

// Height of the Figma frames (1280 × 720), which have no design token.
const FRAME_HEIGHT = 720;

/** Props of the {@link SubscriptionsApp}. */
export interface SubscriptionsAppProps {
  /** The screen to start on. */
  initialScreen?: SubscriptionsScreenType;
  /** The subscription the details screen shows when it is the first screen. */
  initialSubscriptionId?: string;
}

const PLACEHOLDER_TITLES: Partial<Record<SubscriptionsScreenType, string>> = {
  [SubscriptionsScreen.Dashboard]: "Dashboard",
  [SubscriptionsScreen.Customers]: "Customers",
};

/**
 * The Subscriptions demo: the sidebar, the list and the details screens, wired together. Rows, breadcrumbs,
 * the back button and the sidebar move between screens. Dashboard and Customers have no design yet.
 */
export const SubscriptionsApp = ({
  initialScreen = SubscriptionsScreen.List,
  initialSubscriptionId = DEFAULT_SUBSCRIPTION.id,
}: SubscriptionsAppProps) => {
  const [screen, setScreen] = useState<SubscriptionsScreenType>(initialScreen);
  const [subscriptionId, setSubscriptionId] = useState(initialSubscriptionId);
  const [collapsed, setCollapsed] = useState(false);
  // The list settings live here so they survive opening a subscription and coming back.
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<StatusFilterType>(StatusFilter.Active);
  const [view, setView] = useState<ListViewType>(ListView.List);

  const subscription =
    SUBSCRIPTIONS.find((item) => item.id === subscriptionId) ??
    DEFAULT_SUBSCRIPTION;
  const placeholderTitle = PLACEHOLDER_TITLES[screen];

  return (
    <div
      style={{
        display: "flex",
        blockSize: FRAME_HEIGHT,
        fontFamily: "var(--font-family)",
        background: "var(--color-background-canvas)",
        border: "var(--stroke-default) solid var(--color-border-tertiary)",
        borderRadius: "var(--corner-radius-lg)",
        overflow: "hidden",
      }}
    >
      {collapsed ? (
        // Figma has no collapsed sidebar, so this is only the way back to the full one.
        <div style={{ padding: "var(--padding-lg)" }}>
          <Button
            variant={ButtonVariant.Text}
            color={ButtonColor.Neutral}
            size={ButtonSize.Medium}
            iconButton
            icon={<PanelExpansionIcon />}
            aria-label="Expand sidebar"
            onClick={() => setCollapsed(false)}
          />
        </div>
      ) : (
        <SubscriptionsSidebar
          current={screen}
          onNavigate={setScreen}
          onCollapse={
            screen === SubscriptionsScreen.List
              ? () => setCollapsed(true)
              : undefined
          }
        />
      )}

      <main
        style={{
          display: "flex",
          flexDirection: "column",
          flex: 1,
          minInlineSize: 0,
          overflowY: "auto",
        }}
      >
        {screen === SubscriptionsScreen.List ? (
          <ListScreen
            query={query}
            onQueryChange={setQuery}
            status={status}
            onStatusChange={setStatus}
            view={view}
            onViewChange={setView}
            onOpen={(id) => {
              setSubscriptionId(id);
              setScreen(SubscriptionsScreen.Detail);
            }}
          />
        ) : null}
        {screen === SubscriptionsScreen.Detail ? (
          <DetailScreen
            subscription={subscription}
            onBack={() => setScreen(SubscriptionsScreen.List)}
            onOpenCustomer={() => setScreen(SubscriptionsScreen.Customers)}
          />
        ) : null}
        {placeholderTitle ? (
          <Header
            surface={HeaderSurface.Canvas}
            label={placeholderTitle}
            showIcon={false}
            showBackButton={false}
            showBreadcrumbs={false}
            showActions={false}
            showDescription
            description="No demo screen has been designed for this page yet."
          />
        ) : null}
      </main>
    </div>
  );
};
