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

import type { ComponentProps, KeyboardEvent, ReactNode } from 'react';
import { cn } from '../../utils/cn';
import { TableSize } from '../Table/Table';
import type { TableSizeType } from '../Table/Table';

/**
 * Props of the {@link TableRow}. Extends the props of a `tr`. The Figma `content` slot is
 * `children`, and `showCheckbox` is the presence of `checkbox`.
 */
export interface TableRowProps extends ComponentProps<'tr'> {
  /**
   * Row height.
   * @default TableSize.Medium
   */
  size?: TableSizeType;
  /** Checkbox in a leading cell. Shown when set. Maps to the Figma `showCheckbox` property. */
  checkbox?: ReactNode;
  /**
   * Marks the row as selected.
   * @default false
   */
  selected?: boolean;
  /**
   * Shows the checkbox without hover or focus. Maps to the Figma `showCheckboxAtRest` property.
   * @default false
   */
  showCheckboxAtRest?: boolean;
  /** The cells of the row. Maps to the Figma `content` slot. */
  children?: ReactNode;
}

// Controls that are in the tab order. Base UI renders a hidden `input` next to a checkbox or switch with
// `tabindex="-1"` and `aria-hidden`; it must not count as a stop, or the keys would land on it.
const FOCUSABLE = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]',
]
  .map((selector) => `${selector}:not([tabindex="-1"]):not([aria-hidden="true"])`)
  .join(', ');

/** Inputs where the arrow keys move the caret or change the value, so the row must not take them. */
const isArrowKeyTarget = (element: Element) =>
  element.matches('textarea, select') ||
  (element.matches('input') && !element.matches('[type="checkbox"], [type="radio"], [type="button"]'));

const controlsOf = (row: Element) => Array.from(row.querySelectorAll<HTMLElement>(FOCUSABLE));

/**
 * Moves focus with the arrow keys while focus is inside the row. ArrowLeft and ArrowRight go to the previous
 * or next control of the row (mirrored in a right-to-left row). ArrowUp and ArrowDown go to the control at the
 * same position in the previous or next row; a row with fewer controls gets its last one, and a row without
 * controls is skipped. The handler sits on the row, so it only runs while focus is inside it.
 */
const moveFocusInRow = (event: KeyboardEvent<HTMLTableRowElement>) => {
  if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  const { key } = event;
  if (key !== 'ArrowLeft' && key !== 'ArrowRight' && key !== 'ArrowUp' && key !== 'ArrowDown') return;
  const target = event.target as Element;
  if (isArrowKeyTarget(target)) return;

  const row = event.currentTarget;
  const controls = controlsOf(row);
  const current = controls.findIndex((control) => control === target || control.contains(target));
  if (current === -1) return;

  let next: HTMLElement | undefined;
  if (key === 'ArrowLeft' || key === 'ArrowRight') {
    const rtl = getComputedStyle(row).direction === 'rtl';
    const forward = (key === 'ArrowRight') !== rtl;
    next = controls[current + (forward ? 1 : -1)];
  } else {
    const step = key === 'ArrowDown' ? 'nextElementSibling' : 'previousElementSibling';
    for (let sibling = row[step]; sibling && !next; sibling = sibling[step]) {
      const siblingControls = controlsOf(sibling);
      next = siblingControls[Math.min(current, siblingControls.length - 1)];
    }
  }
  if (!next) return;
  event.preventDefault();
  next.focus();
};

/**
 * A body row. It renders a `tr`. Hover and focus looks are CSS, not props. While the row has focus, ArrowLeft and
 * ArrowRight move focus between the controls of the row (checkbox, switch, actions), and ArrowUp and ArrowDown
 * move it to the same control in the row above or below.
 *
 * @example
 * ```tsx
 * <Table aria-label="People">
 *   <TableRow selected>
 *     <TableCell>Ada Lovelace</TableCell>
 *   </TableRow>
 * </Table>
 * ```
 */
export const TableRow = ({
  size = TableSize.Medium,
  checkbox,
  selected = false,
  showCheckboxAtRest = false,
  children,
  className,
  onKeyDown,
  ...props
}: TableRowProps) => (
  <tr
    {...props}
    // React's DOM types have no `part` attribute, so it is passed through a spread.
    {...{ part: 'root' }}
    className={cn('tableRowRoot', className)}
    data-size={size}
    data-selected={selected ? '' : undefined}
    data-checkbox-at-rest={showCheckboxAtRest ? '' : undefined}
    onKeyDown={(event) => {
      onKeyDown?.(event);
      moveFocusInRow(event);
    }}
  >
    {checkbox ? <td className="tableRowCheckboxCell">{checkbox}</td> : null}
    {children}
  </tr>
);
