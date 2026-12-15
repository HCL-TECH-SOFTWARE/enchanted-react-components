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

import type { ComponentProps, CSSProperties, ReactElement, ReactNode } from 'react';
import { Tooltip as BaseTooltip } from '@base-ui/react/tooltip';
import { cn } from '../../utils/cn';
import { usePortalContainer } from '../../theme/PortalContainerContext';

/** Size of a {@link Tooltip}. Maps to the Figma `size` property. */
export const TooltipSize = {
  /** Compact tooltip: 4px vertical padding and a 4px corner radius. */
  Small: 'small',
  /** Default tooltip: 6px vertical padding and a 6px corner radius. */
  Medium: 'medium',
} as const;

/** Union of the {@link TooltipSize} values. */
export type TooltipSizeType = (typeof TooltipSize)[keyof typeof TooltipSize];

/**
 * Props of the {@link Tooltip}. Extends the Base UI `Tooltip.Root` props (`open`, `defaultOpen`,
 * `onOpenChange`, `disabled`, ...), which are passed through, except `handle` (detached triggers; use
 * `children`). The element the tooltip describes is `children`.
 */
export interface TooltipProps extends Omit<ComponentProps<typeof BaseTooltip.Root>, 'children' | 'handle'> {
  /** The short text of the tooltip. Figma `title`. */
  title: ReactNode;
  /**
   * Size of the tooltip.
   * @default TooltipSize.Medium
   */
  size?: TooltipSizeType;
  /**
   * The side of the trigger the tooltip opens on. Not a Figma property: Figma places the tooltip
   * beside a vertical {@link Tab}, so that tab uses `right`. Passed to the Base UI positioner, which
   * flips it when there is no room.
   * @default 'top'
   */
  side?: ComponentProps<typeof BaseTooltip.Positioner>['side'];
  /**
   * The element the tooltip describes, such as a button. It is rendered as the Base UI
   * `Tooltip.Trigger`, so the tooltip opens on hover and keyboard focus.
   */
  children: ReactElement;
  /** Class name for the tooltip popup. */
  className?: string;
  /** Inline style for the tooltip popup; use it to override tokens for one instance. */
  style?: CSSProperties;
}

/**
 * Shows a short text label when users hover or focus an element. Use it as a visual label, for
 * example for an icon-only {@link Button}; the trigger still needs an `aria-label` with the same text.
 * It does not open on touch devices, so never put essential information only in a tooltip.
 *
 * It builds on the Base UI `Tooltip` and renders into the `ThemeProvider` boundary so it keeps its
 * tokens and styles. Restyle it with tokens, the `className` prop, or `::part(root)` on the
 * `ThemeProvider` host.
 *
 * @example
 * ```tsx
 * <Tooltip title="Add item">
 *   <Button iconButton icon={<AddIcon />} aria-label="Add item" />
 * </Tooltip>
 * ```
 */
export const Tooltip = ({
  title,
  size = TooltipSize.Medium,
  side = 'top',
  children,
  className,
  style,
  ...rootProps
}: TooltipProps) => {
  // Null before the provider has mounted, or without one. Base UI treats an explicit `null` as
  // "render nowhere", so it is passed as `undefined` to fall back to `document.body`.
  const container = usePortalContainer() ?? undefined;

  return (
    <BaseTooltip.Root {...rootProps}>
      <BaseTooltip.Trigger render={children} />
      <BaseTooltip.Portal container={container}>
        <BaseTooltip.Positioner className="tooltipPositioner" side={side}>
          <BaseTooltip.Popup
            // React's DOM types have no `part` attribute, so it is passed through a spread.
            {...{ part: 'root' }}
            className={cn('tooltipPopup', className)}
            style={style}
            data-size={size}
          >
            {title}
          </BaseTooltip.Popup>
        </BaseTooltip.Positioner>
      </BaseTooltip.Portal>
    </BaseTooltip.Root>
  );
};
