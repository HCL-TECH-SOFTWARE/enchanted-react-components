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

import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { axe } from '../../axe';
import { Menu as BaseMenu } from '@base-ui/react/menu';
import { Button } from '../../../components/Button';
import { Menu, MenuItem, MenuSize } from '../../../components/Menu';
import { ShadowRootType, ThemeMode, ThemeProvider } from '../../../theme';

describe('Menu', () => {
  it('renders nothing while closed', () => {
    render(
      <Menu trigger={<button type="button">Open</button>}>
        <MenuItem>Item 1</MenuItem>
      </Menu>,
    );
    expect(screen.getByRole('button', { name: 'Open' })).toBeInTheDocument();
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
  });

  it('opens from the trigger and lists the items', async () => {
    const user = userEvent.setup();
    render(
      <Menu trigger={<button type="button">Open</button>}>
        <MenuItem>Item 1</MenuItem>
        <MenuItem>Item 2</MenuItem>
      </Menu>,
    );
    await user.click(screen.getByRole('button', { name: 'Open' }));
    expect(await screen.findByRole('menu')).toBeInTheDocument();
    expect(screen.getAllByRole('menuitem').map((item) => item.textContent)).toEqual(['Item 1', 'Item 2']);
  });

  it('applies the Figma defaults and exposes the root part', () => {
    render(
      <Menu defaultOpen>
        <MenuItem>Item 1</MenuItem>
      </Menu>,
    );
    const popup = screen.getByRole('menu');
    expect(popup).toHaveAttribute('data-size', MenuSize.Medium);
    expect(popup).toHaveAttribute('part', 'root');
    expect(popup).toHaveClass('menuPopup');
    expect(popup.querySelector('.menuFooter')).not.toBeInTheDocument();
  });

  it.each(Object.values(MenuSize))('reflects the %s size', (size) => {
    render(
      <Menu defaultOpen size={size}>
        <MenuItem>Item 1</MenuItem>
      </Menu>,
    );
    expect(screen.getByRole('menu')).toHaveAttribute('data-size', size);
  });

  it.each([
    [undefined, 'start'],
    ['end', 'end'],
  ] as const)('aligns the popup with align=%s to %s of the trigger', (align, expected) => {
    render(
      <Menu defaultOpen align={align}>
        <MenuItem>Item 1</MenuItem>
      </Menu>,
    );
    expect(screen.getByRole('menu')).toHaveAttribute('data-align', expected);
  });

  it('adds className to the popup', () => {
    render(
      <Menu defaultOpen className="custom">
        <MenuItem>Item 1</MenuItem>
      </Menu>,
    );
    expect(screen.getByRole('menu')).toHaveClass('menuPopup', 'custom');
  });

  it('applies style to the popup', () => {
    render(
      <Menu defaultOpen style={{ width: '123px' }}>
        <MenuItem>Item 1</MenuItem>
      </Menu>,
    );
    expect(screen.getByRole('menu')).toHaveStyle({ width: '123px' });
  });

  it('shows the footer action under a divider while showFooterAction is on', () => {
    render(
      <Menu
        defaultOpen
        showFooterAction
        footerAction={<BaseMenu.Item nativeButton render={<Button variant="text" />}>Footer</BaseMenu.Item>}
      >
        <MenuItem>Item 1</MenuItem>
      </Menu>,
    );
    expect(screen.getByRole('menuitem', { name: 'Footer' })).toBeInTheDocument();
    expect(screen.getByRole('menu').querySelector('.menuFooterDivider')).toBeInTheDocument();
  });

  it('calls onClick and closes when an item is chosen', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    const onOpenChange = vi.fn();
    render(
      <Menu defaultOpen onOpenChange={onOpenChange}>
        <MenuItem onClick={onClick}>Item 1</MenuItem>
      </Menu>,
    );
    await user.click(screen.getByRole('menuitem', { name: 'Item 1' }));
    expect(onClick).toHaveBeenCalledTimes(1);
    expect(onOpenChange).toHaveBeenCalledWith(false, expect.anything());
    await waitFor(() => expect(screen.queryByRole('menu')).not.toBeInTheDocument());
  });

  it('does not call onClick for a disabled item', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <Menu defaultOpen>
        <MenuItem disabled onClick={onClick}>
          Item 1
        </MenuItem>
      </Menu>,
    );
    const item = screen.getByRole('menuitem', { name: 'Item 1' });
    expect(item).toHaveAttribute('aria-disabled', 'true');
    expect(item).toHaveAttribute('data-disabled');
    await user.click(item);
    expect(onClick).not.toHaveBeenCalled();
  });

  it('renders the ListItem properties of an item', () => {
    render(
      <Menu defaultOpen>
        <MenuItem
          className="custom"
          size="small"
          showIcon
          icon={<span data-testid="icon" />}
          showDescription
          description="Optional"
          showEndActions
          showShortcut
          shortcut="F2"
          showSubmenuIndicator
          showDivider
        >
          Rename
        </MenuItem>
      </Menu>,
    );
    const item = screen.getByRole('menuitem');
    expect(item).toHaveClass('listItem', 'custom');
    expect(item).toHaveAttribute('data-size', 'small');
    expect(screen.getByTestId('icon')).toBeInTheDocument();
    expect(item).toHaveTextContent('Optional');
    expect(item).toHaveTextContent('F2');
    expect(screen.getAllByRole('separator')).toHaveLength(1);
  });

  it('renders a menu item checkbox that follows `checked` and reports toggles', async () => {
    const user = userEvent.setup();
    const onCheckedChange = vi.fn();
    render(
      <Menu defaultOpen>
        <MenuItem showCheckbox checked onCheckedChange={onCheckedChange}>
          Show grid
        </MenuItem>
      </Menu>,
    );
    const item = screen.getByRole('menuitemcheckbox', { name: 'Show grid' });
    expect(item).toHaveAttribute('aria-checked', 'true');
    expect(item.querySelector('.listItemCheckbox [role="checkbox"]')).toHaveAttribute('aria-checked', 'true');
    await user.click(item);
    expect(onCheckedChange).toHaveBeenCalledWith(false, expect.anything());
  });

  it('accepts the Base UI item props without a ListItem class name', () => {
    render(
      <Menu defaultOpen>
        <MenuItem className={() => 'from-function'} label="Typeahead">
          Item 1
        </MenuItem>
      </Menu>,
    );
    expect(screen.getByRole('menuitem')).not.toHaveClass('from-function');
  });

  it('renders into the ThemeProvider boundary', async () => {
    const user = userEvent.setup();
    render(
      <ThemeProvider mode={ThemeMode.Light} shadowRootType={ShadowRootType.None}>
        <Menu trigger={<button type="button">Open</button>}>
          <MenuItem>Item 1</MenuItem>
        </Menu>
      </ThemeProvider>,
    );
    await user.click(screen.getByRole('button', { name: 'Open' }));
    expect(await screen.findByRole('menu')).toBeInTheDocument();
  });

  it('has no accessibility violations while open', async () => {
    const { baseElement } = render(
      <Menu
        defaultOpen
        showFooterAction
        footerAction={<BaseMenu.Item nativeButton render={<Button variant="text" />}>Footer</BaseMenu.Item>}
      >
        <MenuItem>Item 1</MenuItem>
        <MenuItem disabled>Item 2</MenuItem>
        <MenuItem showCheckbox checked>
          Item 3
        </MenuItem>
      </Menu>,
    );
    // The open popup is portaled outside any landmark, so the page-level `region` rule does not apply.
    expect(await axe(baseElement, { rules: { region: { enabled: false } } })).toHaveNoViolations();
  });
});
