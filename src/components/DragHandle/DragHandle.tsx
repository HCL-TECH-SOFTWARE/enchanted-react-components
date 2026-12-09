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

// Base UI does not provide a matching primitive for this component.
import { useRef, useState } from 'react';
import type { ComponentProps, KeyboardEvent, MouseEvent, PointerEvent } from 'react';
import DraggableIcon from '@hcl-software/enchanted-icons-react/carbon/es/draggable';
import { cn } from '../../utils/cn';

/** Side of the handle on which the panel it resizes sits. Decides which way a drag grows the panel. */
export const DragHandlePanelSide = {
  /** The panel is before the handle: left in left-to-right text, right in right-to-left. The default. */
  Start: 'start',
  /** The panel is after the handle: right in left-to-right text, left in right-to-left. */
  End: 'end',
} as const;

/** Union of the {@link DragHandlePanelSide} values. */
export type DragHandlePanelSideType = (typeof DragHandlePanelSide)[keyof typeof DragHandlePanelSide];

/**
 * Props of the {@link DragHandle}. Extends the props of a `div`, which are passed through, so
 * `aria-label`, `aria-controls` and event handlers work as on a native element. The Figma `state`
 * property (default, hover, focus, active) is not a prop: hover, focus and pressed looks are
 * applied by CSS.
 */
export interface DragHandleProps
  extends Omit<ComponentProps<'div'>, 'defaultValue' | 'children'> {
  /**
   * Dims the grip and its dots, takes the handle out of the tab order and turns off dragging and
   * keys. Sets `aria-disabled`. Figma `disabled`.
   * @default false
   */
  disabled?: boolean;
  /** Smallest panel size in px. Sets `aria-valuemin`, and is where `Home` and collapsing go. */
  min: number;
  /** Largest panel size in px. Sets `aria-valuemax`, and is where `End` goes. */
  max: number;
  /**
   * Current panel size in px, which makes the handle controlled. Sets `aria-valuenow`. Update it
   * from `onValueChange`.
   */
  value?: number;
  /**
   * Initial panel size in px when uncontrolled. Double-click returns to it.
   * @default min
   */
  defaultValue?: number;
  /**
   * Size in px that one arrow key press adds or removes.
   * @default 16
   */
  step?: number;
  /**
   * Side on which the panel sits. Reverses the direction of a drag and of the arrow keys.
   * @default DragHandlePanelSide.Start
   */
  panelSide?: DragHandlePanelSideType;
  /**
   * Called with the new panel size in px when a drag, a key, a double-click or collapsing changes it.
   * The size is already clamped between `min` and `max`.
   */
  onValueChange?: (value: number) => void;
}

const clamp = (value: number, min: number, max: number): number => Math.min(Math.max(value, min), max);

/**
 * The grip on the divider between a panel and the main view. Use it on a splitter so the panel can
 * be resized by dragging or with the keyboard. For an action, use {@link Button}.
 *
 * It renders a focusable `div` with `role="separator"` and a 24×36px hit area around the visible
 * 12×24px grip, following the WAI-ARIA window splitter pattern. It reports a panel size in px
 * between `min` and `max` but does not resize anything itself: apply `value` to your panel from
 * `onValueChange`. Give it an `aria-label` such as "Resize details panel" and, when it controls a
 * panel, `aria-controls`.
 *
 * - Drag: moves the size with the pointer.
 * - `ArrowLeft` and `ArrowRight`: change the size by `step`.
 * - `Home` and `End`: go to `min` and `max`.
 * - `Enter`: collapses to `min`, or restores the earlier size.
 * - Double-click: returns to `defaultValue`.
 *
 * Dragging has a single-pointer alternative only if you also offer one, such as a close button on
 * the panel. Only a vertical divider (resizing the width) is supported. Restyle the handle with
 * design tokens, the `style` prop, or `::part(root)` on the `ThemeProvider` host.
 *
 * @example
 * ```tsx
 * const [width, setWidth] = useState(320);
 * <aside id="details" style={{ width }} />
 * <DragHandle
 *   aria-label="Resize details panel"
 *   aria-controls="details"
 *   min={200}
 *   max={600}
 *   value={width}
 *   onValueChange={setWidth}
 * />
 * ```
 */
