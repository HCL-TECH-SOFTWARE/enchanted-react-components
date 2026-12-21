// url=https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=1509-110864
// source=src/components/Panel/Panel.tsx
// component=Panel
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

import { useId, useState } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import ArrowLeftIcon from '@hcl-software/enchanted-icons-react/carbon/es/arrow--left';
import CloseIcon from '@hcl-software/enchanted-icons-react/carbon/es/close';
import HelpIcon from '@hcl-software/enchanted-icons-react/carbon/es/help';
import LaunchIcon from '@hcl-software/enchanted-icons-react/carbon/es/launch';
import { cn } from '../../utils/cn';
import { Button, ButtonColor, ButtonVariant } from '../Button';
import { DragHandle, DragHandlePanelSide } from '../DragHandle';

/** Header and spacing scale of a {@link Panel}. Maps to the Figma `size` property. */
export const PanelSize = {
  /** 68px header with the large title. Use for the main panel of a view. */
  Medium: 'medium',
  /** 48px header with tighter padding. Use for dense or secondary panels. */
  Small: 'small',
} as const;

/** Union of the {@link PanelSize} values. */
export type PanelSizeType = (typeof PanelSize)[keyof typeof PanelSize];

/** Side of the main view a {@link Panel} sits on. Maps to the Figma `placement` property. */
export const PanelPlacement = {
  /** Before the main view (left in left-to-right layouts). */
  Start: 'start',
  /** After the main view (right in left-to-right layouts). */
  End: 'end',
} as const;

/** Union of the {@link PanelPlacement} values. */
export type PanelPlacementType = (typeof PanelPlacement)[keyof typeof PanelPlacement];

/** Background of a {@link Panel}. Maps to the Figma `surface` property. */
export const PanelSurface = {
  /** `background/canvas`. For side panels and navigation regions directly on the page canvas. The default. */
  Canvas: 'canvas',
  /** `background/primary`. For a panel on a raised surface, such as a details panel next to content cards. */
  Primary: 'primary',
} as const;

/** Union of the {@link PanelSurface} values. */
export type PanelSurfaceType = (typeof PanelSurface)[keyof typeof PanelSurface];

const DEFAULT_WIDTH = 320;
const MIN_WIDTH = 240;
const MAX_WIDTH = 640;
const KEYBOARD_STEP = 16;

/**
 * Props of the {@link Panel}. Extends the native `aside` props, which are passed through. The
 * panel content is `children`. Hover, focus and active looks are applied automatically and have no prop.
 */
