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
import { describe, expect, it } from 'vitest';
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

  it('has no accessibility violations', async () => {
    const { container } = renderRow(
      <TableRow checkbox={<input type="checkbox" aria-label="Select row" />}>
        <td>Cell</td>
      </TableRow>
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});
