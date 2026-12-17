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
import { ProgressListItem, ProgressListItemStatus } from '../../../components/ProgressListItem';

// A list item must sit in a list, or axe reports it.
const renderItem = (ui: React.ReactElement) => render(<ul>{ui}</ul>);

describe('ProgressListItem', () => {
  it('renders a list item with the Figma defaults', () => {
    renderItem(<ProgressListItem data-testid="item" />);
    const item = screen.getByTestId('item');
    expect(item.tagName).toBe('LI');
    expect(item).toHaveAttribute('data-status', ProgressListItemStatus.Processing);
    expect(item).toHaveAttribute('data-divider');
    expect(screen.getByRole('listitem')).toBe(item);
    expect(screen.getByText('File name')).toBeInTheDocument();
    expect(screen.getByText('00.00 KB')).toBeInTheDocument();
    expect(screen.getByText('Uploading...')).toBeInTheDocument();
  });

  it('exposes the root as the `root` part for ::part styling', () => {
    renderItem(<ProgressListItem data-testid="item" />);
    expect(screen.getByTestId('item')).toHaveAttribute('part', 'root');
  });

  it('works without a ThemeProvider', () => {
    renderItem(<ProgressListItem fileName="Report.pdf" />);
    expect(screen.getByText('Report.pdf')).toBeInTheDocument();
  });

  it.each([
    [ProgressListItemStatus.Processing, 'Uploading...'],
    [ProgressListItemStatus.Pending, 'Waiting...'],
    [ProgressListItemStatus.Success, 'Uploaded.'],
    [ProgressListItemStatus.Error, 'Upload failed.'],
  ])('reflects the %s status with its status text', (status, text) => {
    renderItem(<ProgressListItem data-testid="item" status={status} />);
    expect(screen.getByTestId('item')).toHaveAttribute('data-status', status);
    expect(screen.getByText(text)).toBeInTheDocument();
  });

  it.each([ProgressListItemStatus.Processing, ProgressListItemStatus.Pending])(
    'shows a progress ring for the %s status',
    (status) => {
      renderItem(<ProgressListItem status={status} />);
      expect(screen.getByRole('progressbar', { name: /./ })).toBeInTheDocument();
    },
  );

  it.each([ProgressListItemStatus.Success, ProgressListItemStatus.Error])(
    'shows a status icon and no progress ring for the %s status',
    (status) => {
      renderItem(<ProgressListItem status={status} />);
      expect(screen.queryByRole('progressbar')).not.toBeInTheDocument();
      expect(document.querySelector('.progressListItemIndicator svg')).toBeInTheDocument();
    },
  );

  it('reports how far the process is through the ring', () => {
    renderItem(<ProgressListItem progress={60} />);
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '60');
  });

  it('leaves the ring indeterminate without a progress value', () => {
    renderItem(<ProgressListItem />);
    expect(screen.getByRole('progressbar')).not.toHaveAttribute('aria-valuenow');
  });

  it('replaces the status text', () => {
    renderItem(<ProgressListItem statusText="Wird hochgeladen..." />);
    expect(screen.getByText('Wird hochgeladen...')).toBeInTheDocument();
    expect(screen.queryByText('Uploading...')).not.toBeInTheDocument();
  });

  it('shows the file size only while showSize is on', () => {
    const { rerender } = renderItem(<ProgressListItem fileSize="1.2 MB" />);
    expect(screen.getByText('1.2 MB')).toBeInTheDocument();
    rerender(
      <ul>
        <ProgressListItem fileSize="1.2 MB" showSize={false} />
      </ul>,
    );
    expect(screen.queryByText('1.2 MB')).not.toBeInTheDocument();
  });

  it('draws the divider only while showDivider is on', () => {
    const { rerender } = renderItem(<ProgressListItem data-testid="item" />);
    expect(document.querySelector('.progressListItemDivider')).toBeInTheDocument();
    rerender(
      <ul>
        <ProgressListItem data-testid="item" showDivider={false} />
      </ul>,
    );
    expect(document.querySelector('.progressListItemDivider')).not.toBeInTheDocument();
    expect(screen.getByTestId('item')).not.toHaveAttribute('data-divider');
  });

  it('shows the link for the error status only', () => {
    const { rerender } = renderItem(
      <ProgressListItem status={ProgressListItemStatus.Error} link={<a href="#more">Learn more</a>} />,
    );
    expect(screen.getByRole('link', { name: 'Learn more' })).toBeInTheDocument();
    rerender(
      <ul>
        <ProgressListItem status={ProgressListItemStatus.Success} link={<a href="#more">Learn more</a>} />
      </ul>,
    );
    expect(screen.queryByRole('link')).not.toBeInTheDocument();
  });

  it('shows no action button without onAction', () => {
    renderItem(<ProgressListItem />);
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it.each([
    [ProgressListItemStatus.Processing, 'Stop uploading'],
    [ProgressListItemStatus.Pending, 'Stop uploading'],
    [ProgressListItemStatus.Success, 'View location'],
    [ProgressListItemStatus.Error, 'Retry upload'],
  ])('names the action button of the %s status', (status, name) => {
    renderItem(<ProgressListItem status={status} onAction={vi.fn()} />);
    expect(screen.getByRole('button', { name })).toBeInTheDocument();
  });

  it('uses actionLabel as the name of the action button', () => {
    renderItem(<ProgressListItem onAction={vi.fn()} actionLabel="Abbrechen" />);
    expect(screen.getByRole('button', { name: 'Abbrechen' })).toBeInTheDocument();
  });

  it('calls onAction when the action button is clicked or pressed with the keyboard', async () => {
    const onAction = vi.fn();
    renderItem(<ProgressListItem onAction={onAction} />);
    const button = screen.getByRole('button', { name: 'Stop uploading' });
    await userEvent.click(button);
    expect(onAction).toHaveBeenCalledTimes(1);
    button.focus();
    await userEvent.keyboard('{Enter}');
    expect(onAction).toHaveBeenCalledTimes(2);
  });

  it('shows the action label as a tooltip when the action button is focused', async () => {
    renderItem(<ProgressListItem status={ProgressListItemStatus.Error} onAction={vi.fn()} />);
    await userEvent.tab();
    expect(await screen.findByText('Retry upload', { selector: '.tooltipPopup' })).toBeInTheDocument();
  });

  it('merges a custom className and forwards ref and other attributes', () => {
    const ref = createRef<HTMLLIElement>();
    renderItem(<ProgressListItem ref={ref} className="custom" data-testid="item" id="i1" />);
    const item = screen.getByTestId('item');
    expect(ref.current).toBe(item);
    expect(item).toHaveClass('progressListItemRoot', 'custom');
    expect(item).toHaveAttribute('id', 'i1');
  });

  it.each(Object.values(ProgressListItemStatus))('has no accessibility violations (%s)', async (status) => {
    const { container } = renderItem(
      <ProgressListItem
        status={status}
        fileName="Report.pdf"
        fileSize="1.2 MB"
        link={<a href="#more">Learn more</a>}
        onAction={vi.fn()}
      />,
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});