export interface PanelProps extends ComponentProps<'aside'> {
  /**
   * Header and spacing scale.
   * @default PanelSize.Medium
   */
  size?: PanelSizeType;
  /**
   * Side of the main view the panel sits on. The divider and resize handle face the main view,
   * and `start` and `end` flip in right-to-left layouts.
   * @default PanelPlacement.Start
   */
  placement?: PanelPlacementType;
  /**
   * Shows a {@link DragHandle} on the divider so users can change the width (240 to 640px, 320px
   * by default). The handle is a keyboard-operable `separator`: arrow keys resize in 16px steps,
   * Home and End jump to the limits, Enter collapses to the minimum or restores the earlier width,
   * and a double click resets the width.
   * @default false
   */
  resizable?: boolean;
  /**
   * Background of the panel. Figma `surface`.
   * @default PanelSurface.Canvas
   */
  surface?: PanelSurfaceType;
  /**
   * Removes the content padding, for full-bleed content such as lists, trees or media.
   * @default false
   */
  disablePadding?: boolean;
  /** Title text, rendered as the panel heading and its accessible name. Figma `title`. */
  title?: string;
  /** Body of the panel. It scrolls while the header and footer stay in place. Figma `content`. */
  children?: ReactNode;
  /**
   * Tab strip under the title row, inside the header, usually a {@link Tabs} that fills the width.
   * Shown while `showTabs` is on. Tab text lines up with the title. Figma `tabs`.
   */
  tabs?: ReactNode;
  /** Footer content, usually buttons. Shown while `showFooter` is on. Figma `footer`. */
  footer?: ReactNode;
  /**
   * Actions shown at the end of the header, before the close button. Omit it for the default
   * launch (open in new window) icon button; pass `onLaunchClick` to react to it. Figma `headerActions`.
   */
  headerActions?: ReactNode;
  /** Icon shown before the title while `showIcon` is on, at 20×20px in both sizes. Figma `icon`. */
  icon?: ReactNode;
  /**
   * Shows the header.
   * @default true
   */
  showHeader?: boolean;
  /**
   * Shows a back button before the title, for drill-in views. Pass `onBackClick` to react to it.
   * @default false
   */
  showBackButton?: boolean;
  /**
   * Shows `icon` before the title.
   * @default false
   */
  showIcon?: boolean;
  /**
   * Shows a help button after the title. Pass `onHelpClick` to react to it.
   * @default false
   */
  showHelp?: boolean;
  /**
   * Shows `headerActions`, or the default launch button when none is given.
   * @default true
   */
  showHeaderActions?: boolean;
  /**
   * Shows the close button in the header. Pass `onClose` to react to it. Not a Figma property
   * (the design always shows the close button); it exists for panels that cannot be closed.
   * @default true
   */
  showClose?: boolean;
  /**
   * Shows `footer`, for actions when changes need explicit saving.
   * @default false
   */
  showFooter?: boolean;
  /**
   * Shows `tabs` under the title row. The `Tabs` draw their own bottom line, so the header divider
   * is not drawn on top of them. Figma `showTabs`.
   * @default false
   */
  showTabs?: boolean;
  /**
   * Shows the 1px divider under the header. While off, the divider is hidden at rest but still
   * appears once the content scrolls under the header, like the Dialog dividers. Has no effect
   * while the tabs show their own line. Figma `showHeaderDivider`.
   * @default false
   */
  showHeaderDivider?: boolean;
  /**
   * Shows the divider on the side facing the main view.
   * @default true
   */
  showDivider?: boolean;
  /** Called when the back button is clicked. */
  onBackClick?: () => void;
  /** Called when the help button is clicked. */
  onHelpClick?: () => void;
  /** Called when the default launch button is clicked. Ignored when `headerActions` is passed. */
  onLaunchClick?: () => void;
  /** Called when the close button is clicked. The panel does not hide itself. */
  onClose?: () => void;
  /** Called with the new width in pixels while a resizable panel is resized. */
  onWidthChange?: (width: number) => void;
  /**
   * Accessible name of the back button. Not a Figma property; it exists so the label can be translated.
   * @default 'Back'
   */
  backLabel?: string;
  /**
   * Accessible name of the help button. Not a Figma property; it exists so the label can be translated.
   * @default 'Help'
   */
  helpLabel?: string;
  /**
   * Accessible name of the default launch button. Not a Figma property; it exists so the label can be translated.
   * @default 'Open in new window'
   */
  launchLabel?: string;
  /**
   * Accessible name of the close button. Not a Figma property; it exists so the label can be translated.
   * @default 'Close'
   */
  closeLabel?: string;
  /**
   * Accessible name of the resize handle. Not a Figma property; it exists so the label can be translated.
   * Defaults to `Resize` followed by the title.
   */
  resizeLabel?: string;
}

/**
 * Shows supplementary content next to the main view, inline and non-modal, such as a form, item
 * details, navigation or a page tree. For content that blocks the page, use Dialog instead.
 *
 * It is a custom component (Base UI has no inline panel) rendered as an `aside` labelled by its
 * title; other props are passed to it. It fills the height of its container. Restyle it with
 * tokens, the `className` or `style` props, or `::part(root)` on the `ThemeProvider` host.
 *
 * @example
 * ```tsx
 * <Panel title="Details" resizable onClose={() => setOpen(false)}>
 *   Panel content
 * </Panel>
 * ```
 */