export const DragHandle = ({
  disabled = false,
  min,
  max,
  value: valueProp,
  defaultValue,
  step = 16,
  panelSide = DragHandlePanelSide.Start,
  onValueChange,
  className,
  onPointerDown,
  onPointerMove,
  onPointerUp,
  onPointerCancel,
  onKeyDown,
  onDoubleClick,
  ...props
}: DragHandleProps) => {
  const resetValue = clamp(defaultValue ?? min, min, max);
  const [internalValue, setInternalValue] = useState(resetValue);
  const [dragging, setDragging] = useState(false);
  const isControlled = valueProp !== undefined;
  const value = clamp(isControlled ? valueProp : internalValue, min, max);
  // Size before the last collapse, so Enter can restore it.
  const sizeBeforeCollapse = useRef<number | null>(null);
  const drag = useRef<{ pointerX: number; size: number } | null>(null);

  const change = (next: number) => {
    const clamped = clamp(next, min, max);
    if (clamped === value) return;
    if (!isControlled) setInternalValue(clamped);
    onValueChange?.(clamped);
  };

  // Whether moving toward the end of the line (right in left-to-right text) grows the panel (1) or shrinks it (-1).
  const growSign = (element: HTMLElement): 1 | -1 => {
    const rtl = getComputedStyle(element).direction === 'rtl';
    const panelBefore = panelSide === DragHandlePanelSide.Start;
    return panelBefore !== rtl ? 1 : -1;
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    onPointerDown?.(event);
    if (disabled || event.defaultPrevented || event.button !== 0) return;
    drag.current = { pointerX: event.clientX, size: value };
    // jsdom has no pointer capture, and capture keeps the drag going outside the handle.
    event.currentTarget.setPointerCapture?.(event.pointerId);
    setDragging(true);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    onPointerMove?.(event);
    if (!drag.current) return;
    change(drag.current.size + (event.clientX - drag.current.pointerX) * growSign(event.currentTarget));
  };

  const endDrag = () => {
    drag.current = null;
    setDragging(false);
  };

  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    onPointerUp?.(event);
    endDrag();
  };

  const handlePointerCancel = (event: PointerEvent<HTMLDivElement>) => {
    onPointerCancel?.(event);
    endDrag();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(event);
    if (disabled || event.defaultPrevented) return;
    switch (event.key) {
      case 'ArrowRight':
      case 'ArrowLeft': {
        const toward = event.key === 'ArrowRight' ? 1 : -1;
        change(value + toward * growSign(event.currentTarget) * step);
        break;
      }
      case 'Home':
        change(min);
        break;
      case 'End':
        change(max);
        break;
      case 'Enter':
        if (value > min) {
          sizeBeforeCollapse.current = value;
          change(min);
        } else {
          change(sizeBeforeCollapse.current ?? resetValue);
          sizeBeforeCollapse.current = null;
        }
        break;
      default:
        return;
    }
    event.preventDefault();
  };

  const handleDoubleClick = (event: MouseEvent<HTMLDivElement>) => {
    onDoubleClick?.(event);
    if (disabled || event.defaultPrevented) return;
    change(resetValue);
  };

  return (
    <div
      role="separator"
      tabIndex={disabled ? -1 : 0}
      {...props}
      aria-orientation="vertical"
      aria-valuemin={min}
      aria-valuemax={max}
      aria-valuenow={value}
      aria-disabled={disabled || undefined}
      // React's DOM types have no `part` attribute, so it is passed through a spread.
      {...{ part: 'root' }}
      className={cn('dragHandleRoot', className)}
      data-disabled={disabled || undefined}
      data-dragging={dragging || undefined}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerCancel}
      onKeyDown={handleKeyDown}
      onDoubleClick={handleDoubleClick}
    >
      <span className="dragHandleGrip">
        <DraggableIcon className="dragHandleIcon" aria-hidden="true" />
      </span>
    </div>
  );
};
