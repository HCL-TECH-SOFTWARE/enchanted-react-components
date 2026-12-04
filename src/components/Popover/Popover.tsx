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

import type { ComponentProps, ReactElement, ReactNode } from 'react';
import { Popover as BasePopover } from '@base-ui/react/popover';
import CloseIcon from '@hcl-software/enchanted-icons-react/carbon/es/close';
import { usePortalContainer } from '../../theme/PortalContainerContext';
import { cn } from '../../utils/cn';
import { Button, ButtonColor, ButtonSize, ButtonVariant } from '../Button';

/** Side of the trigger the {@link Popover} opens on. Maps to the Figma `side` property. */
export const PopoverSide = {
  /** Below the trigger. The arrow is on top of the popover. */
  Bottom: 'bottom',
  /** Above the trigger. The arrow is at the bottom of the popover. */
  Top: 'top',
  /** Left of the trigger. */
  Left: 'left',
  /** Right of the trigger. */
  Right: 'right',
} as const;

/** Union of the {@link PopoverSide} values. */
export type PopoverSideType = (typeof PopoverSide)[keyof typeof PopoverSide];

/** Alignment of the {@link Popover} along its side. Maps to the Figma `align` property. */
export const PopoverAlign = {
  /** Aligned with the start edge of the trigger. */
  Start: 'start',
  /** Centered on the trigger. */
  Center: 'center',
  /** Aligned with the end edge of the trigger. */
  End: 'end',
} as const;

/** Union of the {@link PopoverAlign} values. */
export type PopoverAlignType = (typeof PopoverAlign)[keyof typeof PopoverAlign];

/**
 * Props of the {@link Popover}. Extends the Base UI `Popover.Root` props (`open`, `defaultOpen`,
 * `onOpenChange`, `modal`, `openOnHover`, ...), which are passed through.
 */
export interface PopoverProps extends Omit<ComponentProps<typeof BasePopover.Root>, 'children'> {
  /**
   * Element the popover opens from and points at. Pass a single element such as a `Button`; it
   * becomes the Base UI `Popover.Trigger`. Omit it to control the popover with `open` and
   * `anchor` yourself.
   */
  trigger?: ReactElement;
  /**
   * Side of the trigger the popover opens on. Base UI flips it when there is not enough room.
   * @default PopoverSide.Bottom
   */
  side?: PopoverSideType;
  /**
   * Alignment along `side`.
   * @default PopoverAlign.Center
   */
  align?: PopoverAlignType;
  /**
   * Uses the dark surface with light text, for light backgrounds that need more emphasis.
   * Figma `inverse`.
   * @default false
   */
  inverse?: boolean;
  /**
   * Shows the arrow that points at the trigger. Figma `showArrow`.
   * @default true
   */
  showArrow?: boolean;
  /**
   * Shows the close button in the top corner. It sets no accessible name by itself, see
   * `closeLabel`. Figma `showClose`.
   * @default true
   */
  showClose?: boolean;
  /** Title text, rendered as the accessible name of the popover. Figma `title`. */
  title?: string;
  /** Description text below the title, the accessible description. Figma `description`. */
  description?: string;
  /**
   * Further content below the description, for example a step count and action buttons. Actions
   * belong here; the popover has no separate footer. Figma `content`.
   */
  children?: ReactNode;
  /**
   * Distance in pixels between the trigger and the popover, which leaves room for the arrow.
   * @default 8
   */
  sideOffset?: number;
  /**
   * Accessible name of the close button. Not a Figma property; it exists so the label can be translated.
   * @default 'Close'
   */
  closeLabel?: string;
  /** Class name for the popover popup. */
  className?: string;
  /**
   * Extra props for the popup element, for example `role: 'dialog'`. The component's own
   * `className` takes precedence.
   */
  popupProps?: Omit<ComponentProps<typeof BasePopover.Popup>, 'children' | 'className'>;
}

/**
 * Shows contextual content next to the element that opened it, pointing at it with an arrow. Use
 * it when the content is too long for a Tooltip, for feature prompts in guided tours, or when a
 * contextual anchor is needed that a Dialog cannot provide. Users dismiss it with the close
 * button, Esc or a click outside.
 *
 * It builds on the Base UI `Popover`; open state props are passed through. It renders into the
 * `ThemeProvider` boundary so it keeps its tokens and styles. Restyle it with tokens, the
 * `className` prop, or `::part(root)` on the `ThemeProvider` host.
 *
 * @example
 * ```tsx
 * <Popover
 *   trigger={<Button>Show tip</Button>}
 *   title="Tip"
 *   description="Drag a column header to reorder."
 * />
 * ```
 */
export const Popover = ({
  trigger,
  side = PopoverSide.Bottom,
  align = PopoverAlign.Center,
  inverse = false,
  showArrow = true,
  showClose = true,
  title,
  description,
  children,
  sideOffset = 8,
  closeLabel = 'Close',
  className,
  popupProps,
  ...rootProps
}: PopoverProps) => {
  // Null before the provider has mounted, or without one. Base UI treats an explicit `null` as
  // "render nowhere", so it is passed as `undefined` to fall back to `document.body`.
  const container = usePortalContainer() ?? undefined;

  return (
    <BasePopover.Root {...rootProps}>
      {trigger && <BasePopover.Trigger render={trigger} />}
      <BasePopover.Portal container={container}>
        <BasePopover.Positioner side={side} align={align} sideOffset={sideOffset} className="popoverPositioner">
          <BasePopover.Popup
            {...popupProps}
            // React's DOM types have no `part` attribute, so it is passed through a spread.
            {...{ part: 'root' }}
            className={cn('popoverRoot', className)}
            data-inverse={inverse || undefined}
          >
            {showArrow && <BasePopover.Arrow className="popoverArrow" />}
            <div className="popoverContent">
              {(title || description) && (
                <div className="popoverText">
                  {title && <BasePopover.Title className="popoverTitle">{title}</BasePopover.Title>}
                  {description && (
                    <BasePopover.Description className="popoverDescription">{description}</BasePopover.Description>
                  )}
                </div>
              )}
              {children}
            </div>
            {showClose && (
              <BasePopover.Close
                className="popoverClose"
                render={
                  <Button
                    variant={ButtonVariant.Text}
                    color={ButtonColor.Neutral}
                    size={ButtonSize.Small}
                    inverse={inverse}
                    iconButton
                    icon={<CloseIcon />}
                    aria-label={closeLabel}
                  />
                }
              />
            )}
          </BasePopover.Popup>
        </BasePopover.Positioner>
      </BasePopover.Portal>
    </BasePopover.Root>
  );
};
