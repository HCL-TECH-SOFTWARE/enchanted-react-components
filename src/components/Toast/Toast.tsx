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

import { useId, useMemo } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import { Toast as BaseToast } from '@base-ui/react/toast';
import type { ToastObject } from '@base-ui/react/toast';
import CheckmarkIcon from '@hcl-software/enchanted-icons-react/carbon/es/checkmark--outline';
import CloseIcon from '@hcl-software/enchanted-icons-react/carbon/es/close';
import InformationIcon from '@hcl-software/enchanted-icons-react/carbon/es/information';
import WarningIcon from '@hcl-software/enchanted-icons-react/carbon/es/warning';
import WarningAltIcon from '@hcl-software/enchanted-icons-react/carbon/es/warning--alt';
import { cn } from '../../utils/cn';
import { usePortalContainer } from '../../theme/PortalContainerContext';
import { Button, ButtonColor, ButtonSize, ButtonVariant } from '../Button';

/** Type of a toast. Maps to the Figma `type` property and to the Base UI toast `type` (`data-type`). */
export const ToastType = {
  /** Something needs a look, but nothing failed. The Figma default. */
  Warning: 'warning',
  /** Neutral information. */
  Info: 'info',
  /** An action or a background event failed. */
  Error: 'error',
  /** An action or a background event finished. */
  Success: 'success',
} as const;

/** Union of the {@link ToastType} values. */
export type ToastTypeType = (typeof ToastType)[keyof typeof ToastType];

/** Data each toast carries next to the Base UI toast object. */
interface ToastData {
  showClose: boolean;
}

/**
 * Options of {@link ToastApi.add}. The Figma component properties (`type`, `message`, `showButton`,
 * `showClose`) are options here, because a toast is created from code and not rendered by hand.
 */
export interface ToastOptions {
  /** Text of the toast. Keep it to one short sentence. Figma `message`. */
  message: string;
  /**
   * Type of the toast: the icon and the color of the toast.
   * @default ToastType.Warning
   */
  type?: ToastTypeType;
  /**
   * Label of the action button. The button shows only when this is set. Figma `showButton`, whose
   * label is the text of this option.
   */
  actionLabel?: string;
  /** Called when the action button is clicked. The toast does not close by itself. */
  onAction?: () => void;
  /**
   * Shows a close button.
   * @default false
   */
  showClose?: boolean;
  /**
   * Time in ms before the toast closes. `0` keeps it open until it is closed. Falls back to the
   * `timeout` of the {@link ToastProvider}.
   */
  timeout?: number;
  /**
   * How assistive technology announces the toast: `low` is polite, `high` interrupts. Use `high`
   * only for urgent messages.
   * @default 'low'
   */
  priority?: 'low' | 'high';
  /** Called when the toast closes, by its timeout, a close button or a swipe. */
  onClose?: () => void;
}

/** What {@link useToast} returns. */
export interface ToastApi {
  /** Shows a toast and returns its id. */
  add: (options: ToastOptions) => string;
  /**
   * Changes a toast that is open, in place and without a transition. Options you leave out keep their
   * value. Pass `actionLabel: undefined` to remove the action button.
   */
  update: (toastId: string, options: Partial<ToastOptions>) => void;
  /** Closes the toast with this id, or every toast when called without one. */
  close: (toastId?: string) => void;
}

/**
 * Shows toasts from any component under a {@link ToastProvider}.
 *
 * @example
 * ```tsx
 * const toast = useToast();
 * toast.add({ type: ToastType.Success, message: 'Saved.' });
 * ```
 */
export const useToast = (): ToastApi => {
  const { add, close, update } = BaseToast.useToastManager<ToastData>();

  return useMemo(
    () => ({
      add: ({ message, type = ToastType.Warning, actionLabel, onAction, showClose = false, ...rest }) =>
        add({
          ...rest,
          type,
          description: message,
          actionProps: actionLabel ? { children: actionLabel, onClick: onAction } : undefined,
          data: { showClose },
        }),
      update: (toastId, options) => {
        const { message, type, actionLabel, onAction, showClose, ...rest } = options;
        update(toastId, {
          ...rest,
          ...(message !== undefined && { description: message }),
          ...(type !== undefined && { type }),
          // A given `actionLabel` sets the action button; `undefined` removes it. Left out, it stays.
          ...('actionLabel' in options && {
            actionProps: actionLabel ? { children: actionLabel, onClick: onAction } : undefined,
          }),
          ...(showClose !== undefined && { data: { showClose } }),
        });
      },
      close,
    }),
    [add, close, update],
  );
};

