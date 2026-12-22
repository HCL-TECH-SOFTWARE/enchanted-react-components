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
import type { CSSProperties, ReactNode } from "react";
import AddIcon from "@hcl-software/enchanted-icons-react/carbon/es/add";
import ChatIcon from "@hcl-software/enchanted-icons-react/carbon/es/chat";
import DownloadIcon from "@hcl-software/enchanted-icons-react/carbon/es/download";
import EditIcon from "@hcl-software/enchanted-icons-react/carbon/es/edit";
import OverflowMenuHorizontalIcon from "@hcl-software/enchanted-icons-react/carbon/es/overflow-menu--horizontal";
import PDFIcon from "@hcl-software/enchanted-icons-react/carbon/es/PDF";
import PasswordIcon from "@hcl-software/enchanted-icons-react/carbon/es/password";
import ScreenIcon from "@hcl-software/enchanted-icons-react/carbon/es/screen";
import ShareIcon from "@hcl-software/enchanted-icons-react/carbon/es/share";
import ThumbsUpIcon from "@hcl-software/enchanted-icons-react/carbon/es/thumbs-up";
import ThumbsUpFilledIcon from "@hcl-software/enchanted-icons-react/carbon/es/thumbs-up--filled";
import UserMultipleIcon from "@hcl-software/enchanted-icons-react/carbon/es/user--multiple";
import WifiIcon from "@hcl-software/enchanted-icons-react/carbon/es/wifi";
import { Alert, AlertType, AlertVariant } from "../../components/Alert";
import {
  Avatar,
  AvatarColor,
  AvatarSize,
  AvatarVariant,
} from "../../components/Avatar";
import { Breadcrumb } from "../../components/Breadcrumb";
import { Breadcrumbs } from "../../components/Breadcrumbs";
import {
  Button,
  ButtonColor,
  ButtonSize,
  ButtonVariant,
} from "../../components/Button";
import { Card } from "../../components/Card";
import { Header, HeaderSurface } from "../../components/Header";
import { Link } from "../../components/Link";
import { ListItem, ListItemSize } from "../../components/ListItem";
import { Tag, TagEmphasis, TagType } from "../../components/Tag";
import { pagePath } from "./data";
import type { KnowledgePage } from "./data";
import officePhoto from "./assets/office.jpg";

// Width of the Figma "Contents" box, its file card and the picture, none of which has a design token.
const CONTENTS_WIDTH = 360;
const FILE_CARD_WIDTH = 344;
const PICTURE_WIDTH = 535;
const PICTURE_HEIGHT = 280;

/** The page with a design in Figma. The other pages show a placeholder. */
export const DESIGNED_PAGE_ID = "guidelines";

const bodyStyle: CSSProperties = {
  margin: 0,
  fontFamily: "var(--font-family)",
  fontSize: "var(--type-body-md-font-size)",
  lineHeight: "var(--type-body-md-line-height)",
  color: "var(--color-text-primary)",
};

const headingStyle: CSSProperties = {
  margin: 0,
  fontFamily: "var(--font-family)",
  fontSize: "var(--type-heading-md-font-size)",
  lineHeight: "var(--type-heading-md-line-height)",
  fontWeight: "var(--type-heading-md-font-weight)",
  color: "var(--color-text-primary)",
};

const CONTENTS = [
  {
    id: "welcome",
    label: "Welcome to HCL! The first day can be hectic, so here's a list of things to remember:",
  },
  { id: "access", label: "Access to the office" },
  { id: "wfh", label: "Work from home" },
] as const;

const CHECKLIST: ReadonlyArray<{ icon: ReactNode; text: string }> = [
  { icon: <PasswordIcon />, text: "Get a set of keys to the office." },
  {
    icon: <ScreenIcon />,
    text: "Pick up your computer at the IT department. See the list of available hardware, or get reimbursed for bringing your own equipment.",
  },
  {
    icon: <UserMultipleIcon />,
    text: "Pick a desk. You can take any of the available desks not reserved for the day.",
  },
  {
    icon: <WifiIcon />,
    text: "Set up your computer. The Wi-Fi password is definitely not very secret.",
  },
];

