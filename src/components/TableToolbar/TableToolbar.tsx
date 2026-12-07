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

import type { ComponentProps as ReactComponentProps } from 'react';
import { Toolbar as BaseToolbar } from '@base-ui/react/toolbar';
import { cn } from '../../utils/cn';

/**
 * Props of the {@link TableToolbar}. Derived from the Base UI `Toolbar.Root`. The Figma
 * component has no properties of its own; its items are `children`.
 */
export interface TableToolbarProps
  extends Omit<ReactComponentProps<typeof BaseToolbar.Root>, 'className'> {
  className?: string;
}

/**
 * The toolbar above a table, for buttons, button groups and separators. Built on the Base UI
 * `Toolbar`, which provides `role="toolbar"` and arrow-key navigation between its items.
 *
 * @example
 * ```tsx
 * <TableToolbar aria-label="Table actions">
 *   <BaseToolbar.Button>Export</BaseToolbar.Button>
 * </TableToolbar>
 * ```
 */
export const TableToolbar = ({ className, ...props }: TableToolbarProps) => (
  <BaseToolbar.Root
    {...props}
    // React's DOM types have no `part` attribute, so it is passed through a spread.
    {...{ part: 'root' }}
    className={cn('tableToolbarRoot', className)}
  />
);
