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
import type { ReactNode } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { axe } from '../../axe';
import { ShadowRootType, ThemeMode, ThemeProvider } from '../../../theme';
import {
  SidebarListItem,
  SidebarListItemCurrent,
  SidebarListItemLevel,
} from '../../../components/SidebarListItem';
import type { SidebarListItemProps } from '../../../components/SidebarListItem';

// Items are `li`s, so they render in the `nav` › `ul` that Figma's anatomy describes.
const Sidebar = ({ children }: { children: ReactNode }) => (
  <nav aria-label="Main">
    <ul>{children}</ul>
  </nav>
);

const renderItem = (props: Partial<SidebarListItemProps> = {}) =>
  render(
    <Sidebar>
      <SidebarListItem label="Item" href="/item" {...props} />
    </Sidebar>,
  );

const getRoot = () => screen.getByRole('listitem');
const getSummary = (root: HTMLElement) => root.querySelector(':scope > .sidebarListItemSummary') as HTMLElement;
const getIndent = (root: HTMLElement) => getSummary(root).querySelector('.listIndentRoot') as HTMLElement;

// jsdom has no layout, so the label's sizes are set to say whether it is cut off.
const setLabelSize = (scrollWidth: number, clientWidth: number) => {
  const labelElement = document.querySelector('.sidebarListItemLabel') as HTMLElement;
  Object.defineProperty(labelElement, 'scrollWidth', { configurable: true, value: scrollWidth });
  Object.defineProperty(labelElement, 'clientWidth', { configurable: true, value: clientWidth });
};

