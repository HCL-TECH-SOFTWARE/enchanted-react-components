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
import { Tab } from '../../../components/Tab';
import { Tabs, TabsPanel } from '../../../components/Tabs';

const renderTabs = (props: Partial<React.ComponentProps<typeof Tabs>> = {}) =>
  render(
    <Tabs
      defaultValue="a"
      panels={
        <>
          <TabsPanel value="a">Overview content</TabsPanel>
          <TabsPanel value="b">Activity content</TabsPanel>
        </>
      }
      {...props}
    >
      <Tab value="a">Overview</Tab>
      <Tab value="b">Activity</Tab>
    </Tabs>
  );

describe('Tabs', () => {
  it('renders a tab list with the first tab selected and its panel shown', () => {
    renderTabs();
    expect(screen.getByRole('tablist')).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: 'Overview' })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Overview content');
  });

  it('exposes the root as the `root` part for ::part styling', () => {
    const { container } = renderTabs();
    expect(container.firstElementChild).toHaveAttribute('part', 'root');
  });

  it('shows the divider by default and hides it with showDivider={false}', () => {
    const { unmount } = renderTabs();
    expect(screen.getByRole('tablist')).toHaveAttribute('data-divider');
    unmount();
    renderTabs({ showDivider: false });
    expect(screen.getByRole('tablist')).not.toHaveAttribute('data-divider');
  });

  it('is horizontal by default and vertical with orientation', () => {
    // `aria-orientation` is omitted for horizontal, the ARIA default for a tablist.
    const { unmount } = renderTabs();
    expect(screen.getByRole('tablist')).toHaveAttribute('data-orientation', 'horizontal');
    expect(screen.getByRole('tablist')).not.toHaveAttribute('aria-orientation');
    unmount();
    renderTabs({ orientation: 'vertical' });
    expect(screen.getByRole('tablist')).toHaveAttribute('data-orientation', 'vertical');
    expect(screen.getByRole('tablist')).toHaveAttribute('aria-orientation', 'vertical');
  });

  it('renders the indicator in the list', () => {
    renderTabs();
    expect(screen.getByRole('tablist').querySelector('.tabsIndicator')).not.toBeNull();
  });

  it('switches the panel and calls onValueChange when another tab is clicked', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    renderTabs({ onValueChange });
    await user.click(screen.getByRole('tab', { name: 'Activity' }));
    expect(onValueChange).toHaveBeenCalledWith('b', expect.anything());
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Activity content');
  });

  it('moves focus with the arrow keys and selects with Enter', async () => {
    const user = userEvent.setup();
    renderTabs();
    await user.tab();
    expect(screen.getByRole('tab', { name: 'Overview' })).toHaveFocus();
    await user.keyboard('{ArrowRight}');
    expect(screen.getByRole('tab', { name: 'Activity' })).toHaveFocus();
    expect(screen.getByRole('tab', { name: 'Overview' })).toHaveAttribute('aria-selected', 'true');
    await user.keyboard('{Enter}');
    expect(screen.getByRole('tab', { name: 'Activity' })).toHaveAttribute('aria-selected', 'true');
  });

  it('follows a controlled value', () => {
    renderTabs({ value: 'b', defaultValue: undefined });
    expect(screen.getByRole('tab', { name: 'Activity' })).toHaveAttribute('aria-selected', 'true');
  });

  it('merges a string or function className and forwards the ref', () => {
    const ref = createRef<HTMLDivElement>();
    const { container, unmount } = renderTabs({ className: 'custom', ref });
    expect(container.firstElementChild).toHaveClass('tabsRoot', 'custom');
    expect(ref.current).toBe(container.firstElementChild);
    unmount();
    const { container: second } = renderTabs({ className: () => 'fn' });
    expect(second.firstElementChild).toHaveClass('tabsRoot', 'fn');
  });

  it('has no accessibility violations', async () => {
    const { container } = renderTabs();
    expect(await axe(container)).toHaveNoViolations();
  });
});