interface PageScreenProps {
  spaceName: string;
  pages: ReadonlyArray<KnowledgePage>;
  pageId: string;
  onOpenPage: (id: string) => void;
  onOpenSpaces: () => void;
  /** Called by the actions that have nothing to open in the demo. */
  onAction: (message: string) => void;
}

const jumpTo = (id: string) => (event: { preventDefault: () => void }) => {
  event.preventDefault();
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
};

/** The page view of a space: breadcrumbs, title and actions, author, tags, and the article. */
export const PageScreen = ({
  spaceName,
  pages,
  pageId,
  onOpenPage,
  onOpenSpaces,
  onAction,
}: PageScreenProps) => {
  const [liked, setLiked] = useState(false);
  const trail = pagePath(pages, pageId) ?? [];
  const page = trail[trail.length - 1];
  const title = page?.title ?? "Untitled page";
  const designed = pageId === DESIGNED_PAGE_ID;

  const breadcrumbs = (
    <Breadcrumbs aria-label="Page path">
      <Breadcrumb
        href="#"
        linkProps={{
          onClick: (event) => {
            event.preventDefault();
            onOpenSpaces();
          },
        }}
      >
        {spaceName}
      </Breadcrumb>
      {trail.map((item, index) =>
        index === trail.length - 1 ? (
          <Breadcrumb key={item.id} current>
            {item.title}
          </Breadcrumb>
        ) : (
          <Breadcrumb
            key={item.id}
            href="#"
            linkProps={{
              onClick: (event) => {
                event.preventDefault();
                onOpenPage(item.id);
              },
            }}
          >
            {item.title}
          </Breadcrumb>
        )
      )}
    </Breadcrumbs>
  );

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        flex: 1,
        minInlineSize: 0,
        overflowY: "auto",
        background: "var(--color-background-primary)",
      }}
    >
      <Header
        surface={HeaderSurface.Primary}
        label={title}
        showBackButton={false}
        showIcon={false}
        showBreadcrumbs
        breadcrumbs={breadcrumbs}
        showActions
        actions={
          <>
            <Button
              variant={ButtonVariant.Outlined}
              color={ButtonColor.Neutral}
              size={ButtonSize.Medium}
              startIcon={liked ? <ThumbsUpFilledIcon /> : <ThumbsUpIcon />}
              aria-pressed={liked}
              onClick={() => setLiked((current) => !current)}
            >
              Like
            </Button>
            <Button
              variant={ButtonVariant.Outlined}
              color={ButtonColor.Neutral}
              size={ButtonSize.Medium}
              startIcon={<EditIcon />}
              onClick={() => onAction("The demo has no page editor.")}
            >
              Edit
            </Button>
            <Button
              variant={ButtonVariant.Outlined}
              color={ButtonColor.Neutral}
              size={ButtonSize.Medium}
              startIcon={<ChatIcon />}
              onClick={() => onAction("The demo has no comments.")}
            >
              Comments
            </Button>
            <Button
              variant={ButtonVariant.Outlined}
              color={ButtonColor.Neutral}
              size={ButtonSize.Medium}
              startIcon={<ShareIcon />}
              onClick={() => onAction("The demo does not share pages.")}
            >
              Share
            </Button>
            <Button
              variant={ButtonVariant.Outlined}
              color={ButtonColor.Neutral}
              size={ButtonSize.Medium}
              iconButton
              icon={<OverflowMenuHorizontalIcon />}
              aria-label="More actions"
            />
          </>
        }
      />

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "var(--gap-md)",
          paddingInline: "var(--padding-xl)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "var(--gap-sm)" }}>
          <Avatar
            variant={AvatarVariant.Circular}
            size={AvatarSize.Size24}
            color={AvatarColor.Teal}
            alt=""
          >
            AJ
          </Avatar>
          <span style={{ ...bodyStyle, color: "var(--color-text-secondary)" }}>Anthony Jones</span>
          <span
            aria-hidden="true"
            style={{
              inlineSize: "var(--stroke-default)",
              blockSize: 16,
              background: "var(--color-border-secondary)",
            }}
          />
          <span style={{ ...bodyStyle, color: "var(--color-text-secondary)" }}>4 min ago</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "var(--gap-xxs)" }}>
          <Tag type={TagType.Info} emphasis={TagEmphasis.Subtle}>
            Guidelines
          </Tag>
          <Button
            variant={ButtonVariant.Text}
            color={ButtonColor.Neutral}
            size={ButtonSize.Small}
            startIcon={<AddIcon />}
            onClick={() => onAction("The demo does not add tags.")}
          >
            Add tag
          </Button>
        </div>
      </div>

      {designed ? (
        <article
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "var(--gap-lg)",
            padding: "var(--padding-xl)",
            paddingBlockStart: "var(--padding-md)",
          }}
        >
          <nav
            aria-label="Contents"
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "var(--gap-md)",
              inlineSize: CONTENTS_WIDTH,
              maxInlineSize: "100%",
              boxSizing: "border-box",
              padding: "var(--padding-md)",
              border: "var(--stroke-default) solid var(--color-border-tertiary)",
              borderRadius: "var(--corner-radius-md)",
            }}
          >
            <p
              style={{
                ...bodyStyle,
                fontSize: "var(--type-heading-sm-font-size)",
                lineHeight: "var(--type-heading-sm-line-height)",
                fontWeight: "var(--type-heading-sm-font-weight)",
              }}
            >
              Contents
            </p>
            <ul
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "var(--gap-md)",
                margin: 0,
                paddingInlineStart: "var(--padding-lg)",
                color: "var(--color-brand-default)",
              }}
            >
              {CONTENTS.map((item) => (
                <li key={item.id} style={{ minInlineSize: 0 }}>
                  <Link
                    href={`#${item.id}`}
                    onClick={jumpTo(item.id)}
                    style={{
                      display: "block",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <h2 id="welcome" style={headingStyle}>
            Welcome to HCL! The first day can be hectic, so here&apos;s a list of things to remember:
          </h2>
          <div role="list" aria-label="First day checklist">
            {CHECKLIST.map((item) => (
              <ListItem
                key={item.text}
                role="listitem"
                size={ListItemSize.Medium}
                label={item.text}
                showIcon
                icon={item.icon}
              />
            ))}
          </div>
          <p style={bodyStyle}>
            The office is open every day from 9am to 9pm. You can access the building from Main St. or
            Park St. Parking is available at the Main St. side, including bike parking.
          </p>
          <div style={{ inlineSize: FILE_CARD_WIDTH, maxInlineSize: "100%" }}>
            <Card
              title="Health_Plan.pdf"
              description="PDF Document | 1.2 MB"
              avatar={{
                variant: AvatarVariant.Rounded,
                color: AvatarColor.Red,
                icon: <PDFIcon />,
                alt: "",
              }}
              headerActions={
                <Button
                  variant={ButtonVariant.Text}
                  color={ButtonColor.Neutral}
                  size={ButtonSize.Medium}
                  iconButton
                  icon={<DownloadIcon />}
                  aria-label="Download Health_Plan.pdf"
                  onClick={() => onAction("The demo does not save a file.")}
                />
              }
            />
          </div>

          <h2 id="access" style={headingStyle}>
            Access to the office
          </h2>
          <img
            src={officePhoto}
            alt="The office entrance"
            style={{
              inlineSize: PICTURE_WIDTH,
              maxInlineSize: "100%",
              blockSize: PICTURE_HEIGHT,
              objectFit: "cover",
              borderRadius: "var(--corner-radius-lg)",
            }}
          />
          <p style={bodyStyle}>
            You&apos;ll receive a key card on your first day from the receptionist. This card grants you
            24/7 access to the building. If you lose your card, contact facilities@hcl.com immediately so
            it can be deactivated.
          </p>
          <Alert type={AlertType.Info} variant={AlertVariant.Contained} showClose={false}>
            Visitors must sign in at the front desk. Each employee is allowed up to 2 visitors per day.
            Longer stays or larger groups must be pre-approved by office management.
          </Alert>

          <h2 id="wfh" style={headingStyle}>
            Work from home
          </h2>
          <p style={bodyStyle}>
            Acme supports a hybrid model. You&apos;re expected to be in the office a minimum of 2 days
            per week — Tuesdays and Thursdays are our designated anchor days.
          </p>
        </article>
      ) : (
        <p
          style={{
            ...bodyStyle,
            padding: "var(--padding-xl)",
            color: "var(--color-text-secondary)",
          }}
        >
          No demo page has been designed for &ldquo;{title}&rdquo; yet.
        </p>
      )}
    </div>
  );
};