const icons: Record<ToastTypeType, ReactNode> = {
  [ToastType.Warning]: <WarningAltIcon aria-hidden />,
  [ToastType.Info]: <InformationIcon aria-hidden />,
  [ToastType.Error]: <WarningIcon aria-hidden />,
  [ToastType.Success]: <CheckmarkIcon aria-hidden />,
};

const isToastType = (type: string | undefined): type is ToastTypeType =>
  Object.values<string>(ToastType).includes(type ?? '');

interface ToastItemProps {
  toast: ToastObject<ToastData>;
  closeLabel: string;
}

/** One toast: the icon, the message and the optional action and close buttons. */
const ToastItem = ({ toast, closeLabel }: ToastItemProps) => {
  // Figma has a message and no title, and Base UI labels a toast by its title. The message names the
  // toast instead, so the toast is not an unnamed dialog for assistive technology.
  const messageId = useId();

  return (
    <BaseToast.Root
      aria-labelledby={messageId}
      toast={toast}
      // Figma: the toast can be swiped down or to the right to dismiss it.
      swipeDirection={['down', 'right']}
      // React's DOM types have no `part` attribute, so it is passed through a spread.
      {...{ part: 'root' }}
      className="toastRoot"
    >
      <BaseToast.Content className="toastContent">
        <span className="toastIcon">{icons[isToastType(toast.type) ? toast.type : ToastType.Warning]}</span>
        <BaseToast.Description id={messageId} className="toastMessage" />
        {toast.actionProps && (
          <BaseToast.Action render={<Button variant={ButtonVariant.Outlined} color={ButtonColor.Neutral} inverse />} />
        )}
        {toast.data?.showClose && (
          <BaseToast.Close
            render={
              <Button
                variant={ButtonVariant.Text}
                color={ButtonColor.Neutral}
                size={ButtonSize.Small}
                inverse
                iconButton
                icon={<CloseIcon aria-hidden />}
                aria-label={closeLabel}
                // Base UI hides the button while the stack is collapsed, but it stays focusable, so a
                // screen reader would announce nothing on it (axe: aria-hidden-focus).
                aria-hidden={false}
              />
            }
          />
        )}
      </BaseToast.Content>
    </BaseToast.Root>
  );
};

/** The portaled viewport that lists the open toasts. It must sit inside the Base UI provider. */
const ToastList = ({ closeLabel, className }: { closeLabel: string; className?: string }) => {
  // Null before the `ThemeProvider` has mounted, or without one. Base UI treats an explicit `null`
  // as "render nowhere", so it is passed as `undefined` to fall back to `document.body`.
  const container = usePortalContainer() ?? undefined;
  const { toasts } = BaseToast.useToastManager<ToastData>();

  return (
    <BaseToast.Portal container={container}>
      <BaseToast.Viewport className={cn('toastViewport', className)}>
        {toasts.map((toast) => (
          <ToastItem key={toast.id} toast={toast} closeLabel={closeLabel} />
        ))}
      </BaseToast.Viewport>
    </BaseToast.Portal>
  );
};

/**
 * Props of the {@link ToastProvider}. Extends the Base UI `Toast.Provider` props (`timeout`, `limit`),
 * without its `toastManager`.
 */
export interface ToastProviderProps extends Omit<ComponentProps<typeof BaseToast.Provider>, 'toastManager'> {
  /** Accessible name of the close button on a toast that shows one. */
  closeLabel?: string;
  /** Extra class name for the viewport that holds the toasts. */
  className?: string;
}

/**
 * Holds the toasts of the app and shows them in one viewport at the bottom right of the screen.
 * Place it once, inside the `ThemeProvider`, around the components that call {@link useToast}.
 *
 * It builds on the Base UI `Toast`: a toast closes after 5 seconds, the viewport shows up to 3 toasts
 * (older ones are hidden), and a toast can be swiped down or to the right to dismiss it. Press F6 to
 * move focus to the toasts. Restyle a toast with design tokens or `::part(root)` on the
 * `ThemeProvider` host.
 *
 * @example
 * ```tsx
 * <ToastProvider>
 *   <App />
 * </ToastProvider>
 * ```
 */
export const ToastProvider = ({ children, closeLabel = 'Close', className, ...providerProps }: ToastProviderProps) => (
  <BaseToast.Provider {...providerProps}>
    {children}
    <ToastList closeLabel={closeLabel} className={className} />
  </BaseToast.Provider>
);