describe('SidebarListItem', () => {
  it('renders an li with the label as a link and applies the Figma defaults', () => {
    renderItem();
    const root = getRoot();
    expect(root.tagName).toBe('LI');
    expect(root).toHaveClass('sidebarListItemRoot');
    expect(root).toHaveAttribute('part', 'root');
    expect(root).toHaveAttribute('data-current', SidebarListItemCurrent.False);
    expect(root).not.toHaveAttribute('data-expanded');
    expect(root).not.toHaveAttribute('data-wrap');

    const link = screen.getByRole('link', { name: 'Item' });
    expect(link).toHaveAttribute('href', '/item');
    expect(link).not.toHaveAttribute('aria-current');

    // showIcon, showExpandColumn and showExpandButton are on; showEndAction is off.
    expect(root.querySelector('.sidebarListItemIcon svg')).toBeInTheDocument();
    expect(root.querySelector('.sidebarListItemExpandColumn')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Expand' })).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByRole('button', { name: 'Add' })).not.toBeInTheDocument();
    expect(root.querySelector('.sidebarListItemCurrentIndicator')).not.toBeInTheDocument();
    expect(getIndent(root)).toHaveAttribute('data-level', SidebarListItemLevel.One);
  });

  it('has no axe violations by default', async () => {
    const { container } = renderItem();
    expect(await axe(container)).toHaveNoViolations();
  });

  it('has no axe violations as an expanded current page with an end action', async () => {
    const { container } = render(
      <Sidebar>
        <SidebarListItem label="Parent" href="/p" current={SidebarListItemCurrent.Ancestor} defaultExpanded>
          <SidebarListItem label="Child" href="/c" level={SidebarListItemLevel.Two} current={SidebarListItemCurrent.True} showExpandButton={false} showEndAction />
        </SidebarListItem>
      </Sidebar>,
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  describe('current', () => {
    it('sets aria-current="page" and draws the indicator on the current page', () => {
      renderItem({ current: SidebarListItemCurrent.True });
      const root = getRoot();
      expect(root).toHaveAttribute('data-current', SidebarListItemCurrent.True);
      expect(screen.getByRole('link', { name: 'Item' })).toHaveAttribute('aria-current', 'page');
      const indicator = root.querySelector('.sidebarListItemCurrentIndicator');
      expect(indicator).toBeInTheDocument();
      expect(indicator).toHaveAttribute('aria-hidden', 'true');
    });

    it('keeps ancestor visual only, without aria-current or the indicator', () => {
      renderItem({ current: SidebarListItemCurrent.Ancestor });
      const root = getRoot();
      expect(root).toHaveAttribute('data-current', SidebarListItemCurrent.Ancestor);
      expect(screen.getByRole('link', { name: 'Item' })).not.toHaveAttribute('aria-current');
      expect(root.querySelector('.sidebarListItemCurrentIndicator')).not.toBeInTheDocument();
    });

    it.each([
      [SidebarListItemCurrent.False, 'neutral'],
      [SidebarListItemCurrent.Ancestor, 'neutral'],
      [SidebarListItemCurrent.True, 'brand'],
    ])('uses %s Buttons in the %s color', (current, color) => {
      renderItem({ current, showEndAction: true });
      expect(screen.getByRole('button', { name: 'Expand' })).toHaveAttribute('data-color', color);
      expect(screen.getByRole('button', { name: 'Add' })).toHaveAttribute('data-color', color);
    });
  });

  describe('expand', () => {
    const renderParent = (props: Partial<SidebarListItemProps> = {}) =>
      render(
        <Sidebar>
          <SidebarListItem label="Parent" href="/p" {...props}>
            <SidebarListItem label="Child" href="/c" showExpandButton={false} />
          </SidebarListItem>
        </Sidebar>,
      );

    it('hides the children while collapsed and shows them when the chevron is clicked', async () => {
      const user = userEvent.setup();
      const onExpandedChange = vi.fn();
      renderParent({ onExpandedChange });
      expect(screen.queryByRole('link', { name: 'Child' })).not.toBeInTheDocument();

      const chevron = screen.getByRole('button', { name: 'Expand' });
      await user.click(chevron);

      expect(chevron).toHaveAttribute('aria-expanded', 'true');
      expect(chevron).toHaveAccessibleName('Collapse');
      expect(screen.getByRole('link', { name: 'Child' })).toBeInTheDocument();
      expect(screen.getAllByRole('listitem')[0]).toHaveAttribute('data-expanded');
      expect(onExpandedChange).toHaveBeenCalledWith(true, expect.anything());
      // aria-controls points at the child list.
      const panelId = chevron.getAttribute('aria-controls');
      expect(panelId).toBeTruthy();
      expect(document.getElementById(panelId as string)?.tagName).toBe('UL');

      await user.click(chevron);
      expect(chevron).toHaveAttribute('aria-expanded', 'false');
      expect(onExpandedChange).toHaveBeenLastCalledWith(false, expect.anything());
    });

    it('starts expanded with defaultExpanded', () => {
      renderParent({ defaultExpanded: true });
      expect(screen.getByRole('link', { name: 'Child' })).toBeInTheDocument();
      expect(screen.getByRole('button', { name: 'Collapse' })).toHaveAttribute('aria-expanded', 'true');
    });

    it('follows the controlled expanded prop and only reports changes', async () => {
      const user = userEvent.setup();
      const onExpandedChange = vi.fn();
      const { rerender } = renderParent({ expanded: false, onExpandedChange });

      await user.click(screen.getByRole('button', { name: 'Expand' }));
      expect(onExpandedChange).toHaveBeenCalledWith(true, expect.anything());
      expect(screen.queryByRole('link', { name: 'Child' })).not.toBeInTheDocument();

      rerender(
        <Sidebar>
          <SidebarListItem label="Parent" href="/p" expanded onExpandedChange={onExpandedChange}>
            <SidebarListItem label="Child" href="/c" showExpandButton={false} />
          </SidebarListItem>
        </Sidebar>,
      );
      expect(screen.getByRole('link', { name: 'Child' })).toBeInTheDocument();
    });

    it('toggles with the keyboard on the chevron, which is its own tab stop after the link', async () => {
      const user = userEvent.setup();
      renderParent();
      await user.tab();
      expect(screen.getByRole('button', { name: 'Expand' })).toHaveFocus();
      await user.keyboard('{Enter}');
      expect(screen.getByRole('link', { name: 'Child' })).toBeInTheDocument();
      await user.tab();
      expect(screen.getByRole('link', { name: 'Parent' })).toHaveFocus();
    });

    it('uses custom chevron labels', async () => {
      const user = userEvent.setup();
      renderParent({ expandLabel: 'Show Parent', collapseLabel: 'Hide Parent' });
      await user.click(screen.getByRole('button', { name: 'Show Parent' }));
      expect(screen.getByRole('button', { name: 'Hide Parent' })).toBeInTheDocument();
    });

    it('keeps a child at level 1 unless it sets level, as in Figma', () => {
      render(
        <Sidebar>
          <SidebarListItem label="One" href="#" defaultExpanded>
            <SidebarListItem label="Default" href="#" />
            <SidebarListItem label="Two" href="#" level={SidebarListItemLevel.Two} />
          </SidebarListItem>
        </Sidebar>,
      );
      const levelOf = (name: string) =>
        getIndent(screen.getByRole('link', { name }).closest('li') as HTMLElement).getAttribute('data-level');
      expect(levelOf('One')).toBe('1');
      expect(levelOf('Default')).toBe('1');
      expect(levelOf('Two')).toBe('2');
    });
  });

  it('shows the icon, or a custom icon, and hides it with showIcon off', () => {
    const { rerender } = renderItem({ icon: <svg data-testid="custom-icon" /> });
    const iconBox = getRoot().querySelector('.sidebarListItemIcon');
    expect(iconBox).toHaveAttribute('aria-hidden', 'true');
    expect(screen.getByTestId('custom-icon')).toBeInTheDocument();

    rerender(
      <Sidebar>
        <SidebarListItem label="Item" href="/item" showIcon={false} />
      </Sidebar>,
    );
    expect(getRoot().querySelector('.sidebarListItemIcon')).not.toBeInTheDocument();
  });

  it('keeps the expand column for leaf items and removes it with showExpandColumn off', () => {
    const { rerender } = renderItem({ showExpandButton: false });
    expect(getRoot().querySelector('.sidebarListItemExpandColumn')).toBeInTheDocument();
    expect(screen.queryByRole('button')).not.toBeInTheDocument();

    rerender(
      <Sidebar>
        <SidebarListItem label="Item" href="/item" showExpandColumn={false} />
      </Sidebar>,
    );
    expect(getRoot().querySelector('.sidebarListItemExpandColumn')).not.toBeInTheDocument();
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it('passes level and showLevelLines to the indent', () => {
    renderItem({ level: SidebarListItemLevel.Three, showLevelLines: true });
    const indent = getIndent(getRoot());
    expect(indent).toHaveAttribute('data-level', SidebarListItemLevel.Three);
    expect(indent.querySelectorAll('.listIndentLine')).toHaveLength(2);
  });

  describe('end action', () => {
    it('renders an icon-only Button with the default label and calls onEndActionClick', async () => {
      const user = userEvent.setup();
      const onEndActionClick = vi.fn();
      renderItem({ showEndAction: true, onEndActionClick });
      const action = screen.getByRole('button', { name: 'Add' });
      await user.click(action);
      expect(onEndActionClick).toHaveBeenCalledTimes(1);
    });

    it('uses a custom label and icon, and shows the label in a Tooltip on focus', async () => {
      const user = userEvent.setup();
      renderItem({
        showEndAction: true,
        endActionLabel: 'Create page',
        endActionIcon: <svg data-testid="action-icon" />,
        showExpandButton: false,
      });
      expect(screen.getByTestId('action-icon')).toBeInTheDocument();
      await user.tab();
      await user.tab();
      expect(screen.getByRole('button', { name: 'Create page' })).toHaveFocus();
      expect(await screen.findByText('Create page', { selector: '.tooltipPopup' })).toBeInTheDocument();
    });
  });

  describe('label', () => {
    it('shows the full label in a Tooltip on focus when it is cut off', async () => {
      const user = userEvent.setup();
      renderItem({ showExpandButton: false });
      setLabelSize(300, 100);
      await user.tab();
      expect(screen.getByRole('link', { name: 'Item' })).toHaveFocus();
      expect(await screen.findByText('Item', { selector: '.tooltipPopup' })).toBeInTheDocument();
    });

    it('shows no Tooltip when the label fits', async () => {
      const user = userEvent.setup();
      renderItem({ showExpandButton: false });
      setLabelSize(100, 100);
      await user.tab();
      expect(screen.getByRole('link', { name: 'Item' })).toHaveFocus();
      expect(document.querySelector('.tooltipPopup')).not.toBeInTheDocument();
    });

    it('wraps instead of truncating with wrap, and then shows no Tooltip', async () => {
      const user = userEvent.setup();
      renderItem({ showExpandButton: false, wrap: true });
      expect(getRoot()).toHaveAttribute('data-wrap');
      setLabelSize(300, 100);
      await user.tab();
      expect(document.querySelector('.tooltipPopup')).not.toBeInTheDocument();
    });
  });

  it('merges className, passes li props through and forwards the ref', () => {
    const ref = createRef<HTMLLIElement>();
    render(
      <Sidebar>
        <SidebarListItem label="Item" href="/item" className="custom" id="item" data-testid="x" ref={ref} />
      </Sidebar>,
    );
    const root = getRoot();
    expect(root).toHaveClass('sidebarListItemRoot', 'custom');
    expect(root).toHaveAttribute('id', 'item');
    expect(root).toHaveAttribute('data-testid', 'x');
    expect(ref.current).toBe(root);
  });

  it('works inside a ThemeProvider without a shadow root', () => {
    render(
      <ThemeProvider mode={ThemeMode.Light} shadowRootType={ShadowRootType.None}>
        <Sidebar>
          <SidebarListItem label="Themed" href="#" />
        </Sidebar>
      </ThemeProvider>,
    );
    expect(screen.getByRole('link', { name: 'Themed' })).toBeInTheDocument();
  });
});
