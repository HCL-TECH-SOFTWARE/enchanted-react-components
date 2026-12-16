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

import type { ReactNode } from 'react';
import CaretDownIcon from '@hcl-software/enchanted-icons-react/carbon/es/caret--down';
import CaretUpIcon from '@hcl-software/enchanted-icons-react/carbon/es/caret--up';
import { Button, ButtonColor, ButtonVariant } from '../Button';
import type { ButtonProps } from '../Button';
import { mergeClassName } from '../../utils/mergeClassName';

/** Size of a {@link FilterButton}. Maps to the Figma `size` property. */
export const FilterButtonSize = {
  /** Default size, 36px high. */
  Medium: 'medium',
  /** Compact size, 24px high, for dense toolbars. */
  Small: 'small',
} as const;

/** Union of the {@link FilterButtonSize} values. */
export type FilterButtonSizeType = (typeof FilterButtonSize)[keyof typeof FilterButtonSize];

/**
 * Props of the {@link FilterButton}. Extends the {@link Button} props, so `onClick`, `disabled`,
 * `inverse`, `startIcon` and `aria-*` work as on a `Button`. `variant` and `color` are fixed to
 * outlined and neutral, as in Figma, and the icon-only mode is not available. The label is
 * `children`. Hover, focus and active looks are applied automatically and have no prop.
 */
export interface FilterButtonProps extends Omit<ButtonProps, 'variant' | 'color' | 'size' | 'iconButton' | 'icon'> {
  /**
   * Height of the button: `medium` (36px) or `small` (24px).
   * @default FilterButtonSize.Medium
   */
  size?: FilterButtonSizeType;
  /**
   * Shows the Selected look (light-blue tint, blue outline and text) for an applied filter. While
   * the panel of a `Menu` or `Popover` trigger is open, the button shows the active state of the
   * look it has: the Selected active look (darker blue) when this is set, and the neutral active
   * look (grey) when it is not. Like on `Button`, it sets `aria-pressed`.
   * @default false
   */
  pressed?: boolean;
  /**
   * Label of the button, usually the filter category, such as Status or Owner. Figma `label`.
   */
  children?: ReactNode;
  /**
   * Number of active filters, shown after the label. Omit it to show no count; show it only when at
   * least one filter is active. Figma `count`, shown with `showCount`. The count is part of the
   * accessible name only as bare text, so pass an `aria-label` such as "Status, 2 filters applied".
   */
  count?: string;
  /**
   * Icon shown after the count, which tells users the button opens a panel. Figma `endIcon`. The
   * default caret points up while the panel is open and down when it closes; a custom icon does not
   * change.
   * @default <CaretDownIcon />
   */
  endIcon?: ReactNode;
  /**
   * Shows `endIcon`. Figma `showEndIcon`.
   * @default true
   */
  showEndIcon?: boolean;
}

/**
 * Opens a panel of filter options and shows how many filters are active. Use one per filter
 * category in a toolbar above a table or list, such as Status or Owner. For a single on/off filter
 * use `ToggleButton`; for choosing one value use `Select`.
 *
 * It is an outlined, neutral {@link Button} with a count, which receives all other props. Pass it
 * as the `trigger` of a `Menu` (a list of checkbox items) or a `Popover` (a form-like panel); the
 * open panel gives it the pressed look. Restyle it with design tokens, the `style` prop, or
 * `::part(root)` on the `ThemeProvider` host.
 *
 * @example
 * ```tsx
 * <Menu
 *   trigger={<FilterButton count="2" aria-label="Status, 2 filters applied">Status</FilterButton>}
 * >
 *   <MenuItem>Open</MenuItem>
 * </Menu>
 * ```
 */
export const FilterButton = ({
  size = FilterButtonSize.Medium,
  pressed = false,
  children,
  count,
  endIcon,
  showEndIcon = true,
  className,
  ...props
}: FilterButtonProps) => {
  // A Base UI Menu or Popover trigger passes `data-popup-open` while its panel is open. The open
  // state holds the active look (`data-active`) of whichever variant the button has: Button's
  // pressed rules take `data-active` too, so an applied filter shows the Selected active look and
  // no filter shows the neutral one.
  const open = (props as Record<string, unknown>)['data-popup-open'] !== undefined;

  return (
    <Button
      {...props}
      variant={ButtonVariant.Outlined}
      color={ButtonColor.Neutral}
      size={size}
      // `undefined` rather than `false`, so the button is not announced as a toggle while closed.
      pressed={pressed || undefined}
      data-active={open || undefined}
      endIcon={showEndIcon ? (endIcon ?? (open ? <CaretUpIcon /> : <CaretDownIcon />)) : undefined}
      className={mergeClassName('filterButtonRoot', className)}
    >
      {(children || count) && (
        <>
          {children && <span className="filterButtonLabel">{children}</span>}
          {count && <span className="filterButtonCount">{count}</span>}
        </>
      )}
    </Button>
  );
};
