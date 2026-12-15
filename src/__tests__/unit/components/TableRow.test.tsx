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
import { TableRow } from '../../../components/TableRow';
import { TableSize } from '../../../components/Table';

const renderRow = (ui: React.ReactElement) =>
  render(
    <table>
      <tbody>{ui}</tbody>
    </table>
  );

describe('TableRow', () => {
  it('renders a row with its cells and the Figma defaults', () => {
    renderRow(
      <TableRow data-testid="row">
        <td>Cell</td>
      </TableRow>
    );
    const row = screen.getByTestId('row');
    expect(row.tagName).toBe('TR');
    expect(row).toHaveTextContent('Cell');
    expect(row).toHaveAttribute('data-size', TableSize.Medium);
    expect(row).toHaveAttribute('part', 'root');
    expect(row).not.toHaveAttribute('data-selected');
    expect(row).not.toHaveAttribute('data-checkbox-at-rest');
  });

  it.each(Object.values(TableSize))('reflects the %s size', (size) => {
    renderRow(<TableRow data-testid="row" size={size} />);
    expect(screen.getByTestId('row')).toHaveAttribute('data-size', size);
  });

  it('marks a selected row and a row whose checkbox shows at rest', () => {
    renderRow(<TableRow data-testid="row" selected showCheckboxAtRest />);
    const row = screen.getByTestId('row');
    expect(row).toHaveAttribute('data-selected');
    expect(row).toHaveAttribute('data-checkbox-at-rest');
  });

  it('renders the checkbox in a leading cell only when it is given', () => {
    const { rerender } = renderRow(<TableRow data-testid="row" />);
    expect(screen.queryByRole('checkbox')).toBeNull();
    rerender(
      <table>
        <tbody>
          <TableRow data-testid="row" checkbox={<input type="checkbox" aria-label="Select row" />}>
            <td>Cell</td>
          </TableRow>
        </tbody>
      </table>
    );
    const checkbox = screen.getByRole('checkbox', { name: 'Select row' });
    expect(checkbox.closest('td')).toHaveClass('tableRowCheckboxCell');
    expect(screen.getByTestId('row').firstElementChild).toBe(checkbox.closest('td'));
  });

  it('forwards ref, className and other tr props', () => {
    const ref = createRef<HTMLTableRowElement>();
    renderRow(<TableRow ref={ref} className="custom" title="Row" />);
    expect(ref.current).toHaveClass('tableRowRoot', 'custom');
    expect(ref.current).toHaveAttribute('title', 'Row');
  });

  describe('arrow key navigation', () => {
    const renderRows = (rowProps: Partial<React.ComponentProps<typeof TableRow>> = {}) =>
      render(
        <table>
          <tbody>
            <TableRow data-testid="row1" {...rowProps}>
              <td>
                <button type="button">Edit 1</button>
                {/* Base UI renders a hidden input like this next to a switch; it is not a stop. */}
                <input type="checkbox" tabIndex={-1} aria-hidden="true" data-testid="hidden" />
                <button type="button">More 1</button>
                <input type="text" aria-label="Name 1" />
              </td>
            </TableRow>
            <TableRow data-testid="row2">
              <td>No controls</td>
            </TableRow>
            <TableRow data-testid="row3">
              <td>
                <button type="button">Edit 3</button>
              </td>
            </TableRow>
            <TableRow data-testid="row4">
              <td>
                <button type="button">Edit 4</button>
                <button type="button">More 4</button>
              </td>
            </TableRow>
          </tbody>
        </table>
      );

    it('moves focus to the next and previous control of the row with ArrowRight and ArrowLeft', async () => {
      const user = userEvent.setup();
      renderRows();
      screen.getByRole('button', { name: 'Edit 1' }).focus();
      await user.keyboard('{ArrowRight}');
      // The hidden input between the buttons is skipped.
      expect(screen.getByRole('button', { name: 'More 1' })).toHaveFocus();
      await user.keyboard('{ArrowLeft}');
      expect(screen.getByRole('button', { name: 'Edit 1' })).toHaveFocus();
    });

    it('stays put at the first and last control of the row', async () => {
      const user = userEvent.setup();
      renderRows();
      const first = screen.getByRole('button', { name: 'Edit 1' });
      first.focus();
      await user.keyboard('{ArrowLeft}');
      expect(first).toHaveFocus();
      const last = screen.getByRole('textbox', { name: 'Name 1' });
      screen.getByRole('button', { name: 'More 1' }).focus();
      await user.keyboard('{ArrowRight}');
      // The text input is a control of the row, so ArrowRight reaches it.
      expect(last).toHaveFocus();
      await user.keyboard('{ArrowRight}');
      expect(last).toHaveFocus();
    });

    it('moves focus to the same control in the next and previous row with ArrowDown and ArrowUp', async () => {
      const user = userEvent.setup();
      renderRows();
      screen.getByRole('button', { name: 'More 1' }).focus();
      // Row 2 has no controls and is skipped; row 3 has one, so its last control is used.
      await user.keyboard('{ArrowDown}');
      expect(screen.getByRole('button', { name: 'Edit 3' })).toHaveFocus();
      await user.keyboard('{ArrowDown}');
      expect(screen.getByRole('button', { name: 'Edit 4' })).toHaveFocus();
      await user.keyboard('{ArrowUp}');
      expect(screen.getByRole('button', { name: 'Edit 3' })).toHaveFocus();
      await user.keyboard('{ArrowUp}');
      expect(screen.getByRole('button', { name: 'Edit 1' })).toHaveFocus();
    });

    it('does nothing at the first and last row', async () => {
      const user = userEvent.setup();
      renderRows();
      const first = screen.getByRole('button', { name: 'Edit 1' });
      first.focus();
      await user.keyboard('{ArrowUp}');
      expect(first).toHaveFocus();
      const last = screen.getByRole('button', { name: 'More 4' });
      last.focus();
      await user.keyboard('{ArrowDown}');
      expect(last).toHaveFocus();
    });

    it('leaves the arrow keys to text inputs and ignores other keys and modifiers', async () => {
      const user = userEvent.setup();
      renderRows();
      const input = screen.getByRole('textbox', { name: 'Name 1' });
      input.focus();
      await user.keyboard('{ArrowLeft}{ArrowDown}');
      expect(input).toHaveFocus();
      const edit = screen.getByRole('button', { name: 'Edit 1' });
      edit.focus();
      await user.keyboard('{Shift>}{ArrowRight}{/Shift}');
      expect(edit).toHaveFocus();
      await user.keyboard('a');
      expect(edit).toHaveFocus();
    });

    it('mirrors ArrowLeft and ArrowRight in a right-to-left row', async () => {
      const user = userEvent.setup();
      renderRows({ style: { direction: 'rtl' } });
      screen.getByRole('button', { name: 'Edit 1' }).focus();
      await user.keyboard('{ArrowLeft}');
      expect(screen.getByRole('button', { name: 'More 1' })).toHaveFocus();
    });

    it('does not move focus when the keydown was already handled, and calls onKeyDown first', async () => {
      const user = userEvent.setup();
      const onKeyDown = vi.fn((event: React.KeyboardEvent) => event.preventDefault());
      renderRows({ onKeyDown });
      const edit = screen.getByRole('button', { name: 'Edit 1' });
      edit.focus();
      await user.keyboard('{ArrowRight}');
      expect(onKeyDown).toHaveBeenCalledTimes(1);
      expect(edit).toHaveFocus();
    });

    it('ignores key presses that come from outside the controls of the row', async () => {
      const user = userEvent.setup();
      renderRows();
      const row = screen.getByTestId('row1');
      row.setAttribute('tabindex', '0');
      row.focus();
      await user.keyboard('{ArrowRight}');
      expect(row).toHaveFocus();
    });
  });

  it('has no accessibility violations', async () => {
    const { container } = renderRow(
      <TableRow checkbox={<input type="checkbox" aria-label="Select row" />}>
        <td>Cell</td>
      </TableRow>
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});