export const Panel = ({
  size = PanelSize.Medium,
  placement = PanelPlacement.Start,
  surface = PanelSurface.Canvas,
  resizable = false,
  disablePadding = false,
  title,
  children,
  footer,
  tabs,
  headerActions,
  icon,
  showHeader = true,
  showBackButton = false,
  showIcon = false,
  showHelp = false,
  showHeaderActions = true,
  showClose = true,
  showFooter = false,
  showTabs = false,
  showHeaderDivider = false,
  showDivider = true,
  onBackClick,
  onHelpClick,
  onLaunchClick,
  onClose,
  onWidthChange,
  backLabel = 'Back',
  helpLabel = 'Help',
  launchLabel = 'Open in new window',
  closeLabel = 'Close',
  resizeLabel,
  className,
  style,
  id,
  ref,
  ...asideProps
}: PanelProps) => {
  const generatedId = useId();
  const panelId = id ?? generatedId;
  const titleId = `${panelId}-title`;
  const [width, setWidth] = useState(DEFAULT_WIDTH);
  const [dragging, setDragging] = useState(false);
  // True while the content is scrolled under the header; it reveals the header divider.
  const [scrolled, setScrolled] = useState(false);
  const hasTabs = showTabs && Boolean(tabs);

  // DragHandle clamps the width and only reports changes.
  const updateWidth = (next: number) => {
    setWidth(next);
    onWidthChange?.(next);
  };

  return (
    <aside
      {...asideProps}
      ref={ref}
      id={panelId}
      aria-labelledby={showHeader ? titleId : asideProps['aria-labelledby']}
      // React's DOM types have no `part` attribute, so it is passed through a spread.
      {...{ part: 'root' }}
      className={cn('panelRoot', className)}
      style={resizable ? { inlineSize: width, ...style } : style}
      data-size={size}
      data-placement={placement}
      data-surface={surface}
      data-resizable={resizable ? '' : undefined}
      data-disable-padding={disablePadding ? '' : undefined}
      data-divider={showDivider ? '' : undefined}
      data-dragging={dragging ? '' : undefined}
    >
      {showHeader && (
        <div
          className="panelHeader"
          // The tabs draw their own line, so the header divider would be a second one.
          data-divider={(showHeaderDivider || scrolled) && !hasTabs ? '' : undefined}
        >
          <div className="panelHeaderContent">
          <div className="panelTitleGroup">
            {showBackButton && (
              <Button
                variant={ButtonVariant.Text}
                color={ButtonColor.Neutral}
                iconButton
                icon={<ArrowLeftIcon />}
                aria-label={backLabel}
                onClick={onBackClick}
              />
            )}
            <div className="panelHeading">
              {showIcon && icon && <span className="panelIcon">{icon}</span>}
              <div className="panelTitleText">
                <h2 id={titleId} className="panelTitle">
                  {title}
                </h2>
              </div>
            </div>
            {showHelp && (
              <Button
                variant={ButtonVariant.Text}
                color={ButtonColor.Neutral}
                iconButton
                icon={<HelpIcon />}
                aria-label={helpLabel}
                onClick={onHelpClick}
              />
            )}
          </div>
          {showHeaderActions && (
            <div className="panelHeaderActions">
              {headerActions ?? (
                <Button
                  variant={ButtonVariant.Text}
                  color={ButtonColor.Neutral}
                  iconButton
                  icon={<LaunchIcon />}
                  aria-label={launchLabel}
                  onClick={onLaunchClick}
                />
              )}
            </div>
          )}
          {showClose && (
            <Button
              variant={ButtonVariant.Text}
              color={ButtonColor.Neutral}
              iconButton
              icon={<CloseIcon />}
              aria-label={closeLabel}
              onClick={onClose}
            />
          )}
          </div>
          {hasTabs && <div className="panelTabs">{tabs}</div>}
        </div>
      )}
      <div className="panelContent" onScroll={(event) => setScrolled(event.currentTarget.scrollTop > 0)}>
        {children}
      </div>
      {showFooter && <div className="panelFooter">{footer}</div>}
      {resizable && (
        <div className="panelResizeArea">
          <DragHandle
            aria-label={resizeLabel ?? (title ? `Resize ${title}` : 'Resize')}
            aria-controls={panelId}
            min={MIN_WIDTH}
            max={MAX_WIDTH}
            value={width}
            defaultValue={DEFAULT_WIDTH}
            step={KEYBOARD_STEP}
            // A start panel sits before the handle; an end panel sits after it.
            panelSide={placement === PanelPlacement.End ? DragHandlePanelSide.End : DragHandlePanelSide.Start}
            onValueChange={updateWidth}
            // Mirrors the handle's drag state on the panel root as `data-dragging`.
            onPointerDown={(event) => {
              if (event.button === 0) setDragging(true);
            }}
            onPointerUp={() => setDragging(false)}
            onPointerCancel={() => setDragging(false)}
          />
        </div>
      )}
    </aside>
  );
};
