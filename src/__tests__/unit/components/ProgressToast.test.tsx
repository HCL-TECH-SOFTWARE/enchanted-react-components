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
import { ProgressListItem } from '../../../components/ProgressListItem';
import { ProgressToast, ProgressToastStatus } from '../../../components/ProgressToast';

describe('ProgressToast', () => {
  it('renders a group named by its title, with the Figma defaults', () => {
    render(<ProgressToast data-testid="toast" />);
    const toast = screen.getByTestId('toast');
    expect(toast).toHaveAttribute('data-status', ProgressToastStatus.Processing);
    expect(toast).toHaveAttribute('data-expanded');
    expect(screen.getByRole('group', { name: 'Uploading 3 of 6 items...' })).toBe(toast);
    expect(screen.getByText('Total file size:')).toBeInTheDocument();
    expect(screen.getByText('00.00 KB')).toBeInTheDocument();
  });

  it('exposes the root as the `root` part for ::part styling', () => {
    render(<ProgressToast data-testid="toast" />);
    expect(screen.getByTestId('toast')).toHaveAttribute('part', 'root');
  });

  it('works without a ThemeProvider', () => {
    render(<ProgressToast title="Uploading" />);
    expect(screen.getByRole('group', { name: 'Uploading' })).toBeInTheDocument();
  });

  it.each([
    [ProgressToastStatus.Processing, 'Uploading 3 of 6 items...'],
    [ProgressToastStatus.Paused, 'Upload paused'],
    [ProgressToastStatus.Stopped, 'Stopped uploading'],
    [ProgressToastStatus.Success, 'Uploaded 6 of 6 items.'],
    [ProgressToastStatus.Mixed, 'Uploading 3 of 6 items...'],
    [ProgressToastStatus.Error, 'Failed to upload 1 item'],
  ])('reflects the %s status with its title', (status, title) => {
    render(<ProgressToast data-testid="toast" status={status} />);
    expect(screen.getByTestId('toast')).toHaveAttribute('data-status', status);
    expect(screen.getByText(title)).toBeInTheDocument();
  });

  it('replaces the title', () => {
    render(<ProgressToast title="Hochladen" />);
    expect(screen.getByRole('group', { name: 'Hochladen' })).toBeInTheDocument();
  });

  it('shows a progress ring while processing and a status icon for the other statuses', () => {
    const { rerender } = render(<ProgressToast status={ProgressToastStatus.Processing} />);
    expect(screen.getByRole('progressbar')).toBeInTheDocument();
    for (const status of Object.values(ProgressToastStatus).filter((s) => s !== ProgressToastStatus.Processing)) {
      rerender(<ProgressToast status={status} />);
      expect(screen.queryByRole('progressbar')).not.toBeInTheDocument();
      expect(document.querySelector('.progressToastStatusIcon svg')).toBeInTheDocument();
    }
  });

  describe('pause button', () => {
    it('reads Pause while processing and Resume while paused', () => {
      const { rerender } = render(<ProgressToast status={ProgressToastStatus.Processing} />);
      expect(screen.getByRole('button', { name: 'Pause' })).toBeInTheDocument();
      rerender(<ProgressToast status={ProgressToastStatus.Paused} />);
      expect(screen.getByRole('button', { name: 'Resume' })).toBeInTheDocument();
    });

    it.each([
      ProgressToastStatus.Stopped,
      ProgressToastStatus.Success,
      ProgressToastStatus.Mixed,
      ProgressToastStatus.Error,
    ])('is removed for the %s status', (status) => {
      render(<ProgressToast status={status} />);
      expect(screen.queryByRole('button', { name: /pause|resume/i })).not.toBeInTheDocument();
    });

    it('is hidden while showPauseButton is off', () => {
      render(<ProgressToast showPauseButton={false} />);
      expect(screen.queryByRole('button', { name: 'Pause' })).not.toBeInTheDocument();
    });

    it('uses pauseLabel and calls onPause', async () => {
      const onPause = vi.fn();
      render(<ProgressToast pauseLabel="Anhalten" onPause={onPause} />);
      await userEvent.click(screen.getByRole('button', { name: 'Anhalten' }));
      expect(onPause).toHaveBeenCalledTimes(1);
    });
  });

  describe('expand button', () => {
    it('names the action and reports the state', () => {
      const { rerender } = render(<ProgressToast expanded />);
      const hide = screen.getByRole('button', { name: 'Hide upload details' });
      expect(hide).toHaveAttribute('aria-expanded', 'true');
      rerender(<ProgressToast expanded={false} />);
      const view = screen.getByRole('button', { name: 'View upload details' });
      expect(view).toHaveAttribute('aria-expanded', 'false');
    });

    it('points at the content it controls', () => {
      render(<ProgressToast>content</ProgressToast>);
      const button = screen.getByRole('button', { name: 'Hide upload details' });
      expect(document.getElementById(button.getAttribute('aria-controls') ?? '')).toHaveClass('progressToastBody');
    });

    it('asks for the opposite state with onExpandedChange', async () => {
      const onExpandedChange = vi.fn();
      const { rerender } = render(<ProgressToast expanded onExpandedChange={onExpandedChange} />);
      await userEvent.click(screen.getByRole('button', { name: 'Hide upload details' }));
      expect(onExpandedChange).toHaveBeenLastCalledWith(false);
      rerender(<ProgressToast expanded={false} onExpandedChange={onExpandedChange} />);
      await userEvent.click(screen.getByRole('button', { name: 'View upload details' }));
      expect(onExpandedChange).toHaveBeenLastCalledWith(true);
    });

    it('does not fail without onExpandedChange', async () => {
      render(<ProgressToast />);
      await userEvent.click(screen.getByRole('button', { name: 'Hide upload details' }));
      expect(screen.getByRole('button', { name: 'Hide upload details' })).toBeInTheDocument();
    });

    it('is hidden while showExpandButton is off', () => {
      render(<ProgressToast showExpandButton={false} />);
      expect(screen.queryByRole('button', { name: /upload details/ })).not.toBeInTheDocument();
    });

    it('uses expandLabel and collapseLabel', () => {
      const { rerender } = render(<ProgressToast expanded collapseLabel="Details ausblenden" />);
      expect(screen.getByRole('button', { name: 'Details ausblenden' })).toBeInTheDocument();
      rerender(<ProgressToast expanded={false} expandLabel="Details anzeigen" />);
      expect(screen.getByRole('button', { name: 'Details anzeigen' })).toBeInTheDocument();
    });
  });

  describe('expanded', () => {
    it('shows the subheader and the items', () => {
      render(
        <ProgressToast expanded>
          <ul>
            <ProgressListItem fileName="Report.pdf" />
          </ul>
        </ProgressToast>,
      );
      expect(screen.getByText('Report.pdf')).toBeVisible();
      expect(screen.getByRole('button', { name: 'Cancel all' })).toBeVisible();
    });

    it('hides the body while collapsed', () => {
      render(
        <ProgressToast data-testid="toast" expanded={false}>
          <ul>
            <ProgressListItem fileName="Report.pdf" />
          </ul>
        </ProgressToast>,
      );
      expect(screen.getByTestId('toast')).not.toHaveAttribute('data-expanded');
      expect(screen.getByText('Report.pdf')).not.toBeVisible();
      expect(screen.getByText('Uploading 3 of 6 items...')).toBeVisible();
    });
  });

  describe('subheader', () => {
    it('shows the total file size and the time left', () => {
      render(<ProgressToast totalFileSize="4.2 MB" durationLeft="2 min" />);
      expect(screen.getByText('4.2 MB')).toBeInTheDocument();
      expect(screen.getByText('2 min')).toBeInTheDocument();
    });

    it('shows no time left without durationLeft', () => {
      render(<ProgressToast />);
      expect(document.querySelectorAll('.progressToastSummary > span')).toHaveLength(1);
    });

    it('is hidden while showSubheader is off', () => {
      render(<ProgressToast showSubheader={false} />);
      expect(screen.queryByText('Total file size:')).not.toBeInTheDocument();
      expect(screen.queryByRole('button', { name: 'Cancel all' })).not.toBeInTheDocument();
    });

    it('uses cancelAllLabel and calls onCancelAll', async () => {
      const onCancelAll = vi.fn();
      render(<ProgressToast cancelAllLabel="Alle abbrechen" onCancelAll={onCancelAll} />);
      await userEvent.click(screen.getByRole('button', { name: 'Alle abbrechen' }));
      expect(onCancelAll).toHaveBeenCalledTimes(1);
    });
  });

  describe('close button', () => {
    it('shows only when onClose is set', () => {
      const { rerender } = render(<ProgressToast />);
      expect(screen.queryByRole('button', { name: 'Close' })).not.toBeInTheDocument();
      rerender(<ProgressToast onClose={vi.fn()} />);
      expect(screen.getByRole('button', { name: 'Close' })).toBeInTheDocument();
    });

    it('calls onClose and uses closeLabel', async () => {
      const onClose = vi.fn();
      render(<ProgressToast onClose={onClose} closeLabel="Schließen" />);
      await userEvent.click(screen.getByRole('button', { name: 'Schließen' }));
      expect(onClose).toHaveBeenCalledTimes(1);
    });
  });

  it('shows the label of the expand and close buttons as a tooltip on focus', async () => {
    render(<ProgressToast onClose={vi.fn()} showPauseButton={false} />);
    await userEvent.tab();
    expect(await screen.findByText('Hide upload details', { selector: '.tooltipPopup' })).toBeInTheDocument();
    await userEvent.tab();
    expect(await screen.findByText('Close', { selector: '.tooltipPopup' })).toBeInTheDocument();
  });

  it('lets keyboard users reach the buttons in order', async () => {
    render(<ProgressToast onClose={vi.fn()} />);
    await userEvent.tab();
    expect(screen.getByRole('button', { name: 'Pause' })).toHaveFocus();
    await userEvent.tab();
    expect(screen.getByRole('button', { name: 'Hide upload details' })).toHaveFocus();
    await userEvent.tab();
    expect(screen.getByRole('button', { name: 'Close' })).toHaveFocus();
  });

  it('merges a custom className and forwards ref and other attributes', () => {
    const ref = createRef<HTMLDivElement>();
    render(<ProgressToast ref={ref} className="custom" data-testid="toast" id="t1" />);
    const toast = screen.getByTestId('toast');
    expect(ref.current).toBe(toast);
    expect(toast).toHaveClass('progressToastRoot', 'custom');
    expect(toast).toHaveAttribute('id', 't1');
  });

  it.each(Object.values(ProgressToastStatus))('has no accessibility violations (%s)', async (status) => {
    const { container } = render(
      <ProgressToast status={status} durationLeft="2 min" onClose={vi.fn()}>
        <ul>
          <ProgressListItem fileName="Report.pdf" fileSize="1.2 MB" />
        </ul>
      </ProgressToast>,
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  it('has no accessibility violations while collapsed', async () => {
    const { container } = render(<ProgressToast expanded={false} />);
    expect(await axe(container)).toHaveNoViolations();
  });
});
