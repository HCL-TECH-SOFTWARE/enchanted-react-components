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

import { useRender } from '@base-ui/react/use-render';
import { cn } from '../../utils/cn';

/** Size of a {@link ListSubheader}. Maps to the Figma `size` property. */
export const ListSubheaderSize = {
  /** 12px side padding and 8px top and bottom. Matches a medium list or menu. The default. */
  Medium: 'medium',
  /** 8px side padding and 4px top and bottom. Matches a small, dense list or menu. */
  Small: 'small',
} as const;

/** Union of the {@link ListSubheaderSize} values. */
export type ListSubheaderSizeType = (typeof ListSubheaderSize)[keyof typeof ListSubheaderSize];

/**
 * Props of the {@link ListSubheader}. Extends the props of a `div`, plus the Base UI `render` prop to
 * swap the element. The label is `children` (the Figma text "Subheader label").
 */
export interface ListSubheaderProps extends useRender.ComponentProps<'div'> {
  /**
   * Padding of the subheader. Use the same size as the list or menu it sits in. Figma `size`.
   * @default ListSubheaderSize.Medium
   */
  size?: ListSubheaderSizeType;
}

/**
 * Label for a group of related items inside a list or menu. It is a text label only: it has no
 * hover, focus or press state and is not interactive.
 *
 * On its own it renders a `div`. Inside a Base UI group, render it as the group label through
 * `render` so the group is named for assistive technology (`Menu.GroupLabel`, `Select.GroupLabel`
 * or `Combobox.GroupLabel`). Styles live in the `ThemeProvider` boundary; override with tokens or
 * `::part(root)`.
 *
 * @example
 * ```tsx
 * <Menu.Group>
 *   <ListSubheader render={<Menu.GroupLabel />}>Recent</ListSubheader>
 *   <MenuItem>Report.pdf</MenuItem>
 * </Menu.Group>
 * ```
 */
export const ListSubheader = ({
  size = ListSubheaderSize.Medium,
  render,
  className,
  children,
  ref,
  ...props
}: ListSubheaderProps) =>
  useRender({
    render,
    ref,
    defaultTagName: 'div',
    props: {
      ...props,
      className: cn('listSubheaderRoot', className),
      // React's DOM types have no `part` attribute, so it is passed through a spread.
      ...{ part: 'root' },
      'data-size': size,
      children,
    },
  });
