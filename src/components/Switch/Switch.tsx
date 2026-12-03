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

import type { ComponentProps, CSSProperties } from 'react';
import { Field } from '@base-ui/react/field';
import { Switch as BaseSwitch } from '@base-ui/react/switch';
import { cn } from '../../utils/cn';

/**
 * Props of the {@link Switch}. Extends the Base UI `Switch.Root` props, which are passed through
 * to the switch itself (`checked`, `defaultChecked`, `disabled`, `onCheckedChange`, `name`, ...).
 */
export interface SwitchProps extends Omit<ComponentProps<typeof BaseSwitch.Root>, 'children' | 'className' | 'style'> {
  /**
   * Text shown next to the switch. Figma `label`; the Figma `showLabel` toggle is the presence of
   * this prop. Without it the switch has no accessible name, so pass `aria-label` or
   * `aria-labelledby` instead.
   */
  label?: string;
  /**
   * Supporting text shown below the label and linked to the switch as its description. Figma
   * `helperText`; the Figma `showHelperText` toggle is the presence of this prop.
   */
  helperText?: string;
  /**
   * Renders the switch for dark surfaces. Use it on a background that stays dark in every theme;
   * the label colors do not follow the theme mode. Figma `inverse`.
   * @default false
   */
  inverse?: boolean;
  /** Class name for the outermost element (the `part="root"` element). */
  className?: string;
  /** Inline style for the outermost element; use it to override tokens for one instance. */
  style?: CSSProperties;
}

/**
 * Toggles a single setting on or off, taking effect immediately. Use Checkbox when the choice is
 * part of a form that is confirmed separately.
 *
 * Built on the Base UI `Switch` and `Field`; its props are passed through to `Switch.Root`.
 * Hover, focus, and pressed looks are CSS states, not props. Styles come from the design tokens
 * and can be overridden through tokens, `style`, or `::part(root)`.
 *
 * @example
 * ```tsx
 * <Switch label="Notifications" helperText="Sent by email" defaultChecked />
 * ```
 */
export const Switch = ({ label, helperText, inverse = false, disabled = false, className, style, ...props }: SwitchProps) => (
  <Field.Root
    disabled={disabled}
    className={cn('switchRoot', className)}
    style={style}
    data-inverse={inverse ? '' : undefined}
    // React's DOM types have no `part` attribute, so it is passed through a spread.
    {...{ part: 'root' }}
  >
    <span className="switchControl">
      <BaseSwitch.Root {...props} disabled={disabled} className="switchTrack">
        <BaseSwitch.Thumb className="switchThumb" />
      </BaseSwitch.Root>
    </span>
    {(label || helperText) && (
      <div className="switchText">
        {label && <Field.Label className="switchLabel">{label}</Field.Label>}
        {helperText && <Field.Description className="switchHelperText">{helperText}</Field.Description>}
      </div>
    )}
  </Field.Root>
);
