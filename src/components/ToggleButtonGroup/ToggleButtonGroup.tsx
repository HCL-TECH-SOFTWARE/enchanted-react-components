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

import { useMemo } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import { ToggleGroup as BaseToggleGroup } from '@base-ui/react/toggle-group';
import { cn } from '../../utils/cn';
import { ToggleButtonGroupContext } from '../ToggleButton/ToggleButtonContext';

/** Size of a {@link ToggleButtonGroup}. Maps to the Figma `size` property. */
export const ToggleButtonGroupSize = {
  /** Default size, 36px high. */
  Medium: 'medium',
  /** Compact size, 24px high. */
  Small: 'small',
} as const;

/** Union of the {@link ToggleButtonGroupSize} values. */
export type ToggleButtonGroupSizeType = (typeof ToggleButtonGroupSize)[keyof typeof ToggleButtonGroupSize];

/**
 * Props of the {@link ToggleButtonGroup}. Extends the Base UI `ToggleGroup` props, so `value`,
 * `defaultValue`, `onValueChange`, `multiple`, `disabled`, `orientation`, `loopFocus` and `aria-*`
 * work as documented there. The buttons are `children`.
 */
export interface ToggleButtonGroupProps extends ComponentProps<typeof BaseToggleGroup> {
  /**
   * Size of every button in the group. It wins over the `size` set on a single button.
   * @default ToggleButtonGroupSize.Medium
   */
  size?: ToggleButtonGroupSizeType;
  /**
   * Compact version of every button in the group: 24px for `medium` and 16px for `small`.
   * @default false
   */
  disablePadding?: boolean;
  /**
   * Uses light colors for every button so the group stays readable on a dark or colored background.
   * @default false
   */
  inverse?: boolean;
  /**
   * The `ToggleButton` components of the group, each with its own `value`. Give the group an
   * `aria-label`, and every icon-only button its own `aria-label`.
   */
  children?: ReactNode;
}

/**
 * Groups related toggle buttons that share one border, such as text alignment (one pressed at a
 * time) or text formatting (several pressed with `multiple`). Use a single `ToggleButton` for one
 * option on its own, and a button group for related actions that have no on state.
 *
 * It builds on the Base UI `ToggleGroup`, which receives all other props. The value is always an
 * array of the pressed buttons' `value`s, and the arrow keys move focus between the buttons. Restyle
 * it with design tokens, the `style` prop, or `::part(root)` on the `ThemeProvider` host.
 *
 * @example
 * ```tsx
 * <ToggleButtonGroup aria-label="Text alignment" defaultValue={['left']}>
 *   <ToggleButton value="left" icon={<AlignLeftIcon />} aria-label="Align left" />
 *   <ToggleButton value="center" icon={<AlignCenterIcon />} aria-label="Align center" />
 * </ToggleButtonGroup>
 * ```
 */
export const ToggleButtonGroup = ({
  size = ToggleButtonGroupSize.Medium,
  disablePadding = false,
  inverse = false,
  children,
  className,
  ...props
}: ToggleButtonGroupProps) => {
  const context = useMemo(() => ({ size, disablePadding, inverse }), [size, disablePadding, inverse]);

  return (
    <ToggleButtonGroupContext.Provider value={context}>
      <BaseToggleGroup
        {...props}
        // React's DOM types have no `part` attribute, so it is passed through a spread.
        {...{ part: 'root' }}
        // Base UI accepts a function for `className`, so the class is merged into either form.
        className={
          typeof className === 'function'
            ? (state) => cn('toggleButtonGroupRoot', className(state))
            : cn('toggleButtonGroupRoot', className)
        }
      >
        {children}
      </BaseToggleGroup>
    </ToggleButtonGroupContext.Provider>
  );
};
