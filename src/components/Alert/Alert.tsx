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

import type { ComponentProps, ReactNode } from 'react';
import CheckmarkOutlineIcon from '@hcl-software/enchanted-icons-react/carbon/es/checkmark--outline';
import CloseIcon from '@hcl-software/enchanted-icons-react/carbon/es/close';
import InformationIcon from '@hcl-software/enchanted-icons-react/carbon/es/information';
import WarningIcon from '@hcl-software/enchanted-icons-react/carbon/es/warning';
import WarningAltIcon from '@hcl-software/enchanted-icons-react/carbon/es/warning--alt';
import { cn } from '../../utils/cn';
import { Button, ButtonColor, ButtonSize, ButtonVariant } from '../Button';

/** Meaning of an {@link Alert}. Maps to the Figma `type` property and the Base UI Toast type names. */
export const AlertType = {
  /** Something needs attention but is not broken. */
  Warning: 'warning',
  /** An operation or state completed as intended. */
  Success: 'success',
  /** Something failed or is invalid. */
  Error: 'error',
  /** Neutral information that is worth highlighting. */
  Info: 'info',
  /** No particular status. Exists only on Alert, not on Toast. */
  Neutral: 'neutral',
} as const;

/** Union of the {@link AlertType} values. */
export type AlertTypeType = (typeof AlertType)[keyof typeof AlertType];

/** Visual weight of an {@link Alert}. Maps to the Figma `variant` property. */
export const AlertVariant = {
  /** Tinted fill with a border. */
  Contained: 'contained',
  /** Border only, no fill. */
  Outlined: 'outlined',
} as const;

/** Union of the {@link AlertVariant} values. */
export type AlertVariantType = (typeof AlertVariant)[keyof typeof AlertVariant];

/**
 * Props of the {@link Alert}. Extends the props of a native `div`, which are passed through. The
 * message is `children`.
 */
export interface AlertProps extends Omit<ComponentProps<'div'>, 'title'> {
  /**
   * What the alert means: `warning`, `success`, `error`, `info` or `neutral`. It sets the color and
   * the icon, so also say it in the text.
   * @default AlertType.Warning
   */
  type?: AlertTypeType;
  /**
   * `contained` (tinted fill) or `outlined` (border only).
   * @default AlertVariant.Contained
   */
  variant?: AlertVariantType;
  /** Title text, shown in bold before the message while `showTitle` is on. Figma `title`. */
  title?: string;
  /** Message of the alert, shown while `showMessage` is on. Figma `message`. */
  children?: ReactNode;
  /**
   * Shows `title`.
   * @default false
   */
  showTitle?: boolean;
  /**
   * Shows the message (`children`).
   * @default true
   */
  showMessage?: boolean;
  /**
   * Shows the close button. Pass `onClose` to dismiss the alert; the component keeps no open state.
   * @default true
   */
  showClose?: boolean;
  /** Called when the close button is clicked. */
  onClose?: () => void;
  /**
   * Accessible name of the close button. Not a Figma property; it exists so the label can be translated.
   * @default 'Close'
   */
  closeLabel?: string;
}

const typeIcons: Record<AlertTypeType, ReactNode> = {
  [AlertType.Warning]: <WarningAltIcon />,
  [AlertType.Success]: <CheckmarkOutlineIcon />,
  [AlertType.Error]: <WarningIcon />,
  [AlertType.Info]: <InformationIcon />,
  [AlertType.Neutral]: <InformationIcon />,
};

/**
 * Displays an important message that attracts attention without interrupting the current task.
 * Use a toast for brief, auto-dismissing confirmations and a dialog when a decision is required.
 *
 * There is no Base UI primitive for an alert, so it renders a `div` and passes all other props to
 * it. Its role is `status` (a polite live region); only an `error` alert defaults to `alert`, which
 * interrupts assistive technology, so set `role` yourself if another type is urgent. Color alone
 * must not carry the meaning: the text has to say it. Restyle it with design tokens, the `style`
 * prop, or `::part(root)` on the `ThemeProvider` host.
 *
 * @example
 * ```tsx
 * <Alert type={AlertType.Success} onClose={() => setOpen(false)}>Changes saved.</Alert>
 * ```
 *
 * @example
 * ```tsx
 * <Alert type={AlertType.Error} variant={AlertVariant.Outlined} showTitle title="Upload failed">
 *   The file is larger than 10 MB.
 * </Alert>
 * ```
 */
export const Alert = ({
  type = AlertType.Warning,
  variant = AlertVariant.Contained,
  title,
  children,
  showTitle = false,
  showMessage = true,
  showClose = true,
  onClose,
  closeLabel = 'Close',
  className,
  role,
  ...props
}: AlertProps) => (
  <div
    role={role ?? (type === AlertType.Error ? 'alert' : 'status')}
    {...props}
    // React's DOM types have no `part` attribute, so it is passed through a spread.
    {...{ part: 'root' }}
    className={cn('alertRoot', className)}
    data-type={type}
    data-variant={variant}
  >
    <span className="alertIcon" aria-hidden="true">
      {typeIcons[type]}
    </span>
    <div className="alertText" aria-hidden="true">
      {showTitle && title && <span className="alertTitle">{title}</span>}
      {showMessage && children && <span className="alertMessage">{children}</span>}
    </div>
    {showClose && (
      <Button
        className="alertClose"
        iconButton
        icon={<CloseIcon />}
        variant={ButtonVariant.Text}
        color={ButtonColor.Neutral}
        size={ButtonSize.Small}
        aria-label={closeLabel}
        onClick={onClose}
      />
    )}
  </div>
);
