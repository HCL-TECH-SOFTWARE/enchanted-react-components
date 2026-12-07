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
import { Progress as BaseProgress } from '@base-ui/react/progress';
import { cn } from '../../utils/cn';

/** Size of a {@link Progress}. Maps to the Figma `size` property. */
export const ProgressSize = {
  /** 16px. Has no value text, so it fits inside a button. */
  Small: 'small',
  /** 32px. The default. */
  Medium: 'medium',
  /** 48px. */
  Large: 'large',
  /** 64px. */
  ExtraLarge: 'extraLarge',
} as const;

/** Union of the {@link ProgressSize} values. */
export type ProgressSizeType = (typeof ProgressSize)[keyof typeof ProgressSize];

/**
 * Props of the {@link Progress}. Extends the Base UI `Progress.Root` props, so `aria-*`, `min`, `max`,
 * `format`, `style` and event handlers pass through to the root element.
 *
 * Figma `value` is the sample text shown in the ring ("25%"). It is not a prop: the text comes from
 * the numeric `value` below, formatted by the Base UI `Progress.Value`.
 */
export interface ProgressProps extends Omit<ComponentProps<typeof BaseProgress.Root>, 'children' | 'value'> {
  /**
   * Current progress, between `min` (0) and `max` (100). Leave it out or pass `null` when the
   * duration is unknown: the ring then shows a quarter arc that keeps turning.
   * @default null
   */
  value?: number | null;
  /**
   * Diameter of the ring and the size of the value text.
   * @default ProgressSize.Medium
   */
  size?: ProgressSizeType;
  /**
   * Shows the percentage inside the ring. Ignored for `small` and while the progress is
   * indeterminate. Figma `showValue`.
   * @default false
   */
  showValue?: boolean;
  /**
   * Uses light colors so the ring stays readable on a dark or colored background. Figma `inverse`.
   * @default false
   */
  inverse?: boolean;
}

/**
 * Shows that an operation is running: a ring that fills as the task advances (determinate), or a
 * quarter arc that keeps turning when the duration is unknown (indeterminate, `value={null}`).
 *
 * It builds on the Base UI `Progress`, so the root is a `progressbar` with `aria-valuenow` and
 * `aria-valuetext`. Give it an accessible name with `aria-label`. Restyle it with design tokens, the
 * `style` prop, or `::part(root)` on the `ThemeProvider` host.
 *
 * @example
 * ```tsx
 * <Progress aria-label="Uploading" value={40} showValue />
 * ```
 *
 * @example
 * ```tsx
 * <Progress aria-label="Loading" size={ProgressSize.Small} />
 * ```
 */
export const Progress = ({
  value = null,
  size = ProgressSize.Medium,
  showValue = false,
  inverse = false,
  min = 0,
  max = 100,
  className,
  ...props
}: ProgressProps) => {
  // Length of the arc as a share of the full ring. Indeterminate sets none: the styles draw the quarter arc.
  const share = value === null || max <= min ? null : Math.min(Math.max((value - min) / (max - min), 0), 1) * 100;
  const indicatorStyle = {
    // Base UI sizes the indicator for a bar (width in percent); the ring fills the root instead.
    width: '100%',
    height: '100%',
    ...(share === null ? {} : { '--progress-value': share }),
  } as CSSProperties;

  return (
    <BaseProgress.Root
      {...props}
      value={value}
      min={min}
      max={max}
      // React's DOM types have no `part` attribute, so it is passed through a spread.
      {...{ part: 'root' }}
      // Base UI accepts a function for `className`, so the class is merged into either form.
      className={
        typeof className === 'function'
          ? (state) => cn('progressRoot', className(state))
          : cn('progressRoot', className)
      }
      data-size={size}
      data-inverse={inverse ? '' : undefined}
    >
      <BaseProgress.Track className="progressTrack">
        <svg className="progressRing" aria-hidden="true" focusable="false">
          <circle className="progressRingCircle" cx="50%" cy="50%" r="50%" />
        </svg>
      </BaseProgress.Track>
      <BaseProgress.Indicator className="progressIndicator" style={indicatorStyle}>
        <svg className="progressRing" aria-hidden="true" focusable="false">
          {/* `pathLength` makes the dash length a plain percentage of the ring. */}
          <circle className="progressRingCircle progressRingArc" cx="50%" cy="50%" r="50%" pathLength={100} />
        </svg>
      </BaseProgress.Indicator>
      {showValue && size !== ProgressSize.Small && <BaseProgress.Value className="progressValue" />}
    </BaseProgress.Root>
  );
};
