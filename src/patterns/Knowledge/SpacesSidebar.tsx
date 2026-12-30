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
import ArchiveIcon from "@hcl-software/enchanted-icons-react/carbon/es/archive";
import LockedIcon from "@hcl-software/enchanted-icons-react/carbon/es/locked";
import Network4Icon from "@hcl-software/enchanted-icons-react/carbon/es/network--4";
import PanelExpansionIcon from "@hcl-software/enchanted-icons-react/carbon/es/panel-expansion";
import RecentlyViewedIcon from "@hcl-software/enchanted-icons-react/carbon/es/recently-viewed";
import ViewIcon from "@hcl-software/enchanted-icons-react/carbon/es/view";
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
import { SpacesSection } from "./navigation";
import type { SpacesSectionType } from "./navigation";

// The Figma sidebar is 240px wide; the Panel defaults to 320px, so its width is set here.
const SIDEBAR_WIDTH = 240;

interface SpacesSidebarProps {
  /** The entry to mark as the current page. */
  current: SpacesSectionType;
  /** Called with the section of the clicked entry. */
  onNavigate: (section: SpacesSectionType) => void;
  /** Called by the collapse button in the header. */
  onCollapse: () => void;
}

const ITEMS = [
  { label: "Recent", section: SpacesSection.Recent, icon: <RecentlyViewedIcon /> },
  { label: "All spaces", section: SpacesSection.All, icon: <Network4Icon /> },
  { label: "My spaces", section: SpacesSection.Mine, icon: <Network4Icon /> },
  { label: "Archive", section: SpacesSection.Archive, icon: <ArchiveIcon /> },
  { label: "Private", section: SpacesSection.Private, icon: <LockedIcon /> },
  { label: "Public", section: SpacesSection.Public, icon: <ViewIcon /> },
] as const;

/** The navigation of the spaces overview. */
export const SpacesSidebar = ({
  current,
  onNavigate,
  onCollapse,
}: SpacesSidebarProps) => (
  <Panel
    title="Spaces"
    showClose={false}
    disablePadding
    style={{ inlineSize: SIDEBAR_WIDTH, flexShrink: 0 }}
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
    <nav aria-label="Spaces" style={{ padding: "var(--padding-md)" }}>
      <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
        {ITEMS.map((item) => (
          <SidebarListItem
            key={item.section}
            label={item.label}
            href="#"
            icon={item.icon}
            current={
              item.section === current
                ? SidebarListItemCurrent.True
                : SidebarListItemCurrent.False
            }
            showExpandColumn={false}
            // The click bubbles from the link; the demo navigates instead of following the "#" href.
            onClick={(event: MouseEvent<HTMLLIElement>) => {
              event.preventDefault();
              onNavigate(item.section);
            }}
          />
        ))}
      </ul>
    </nav>
  </Panel>
);
