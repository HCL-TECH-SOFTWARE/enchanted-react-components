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
import { TableToolbar } from '../../../components/TableToolbar';

describe('TableToolbar', () => {
  it('renders a toolbar with its items', () => {
    render(
      <TableToolbar aria-label="Table actions">
        <button type="button">Download</button>
      </TableToolbar>,
    );
    const toolbar = screen.getByRole('toolbar', { name: 'Table actions' });
    expect(toolbar).toHaveAttribute('part', 'root');
    expect(toolbar).toHaveClass('tableToolbarRoot');
    expect(screen.getByRole('button', { name: 'Download' })).toBeInTheDocument();
  });

  it('renders the selection, the clear button and the actions from props', async () => {
    const user = userEvent.setup();
    const onClearSelection = vi.fn();
    const onDelete = vi.fn();
    render(
      <TableToolbar
        aria-label="Table actions"
        selectionLabel="2 selected"
        clearSelectionLabel="Clear selection"
        onClearSelection={onClearSelection}
        actions={[
          { label: 'Download', icon: <svg aria-hidden="true" /> },
          { label: 'Move' },
          { label: 'Delete', icon: <svg aria-hidden="true" />, color: 'error', onClick: onDelete },
          { label: 'Archive', disabled: true },
        ]}
      />,
    );
    expect(screen.getByRole('status')).toHaveTextContent('2 selected');
    expect(screen.getByRole('separator')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Move' })).toHaveTextContent('Move');
    expect(screen.getByRole('button', { name: 'Download' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Archive' })).toBeDisabled();
    await user.click(screen.getByRole('button', { name: 'Clear selection' }));
    expect(onClearSelection).toHaveBeenCalledOnce();
    await user.click(screen.getByRole('button', { name: 'Delete' }));
    expect(onDelete).toHaveBeenCalledOnce();
  });

  it('shows no separator without a selection and renders only what is given', () => {
    render(<TableToolbar aria-label="Table actions" actions={[{ label: 'Download' }]} />);
    expect(screen.queryByRole('separator')).toBeNull();
    expect(screen.queryByRole('status')).toBeNull();
    expect(screen.getAllByRole('button')).toHaveLength(1);
  });

  it('forwards ref, className and other props', () => {
    const ref = createRef<HTMLDivElement>();
    render(<TableToolbar ref={ref} className="custom" aria-label="Table actions" data-testid="toolbar" />);
    expect(ref.current).toHaveClass('tableToolbarRoot', 'custom');
    expect(screen.getByTestId('toolbar')).toBe(ref.current);
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <TableToolbar aria-label="Table actions">
        <button type="button">Download</button>
      </TableToolbar>,
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});
