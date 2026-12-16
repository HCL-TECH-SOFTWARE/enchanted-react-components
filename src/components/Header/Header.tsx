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

import { createElement } from "react";
import type { ComponentProps, ReactNode } from "react";
import ArrowLeftIcon from "@hcl-software/enchanted-icons-react/carbon/es/arrow--left";
import EditIcon from "@hcl-software/enchanted-icons-react/carbon/es/edit";
import { cn } from "../../utils/cn";
import { Avatar, AvatarSize, AvatarVariant } from "../Avatar";
import { Button, ButtonColor, ButtonSize, ButtonVariant } from "../Button";
import { Tooltip } from "../Tooltip";

/** Title size and vertical spacing of a {@link Header}. Maps to the Figma `size` property. */
export const HeaderSize = {
  /** `heading/md` title, `body/md` description and subheader, `padding/xl` at the sides. The default. */
  Medium: "medium",
  /** `heading/sm` title, `body/sm` description and subheader, `padding/md` at the sides. */
  Small: "small",
} as const;

/** Union of the {@link HeaderSize} values. */
export type HeaderSizeType = (typeof HeaderSize)[keyof typeof HeaderSize];

/** Background of a {@link Header}. Maps to the Figma `surface` property. */
export const HeaderSurface = {
  /** `background/primary`. Use when the header sits on a raised surface. The default. */
  Primary: "primary",
  /** `background/canvas`. Use when the header sits directly on the page canvas. */
  Canvas: "canvas",
} as const;

/** Union of the {@link HeaderSurface} values. */
export type HeaderSurfaceType =
  (typeof HeaderSurface)[keyof typeof HeaderSurface];

/** Heading level of the title, `1` to `6`. */
export type HeaderTitleLevel = 1 | 2 | 3 | 4 | 5 | 6;

/**
 * Props of the {@link Header}. Extends the attributes of the `header` element, which are passed
 * through, except `title`, which is not used: the title is `label`, as in Figma.
 */
export interface HeaderProps extends Omit<ComponentProps<"header">, "title"> {
  /**
   * Title size and spacing. Figma `size`.
   * @default HeaderSize.Medium
   */
  size?: HeaderSizeType;
  /**
   * Background of the header. Figma `surface`. Set the same `surface` on a `TabsDynamic` in the
   * `tabs` slot, because the header does not pass it down.
   * @default HeaderSurface.Primary
   */
  surface?: HeaderSurfaceType;
  /** Title text, rendered as a heading. Figma `label`. */
  label?: string;
  /**
   * Heading level of the title. Not a Figma property; the title is the page heading, so the
   * default is `1`. Pick the level that fits the page outline.
   * @default 1
   */
  labelLevel?: HeaderTitleLevel;
  /**
   * Shows `breadcrumbs` above the title row. Figma `showBreadcrumbs`. The Figma default is on, but
   * the trail is page content, so nothing shows until you pass `breadcrumbs`.
   * @default true
   */
  showBreadcrumbs?: boolean;
  /**
   * The trail above the title row, usually a `Breadcrumbs`. Figma has no property for it: the
   * trail is a nested instance.
   */
  breadcrumbs?: ReactNode;
  /**
   * Shows a back button before the title. Not a Figma property: the Figma button has no visibility
   * toggle and is always shown. Pass `onBackClick` to react to it.
   * @default true
   */
  showBackButton?: boolean;
  /**
   * Shows `icon` before the title. Figma `showIcon`. The icon and the avatar never show together:
   * while `showAvatar` is on, the avatar replaces the icon.
   * @default true
   */
  showIcon?: boolean;
  /** Icon shown before the title while `showIcon` is on. Figma `icon`. */
  icon?: ReactNode;
  /**
   * Shows `avatar` in place of the icon. Figma `showAvatar`.
   * @default false
   */
  showAvatar?: boolean;
  /**
   * Replaces the default 32px circular {@link Avatar} of Figma, which shows a person icon. Pass an
   * `Avatar` with `size={AvatarSize.Size32}`. Figma has no property for it.
   */
  avatar?: ReactNode;
  /**
   * Shows `description` under the title. Use it or `showSubheader`, not both. Figma `showDescription`.
   * @default false
   */
  showDescription?: boolean;
  /** Short line under the title, such as "16 participants". Figma `description`. */
  description?: string;
  /**
   * Shows an edit button after the title. Pass `onEditClick` to react to it. Figma `showEditButton`.
   * @default false
   */
  showEditButton?: boolean;
  /**
   * Shows `tag` after the title. Figma `showTag`.
   * @default false
   */
  showTag?: boolean;
  /** A {@link Tag} shown after the title while `showTag` is on. Figma has no property for it. */
  tag?: ReactNode;
  /**
   * Shows `actions` at the end of the title row. Figma `showActions`.
   * @default true
   */
  showActions?: boolean;
  /**
   * Buttons at the end of the title row, such as an outlined and a contained Button. Figma `actions`.
   */
  actions?: ReactNode;
  /**
   * Shows `subheader` as a full-width row under the title row. Use it or `showDescription`, not
   * both. Figma `showSubheader`.
   * @default false
   */
  showSubheader?: boolean;
  /** Intro text under the whole title row. Figma `subheader`. */
  subheader?: string;
  /**
   * Shows `tabs` and a divider under them. Figma `showTabs`. Pass a `Tabs` with `showDivider`
   * off, because the header draws the line.
   * @default false
   */
  showTabs?: boolean;
  /** Tab strip below the title row, usually a {@link Tabs}. Figma `tabs`. */
  tabs?: ReactNode;
  /**
   * Shows a line at the bottom edge. Figma `showDivider`. While it is off, the line still appears
   * when `scrolled` is on; while it is on, `scrolled` adds nothing. With `showTabs`, the line under
   * the tabs is the only line, so neither prop adds a second one.
   * @default false
   */
  showDivider?: boolean;
  /**
   * Shows the bottom line because the content below has scrolled under the header. Has no effect
   * while `showDivider` is on or the tabs show their own line. Not a Figma
   * property; Figma describes this state, so it is set in code. Drive it from the scroll position
   * of the content, as the Dialog does for its dividers.
   * @default false
   */
  scrolled?: boolean;
  /** Called when the back button is clicked. */
  onBackClick?: () => void;
  /** Called when the edit button is clicked. */
  onEditClick?: () => void;
  /**
   * Accessible name and tooltip of the back button. Not a Figma property; it exists so the label
   * can be translated.
   * @default 'Back'
   */
  backLabel?: string;
  /**
   * Accessible name and tooltip of the edit button. Not a Figma property; it exists so the label
   * can be translated.
   * @default 'Edit'
   */
  editLabel?: string;
}

