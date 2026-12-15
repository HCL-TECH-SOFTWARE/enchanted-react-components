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

import { useId } from 'react';
import type { ComponentProps, CSSProperties, ReactNode } from 'react';
import { Radio as BaseRadio } from '@base-ui/react/radio';
import RadioButtonIcon from '@hcl-software/enchanted-icons-react/carbon/es/radio-button';
import RadioButtonCheckedIcon from '@hcl-software/enchanted-icons-react/carbon/es/radio-button--checked';
import { cn } from '../../utils/cn';

/** Whether a {@link Radio} is shown as invalid. Maps to the Figma `invalid` property. */
export const RadioInvalid = {
  /** Valid radio. */
  False: false,
  /** Invalid radio, drawn in the error colors. Set it on every radio of an invalid group. */
  True: true,
} as const;

/** Union of the {@link RadioInvalid} values. */
export type RadioInvalidType = (typeof RadioInvalid)[keyof typeof RadioInvalid];

/** Whether a {@link Radio} drops its vertical padding. Maps to the Figma `disablePadding` property. */
export const RadioDisablePadding = {
  /** Keeps the vertical padding. */
  False: false,
  /** Removes the vertical padding, for dense layouts. */
  True: true,
} as const;

/** Union of the {@link RadioDisablePadding} values. */
export type RadioDisablePaddingType = (typeof RadioDisablePadding)[keyof typeof RadioDisablePadding];

/**
 * Props of the {@link Radio}. Extends the Base UI `Radio.Root` props, which are passed through to
 * the radio control (the element with `role="radio"`), except `children`, `className` and `render`.
 */
export interface RadioProps extends Omit<ComponentProps<typeof BaseRadio.Root>, 'children' | 'className' | 'render' | 'style'> {
  /** Class name added to the radio control. */
  className?: string;
  /** Inline style for the root element; use it to override tokens for one instance. */
  style?: CSSProperties;
  /** Text shown next to the radio, and its accessible name. Figma `label`. */
  label?: string;
  /**
   * Whether the label is rendered. When `false` the radio has no visible name, so pass `aria-label`.
   * Figma `showLabel`.
   * @default true
   */
  showLabel?: boolean;
  /** Supporting text below the label, linked to the radio as its description. Figma `helperText`. */
  helperText?: string;
  /**
   * Whether the helper text is rendered. Figma `showHelperText`.
   * @default false
   */
  showHelperText?: boolean;
  /**
   * Draws the radio as invalid and sets `aria-invalid`. It does not validate anything.
   * Figma `invalid`.
   * @default RadioInvalid.False
   */
  invalid?: RadioInvalidType;
  /**
   * Removes the vertical padding of the radio. Figma `disablePadding`.
   * @default RadioDisablePadding.False
   */
  disablePadding?: RadioDisablePaddingType;
}

/**
 * Lets users select exactly one option from a visible set. Always use it inside a `RadioGroup`;
 * for multi-select, use Checkbox.
 *
 * Built on the Base UI `Radio.Root`; its props are passed through. Whether it is checked comes from
 * the group's `value` (Figma `checked`). Hover, focus and pressed looks are CSS states, not props.
 * Styles come from design tokens and can be overridden through `::part(root)`.
 *
 * @example
 * ```tsx
 * <RadioGroup defaultValue="a">
 *   <Radio value="a" label="Option A" />
 *   <Radio value="b" label="Option B" helperText="Extra detail" showHelperText />
 * </RadioGroup>
 * ```
 */
export const Radio = ({
  className,
  style,
  label,
  showLabel = true,
  helperText,
  showHelperText = false,
  invalid = RadioInvalid.False,
  disablePadding = RadioDisablePadding.False,
  disabled,
  ...props
}: RadioProps) => {
  const id = useId();
  const labelId = `${id}-label`;
  const helperId = `${id}-helper`;
  const hasLabel = showLabel && label !== undefined;
  const hasHelper = showHelperText && helperText !== undefined;
  const content: ReactNode =
    hasLabel || hasHelper ? (
      <span className="radioContent">
        {hasLabel && (
          <span id={labelId} className="radioLabel">
            {label}
          </span>
        )}
        {hasHelper && (
          <span id={helperId} className="radioHelperText">
            {helperText}
          </span>
        )}
      </span>
    ) : null;

  return (
    <label
      className="radioRoot"
      style={style}
      // React's DOM types have no `part` attribute, so it is passed through a spread.
      {...{ part: 'root' }}
      data-invalid={invalid ? '' : undefined}
      data-disabled={disabled ? '' : undefined}
      data-disable-padding={disablePadding ? '' : undefined}
    >
      <BaseRadio.Root
        aria-labelledby={hasLabel ? labelId : undefined}
        aria-describedby={hasHelper ? helperId : undefined}
        aria-invalid={invalid ? true : undefined}
        {...props}
        disabled={disabled}
        className={cn('radioControl', className)}
      >
        <RadioButtonIcon className="radioIcon radioIconUnchecked" />
        <BaseRadio.Indicator className="radioIndicator">
          <RadioButtonCheckedIcon className="radioIcon" />
        </BaseRadio.Indicator>
      </BaseRadio.Root>
      {content}
    </label>
  );
};
