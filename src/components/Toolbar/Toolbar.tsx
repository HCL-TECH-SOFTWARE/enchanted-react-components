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

import type { ComponentProps } from 'react';
import { Toolbar as BaseToolbar } from '@base-ui/react/toolbar';
import { cn } from '../../utils/cn';

/** Size of a {@link Toolbar}. Maps to the Figma `size` property. */
export const ToolbarSize = {
  /** 8px corner radius, 24px dividers. Use with `medium` Buttons. The default. */
  Medium: 'medium',
  /** 6px corner radius, 16px dividers. Use with `small` Buttons. */
  Small: 'small',
} as const;

/** Union of the {@link ToolbarSize} values. */
export type ToolbarSizeType = (typeof ToolbarSize)[keyof typeof ToolbarSize];

/**
 * Props of the {@link Toolbar}. Extends the Base UI `Toolbar.Root` props, which are passed through.
 * The controls are `children` (the Figma `items` slot).
 */
export interface ToolbarProps extends ComponentProps<typeof BaseToolbar.Root> {
  /**
   * Size of the toolbar. Figma `size`. It sets the corner radius and the divider height only: set
   * the same `size` on the Buttons inside, because the toolbar does not pass it down.
   * @default ToolbarSize.Medium
   */
  size?: ToolbarSizeType;
}

/**
 * Groups related controls, such as text formatting or the actions for a selection, into one bar
 * that is a single tab stop; the arrow keys move between the controls. Horizontal only.
 *
 * It builds on the Base UI `Toolbar.Root`, which receives all other props. Fill it with
 * {@link ToolbarButton}, {@link ToolbarGroup} and {@link ToolbarSeparator}. Styles live in the
 * `ThemeProvider` boundary; override with tokens or `::part(root)`.
 *
 * @example
 * ```tsx
 * <Toolbar aria-label="Text formatting">
 *   <ToolbarButton render={<Button variant="text" color="neutral" iconButton icon={<BoldIcon />} aria-label="Bold" />} />
 *   <ToolbarSeparator />
 *   <ToolbarButton render={<Button variant="text" color="neutral">Action</Button>} />
 * </Toolbar>
 * ```
 */
export const Toolbar = ({ size = ToolbarSize.Medium, className, children, ...props }: ToolbarProps) => (
  <BaseToolbar.Root
    // Horizontal is the only orientation Figma defines.
    orientation="horizontal"
    {...props}
    // React's DOM types have no `part` attribute, so it is passed through a spread.
    {...{ part: 'root' }}
    // Base UI accepts a function for `className`, so the class is merged into either form.
    className={
      typeof className === 'function'
        ? (state) => cn('toolbarRoot', className(state))
        : cn('toolbarRoot', className)
    }
    data-size={size}
  >
    <div className="toolbarItems">{children}</div>
  </BaseToolbar.Root>
);

/** Props of the {@link ToolbarGroup}. Extends the Base UI `Toolbar.Group` props. */
/** Props of {@link ToolbarGroup}. */
// The guide requires a named props interface, even when it adds no props of its own.
// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface ToolbarGroupProps extends ComponentProps<typeof BaseToolbar.Group> {}

/**
 * Keeps related controls together inside a {@link Toolbar}, for example a group of toggle buttons.
 * Adds no styling. It builds on the Base UI `Toolbar.Group`, which receives all props.
 */
export const ToolbarGroup = (props: ToolbarGroupProps) => <BaseToolbar.Group {...props} />;

/** Props of the {@link ToolbarButton}. Extends the Base UI `Toolbar.Button` props. */
/** Props of {@link ToolbarButton}. */
// The guide requires a named props interface, even when it adds no props of its own.
// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface ToolbarButtonProps extends ComponentProps<typeof BaseToolbar.Button> {}

/**
 * Makes a control a roving-focus item of a {@link Toolbar}. Render a {@link Button} through
 * `render`. A disabled item stays focusable (`focusableWhenDisabled`), so set `disabled` here, not
 * on the nested button. It builds on the Base UI `Toolbar.Button`, which receives all props.
 *
 * @example
 * ```tsx
 * <ToolbarButton render={<Button variant="text" color="neutral">Action</Button>} />
 * ```
 */
export const ToolbarButton = (props: ToolbarButtonProps) => <BaseToolbar.Button {...props} />;

/** Props of the {@link ToolbarSeparator}. Extends the Base UI `Toolbar.Separator` props. */
/** Props of {@link ToolbarSeparator}. */
// The guide requires a named props interface, even when it adds no props of its own.
// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface ToolbarSeparatorProps extends ComponentProps<typeof BaseToolbar.Separator> {}

/**
 * A vertical line between groups of controls in a {@link Toolbar} (the Figma Divider). Its height
 * follows the toolbar `size`.
 */
export const ToolbarSeparator = ({ className, ...props }: ToolbarSeparatorProps) => (
  <BaseToolbar.Separator
    {...props}
    className={
      typeof className === 'function'
        ? (state) => cn('toolbarSeparator', className(state))
        : cn('toolbarSeparator', className)
    }
  />
);
