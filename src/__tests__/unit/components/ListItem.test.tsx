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

import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { axe } from '../../axe';
import { ListItem, ListItemSize } from '../../../components/ListItem';

describe('ListItem', () => {
  it('renders the label with the Figma defaults', () => {
    const { container } = render(<ListItem label="Item 1" />);
    const row = container.querySelector('.listItem') as HTMLElement;
    expect(row).toHaveTextContent('Item 1');
    expect(row).toHaveAttribute('data-size', ListItemSize.Medium);
    expect(row).not.toHaveAttribute('data-selected');
    expect(row).not.toHaveAttribute('data-disabled');
    expect(container.querySelector('.listItemIndicator')).not.toBeInTheDocument();
    expect(container.querySelector('.listItemIcon')).not.toBeInTheDocument();
    expect(container.querySelector('.listItemDescription')).not.toBeInTheDocument();
    expect(container.querySelector('.listItemEndActions')).not.toBeInTheDocument();
    expect(container.querySelector('.listItemDivider')).not.toBeInTheDocument();
  });

  it.each(Object.values(ListItemSize))('reflects the %s size', (size) => {
    const { container } = render(<ListItem label="Item" size={size} />);
    expect(container.querySelector('.listItem')).toHaveAttribute('data-size', size);
  });

  it('shows the checkmark column and marks the row selected', () => {
    const { container, rerender } = render(<ListItem label="Item" showIndicator />);
    expect(container.querySelector('.listItemIndicator .listItemCheckmark')).toBeInTheDocument();
    expect(container.querySelector('.listItem')).not.toHaveAttribute('data-selected');
    rerender(<ListItem label="Item" showIndicator selected />);
    expect(container.querySelector('.listItem')).toHaveAttribute('data-selected');
  });

  it('shows the draggable handle, checkbox, avatar and icon only when turned on', () => {
    const { container, rerender } = render(
      <ListItem label="Item" icon={<span data-testid="icon" />} avatar={<span data-testid="avatar" />} />,
    );
    expect(container.querySelector('.listItemCheckbox')).not.toBeInTheDocument();
    expect(screen.queryByTestId('icon')).not.toBeInTheDocument();
    expect(screen.queryByTestId('avatar')).not.toBeInTheDocument();
    expect(container.querySelector('.listItemDraggable')).not.toBeInTheDocument();
    rerender(
      <ListItem
        label="Item"
        showDraggable
        showCheckbox
        showAvatar
        showIcon
        icon={<span data-testid="icon" />}
        avatar={<span data-testid="avatar" />}
      />,
    );
    expect(container.querySelector('.listItemCheckbox')).toBeInTheDocument();
    expect(screen.getByTestId('icon')).toBeInTheDocument();
    expect(screen.getByTestId('avatar')).toBeInTheDocument();
    expect(container.querySelector('.listItemDraggable svg')).toBeInTheDocument();
  });

  it('shows the default avatar icon, and skips an empty icon slot', () => {
    const { container } = render(<ListItem label="Item" showAvatar showIcon />);
    expect(container.querySelector('.listItemAvatar svg')).toBeInTheDocument();
    expect(container.querySelector('.listItemIcon')).not.toBeInTheDocument();
  });

  it('draws the Enchanted Checkbox for display only, following `checked`', () => {
    const { container, rerender } = render(<ListItem label="Item" showCheckbox />);
    const checkbox = () => container.querySelector('.listItemCheckbox [role="checkbox"]') as HTMLElement;
    expect(checkbox()).toHaveAttribute('aria-checked', 'false');
    // `inert` keeps it out of the tab order and the accessibility tree: the row is the control.
    expect(container.querySelector('.listItemCheckbox')).toHaveAttribute('inert');
    rerender(<ListItem label="Item" showCheckbox checked />);
    expect(checkbox()).toHaveAttribute('aria-checked', 'true');
    rerender(<ListItem label="Item" showCheckbox disabled />);
    expect(checkbox()).toHaveAttribute('data-disabled');
  });

  it('shows the description, with or without its icon', () => {
    const { container, rerender } = render(
      <ListItem label="Item" showDescription description="Optional" descriptionIcon={<span data-testid="dicon" />} />,
    );
    expect(container.querySelector('.listItemDescriptionText')).toHaveTextContent('Optional');
    expect(screen.queryByTestId('dicon')).not.toBeInTheDocument();
    rerender(
      <ListItem
        label="Item"
        showDescription
        description="Optional"
        showDescriptionIcon
        descriptionIcon={<span data-testid="dicon" />}
      />,
    );
    expect(screen.getByTestId('dicon')).toBeInTheDocument();
    rerender(<ListItem label="Item" showDescription description="Optional" showDescriptionIcon />);
    expect(container.querySelector('.listItemDescriptionIcon')).not.toBeInTheDocument();
  });

  it('shows the shortcut and the submenu arrow inside the end actions', () => {
    const { container, rerender } = render(<ListItem label="Item" showShortcut shortcut="⇧⌘K" showSubmenuIndicator />);
    expect(container.querySelector('.listItemEndActions')).not.toBeInTheDocument();
    rerender(<ListItem label="Item" showEndActions showShortcut shortcut="⇧⌘K" showSubmenuIndicator />);
    expect(container.querySelector('.listItemShortcut')).toHaveTextContent('⇧⌘K');
    expect(container.querySelector('.listItemSubmenu svg')).toBeInTheDocument();
    rerender(<ListItem label="Item" showEndActions />);
    expect(container.querySelector('.listItemShortcut')).not.toBeInTheDocument();
    expect(container.querySelector('.listItemSubmenu')).not.toBeInTheDocument();
  });

  it('draws a separator below the row while showDivider is on', () => {
    render(<ListItem label="Item" showDivider />);
    expect(screen.getByRole('separator')).toHaveClass('listItemDivider');
  });

  it('marks a disabled row', () => {
    const { container } = render(<ListItem label="Item" disabled />);
    expect(container.querySelector('.listItem')).toHaveAttribute('data-disabled');
  });

  it('passes className, ref and div props to the row', () => {
    const ref = createRef<HTMLDivElement>();
    render(<ListItem ref={ref} label="Item" className="custom" data-testid="row" />);
    expect(screen.getByTestId('row')).toHaveClass('listItem', 'custom');
    expect(ref.current).toBe(screen.getByTestId('row'));
  });

  it('renders through the element given to `render`', () => {
    render(<ListItem label="Item" render={<li data-testid="row" />} />);
    expect(screen.getByTestId('row').tagName).toBe('LI');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <ListItem label="Item" showIcon icon={<span />} showDescription description="Optional" showDivider />,
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});
