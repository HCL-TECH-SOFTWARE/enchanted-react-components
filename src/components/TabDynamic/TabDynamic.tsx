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

import { useContext } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import { Tabs as BaseTabs } from '@base-ui/react/tabs';
import CloseIcon from '@hcl-software/enchanted-icons-react/carbon/es/close';
import { Button, ButtonColor, ButtonSize, ButtonVariant } from '../Button';
import { mergeClassName } from '../../utils/mergeClassName';
import { TabDynamicSurface, TabDynamicSurfaceContext } from './TabDynamicSurfaceContext';
import type { TabDynamicSurfaceType } from './TabDynamicSurfaceContext';

/** How wide a {@link TabDynamic} is. Maps to the Figma `width` property. */
export const TabDynamicWidth = {
  /** Fits the label, from 80px to 200px. A longer label fades out. */
  ContentBased: 'contentBased',
  /** A fixed 160px, so every tab in a strip has the same width. */
  ConsistentWidth: 'consistentWidth',
} as const;

/** Union of the {@link TabDynamicWidth} values. */
export type TabDynamicWidthType = (typeof TabDynamicWidth)[keyof typeof TabDynamicWidth];

/**
 * Props of the {@link TabDynamic}. Extends the Base UI `Tabs.Tab` props, which are passed through
 * (except `render` and `nativeButton`, which the tab sets itself), so `value`, `disabled` and
 * `aria-*` work as on the primitive. The label is `children`.
 *
 * Not implemented from Figma, with the reason:
 * - `selected`: the selected tab is the one whose `value` matches the `value` of {@link TabsDynamic}.
 * - `state` (`default`, `hover`, `focus`, `active`): CSS states, not props.
 */
export interface TabDynamicProps extends Omit<ComponentProps<typeof BaseTabs.Tab>, 'render' | 'nativeButton'> {
  /**
   * Icon shown before the label. Omit it to show none. Figma `startIcon` with `showStartIcon`.
   */
  startIcon?: ReactNode;
  /**
   * Label of the tab. Figma `label` with `showLabel`. A tab with no label needs an `aria-label`.
   */
  children?: ReactNode;
  /**
   * How wide the tab is: `contentBased` fits the label (80px to 200px, a longer label fades out),
   * `consistentWidth` is a fixed 160px.
   * @default TabDynamicWidth.ContentBased
   */
  width?: TabDynamicWidthType;
  /**
   * The background the tab sits on. Use the same surface for every tab in a strip. Inside a
   * {@link TabsDynamic} it defaults to the strip's `surface`.
   * @default TabDynamicSurface.Canvas
   */
  surface?: TabDynamicSurfaceType;
  /**
   * Shows the close button, which appears at the end of the tab on hover, and lets keyboard users
   * close the focused tab with Delete or Backspace. Set it to `false` for a tab that cannot be
   * closed. Figma `showClose`. The tab does not remove itself: do that in `onClose`.
   * @default true
   */
  showClose?: boolean;
  /**
   * Draws a 1px line at the end of the tab. It is hidden next to the selected tab, next to a
   * hovered tab, and on the last tab of a {@link TabsDynamic}. Figma `showDivider`.
   * @default false
   */
  showDivider?: boolean;
  /** Called when the user clicks the close button or presses Delete or Backspace on the focused tab. */
  onClose?: () => void;
  /**
   * Accessible name of the close button. By default `Close` followed by the label, when the label
   * is a string.
   */
  closeLabel?: string;
}

/**
 * A browser-like tab that users can open and close, such as an open document. Assemble tabs in a
 * {@link TabsDynamic}. For a fixed set of views, use {@link Tab}.
 *
 * It builds on the Base UI `Tabs.Tab`, rendered as a `div` so the close button is valid HTML inside
 * it. The tab stays a single tab stop: the close button is skipped by the keyboard, so use Delete or
 * Backspace on the focused tab instead. The close button only shows on hover, so touch users have
 * no way to close a tab until `onClose` is also offered elsewhere. Restyle it with design tokens,
 * the `style` prop, or `::part(root)` on the `ThemeProvider` host.
 *
 * @example
 * ```tsx
 * <TabsDynamic defaultValue="a">
 *   <TabDynamic value="a" onClose={() => closeTab('a')}>Dashboard</TabDynamic>
 * </TabsDynamic>
 * ```
 */
export const TabDynamic = ({
  startIcon,
  children,
  width = TabDynamicWidth.ContentBased,
  surface,
  showClose = true,
  showDivider = false,
  onClose,
  closeLabel,
  className,
  onKeyDown,
  disabled,
  ...props
}: TabDynamicProps) => {
  const stripSurface = useContext(TabDynamicSurfaceContext);
  const resolvedSurface = surface ?? stripSurface ?? TabDynamicSurface.Canvas;
  const resolvedCloseLabel =
    closeLabel ?? (typeof children === 'string' ? `Close ${children}` : 'Close');

  // Typed from the prop because Base UI wraps the event with `preventBaseUIHandler`.
  const handleKeyDown: NonNullable<TabDynamicProps['onKeyDown']> = (event) => {
    onKeyDown?.(event);
    if (event.defaultPrevented || event.target !== event.currentTarget) return;
    if (showClose && !disabled && (event.key === 'Delete' || event.key === 'Backspace')) {
      event.preventDefault();
      onClose?.();
    }
  };

  return (
    <BaseTabs.Tab
      {...props}
      disabled={disabled}
      nativeButton={false}
      onKeyDown={handleKeyDown}
      // React's DOM types have no `part` attribute, so it is passed through a spread.
      {...{ part: 'root' }}
      className={mergeClassName('tabDynamicRoot', className)}
      data-width={width}
      data-surface={resolvedSurface}
      data-closable={showClose || undefined}
      // A render function, not an element, because the close button's color depends on whether
      // the tab is selected, which only the render state knows.
      render={(renderProps, state) => (
        <div {...renderProps}>
          <span className="tabDynamicContent">
            {startIcon && <span className="tabDynamicStartIcon">{startIcon}</span>}
            {children && (
              <span className="tabDynamicText">
                <span className="tabDynamicLabel">{children}</span>
              </span>
            )}
          </span>
          {showClose && (
            <span className="tabDynamicCloseWrapper">
              <Button
                variant={ButtonVariant.Text}
                // Figma: neutral, or brand on the selected tab of a primary surface.
                color={
                  state.active && resolvedSurface === TabDynamicSurface.Primary
                    ? ButtonColor.Brand
                    : ButtonColor.Neutral
                }
                size={ButtonSize.Small}
                iconButton
                icon={<CloseIcon />}
                aria-label={resolvedCloseLabel}
                tabIndex={-1}
                disabled={disabled}
                onClick={(event) => {
                  // Closing must not also select the tab.
                  event.stopPropagation();
                  onClose?.();
                }}
              />
            </span>
          )}
          {showDivider && <span className="tabDynamicDivider" aria-hidden="true" />}
        </div>
      )}
    />
  );
};
