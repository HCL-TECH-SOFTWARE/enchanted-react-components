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
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { axe } from '../../axe';
import { TabDynamic, TabDynamicSurface, TabDynamicWidth } from '../../../components/TabDynamic';
import { TabsDynamic } from '../../../components/TabsDynamic';

const renderTab = (props: Partial<React.ComponentProps<typeof TabDynamic>> = {}, strip = false) =>
  render(
    <TabsDynamic defaultValue="a" showAddButton={false} {...(strip ? { surface: TabDynamicSurface.Primary } : {})}>
      <TabDynamic value="a" {...props}>
        Dashboard
      </TabDynamic>
      <TabDynamic value="b">Orders</TabDynamic>
    </TabsDynamic>
  );

describe('TabDynamic', () => {
  it('renders its label as a tab with the Figma defaults', () => {
    renderTab();
    const tab = screen.getByRole('tab', { name: /Dashboard/ });
    expect(tab).toHaveAttribute('part', 'root');
    expect(tab).toHaveAttribute('data-width', TabDynamicWidth.ContentBased);
    expect(tab).toHaveAttribute('data-surface', TabDynamicSurface.Canvas);
    expect(tab).toHaveAttribute('data-closable');
    expect(tab.tagName).toBe('DIV');
    expect(tab.querySelector('.tabDynamicDivider')).toBeNull();
  });

  it.each(Object.values(TabDynamicWidth))('reflects the %s width', (width) => {
    renderTab({ width });
    expect(screen.getByRole('tab', { name: /Dashboard/ })).toHaveAttribute('data-width', width);
  });

  it.each(Object.values(TabDynamicSurface))('reflects the %s surface', (surface) => {
    renderTab({ surface });
    expect(screen.getByRole('tab', { name: /Dashboard/ })).toHaveAttribute('data-surface', surface);
  });

  it('takes the surface of its TabsDynamic strip unless it sets its own', () => {
    renderTab({}, true);
    expect(screen.getByRole('tab', { name: /Dashboard/ })).toHaveAttribute('data-surface', TabDynamicSurface.Primary);
  });

  it('lets a tab override the surface of its strip', () => {
    renderTab({ surface: TabDynamicSurface.Canvas }, true);
    expect(screen.getByRole('tab', { name: /Dashboard/ })).toHaveAttribute('data-surface', TabDynamicSurface.Canvas);
  });

  it('names the close button after a string label, or with closeLabel', () => {
    const { unmount } = renderTab();
    expect(screen.getByRole('button', { name: 'Close Dashboard', hidden: true })).toBeInTheDocument();
    unmount();
    renderTab({ closeLabel: 'Remove dashboard' });
    expect(screen.getByRole('button', { name: 'Remove dashboard', hidden: true })).toBeInTheDocument();
  });

  it('falls back to a plain Close name when the label is not a string', () => {
    render(
      <TabsDynamic defaultValue="a" showAddButton={false}>
        <TabDynamic value="a">
          <b>Rich</b>
        </TabDynamic>
      </TabsDynamic>
    );
    expect(screen.getByRole('button', { name: 'Close', hidden: true })).toBeInTheDocument();
  });

  it('calls onClose from the close button without selecting the tab', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    render(
      <TabsDynamic defaultValue="a" showAddButton={false}>
        <TabDynamic value="a">Dashboard</TabDynamic>
        <TabDynamic value="b" onClose={onClose}>
          Orders
        </TabDynamic>
      </TabsDynamic>
    );
    await user.click(screen.getByRole('button', { name: 'Close Orders', hidden: true }));
    expect(onClose).toHaveBeenCalledTimes(1);
    expect(screen.getByRole('tab', { name: /Dashboard/ })).toHaveAttribute('aria-selected', 'true');
  });

  it.each(['Delete', 'Backspace'])('closes the focused tab with %s', async (key) => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    renderTab({ onClose });
    await user.tab();
    expect(screen.getByRole('tab', { name: /Dashboard/ })).toHaveFocus();
    await user.keyboard(`{${key}}`);
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('keeps the tab a single tab stop and ignores the key from a child', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    renderTab({ onClose });
    await user.tab();
    await user.tab();
    expect(document.activeElement).not.toBe(screen.getByRole('button', { name: 'Close Dashboard', hidden: true }));
    expect(onClose).not.toHaveBeenCalled();
  });

  it('does not close with the keyboard when showClose is false', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    renderTab({ onClose, showClose: false });
    expect(screen.queryByRole('button', { name: /Close Dashboard/, hidden: true })).toBeNull();
    expect(screen.getByRole('tab', { name: /Dashboard/ })).not.toHaveAttribute('data-closable');
    await user.tab();
    await user.keyboard('{Delete}');
    expect(onClose).not.toHaveBeenCalled();
  });

  it('does not close a disabled tab', async () => {
    const onClose = vi.fn();
    renderTab({ onClose, disabled: true });
    const tab = screen.getByRole('tab', { name: /Dashboard/ });
    expect(tab).toHaveAttribute('data-disabled');
    tab.focus();
    await userEvent.keyboard('{Delete}');
    expect(onClose).not.toHaveBeenCalled();
  });

  it('respects a consumer onKeyDown that prevents the default', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    renderTab({ onClose, onKeyDown: (event) => event.preventDefault() });
    await user.tab();
    await user.keyboard('{Delete}');
    expect(onClose).not.toHaveBeenCalled();
  });

  it('makes the close button brand on a selected primary tab and neutral otherwise', () => {
    const { unmount } = renderTab({}, true);
    expect(screen.getByRole('button', { name: 'Close Dashboard', hidden: true })).toHaveAttribute('data-color', 'brand');
    expect(screen.getByRole('button', { name: 'Close Orders', hidden: true })).toHaveAttribute('data-color', 'neutral');
    unmount();
    renderTab();
    expect(screen.getByRole('button', { name: 'Close Dashboard', hidden: true })).toHaveAttribute('data-color', 'neutral');
  });

  it('shows a start icon and a divider when asked', () => {
    renderTab({ startIcon: <svg data-testid="icon" />, showDivider: true });
    expect(screen.getByTestId('icon')).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /Dashboard/ }).querySelector('.tabDynamicDivider')).not.toBeNull();
  });

  it('merges a string or function className and forwards the ref', () => {
    const ref = createRef<HTMLElement>();
    render(
      <TabsDynamic defaultValue="a" showAddButton={false}>
        <TabDynamic value="a" className="custom" ref={ref}>
          One
        </TabDynamic>
        <TabDynamic value="b" className={() => 'fn'}>
          Two
        </TabDynamic>
      </TabsDynamic>
    );
    expect(screen.getByRole('tab', { name: /One/ })).toHaveClass('tabDynamicRoot', 'custom');
    expect(ref.current).toBe(screen.getByRole('tab', { name: /One/ }));
    expect(screen.getByRole('tab', { name: /Two/ })).toHaveClass('tabDynamicRoot', 'fn');
  });

  it('has no accessibility violations', async () => {
    const { container } = renderTab();
    // `nested-interactive` is off on purpose: the Figma TabDynamic specifies a close <button
    // tabIndex={-1}> inside the tab, which axe reports because a tab's children are presentational.
    // The keyboard route to close is Delete or Backspace on the focused tab. Every other rule runs.
    expect(await axe(container, { rules: { 'nested-interactive': { enabled: false } } })).toHaveNoViolations();
  });
});
