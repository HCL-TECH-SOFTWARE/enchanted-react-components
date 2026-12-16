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

import { useCallback, useEffect, useRef, useState } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import { Drawer as BaseDrawer } from '@base-ui/react/drawer';
import ArrowLeftIcon from '@hcl-software/enchanted-icons-react/carbon/es/arrow--left';
import CloseIcon from '@hcl-software/enchanted-icons-react/carbon/es/close';
import HelpIcon from '@hcl-software/enchanted-icons-react/carbon/es/help';
import LaunchIcon from '@hcl-software/enchanted-icons-react/carbon/es/launch';
import { usePortalContainer } from '../../theme/PortalContainerContext';
import { cn } from '../../utils/cn';
import { Button, ButtonColor, ButtonVariant } from '../Button';

/** Edge of the screen a {@link Drawer} slides in from. Maps to the Figma `placement` property. */
export const DrawerPlacement = {
  /** Slides in from the start edge (left in left-to-right layouts). */
  Start: 'start',
  /** Slides in from the end edge (right in left-to-right layouts). */
  End: 'end',
} as const;

/** Union of the {@link DrawerPlacement} values. */
export type DrawerPlacementType = (typeof DrawerPlacement)[keyof typeof DrawerPlacement];

/** Width of a {@link Drawer}. Maps to the Figma `size` property. */
export const DrawerSize = {
  /** 444px wide. Use for short forms and details. */
  Small: 'small',
  /** 600px wide. Use for richer forms. */
  Medium: 'medium',
  /** 960px wide. Use for dense content such as tables. */
  Large: 'large',
} as const;

/** Union of the {@link DrawerSize} values. */
export type DrawerSizeType = (typeof DrawerSize)[keyof typeof DrawerSize];

/**
 * Props of the {@link Drawer}. Extends the Base UI `Drawer.Root` props (`open`, `defaultOpen`,
 * `onOpenChange`, `modal`, ...), which are passed through, except `swipeDirection`, which follows
 * `placement`. The drawer content is `children`. Hover, focus and active looks have no prop.
 */
export interface DrawerProps extends Omit<ComponentProps<typeof BaseDrawer.Root>, 'children' | 'swipeDirection'> {
  /**
   * Edge the drawer slides in from. `start` and `end` flip in right-to-left layouts, and so does
   * the swipe direction that dismisses it.
   * @default DrawerPlacement.End
   */
  placement?: DrawerPlacementType;
  /**
   * Width of the drawer. It never grows past the viewport width minus 96px.
   * @default DrawerSize.Small
   */
  size?: DrawerSizeType;
  /**
   * Removes the content padding, for full-bleed content such as lists, tables or media.
   * @default false
   */
  disablePadding?: boolean;
  /** Title text, rendered as the drawer heading and its accessible name. Figma `title`. */
  title?: string;
  /**
   * Short line below the title, linked to the drawer as its accessible description. It is only
   * rendered when `showDescription` is on and a text is given. Figma `description`.
   */
  description?: string;
  /** Body of the drawer. It scrolls while the header and footer stay in place. Figma `content`. */
  children?: ReactNode;
  /**
   * Footer content, usually buttons. Omit it for the default Cancel and OK buttons, which close the
   * drawer. Shown while `showFooter` is on. Figma `footer`.
   */
  footer?: ReactNode;
  /**
   * Actions shown at the end of the header, before the close button. Omit it for the default
   * launch (open in new window) icon button; pass `onLaunchClick` to react to it. Figma `headerActions`.
   */
  headerActions?: ReactNode;
  /** Icon shown before the title while `showIcon` is on, at 20×20px. Figma `icon`. */
  icon?: ReactNode;
  /**
   * Shows `description` below the title.
   * @default true
   */
  showDescription?: boolean;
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
   * Shows the close button in the header.
   * @default true
   */
  showClose?: boolean;
  /**
   * Shows a back button before the title, for nested drawers and drill-in views. Pass
   * `onBackClick` to react to it. The drawer does not close itself.
   * @default false
   */
  showBackButton?: boolean;
  /**
   * Shows the footer, for actions when changes need explicit saving. Leave it off for read-only drawers.
   * @default true
   */
  showFooter?: boolean;
  /** Called when the back button is clicked. */
  onBackClick?: () => void;
  /** Called when the help button is clicked. */
  onHelpClick?: () => void;
  /** Called when the default launch button is clicked. Ignored when `headerActions` is passed. */
  onLaunchClick?: () => void;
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
  /** Class name for the drawer popup. */
  className?: string;
  /**
   * Extra props for the drawer popup element, for example `style` or `id`. The component's own
   * `className`, `data-placement`, `data-size` and `data-disable-padding` take precedence.
   */
  popupProps?: Omit<ComponentProps<typeof BaseDrawer.Popup>, 'children' | 'className'>;
}

/**
 * Scrollable drawer body. It uses the browser's native scrollbar and is focusable only while it
 * scrolls, so keyboard users can scroll it (axe: scrollable-region-focusable).
 */
