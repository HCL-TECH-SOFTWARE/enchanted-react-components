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

import { createElement } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import ArrowLeftIcon from '@hcl-software/enchanted-icons-react/carbon/es/arrow--left';
import CloseIcon from '@hcl-software/enchanted-icons-react/carbon/es/close';
import HelpIcon from '@hcl-software/enchanted-icons-react/carbon/es/help';
import { cn } from '../../utils/cn';
import { Button, ButtonColor, ButtonVariant } from '../Button';
import { Tooltip } from '../Tooltip';

/** Height and spacing of a {@link SectionHeader}. Maps to the Figma `size` property. */
export const SectionHeaderSize = {
  /** 48px high, `padding/md` at the sides, `heading/sm` title. The default. */
  Small: 'small',
  /** 68px high, `padding/xl` at the sides, `heading/md` title. Matches the Panel header. */
  Medium: 'medium',
} as const;

/** Union of the {@link SectionHeaderSize} values. */
export type SectionHeaderSizeType = (typeof SectionHeaderSize)[keyof typeof SectionHeaderSize];

/** Background of a {@link SectionHeader}. Maps to the Figma `surface` property. */
export const SectionHeaderSurface = {
  /** `background/canvas`. The default. */
  Canvas: 'canvas',
  /** `background/primary`. */
  Primary: 'primary',
} as const;

/** Union of the {@link SectionHeaderSurface} values. */
export type SectionHeaderSurfaceType =
  (typeof SectionHeaderSurface)[keyof typeof SectionHeaderSurface];

/** Heading level of the title, `1` to `6`. */
export type SectionHeaderTitleLevel = 1 | 2 | 3 | 4 | 5 | 6;

/**
 * Props of the {@link SectionHeader}. Extends the attributes of the `header` element, which are
 * passed through, except `title`, which is the Figma `title` text.
 */
export interface SectionHeaderProps extends Omit<ComponentProps<'header'>, 'title'> {
  /**
   * Height and spacing of the header. Figma `size`.
   * @default SectionHeaderSize.Small
   */
  size?: SectionHeaderSizeType;
  /**
   * Background of the header. Figma `surface`. Set the same `surface` on the `TabsDynamic` in the
   * `tabs` slot, because the header does not pass it down.
   * @default SectionHeaderSurface.Canvas
   */
  surface?: SectionHeaderSurfaceType;
  /** Title text, rendered as a heading. Figma `title`. */
  title?: string;
  /**
   * Heading level of the title. Not a Figma property; pick the level that fits the page outline.
   * @default 2
   */
  titleLevel?: SectionHeaderTitleLevel;
  /**
   * Shows the start group: back button, icon, title and help button. Turn it off when the tabs
   * replace the title. Figma `showTitle`.
   * @default true
   */
  showTitle?: boolean;
  /**
   * Shows a back button before the title. Pass `onBackClick` to react to it. Figma `showBackButton`.
   * @default false
   */
  showBackButton?: boolean;
  /**
   * Shows `icon` before the title. Figma `showIcon`.
   * @default true
   */
  showIcon?: boolean;
  /** Icon shown before the title while `showIcon` is on. Figma `icon`. */
  icon?: ReactNode;
  /**
   * Shows a help button after the title. Pass `onHelpClick` to react to it. Figma `showHelp`.
   * @default false
   */
  showHelp?: boolean;
  /**
   * Flexible content between the title and the actions, usually a `TabsDynamic`. It fills the free
   * space, so leave it empty to push the actions to the end. Figma `tabs`.
   */
  tabs?: ReactNode;
  /**
   * Shows `actions`. Figma `showActions`.
   * @default true
   */
  showActions?: boolean;
  /**
   * Icon-only Buttons for the area, such as maximize or dock. Give each an `aria-label` and a
   * Tooltip. Figma `actions`.
   */
  actions?: ReactNode;
  /**
   * Shows the close button at the end. Pass `onClose` to react to it. Figma `showClose`.
   * @default true
   */
  showClose?: boolean;
  /**
   * Shows a line at the bottom edge. Figma `showDivider`.
   * @default true
   */
  showDivider?: boolean;
  /** Called when the back button is clicked. */
  onBackClick?: () => void;
  /** Called when the help button is clicked. */
  onHelpClick?: () => void;
  /** Called when the close button is clicked. */
  onClose?: () => void;
  /**
   * Accessible name and tooltip of the back button. Not a Figma property; it exists so the label can be translated.
   * @default 'Back'
   */
  backLabel?: string;
  /**
   * Accessible name and tooltip of the help button. Not a Figma property; it exists so the label can be translated.
   * @default 'Help'
   */
  helpLabel?: string;
  /**
   * Accessible name and tooltip of the close button. Not a Figma property; it exists so the label can be translated.
   * @default 'Close'
   */
  closeLabel?: string;
}

