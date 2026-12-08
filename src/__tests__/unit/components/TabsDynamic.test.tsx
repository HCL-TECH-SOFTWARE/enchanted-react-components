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
import { TabDynamic, TabDynamicSurface } from '../../../components/TabDynamic';
import { TabsDynamic } from '../../../components/TabsDynamic';
import { TabsPanel } from '../../../components/Tabs';

const renderStrip = (props: Partial<React.ComponentProps<typeof TabsDynamic>> = {}) =>
  render(
    <TabsDynamic
      defaultValue="a"
      panels={
        <>
          <TabsPanel value="a">Dashboard content</TabsPanel>
          <TabsPanel value="b">Orders content</TabsPanel>
        </>
      }
      {...props}
    >
      <TabDynamic value="a">Dashboard</TabDynamic>
      <TabDynamic value="b">Orders</TabDynamic>
    </TabsDynamic>
  );

describe('TabsDynamic', () => {
  it('renders a tab list with the first tab selected and its panel shown', () => {
    renderStrip();
    expect(screen.getByRole('tablist')).toBeInTheDocument();
    expect(screen.getAllByRole('tab')).toHaveLength(2);
    expect(screen.getByRole('tab', { name: /Dashboard/ })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Dashboard content');
  });

  it('exposes the root as the `root` part and reflects the surface', () => {
    const { container, unmount } = renderStrip();
    expect(container.firstElementChild).toHaveAttribute('part', 'root');
    expect(container.firstElementChild).toHaveAttribute('data-surface', TabDynamicSurface.Canvas);
    unmount();
    const { container: primary } = renderStrip({ surface: TabDynamicSurface.Primary });
    expect(primary.firstElementChild).toHaveAttribute('data-surface', TabDynamicSurface.Primary);
  });

  it('shows the add button by default and the overflow button only when asked', () => {
    const { unmount } = renderStrip();
    expect(screen.getByRole('button', { name: 'New tab' })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'More tabs' })).toBeNull();
    unmount();
    renderStrip({ showOverflowButton: true, showAddButton: false });
    expect(screen.getByRole('button', { name: 'More tabs' })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'New tab' })).toBeNull();
  });

  it('uses custom labels for the two buttons', () => {
    renderStrip({ showOverflowButton: true, addLabel: 'Open document', overflowLabel: 'All documents' });
    expect(screen.getByRole('button', { name: 'Open document' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'All documents' })).toBeInTheDocument();
  });

  it('calls onAddClick and onOverflowClick', async () => {
    const user = userEvent.setup();
    const onAddClick = vi.fn();
    const onOverflowClick = vi.fn();
    renderStrip({ showOverflowButton: true, onAddClick, onOverflowClick });
    await user.click(screen.getByRole('button', { name: 'New tab' }));
    await user.click(screen.getByRole('button', { name: 'More tabs' }));
    expect(onAddClick).toHaveBeenCalledTimes(1);
    expect(onOverflowClick).toHaveBeenCalledTimes(1);
  });

  it('shows a tooltip with the label on the add button', async () => {
    const user = userEvent.setup();
    renderStrip();
    await user.hover(screen.getByRole('button', { name: 'New tab' }));
    expect(await screen.findByText('New tab', { selector: '.tooltipPopup' })).toBeInTheDocument();
  });

  it('keeps the buttons out of the tab list', () => {
    renderStrip({ showOverflowButton: true });
    expect(screen.getByRole('tablist')).not.toContainElement(screen.getByRole('button', { name: 'New tab' }));
  });

  it('switches the panel and moves focus between tabs with the arrow keys', async () => {
    const user = userEvent.setup();
    renderStrip();
    await user.click(screen.getByRole('tab', { name: /Orders/ }));
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Orders content');
    await user.keyboard('{ArrowLeft}');
    expect(screen.getByRole('tab', { name: /Dashboard/ })).toHaveFocus();
  });

  it('merges a string or function className and forwards the ref', () => {
    const ref = createRef<HTMLDivElement>();
    const { container, unmount } = renderStrip({ className: 'custom', ref });
    expect(container.firstElementChild).toHaveClass('tabsDynamicRoot', 'custom');
    expect(ref.current).toBe(container.firstElementChild);
    unmount();
    const { container: second } = renderStrip({ className: () => 'fn' });
    expect(second.firstElementChild).toHaveClass('tabsDynamicRoot', 'fn');
  });

  it('has no accessibility violations', async () => {
    const { container } = renderStrip({ showOverflowButton: true });
    // `nested-interactive` is off on purpose: the Figma TabDynamic specifies a close <button
    // tabIndex={-1}> inside the tab, which axe reports because a tab's children are presentational.
    // The keyboard route to close is Delete or Backspace on the focused tab. Every other rule runs.
    expect(await axe(container, { rules: { 'nested-interactive': { enabled: false } } })).toHaveNoViolations();
  });
});