const DrawerBody = ({ children }: { children?: ReactNode }) => {
  const bodyRef = useRef<HTMLDivElement>(null);
  const [scrollable, setScrollable] = useState(false);

  const update = useCallback(() => {
    const el = bodyRef.current;
    if (el) setScrollable(el.scrollHeight > el.clientHeight);
  }, []);

  useEffect(() => {
    const el = bodyRef.current;
    if (!el) return undefined;
    update();
    // Content size changes, not only viewport changes, can start or stop the overflow.
    const observer = typeof ResizeObserver === 'undefined' ? undefined : new ResizeObserver(update);
    observer?.observe(el);
    if (el.firstElementChild) observer?.observe(el.firstElementChild);
    return () => observer?.disconnect();
  }, [update]);

  return (
    <div ref={bodyRef} className="drawerContent" tabIndex={scrollable ? 0 : undefined}>
      {children}
    </div>
  );
};

/**
 * Whether the themed host around the portal container is right-to-left. Base UI's swipe direction is
 * physical (`left`, `right`), so it has to be resolved from `dir` rather than left to CSS.
 */
const isRightToLeft = (container: HTMLElement | ShadowRoot | null): boolean => {
  const element = container instanceof ShadowRoot ? container.host : container;
  return element?.closest('[dir]')?.getAttribute('dir') === 'rtl';
};

/**
 * Slides content in from the edge of the screen, in front of the page, for a secondary task or
 * details, such as editing a record, filters or a detail view. Users dismiss it with the close
 * button, Esc, a click on the backdrop or a swipe. The page behind it is inert. For supplementary
 * content that sits next to the main view, use Panel; for a short, centred task use Dialog.
 *
 * It builds on the Base UI `Drawer`; open state props are passed through. It renders into the
 * `ThemeProvider` boundary so it keeps its tokens and styles. Restyle it with tokens, the
 * `className` prop, or `::part(root)` on the `ThemeProvider` host. It has no open or close
 * animation yet, because the design defines no motion.
 *
 * @example
 * ```tsx
 * <Drawer open={open} onOpenChange={setOpen} title="Order #10234" description="Review the order.">
 *   Drawer content
 * </Drawer>
 * ```
 */
export const Drawer = ({
  placement = DrawerPlacement.End,
  size = DrawerSize.Small,
  disablePadding = false,
  title,
  description,
  children,
  footer,
  headerActions,
  icon,
  showDescription = true,
  showIcon = false,
  showHelp = false,
  showHeaderActions = true,
  showClose = true,
  showBackButton = false,
  showFooter = true,
  onBackClick,
  onHelpClick,
  onLaunchClick,
  backLabel = 'Back',
  helpLabel = 'Help',
  launchLabel = 'Open in new window',
  closeLabel = 'Close',
  className,
  popupProps,
  ...rootProps
}: DrawerProps) => {
  // Null before the provider has mounted, or without one. Base UI treats an explicit `null` as
  // "render nowhere", so it is passed as `undefined` to fall back to `document.body`.
  const portalContainer = usePortalContainer();
  const container = portalContainer ?? undefined;
  // `end` slides in from the right in LTR; the physical swipe direction flips with `dir`.
  const towardsRight = (placement === DrawerPlacement.End) !== isRightToLeft(portalContainer);

  return (
    <BaseDrawer.Root {...rootProps} swipeDirection={towardsRight ? 'right' : 'left'}>
      <BaseDrawer.Portal container={container}>
        <BaseDrawer.Backdrop className="drawerBackdrop" />
        <BaseDrawer.Viewport className="drawerViewport" data-placement={placement}>
          <BaseDrawer.Popup
            {...popupProps}
            // React's DOM types have no `part` attribute, so it is passed through a spread.
            {...{ part: 'root' }}
            className={cn('drawerRoot', className)}
            data-placement={placement}
            data-size={size}
            data-disable-padding={disablePadding ? '' : undefined}
          >
            {/* Keeps text selectable while swiping, as Base UI requires. */}
            <BaseDrawer.Content className="drawerInner">
              <div className="drawerHeader">
                <div className="drawerHeaderContent">
                  <div className="drawerTitleRow">
                    <div className="drawerTitleGroup">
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
                      {/* The icon and help button sit beside the title so they stay out of the heading. */}
                      <div className="drawerHeading">
                        {showIcon && icon && <span className="drawerIcon">{icon}</span>}
                        <div className="drawerTitleText">
                          <BaseDrawer.Title className="drawerTitle">{title}</BaseDrawer.Title>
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
                      <div className="drawerHeaderActions">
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
                      <BaseDrawer.Close
                        render={
                          <Button
                            variant={ButtonVariant.Text}
                            color={ButtonColor.Neutral}
                            iconButton
                            icon={<CloseIcon />}
                            aria-label={closeLabel}
                          />
                        }
                      />
                    )}
                  </div>
                  {showDescription && description && (
                    <BaseDrawer.Description className="drawerDescription">{description}</BaseDrawer.Description>
                  )}
                </div>
              </div>
              <DrawerBody>{children}</DrawerBody>
              {showFooter && (
                <div className="drawerFooter">
                  {footer ?? (
                    <>
                      <BaseDrawer.Close
                        render={<Button variant={ButtonVariant.Text} color={ButtonColor.Neutral} />}
                      >
                        Cancel
                      </BaseDrawer.Close>
                      <BaseDrawer.Close render={<Button variant={ButtonVariant.Contained} />}>OK</BaseDrawer.Close>
                    </>
                  )}
                </div>
              )}
            </BaseDrawer.Content>
          </BaseDrawer.Popup>
        </BaseDrawer.Viewport>
      </BaseDrawer.Portal>
    </BaseDrawer.Root>
  );
};
