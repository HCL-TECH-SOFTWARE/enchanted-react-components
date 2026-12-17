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
import type { KeyboardEvent, ReactNode } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { axe } from '../../axe';
import { ListIndentLevel } from '../../../components/ListIndent';
import { TreeItem, TreeItemSelected } from '../../../components/TreeItem';
import { ShadowRootType, ThemeMode, ThemeProvider } from '../../../theme';

const Tree = ({ children }: { children: ReactNode }) => (
  <ul role="tree" aria-label="Files">
    {children}
  </ul>
);

const renderTree = (node: ReactNode) => render(<Tree>{node}</Tree>);

describe('TreeItem', () => {
  it('renders a collapsed, unselected level 1 treeitem with the Figma defaults', () => {
    const { container } = renderTree(<TreeItem label="Documents" />);
    const item = screen.getByRole('treeitem', { name: 'Documents' });
    expect(item.tagName).toBe('LI');
    expect(item).toHaveClass('treeItemRoot');
    expect(item).toHaveAttribute('part', 'root');
    expect(item).toHaveAttribute('aria-level', '1');
    expect(item).toHaveAttribute('aria-selected', 'false');
    expect(item).toHaveAttribute('aria-expanded', 'false');
    expect(item).toHaveAttribute('data-selected', TreeItemSelected.None);
    expect(item).toHaveAttribute('tabindex', '0');
    expect(screen.getByRole('button', { name: 'Expand' })).toHaveAttribute('tabindex', '-1');
    // Default Folder icon is shown; checkbox, details and actions are hidden.
    expect(container.querySelector('.treeItemIcon svg')).not.toBeNull();
    expect(screen.queryByRole('checkbox')).toBeNull();
    expect(container.querySelector('.treeItemDetails')).toBeNull();
    expect(screen.queryByRole('button', { name: 'Add' })).toBeNull();
    expect(screen.queryByRole('button', { name: 'More actions' })).toBeNull();
    expect(container.querySelector('.treeItemSelectedIndicator')).toBeNull();
  });

  it('marks the selected item with aria-selected and the indicator', () => {
    const { container } = renderTree(<TreeItem label="Documents" selected={TreeItemSelected.Selected} />);
    const item = screen.getByRole('treeitem');
    expect(item).toHaveAttribute('aria-selected', 'true');
    expect(item).toHaveAttribute('data-selected', TreeItemSelected.Selected);
    expect(container.querySelector('.treeItemSelectedIndicator')).not.toBeNull();
    expect(screen.getByRole('button', { name: 'Expand' })).toHaveAttribute('data-color', 'brand');
  });

  it('keeps subSelection visual only, without the indicator', () => {
    const { container } = renderTree(<TreeItem label="Documents" selected={TreeItemSelected.SubSelection} />);
    const item = screen.getByRole('treeitem');
    expect(item).toHaveAttribute('aria-selected', 'false');
    expect(item).toHaveAttribute('data-selected', TreeItemSelected.SubSelection);
    expect(container.querySelector('.treeItemSelectedIndicator')).toBeNull();
    expect(screen.getByRole('button', { name: 'Expand' })).toHaveAttribute('data-color', 'brand');
  });

  it('uses neutral Buttons on unselected rows', () => {
    renderTree(<TreeItem label="Documents" />);
    expect(screen.getByRole('button', { name: 'Expand' })).toHaveAttribute('data-color', 'neutral');
  });

  it.each(Object.values(ListIndentLevel))('level %s sets aria-level and the indent', (level) => {
    const { container } = renderTree(<TreeItem label="Item" level={level} showLevelLines />);
    expect(screen.getByRole('treeitem')).toHaveAttribute('aria-level', level);
    expect(container.querySelectorAll('.listIndentColumn')).toHaveLength(Number(level) - 1);
    expect(container.querySelectorAll('.listIndentLine')).toHaveLength(Number(level) - 1);
  });

  it('expands and collapses from the chevron when uncontrolled', async () => {
    const user = userEvent.setup();
    const onExpandedChange = vi.fn();
    renderTree(
      <TreeItem label="Documents" onExpandedChange={onExpandedChange}>
        <TreeItem label="Report" level={ListIndentLevel.Two} showExpandButton={false} />
      </TreeItem>,
    );
    const item = screen.getByRole('treeitem', { name: 'Documents' });
    expect(screen.queryByRole('group')).toBeNull();

    await user.click(screen.getByRole('button', { name: 'Expand' }));
    expect(item).toHaveAttribute('aria-expanded', 'true');
    expect(onExpandedChange).toHaveBeenLastCalledWith(true, expect.anything());
    expect(screen.getByRole('group')).toContainElement(screen.getByRole('treeitem', { name: 'Report' }));

    await user.click(screen.getByRole('button', { name: 'Collapse' }));
    expect(item).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByRole('group')).toBeNull();
  });

  it('follows the expanded prop when controlled', async () => {
    const user = userEvent.setup();
    const onExpandedChange = vi.fn();
    renderTree(
      <TreeItem label="Documents" expanded onExpandedChange={onExpandedChange}>
        <TreeItem label="Report" level={ListIndentLevel.Two} showExpandButton={false} />
      </TreeItem>,
    );
    await user.click(screen.getByRole('button', { name: 'Collapse' }));
    expect(onExpandedChange).toHaveBeenCalledWith(false, expect.anything());
    expect(screen.getByRole('treeitem', { name: 'Documents' })).toHaveAttribute('aria-expanded', 'true');
  });

  it('starts expanded with defaultExpanded', () => {
    renderTree(
      <TreeItem label="Documents" defaultExpanded>
        <TreeItem label="Report" level={ListIndentLevel.Two} showExpandButton={false} />
      </TreeItem>,
    );
    expect(screen.getByRole('treeitem', { name: 'Report' })).toBeInTheDocument();
  });

  it('treats a leaf as having no expanded state', () => {
    const { container } = renderTree(
      <TreeItem label="Report" showExpandButton={false} defaultExpanded>
        <TreeItem label="Hidden" level={ListIndentLevel.Two} />
      </TreeItem>,
    );
    const item = screen.getByRole('treeitem', { name: 'Report' });
    expect(item).not.toHaveAttribute('aria-expanded');
    expect(screen.queryByRole('button', { name: 'Expand' })).toBeNull();
    // The chevron column stays so labels line up.
    expect(container.querySelector('.treeItemExpandColumn')).not.toBeNull();
    expect(screen.queryByRole('treeitem', { name: 'Hidden' })).toBeNull();
  });

  it('calls onItemSelect on a row click but not on its controls', async () => {
    const user = userEvent.setup();
    const onItemSelect = vi.fn();
    const onEndActionClick = vi.fn();
    const onMenuActionClick = vi.fn();
    const onCheckedChange = vi.fn();
    renderTree(
      <TreeItem
        label="Documents"
        onItemSelect={onItemSelect}
        showEndAction
        onEndActionClick={onEndActionClick}
        showMenuAction
        onMenuActionClick={onMenuActionClick}
        showCheckbox
        checked={false}
        onCheckedChange={onCheckedChange}
      />,
    );
    await user.click(screen.getByText('Documents'));
    expect(onItemSelect).toHaveBeenCalledTimes(1);

    await user.click(screen.getByRole('button', { name: 'Expand' }));
    await user.click(screen.getByRole('button', { name: 'Add' }));
    await user.click(screen.getByRole('button', { name: 'More actions' }));
    await user.click(screen.getByRole('checkbox', { name: 'Select' }));
    expect(onEndActionClick).toHaveBeenCalledTimes(1);
    expect(onMenuActionClick).toHaveBeenCalledTimes(1);
    expect(onCheckedChange).toHaveBeenCalledWith(true, expect.anything());
    expect(onItemSelect).toHaveBeenCalledTimes(1);
  });

  it('selects with Enter and Space on the focused item', async () => {
    const user = userEvent.setup();
    const onItemSelect = vi.fn();
    renderTree(<TreeItem label="Documents" onItemSelect={onItemSelect} />);
    screen.getByRole('treeitem').focus();
    await user.keyboard('{Enter}');
    await user.keyboard(' ');
    expect(onItemSelect).toHaveBeenCalledTimes(2);
  });

  it('expands with ArrowRight, then moves to the first child, and back with ArrowLeft', async () => {
    const user = userEvent.setup();
    renderTree(
      <TreeItem label="Documents">
        <TreeItem label="Report" level={ListIndentLevel.Two} showExpandButton={false} />
      </TreeItem>,
    );
    const parent = screen.getByRole('treeitem', { name: 'Documents' });
    parent.focus();
    await user.keyboard('{ArrowRight}');
    expect(parent).toHaveAttribute('aria-expanded', 'true');
    await user.keyboard('{ArrowRight}');
    const child = screen.getByRole('treeitem', { name: 'Report' });
    expect(child).toHaveFocus();
    // On a leaf, ArrowLeft moves to the parent; the parent's handler must not also collapse it.
    await user.keyboard('{ArrowLeft}');
    expect(parent).toHaveFocus();
    expect(parent).toHaveAttribute('aria-expanded', 'true');
    await user.keyboard('{ArrowLeft}');
    expect(parent).toHaveAttribute('aria-expanded', 'false');
    // Collapsed top-level item: ArrowLeft has nowhere to go.
    await user.keyboard('{ArrowLeft}');
    expect(parent).toHaveFocus();
  });

  it('mirrors ArrowRight and ArrowLeft in right-to-left layouts', async () => {
    const user = userEvent.setup();
    render(
      <div dir="rtl" style={{ direction: 'rtl' }}>
        <Tree>
          <TreeItem label="Documents">
            <TreeItem label="Report" level={ListIndentLevel.Two} showExpandButton={false} />
          </TreeItem>
        </Tree>
      </div>,
    );
    const parent = screen.getByRole('treeitem', { name: 'Documents' });
    parent.focus();
    await user.keyboard('{ArrowLeft}');
    expect(parent).toHaveAttribute('aria-expanded', 'true');
    await user.keyboard('{ArrowRight}');
    expect(parent).toHaveAttribute('aria-expanded', 'false');
  });

  it('ignores other keys and lets the consumer prevent the default handling', async () => {
    const user = userEvent.setup();
    const onItemSelect = vi.fn();
    const onKeyDown = vi.fn((event: KeyboardEvent) => event.preventDefault());
    renderTree(<TreeItem label="Documents" onItemSelect={onItemSelect} onKeyDown={onKeyDown} />);
    screen.getByRole('treeitem').focus();
    await user.keyboard('{Enter}');
    expect(onKeyDown).toHaveBeenCalled();
    expect(onItemSelect).not.toHaveBeenCalled();
  });

  it('does nothing for unrelated keys', async () => {
    const user = userEvent.setup();
    const onItemSelect = vi.fn();
    const onExpandedChange = vi.fn();
    renderTree(<TreeItem label="Documents" onItemSelect={onItemSelect} onExpandedChange={onExpandedChange} />);
    screen.getByRole('treeitem').focus();
    await user.keyboard('{ArrowDown}a');
    expect(onItemSelect).not.toHaveBeenCalled();
    expect(onExpandedChange).not.toHaveBeenCalled();
  });

  it('disables selection, expansion and the controls when disabled', async () => {
    const user = userEvent.setup();
    const onItemSelect = vi.fn();
    const onExpandedChange = vi.fn();
    renderTree(
      <TreeItem
        label="Documents"
        disabled
        onItemSelect={onItemSelect}
        onExpandedChange={onExpandedChange}
        showCheckbox
        showEndAction
        showMenuAction
      />,
    );
    const item = screen.getByRole('treeitem');
    expect(item).toHaveAttribute('aria-disabled', 'true');
    expect(item).toHaveAttribute('data-disabled');
    expect(item).toHaveAttribute('tabindex', '-1');
    expect(screen.getByRole('button', { name: 'Expand' })).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Add' })).toBeDisabled();
    expect(screen.getByRole('button', { name: 'More actions' })).toBeDisabled();
    expect(screen.getByRole('checkbox')).toHaveAttribute('aria-disabled', 'true');

    await user.click(screen.getByText('Documents'));
    item.focus();
    await user.keyboard('{Enter}{ArrowRight}');
    expect(onItemSelect).not.toHaveBeenCalled();
    expect(onExpandedChange).not.toHaveBeenCalled();
    expect(item).toHaveAttribute('aria-expanded', 'false');
  });

  it('disables every descendant of a disabled item', async () => {
    const user = userEvent.setup();
    const onChildSelect = vi.fn();
    const onGrandchildSelect = vi.fn();
    renderTree(
      <TreeItem label="Documents" disabled defaultExpanded>
        <TreeItem label="Reports" level={ListIndentLevel.Two} defaultExpanded onItemSelect={onChildSelect} showEndAction>
          <TreeItem
            label="Q1"
            level={ListIndentLevel.Three}
            showExpandButton={false}
            disabled={false}
            onItemSelect={onGrandchildSelect}
          />
        </TreeItem>
      </TreeItem>,
    );
    for (const name of ['Reports', 'Q1']) {
      const item = screen.getByRole('treeitem', { name });
      expect(item).toHaveAttribute('aria-disabled', 'true');
      expect(item).toHaveAttribute('tabindex', '-1');
    }
    expect(screen.getByRole('button', { name: 'Add' })).toBeDisabled();
    for (const chevron of screen.getAllByRole('button', { name: 'Collapse' })) expect(chevron).toBeDisabled();
    await user.click(screen.getByText('Reports'));
    await user.click(screen.getByText('Q1'));
    expect(onChildSelect).not.toHaveBeenCalled();
    expect(onGrandchildSelect).not.toHaveBeenCalled();
  });

  it('does not disable the descendants of an enabled item', () => {
    renderTree(
      <TreeItem label="Documents" defaultExpanded>
        <TreeItem label="Reports" level={ListIndentLevel.Two} showExpandButton={false} />
      </TreeItem>,
    );
    expect(screen.getByRole('treeitem', { name: 'Reports' })).not.toHaveAttribute('aria-disabled');
  });

  it('renders no details element when details is empty', () => {
    const { container } = renderTree(<TreeItem label="Documents" showDetails details="" />);
    expect(container.querySelector('.treeItemDetails')).toBeNull();
  });

  it('shows details, a custom icon and custom action labels', () => {
    renderTree(
      <TreeItem
        label="Documents"
        icon={<span data-testid="custom-icon" />}
        showDetails
        details="12 items"
        showEndAction
        endActionIcon={<span data-testid="end-icon" />}
        endActionLabel="New file"
        showMenuAction
        menuActionLabel="Options"
        expandLabel="Open"
      />,
    );
    expect(screen.getByText('12 items')).toHaveClass('treeItemDetails');
    expect(screen.getByTestId('custom-icon')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'New file' })).toContainElement(screen.getByTestId('end-icon'));
    expect(screen.getByRole('button', { name: 'Options' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Open' })).toBeInTheDocument();
  });

  it('hides the icon and details when their show props are off', () => {
    const { container } = renderTree(<TreeItem label="Documents" showIcon={false} details="12 items" />);
    expect(container.querySelector('.treeItemIcon')).toBeNull();
    expect(screen.queryByText('12 items')).toBeNull();
  });

  it('shows an indeterminate checkbox', () => {
    renderTree(<TreeItem label="Documents" showCheckbox indeterminate checkboxLabel="Select Documents" />);
    expect(screen.getByRole('checkbox', { name: 'Select Documents' })).toHaveAttribute('aria-checked', 'mixed');
  });

  it('merges className, forwards the ref, tabIndex and other props', async () => {
    const user = userEvent.setup();
    const ref = createRef<HTMLLIElement>();
    const onClick = vi.fn();
    renderTree(<TreeItem label="Documents" ref={ref} className="custom" id="docs" tabIndex={-1} onClick={onClick} />);
    const item = screen.getByRole('treeitem');
    expect(ref.current).toBe(item);
    expect(item).toHaveClass('treeItemRoot', 'custom');
    expect(item).toHaveAttribute('id', 'docs');
    expect(item).toHaveAttribute('tabindex', '-1');
    await user.click(screen.getByText('Documents'));
    expect(onClick).toHaveBeenCalled();
  });

  it('works inside a ThemeProvider without a shadow root', () => {
    render(
      <ThemeProvider mode={ThemeMode.Light} shadowRootType={ShadowRootType.None}>
        <Tree>
          <TreeItem label="Documents" />
        </Tree>
      </ThemeProvider>,
    );
    expect(screen.getByRole('treeitem', { name: 'Documents' })).toBeInTheDocument();
  });

  it('has no accessibility violations', async () => {
    const { container } = renderTree(
      <>
        <TreeItem
          label="Documents"
          defaultExpanded
          selected={TreeItemSelected.Selected}
          showCheckbox
          checked
          checkboxLabel="Select Documents"
          showDetails
          details="2 items"
          showEndAction
          showMenuAction
        >
          <TreeItem label="Report" level={ListIndentLevel.Two} showExpandButton={false} selected={TreeItemSelected.SubSelection} />
        </TreeItem>
        <TreeItem label="Archive" disabled />
      </>,
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});
