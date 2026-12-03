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
import { Dialog as BaseDialog } from '@base-ui/react/dialog';
import CloseIcon from '@hcl-software/enchanted-icons-react/carbon/es/close';
import HelpIcon from '@hcl-software/enchanted-icons-react/carbon/es/help';
import { usePortalContainer } from '../../theme/PortalContainerContext';
import { Button, ButtonColor, ButtonVariant } from '../Button';

/** Width of a {@link Dialog}. Maps to the Figma `size` property. */
export const DialogSize = {
  /** 444px wide. Use for short confirmations or a single field. */
  ExtraSmall: 'extraSmall',
  /** 600px wide. Use for simple forms and details. */
  Small: 'small',
  /** 960px wide. Use for richer forms and settings. */
  Medium: 'medium',
  /** 1280px wide. Use for dense content such as tables. */
  Large: 'large',
  /** 1920px wide and full screen high. Use for immersive tasks. */
  ExtraLarge: 'extraLarge',
} as const;

/** Union of the {@link DialogSize} values. */
export type DialogSizeType = (typeof DialogSize)[keyof typeof DialogSize];

/**
 * Props of the {@link Dialog}. Extends the Base UI `Dialog.Root` props (`open`, `defaultOpen`,
 * `onOpenChange`, `modal`, ...), which are passed through. The dialog content is `children`.
 * The Figma `scrollPosition` property has no prop: it follows the scroll state of the content.
 */
export interface DialogProps extends Omit<ComponentProps<typeof BaseDialog.Root>, 'children'> {
  /**
   * Width of the dialog.
   * @default DialogSize.Small
   */
  size?: DialogSizeType;
  /** Title text, rendered as the dialog heading. Figma `title`. */
  title?: string;
  /** Body of the dialog. It is the accessible description. Figma `content`. */
  children?: ReactNode;
  /**
   * Footer content, usually buttons. Omit it for the default Cancel and Submit buttons.
   * Figma `footer`.
   */
  footer?: ReactNode;
  /** Actions shown at the end of the header, before the close button. Figma `headerActions`. */
  headerActions?: ReactNode;
  /** Icon shown before the title while `showIcon` is on. Figma `icon`. */
  icon?: ReactNode;
  /**
   * Shows the close button in the header. It sets no accessible name by itself, see `closeLabel`.
   * @default true
   */
  showClose?: boolean;
  /**
   * Shows the footer.
   * @default true
   */
  showFooter?: boolean;
  /**
   * Shows `headerActions`.
   * @default false
   */
  showHeaderActions?: boolean;
  /**
   * Shows a help button next to the title. Pass `onHelpClick` to react to it.
   * @default false
   */
  showHelpButton?: boolean;
  /**
   * Shows `icon` before the title.
   * @default false
   */
  showIcon?: boolean;
  /** Called when the help button is clicked. */
  onHelpClick?: () => void;
  /**
   * Accessible name of the close button. Not a Figma property; it exists so the label can be translated.
   * @default 'Close'
   */
  closeLabel?: string;
  /**
   * Accessible name of the help button. Not a Figma property; it exists so the label can be translated.
   * @default 'Help'
   */
  helpLabel?: string;
  /** Class name for the dialog popup. */
  className?: string;
  /**
   * Extra props for the Base UI popup element, such as `role`. Used by AlertDialog, which
   * sets `role="alertdialog"`. `className` has its own prop and is not accepted here.
   */
  popupProps?: Omit<ComponentProps<typeof BaseDialog.Popup>, 'className' | 'children'>;
}

/**
 * Scrollable dialog body. It uses the browser's native scrollbar, which keeps the OS look and
 * behaviour. `scrollbar-gutter: stable` (in the stylesheet) reserves the scrollbar's space so the
 * content does not shift when it starts to overflow. The overflow data attributes on the wrapper
 * drive the scroll dividers.
 */
