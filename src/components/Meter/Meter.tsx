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
import { Meter as BaseMeter } from '@base-ui/react/meter';
import WarningIcon from '@hcl-software/enchanted-icons-react/carbon/es/warning';
import { cn } from '../../utils/cn';

/** Visual state of a {@link Meter}. Figma `status`. */
export const MeterStatus = {
  /** Brand colored indicator. Use for a value in a neutral range. */
  Default: 'default',
  /** Error colored indicator with an error icon next to the label. Use to call out a critical remaining value. */
  Critical: 'critical',
  /** Dims the value and helper text. Use when no value is available yet; pass a `value` such as `0` and an `aria-valuetext` such as "Not available". */
  NoValue: 'noValue',
  /** Warning colored indicator with an icon next to the label. Use when the value approaches a limit. */
  Warning: 'warning',
  /** Success colored indicator. Use when the value is in a good range. */
  Success: 'success',
} as const;

/** Union of the {@link MeterStatus} values. */
export type MeterStatusType = (typeof MeterStatus)[keyof typeof MeterStatus];

/**
 * Props of the {@link Meter}. Extends the Base UI `Meter.Root` props (`value`, `min`, `max`, `format`,
 * `locale`, `aria-valuetext`, `getAriaValueText`), which are passed through.
 */
export interface MeterProps extends Omit<ComponentProps<typeof BaseMeter.Root>, 'children' | 'className' | 'style'> {
  /**
   * Visual state. `critical`, `warning` and `success` color the indicator; `critical` and `warning`
   * also show an icon next to the label. Figma `status`.
   * @default MeterStatus.Default
   */
  status?: MeterStatusType;
  /**
   * Text of the label above the track. Not a Figma property of Meter itself: it is the `label` of the
   * FormLabel nested in the design. It names the meter for assistive technology.
   */
  label?: string;
  /**
   * Shows the `label`. Set to `false` for a meter without visible text; then provide an `aria-label`.
   * Figma `showLabel`.
   * @default true
   */
  showLabel?: boolean;
  /**
   * Text shown below the track, for example "12 of 50 GB". Figma `value` (TEXT). It is named
   * `valueLabel` because `value` is the number Base UI uses to size the indicator. When omitted, the
   * value formatted by Base UI (`format`, `locale`) is shown.
   */
  valueLabel?: string;
  /**
   * Shows the value text below the track. Figma `showValue`.
   * @default true
   */
  showValue?: boolean;
  /** Supporting text below the value. Rendered only when set and `showHelperText` is `true`. Figma `helperText`. */
  helperText?: string;
  /**
   * Shows the `helperText`. Figma `showHelperText`.
   * @default false
   */
  showHelperText?: boolean;
  /**
   * Shows the colored indicator inside the rail. Without it only the empty rail is drawn.
   * Figma `showTrack`.
   * @default true
   */
  showTrack?: boolean;
  /** Class name for the outermost element (the `part="root"` element). */
  className?: string;
  /** Inline style for the outermost element; use it to override tokens for one instance. */
  style?: CSSProperties;
}

/**
 * Shows a value within a known range, such as storage used or licenses remaining. For the progress of a
 * running task, use a progress component instead.
 *
 * Builds on the Base UI `Meter`; its props are passed through. The label, value and helper text sit
 * above and below a rail with a colored indicator. Styles live in the `ThemeProvider` boundary;
 * override with tokens or `::part(root)`.
 *
 * @example
 * ```tsx
 * <Meter label="Storage" value={42} valueLabel="42 of 100 GB" status={MeterStatus.Warning} />
 * ```
 */
export const Meter = ({
  status = MeterStatus.Default,
  label,
  showLabel = true,
  valueLabel,
  showValue = true,
  helperText,
  showHelperText = false,
  showTrack = true,
  className,
  style,
  ...props
}: MeterProps) => {
  const hasLabel = showLabel && Boolean(label);
  const hasIcon = status === MeterStatus.Critical || status === MeterStatus.Warning;
  const hasHelper = showHelperText && Boolean(helperText);

  return (
    <BaseMeter.Root
      {...props}
      className={cn('meterRoot', className)}
      style={style}
      data-status={status}
      // React's DOM types have no `part` attribute, so it is passed through a spread.
      {...{ part: 'root' }}
    >
      {hasLabel && (
        <div className="meterHeader">
          <BaseMeter.Label className="meterLabel">{label}</BaseMeter.Label>
          {hasIcon && <WarningIcon className="meterIcon" aria-hidden />}
        </div>
      )}
      <BaseMeter.Track className="meterRail">
        {showTrack && <BaseMeter.Indicator className="meterIndicator" />}
      </BaseMeter.Track>
      {(showValue || hasHelper) && (
        <div className="meterText">
          {showValue && (
            <BaseMeter.Value className="meterValue">{valueLabel === undefined ? undefined : () => valueLabel}</BaseMeter.Value>
          )}
          {hasHelper && <p className="meterHelperText">{helperText}</p>}
        </div>
      )}
    </BaseMeter.Root>
  );
};