/** An icon-only text Button with a Tooltip, as the back and edit buttons of the header are. */
const HeaderIconButton = ({
  label,
  icon,
  size,
  onClick,
}: {
  label: string;
  icon: ReactNode;
  size: typeof ButtonSize.Medium | typeof ButtonSize.Small;
  onClick?: () => void;
}) => (
  <Tooltip title={label}>
    <Button
      variant={ButtonVariant.Text}
      color={ButtonColor.Neutral}
      size={size}
      iconButton
      icon={icon}
      aria-label={label}
      onClick={onClick}
    />
  </Tooltip>
);

/**
 * Header of a page or section: optional breadcrumbs above a title row (back button, icon or
 * avatar, title, description, edit button, tag and actions), an optional full-width subheader,
 * optional tabs and a divider. Use it at the top of a page; for a compact header of a panel or
 * work area, use SectionHeader.
 *
 * It has no Base UI primitive and renders a `header` element, with the title as a heading
 * (level 1 unless `labelLevel` says otherwise). It adds no state: every control reports through
 * a callback. Styles live in the `ThemeProvider` boundary; override with tokens or `::part(root)`.
 *
 * @example
 * ```tsx
 * <Header
 *   label="Customers"
 *   icon={<UserIcon />}
 *   breadcrumbs={<Breadcrumbs>...</Breadcrumbs>}
 *   actions={<Button variant="contained">Add customer</Button>}
 *   onBackClick={goBack}
 * />
 * ```
 */
export const Header = ({
  size = HeaderSize.Medium,
  surface = HeaderSurface.Primary,
  label,
  labelLevel = 1,
  showBreadcrumbs = true,
  breadcrumbs,
  showBackButton = true,
  showIcon = true,
  icon,
  showAvatar = false,
  avatar,
  showDescription = false,
  description,
  showEditButton = false,
  showTag = false,
  tag,
  showActions = true,
  actions,
  showSubheader = false,
  subheader,
  showTabs = false,
  tabs,
  showDivider = false,
  scrolled = false,
  onBackClick,
  onEditClick,
  backLabel = "Back",
  editLabel = "Edit",
  className,
  ...props
}: HeaderProps) => {
  // The tab strip draws its own line at the bottom edge, so the root line must not stack on it.
  const hasTabs = showTabs && Boolean(tabs);
  // The icon and the avatar are alternatives for the same slot.
  const showIconSlot = showIcon && Boolean(icon) && !showAvatar;
  return (
    <header
      {...props}
      // React's DOM types have no `part` attribute, so it is passed through a spread.
      {...{ part: "root" }}
      className={cn("headerRoot", className)}
      data-size={size}
      data-surface={surface}
      data-divider={(showDivider || scrolled) && !hasTabs ? "" : undefined}
    >
      <div className="headerBlock">
        {showBreadcrumbs && breadcrumbs && (
          <div className="headerBreadcrumbs">{breadcrumbs}</div>
        )}
        <div className="headerRow">
          <div className="headerStart">
            {showBackButton && (
              <HeaderIconButton
                label={backLabel}
                icon={<ArrowLeftIcon />}
                size={ButtonSize.Medium}
                onClick={onBackClick}
              />
            )}
            <div className="headerLabel">
              {showIconSlot && <span className="headerIcon">{icon}</span>}
              {showAvatar &&
                (avatar ?? (
                  <Avatar
                    variant={AvatarVariant.Circular}
                    size={AvatarSize.Size32}
                  />
                ))}
              <div className="headerText">
                {createElement(
                  `h${labelLevel}`,
                  { className: "headerTitle" },
                  label
                )}
                {showDescription && description && (
                  <p className="headerDescription">{description}</p>
                )}
              </div>
              {showEditButton && (
                <HeaderIconButton
                  label={editLabel}
                  icon={<EditIcon />}
                  size={ButtonSize.Small}
                  onClick={onEditClick}
                />
              )}
              {showTag && tag}
            </div>
          </div>
          {showActions && actions && (
            <div className="headerActions">{actions}</div>
          )}
        </div>
        {showSubheader && subheader && (
          <p className="headerSubheader">{subheader}</p>
        )}
      </div>
      {hasTabs && <div className="headerTabs">{tabs}</div>}
    </header>
  );
};