const DialogBody = ({ children }: { children?: ReactNode }) => {
  const viewportRef = useRef<HTMLDivElement>(null);
  const [overflow, setOverflow] = useState({ start: false, end: false, scrollable: false });

  const update = useCallback(() => {
    const el = viewportRef.current;
    if (!el) return;
    const next = {
      start: el.scrollTop > 0,
      // 1px tolerance for fractional scroll positions on zoomed or high-DPI screens.
      end: el.scrollTop + el.clientHeight < el.scrollHeight - 1,
      scrollable: el.scrollHeight > el.clientHeight,
    };
    setOverflow((prev) =>
      prev.start === next.start && prev.end === next.end && prev.scrollable === next.scrollable
        ? prev
        : next,
    );
  }, []);

  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return undefined;
    update();
    el.addEventListener('scroll', update, { passive: true });
    // Content size changes (not only viewport size changes) can start or stop the overflow.
    const observer = typeof ResizeObserver === 'undefined' ? undefined : new ResizeObserver(update);
    observer?.observe(el);
    if (el.firstElementChild) observer?.observe(el.firstElementChild);
    return () => {
      el.removeEventListener('scroll', update);
      observer?.disconnect();
    };
  }, [update]);

  return (
    <div
      className="dialogScrollArea"
      data-overflow-y-start={overflow.start ? '' : undefined}
      data-overflow-y-end={overflow.end ? '' : undefined}
    >
      {/* Focusable only while it scrolls, so keyboard users can scroll it (axe: scrollable-region-focusable). */}
      <div
        ref={viewportRef}
        className="dialogViewport"
        tabIndex={overflow.scrollable ? 0 : -1}
      >
        <BaseDialog.Description render={<div />} className="dialogContent">
          {children}
        </BaseDialog.Description>
      </div>
    </div>
  );
};

/**
 * Shows focused content or a task in front of the page, such as a form, settings or details.
 * Users dismiss it with the close button, Esc or a click outside. For a decision that must be
 * answered before continuing, use AlertDialog instead.
 *
 * It builds on the Base UI `Dialog`; open state props are passed through. It renders into the
 * `ThemeProvider` boundary so it keeps its tokens and styles. Restyle it with tokens, the
 * `className` prop, or `::part(root)` on the `ThemeProvider` host.
 *
 * @example
 * ```tsx
 * <Dialog open={open} onOpenChange={setOpen} title="Rename file">
 *   <input aria-label="Name" />
 * </Dialog>
 * ```
 */
export const Dialog = ({
  size = DialogSize.Small,
  title,
  children,
  footer,
  headerActions,
  icon,
  showClose = true,
  showFooter = true,
  showHeaderActions = false,
  showHelpButton = false,
  showIcon = false,
  onHelpClick,
  closeLabel = 'Close',
  helpLabel = 'Help',
  className,
  popupProps,
  ...rootProps
}: DialogProps) => {
  // Null before the provider has mounted, or without one. Base UI treats an explicit `null` as
  // "render nowhere", so it is passed as `undefined` to fall back to `document.body`.
  const container = usePortalContainer() ?? undefined;

  return (
    <BaseDialog.Root {...rootProps}>
      <BaseDialog.Portal container={container}>
        <BaseDialog.Backdrop className="dialogBackdrop" />
        <BaseDialog.Popup
          {...popupProps}
          // React's DOM types have no `part` attribute, so it is passed through a spread.
          {...{ part: 'root' }}
          className={['dialogRoot', className].filter(Boolean).join(' ')}
          data-size={size}
        >
          <div className="dialogHeader">
            <div className="dialogTitleGroup">
              {showIcon && icon && <span className="dialogIcon">{icon}</span>}
              {/* The icon and help button sit beside the title so they stay out of the heading. */}
              <div className="dialogTitleWithHelp">
                <BaseDialog.Title className="dialogTitle">{title}</BaseDialog.Title>
                {showHelpButton && (
                  <Button
                    variant={ButtonVariant.Text}
                    color={ButtonColor.Neutral}
                    aria-label={helpLabel}
                    startIcon={<HelpIcon />}
                    onClick={onHelpClick}
                  />
                )}
              </div>
            </div>
            {showHeaderActions && headerActions && (
              <div className="dialogHeaderActions">{headerActions}</div>
            )}
            {showClose && (
              <BaseDialog.Close
                render={
                  <Button
                    variant={ButtonVariant.Text}
                    color={ButtonColor.Neutral}
                    aria-label={closeLabel}
                    startIcon={<CloseIcon />}
                  />
                }
              />
            )}
          </div>
          <DialogBody>{children}</DialogBody>
          {showFooter && (
            <div className="dialogFooter">
              {footer ?? (
                <>
                  <BaseDialog.Close
                    render={<Button variant={ButtonVariant.Text} color={ButtonColor.Neutral} />}
                  >
                    Cancel
                  </BaseDialog.Close>
                  <BaseDialog.Close render={<Button variant={ButtonVariant.Contained} />}>
                    Submit
                  </BaseDialog.Close>
                </>
              )}
            </div>
          )}
        </BaseDialog.Popup>
      </BaseDialog.Portal>
    </BaseDialog.Root>
  );
};
