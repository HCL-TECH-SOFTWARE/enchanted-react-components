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

import type { ComponentProps, CSSProperties, ReactNode } from 'react';
import { Field } from '@base-ui/react/field';
import { Fieldset } from '@base-ui/react/fieldset';
import { RadioGroup as BaseRadioGroup } from '@base-ui/react/radio-group';
import WarningIcon from '@hcl-software/enchanted-icons-react/carbon/es/warning';
import { cn } from '../../utils/cn';

/** Layout of the radios in a {@link RadioGroup}. Maps to the Figma `orientation` property. */
export const RadioGroupOrientation = {
  /** Radios stacked in a column. */
  Vertical: 'vertical',
  /** Radios in a row that wraps when there is no room. */
  Horizontal: 'horizontal',
} as const;

/** Union of the {@link RadioGroupOrientation} values. */
export type RadioGroupOrientationType = (typeof RadioGroupOrientation)[keyof typeof RadioGroupOrientation];

/** Whether a {@link RadioGroup} is shown as invalid. Maps to the Figma `invalid` property. */
export const RadioGroupInvalid = {
  /** Valid group. */
  False: false,
  /** Invalid group: error colors, an error icon next to the label and the error message. */
  True: true,
} as const;

/** Union of the {@link RadioGroupInvalid} values. */
export type RadioGroupInvalidType = (typeof RadioGroupInvalid)[keyof typeof RadioGroupInvalid];

/**
 * Props of the {@link RadioGroup}. Extends the Base UI `RadioGroup` props, which are passed through
 * to the group element (the element with `role="radiogroup"`), except `children`, `className` and `render`.
 */
export interface RadioGroupProps extends Omit<ComponentProps<typeof BaseRadioGroup>, 'children' | 'className' | 'render' | 'style'> {
  /** The radios of the group. Use {@link Radio}. Figma `radioGroup` slot. */
  children?: ReactNode;
  /** Class name added to the group element. */
  className?: string;
  /** Inline style for the root element; use it to override tokens for one instance. */
  style?: CSSProperties;
  /** Label above the radios, and the accessible name of the group. Figma `FormLabel` `label`. */
  label?: string;
  /**
   * Whether the label is rendered. When `false` the group has no visible name, so pass `aria-label`.
   * Figma `showLabel`.
   * @default true
   */
  showLabel?: boolean;
  /** Supporting text below the radios, linked to the group as its description. Figma `helperText`. */
  helperText?: string;
  /**
   * Whether the helper text is rendered. Figma `showHelperText`.
   * @default false
   */
  showHelperText?: boolean;
  /** Message shown below the radios while the group is invalid. Figma `errorMessage`. */
  errorMessage?: string;
  /**
   * Whether the error message is rendered while the group is invalid. Figma `showErrorMessage`.
   * @default true
   */
  showErrorMessage?: boolean;
  /**
   * Draws the group as invalid. The radios inside read it from the group, so they turn invalid too.
   * It does not validate anything. Figma `invalid`.
   * @default RadioGroupInvalid.False
   */
  invalid?: RadioGroupInvalidType;
  /**
   * Layout of the radios. Figma `orientation`.
   * @default RadioGroupOrientation.Vertical
   */
  orientation?: RadioGroupOrientationType;
}

/**
 * Groups radios so that exactly one can be selected, with a shared label, helper text and error
 * message. Use it for selecting one option in a form; for a standalone option, use Radio.
 *
 * Built on the Base UI `RadioGroup` inside a `Field` and `Fieldset`; the group props are passed
 * through. Set `value` or `defaultValue` to choose the checked radio (Figma `checked`) and `required`
 * to require a choice. Styles come from design tokens and can be overridden through `::part(root)`.
 *
 * @example
 * ```tsx
 * <RadioGroup label="Plan" name="plan" defaultValue="a">
 *   <Radio value="a" label="Option A" />
 *   <Radio value="b" label="Option B" />
 * </RadioGroup>
 * ```
 */
export const RadioGroup = ({
  children,
  className,
  style,
  label,
  showLabel = true,
  helperText,
  showHelperText = false,
  errorMessage,
  showErrorMessage = true,
  invalid = RadioGroupInvalid.False,
  orientation = RadioGroupOrientation.Vertical,
  disabled,
  ...props
}: RadioGroupProps) => (
  <Field.Root
    className="radioGroupRoot"
    style={style}
    // React's DOM types have no `part` attribute, so it is passed through a spread.
    {...{ part: 'root' }}
    invalid={invalid}
    disabled={disabled}
    data-orientation={orientation}
  >
    <Fieldset.Root render={<BaseRadioGroup {...props} disabled={disabled} className={cn('radioGroup', className)} />}>
      {showLabel && label !== undefined && (
        <Fieldset.Legend className="radioGroupLegend">
          <span className="radioGroupLabel">{label}</span>
          {invalid && (
            <span className="radioGroupErrorIcon">
              <WarningIcon className="radioGroupErrorIconSvg" />
            </span>
          )}
        </Fieldset.Legend>
      )}
      <div className="radioGroupItems" data-orientation={orientation}>
        {children}
      </div>
    </Fieldset.Root>
    {showHelperText && helperText !== undefined && (
      <Field.Description className="radioGroupHelperText">{helperText}</Field.Description>
    )}
    {invalid && showErrorMessage && errorMessage !== undefined && (
      <Field.Error match className="radioGroupErrorMessage">
        {errorMessage}
      </Field.Error>
    )}
  </Field.Root>
);
