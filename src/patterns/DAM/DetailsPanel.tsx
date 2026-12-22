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

import type { ReactNode } from "react";
import DocumentIcon from "@hcl-software/enchanted-icons-react/carbon/es/document";
import FolderIcon from "@hcl-software/enchanted-icons-react/carbon/es/folder";
import { Avatar, AvatarColor, AvatarSize, AvatarVariant } from "../../components/Avatar";
import { ListItem, ListItemSize } from "../../components/ListItem";
import { Panel, PanelPlacement } from "../../components/Panel";
import { Tab } from "../../components/Tab";
import { Tabs } from "../../components/Tabs";
import { Tooltip } from "../../components/Tooltip";
import { INSIGHTS, KIND_INFO, formatDate } from "./data";
import type { Asset } from "./data";

/** The tabs of the details panel. */
export const DetailsTab = {
  Details: "details",
  Insights: "insights",
  Activity: "activity",
} as const;

export type DetailsTabType = (typeof DetailsTab)[keyof typeof DetailsTab];

interface DetailsPanelProps {
  asset: Asset;
  /** Names of the folders from the root down to the folder of the asset. */
  location: string;
  tab: DetailsTabType;
  onTabChange: (tab: DetailsTabType) => void;
  onClose: () => void;
}

const textStyle = (size: "sm" | "md", color: "primary" | "secondary") => ({
  margin: 0,
  fontSize: `var(--type-body-${size}-font-size)`,
  lineHeight: `var(--type-body-${size}-line-height)`,
  color: `var(--color-text-${color})`,
});

/** A small label above its value. */
const Field = ({ label, children }: { label: string; children: ReactNode }) => (
  <div
    style={{
      display: "flex",
      flexDirection: "column",
      gap: "var(--gap-xxxs)",
      minInlineSize: 0,
    }}
  >
    <p style={textStyle("sm", "secondary")}>{label}</p>
    <div style={textStyle("md", "primary")}>{children}</div>
  </div>
);

const ListFrame = ({ children }: { children: ReactNode }) => (
  <div
    style={{
      display: "flex",
      flexDirection: "column",
      paddingBlockStart: "var(--padding-md)",
      paddingInline: "var(--padding-md)",
    }}
  >
    {children}
  </div>
);

/**
 * The details of the selected asset, in a panel after the main view: its properties, where it is used
 * (Insights, the tab the Figma frame shows) and its activity. Rows of Insights show their full path in a
 * Tooltip, since the row cuts it off.
 */
export const DetailsPanel = ({
  asset,
  location,
  tab,
  onTabChange,
  onClose,
}: DetailsPanelProps) => {
  const info = KIND_INFO[asset.kind];

  return (
    <Panel
      title={asset.name}
      placement={PanelPlacement.End}
      showIcon
      icon={info.icon}
      showHeaderActions={false}
      disablePadding
      onClose={onClose}
      closeLabel="Close details"
      // The Figma panel sits on background/primary; the Panel has no surface property yet, so it is set here.
      style={{ background: "var(--color-background-primary)", flexShrink: 0 }}
    >
      {/* Figma: the tabs are inset 16px from the panel edge while their line spans the full width. */}
      <div
        style={{
          paddingInline: "var(--padding-lg)",
          borderBlockEnd:
            "var(--stroke-default) solid var(--color-border-secondary)",
        }}
      >
        <Tabs
          value={tab}
          onValueChange={(value) => onTabChange(value as DetailsTabType)}
          showDivider={false}
          aria-label="Asset details"
        >
          <Tab value={DetailsTab.Details}>Details</Tab>
          <Tab value={DetailsTab.Insights}>Insights</Tab>
          <Tab value={DetailsTab.Activity}>Activity</Tab>
        </Tabs>
      </div>

      {tab === DetailsTab.Details ? (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "var(--gap-lg)",
            padding: "var(--padding-lg)",
          }}
        >
          <Field label="Type">{info.label}</Field>
          <Field label="Size">{asset.size}</Field>
          <Field label="Modified">{formatDate(asset.modified)}</Field>
          <Field label="Owner">{asset.owner}</Field>
          <Field label="Location">{location}</Field>
        </div>
      ) : null}

      {tab === DetailsTab.Insights ? (
        <ListFrame>
          {INSIGHTS.map((item, index) => (
            <Tooltip
              key={item.id}
              title={
                <>
                  {item.fullPath}
                  <br />
                  Added {item.added}
                </>
              }
            >
              <ListItem
                // Keyboard users reach the tooltip through focus, since the row has no other control.
                tabIndex={0}
                size={ListItemSize.Medium}
                label={item.name}
                showAvatar
                avatar={
                  <Avatar
                    variant={AvatarVariant.Rounded}
                    size={AvatarSize.Size24}
                    color={
                      item.kind === "content"
                        ? AvatarColor.Blue
                        : AvatarColor.Orange
                    }
                    icon={
                      item.kind === "content" ? <DocumentIcon /> : <FolderIcon />
                    }
                    alt=""
                  />
                }
                showDescription
                description={item.path}
                showDescriptionIcon
                descriptionIcon={<FolderIcon />}
                showDivider={index < INSIGHTS.length - 1}
              />
            </Tooltip>
          ))}
        </ListFrame>
      ) : null}

      {tab === DetailsTab.Activity ? (
        <ListFrame>
          {[
            { id: "modified", label: "Modified", when: asset.modified },
            { id: "viewed", label: "Viewed by you", when: "2023-04-12T08:15:00Z" },
            { id: "created", label: "Uploaded", when: "2023-03-02T10:00:00Z" },
          ].map((event, index, all) => (
            <ListItem
              key={event.id}
              label={event.label}
              showDescription
              description={`${asset.owner} · ${formatDate(event.when)}`}
              showDivider={index < all.length - 1}
            />
          ))}
        </ListFrame>
      ) : null}
    </Panel>
  );
};