/** An icon-only text Button with a Tooltip, as every control of the header is. */
const HeaderIconButton = ({
  label,
  icon,
  onClick,
}: {
  label: string;
  icon: ReactNode;
  onClick?: () => void;
}) => (
  <Tooltip title={label}>
    <Button
      variant={ButtonVariant.Text}
      color={ButtonColor.Neutral}
      iconButton
      icon={icon}
      aria-label={label}
      onClick={onClick}
    />
  </Tooltip>
);

/**
 * Compact header of a work area, panel or document view: back button, icon, title and help button
 * at the start, a `tabs` slot that fills the space, an `actions` slot, a close button and an
 * optional bottom divider. It renders a `header` element; place it above the content.
 *
 * It has no Base UI primitive and adds no state: every control reports through a callback. Styles
 * live in the `ThemeProvider` boundary; override with tokens or `::part(root)`.
 *
 * @example
 * ```tsx
 * <SectionHeader
 *   title="Pricing"
 *   icon={<RocketIcon />}
 *   tabs={<TabsDynamic surface="canvas">...</TabsDynamic>}
 *   actions={<Button iconButton icon={<LaunchIcon />} aria-label="Maximize" variant="text" color="neutral" />}
 *   onClose={closeArea}
 * />
 * ```
 */
export const SectionHeader = ({
  size = SectionHeaderSize.Small,
  surface = SectionHeaderSurface.Canvas,
  title,
  titleLevel = 2,
  showTitle = true,
  showBackButton = false,
  showIcon = true,
  icon,
  showHelp = false,
  tabs,
  showActions = true,
  actions,
  showClose = true,
  showDivider = true,
  onBackClick,
  onHelpClick,
  onClose,
  backLabel = 'Back',
  helpLabel = 'Help',
  closeLabel = 'Close',
  className,
  ...props
}: SectionHeaderProps) => (
  <header
    {...props}
    // React's DOM types have no `part` attribute, so it is passed through a spread.
    {...{ part: 'root' }}
    className={cn('sectionHeaderRoot', className)}
    data-size={size}
    data-surface={surface}
    data-divider={showDivider ? '' : undefined}
  >
    {showTitle && (
      <div className="sectionHeaderStart">
        {showBackButton && (
          <HeaderIconButton label={backLabel} icon={<ArrowLeftIcon />} onClick={onBackClick} />
        )}
        <div className="sectionHeaderHeading">
          {showIcon && icon && <span className="sectionHeaderIcon">{icon}</span>}
          {createElement(`h${titleLevel}`, { className: 'sectionHeaderTitle' }, title)}
        </div>
        {showHelp && <HeaderIconButton label={helpLabel} icon={<HelpIcon />} onClick={onHelpClick} />}
      </div>
    )}
    {/* Always rendered: an empty slot is the flexible space that pushes the actions to the end. */}
    <div className="sectionHeaderTabs">{tabs}</div>
    {showActions && actions && <div className="sectionHeaderActions">{actions}</div>}
    {showClose && <HeaderIconButton label={closeLabel} icon={<CloseIcon />} onClick={onClose} />}
  </header>
);
