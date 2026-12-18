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

import type { ComponentProps as ReactComponentProps, ReactNode } from 'react';
import { Toolbar as BaseToolbar } from '@base-ui/react/toolbar';
import CloseIcon from '@hcl-software/enchanted-icons-react/carbon/es/close';
import { cn } from '../../utils/cn';
import { Button, ButtonColor, ButtonSize, ButtonVariant } from '../Button';
import type { ButtonColorType } from '../Button';

/** One action button of the {@link TableToolbar}. */
export interface TableToolbarAction {
  /** Text of the button. With an `icon` it is the accessible name of an icon button, otherwise the visible text. */
  label: string;
  /** Icon of the button. Set it for an icon button; omit it for a button with text. */
  icon?: ReactNode;
  /** Color of the button. Use `error` for destructive actions such as delete. Defaults to `neutral`. */
  color?: ButtonColorType;
  /** Blocks the action. */
  disabled?: boolean;
  /** Called when the button is pressed. */
  onClick?: () => void;
}

/**
 * Props of the {@link TableToolbar}. Derived from the Base UI `Toolbar.Root`. The Figma
 * component has no properties of its own; the bar lays out the selection and the actions it is
 * given, and any `children` after them.
 */
export interface TableToolbarProps extends Omit<ReactComponentProps<typeof BaseToolbar.Root>, 'className'> {
  /** Extra class name for the toolbar root (the `part="root"` element). */
  className?: string;
  /** Selection text, for example `2 selected`. Shown when set. */
  selectionLabel?: string;
  /** Accessible name of the clear selection button, for example `Clear selection`. The button is shown when set. */
  clearSelectionLabel?: string;
  /** Called when the clear selection button is pressed. */
  onClearSelection?: () => void;
  /** The action buttons, after a separator that divides them from the selection. */
  actions?: ReadonlyArray<TableToolbarAction>;
}

/**
 * The toolbar above a table, for the selection and the bulk actions. Built on the Base UI
 * `Toolbar`, which provides `role="toolbar"` and arrow-key navigation between its items. Pass the
 * selection text and the actions as props, or custom items as `children`.
 *
 * @example
 * ```tsx
 * <TableToolbar
 *   aria-label="Table actions"
 *   selectionLabel="2 selected"
 *   clearSelectionLabel="Clear selection"
 *   onClearSelection={clear}
 *   actions={[{ label: 'Delete', icon: <DeleteIcon />, color: 'error', onClick: remove }]}
 * />
 * ```
 */
export const TableToolbar = ({
  selectionLabel,
  clearSelectionLabel,
  onClearSelection,
  actions,
  className,
  children,
  ...props
}: TableToolbarProps) => (
  <BaseToolbar.Root
    {...props}
    // React's DOM types have no `part` attribute, so it is passed through a spread.
    {...{ part: 'root' }}
    className={cn('tableToolbarRoot', className)}
  >
    {clearSelectionLabel ? (
      <BaseToolbar.Button
        render={
          <Button
            variant={ButtonVariant.Text}
            color={ButtonColor.Neutral}
            size={ButtonSize.Medium}
            iconButton
            aria-label={clearSelectionLabel}
            icon={<CloseIcon />}
            onClick={onClearSelection}
          />
        }
      />
    ) : null}
    {selectionLabel ? (
      <span role="status" className="tableToolbarSelection">
        {selectionLabel}
      </span>
    ) : null}
    {actions?.length ? (
      <>
        {clearSelectionLabel || selectionLabel ? <BaseToolbar.Separator className="tableToolbarSeparator" /> : null}
        {actions.map(({ label, icon, color = ButtonColor.Neutral, disabled, onClick }) => (
          <BaseToolbar.Button
            key={label}
            render={
              icon ? (
                <Button
                  variant={ButtonVariant.Text}
                  color={color}
                  size={ButtonSize.Medium}
                  iconButton
                  aria-label={label}
                  icon={icon}
                  disabled={disabled}
                  onClick={onClick}
                />
              ) : (
                <Button
                  variant={ButtonVariant.Text}
                  color={color}
                  size={ButtonSize.Medium}
                  disabled={disabled}
                  onClick={onClick}
                >
                  {label}
                </Button>
              )
            }
          />
        ))}
      </>
    ) : null}
    {children}
  </BaseToolbar.Root>
);
