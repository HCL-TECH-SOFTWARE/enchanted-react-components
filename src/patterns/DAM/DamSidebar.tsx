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

import type { MouseEvent, ReactNode } from "react";
import ArchiveIcon from "@hcl-software/enchanted-icons-react/carbon/es/archive";
import ArrowsVerticalIcon from "@hcl-software/enchanted-icons-react/carbon/es/arrows--vertical";
import FolderIcon from "@hcl-software/enchanted-icons-react/carbon/es/folder";
import PanelExpansionIcon from "@hcl-software/enchanted-icons-react/carbon/es/panel-expansion";
import RecentlyViewedIcon from "@hcl-software/enchanted-icons-react/carbon/es/recently-viewed";
import SecurityIcon from "@hcl-software/enchanted-icons-react/carbon/es/security";
import SettingsIcon from "@hcl-software/enchanted-icons-react/carbon/es/settings";
import StarIcon from "@hcl-software/enchanted-icons-react/carbon/es/star";
import TrashCanIcon from "@hcl-software/enchanted-icons-react/carbon/es/trash-can";
import {
  Button,
  ButtonColor,
  ButtonSize,
  ButtonVariant,
} from "../../components/Button";
import { Meter } from "../../components/Meter";
import { Panel } from "../../components/Panel";
import {
  SidebarListItem,
  SidebarListItemCurrent,
} from "../../components/SidebarListItem";
import { DamSection } from "./navigation";
import type { DamSectionType } from "./navigation";

// The Figma sidebar is 240px wide; the Panel defaults to 320px, so its width is set here.
const SIDEBAR_WIDTH = 240;

interface DamSidebarProps {
  /** The sidebar entry to mark as the current page. */
  current: DamSectionType;
  /** Called with the section of the clicked entry. */
  onNavigate: (section: DamSectionType) => void;
  /** Called by the collapse button in the header. */
  onCollapse: () => void;
}

interface SidebarEntry {
  label: string;
  section: DamSectionType;
  icon: ReactNode;
}

const MAIN_ITEMS: ReadonlyArray<SidebarEntry> = [
  { label: "Recent", section: DamSection.Recent, icon: <RecentlyViewedIcon /> },
  { label: "Files", section: DamSection.Files, icon: <FolderIcon /> },
  { label: "Approvals", section: DamSection.Approvals, icon: <SecurityIcon /> },
  { label: "Channels", section: DamSection.Channels, icon: <ArrowsVerticalIcon /> },
  { label: "Favorites", section: DamSection.Favorites, icon: <StarIcon /> },
  { label: "Settings", section: DamSection.Settings, icon: <SettingsIcon /> },
];

const FOOTER_ITEMS: ReadonlyArray<SidebarEntry> = [
  { label: "Archive", section: DamSection.Archive, icon: <ArchiveIcon /> },
  { label: "Trash", section: DamSection.Trash, icon: <TrashCanIcon /> },
];

// The Figma meter fills a little under half of the rail while its text reads "456 MB of 1TB used", so
// the two do not agree. The demo keeps both as designed; the numbers are sample data.
const STORAGE_FILL = 44;

/** The navigation of the DAM sections, with the storage meter at the bottom. */
export const DamSidebar = ({
  current,
  onNavigate,
  onCollapse,
}: DamSidebarProps) => {
  const renderItem = (entry: SidebarEntry) => (
    <SidebarListItem
      key={entry.section}
      label={entry.label}
      href="#"
      icon={entry.icon}
      current={
        entry.section === current
          ? SidebarListItemCurrent.True
          : SidebarListItemCurrent.False
      }
      showExpandColumn={false}
      // The click bubbles from the link; the demo navigates instead of following the "#" href.
      onClick={(event: MouseEvent<HTMLLIElement>) => {
        event.preventDefault();
        onNavigate(entry.section);
      }}
    />
  );

  return (
    <Panel
      title="Digital assets"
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
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          blockSize: "100%",
          boxSizing: "border-box",
          paddingInline: "var(--padding-md)",
          paddingBlockEnd: "var(--padding-md)",
        }}
      >
        <nav aria-label="Digital assets">
          <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
            {MAIN_ITEMS.map(renderItem)}
          </ul>
        </nav>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "var(--gap-md)",
          }}
        >
          <nav aria-label="Archive and trash">
            <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
              {FOOTER_ITEMS.map(renderItem)}
            </ul>
          </nav>
          <hr
            style={{
              margin: 0,
              border: 0,
              blockSize: "var(--stroke-default)",
              background: "var(--color-border-secondary)",
            }}
          />
          <div style={{ paddingInline: "var(--padding-md)" }}>
            <Meter
              label="Storage"
              value={STORAGE_FILL}
              valueLabel="456 MB of 1TB used"
            />
          </div>
        </div>
      </div>
    </Panel>
  );
};
