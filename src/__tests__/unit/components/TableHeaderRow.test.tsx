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
import { TableHeaderRow } from '../../../components/TableHeaderRow';
import { TableSize } from '../../../components/Table';

const renderRow = (ui: React.ReactElement) =>
  render(
    <table>
      <thead>{ui}</thead>
    </table>
  );

describe('TableHeaderRow', () => {
  it('renders a row with its header cells and the Figma defaults', () => {
    renderRow(
      <TableHeaderRow data-testid="row">
        <th scope="col">Name</th>
      </TableHeaderRow>
    );
    const row = screen.getByTestId('row');
    expect(row.tagName).toBe('TR');
    expect(screen.getByRole('columnheader', { name: 'Name' })).toBeInTheDocument();
    expect(row).toHaveAttribute('data-size', TableSize.Medium);
    expect(row).toHaveAttribute('part', 'root');
  });

  it.each(Object.values(TableSize))('reflects the %s size', (size) => {
    renderRow(<TableHeaderRow data-testid="row" size={size} />);
    expect(screen.getByTestId('row')).toHaveAttribute('data-size', size);
  });

  it('renders the checkbox in a leading column header only when it is given', () => {
    const { rerender } = renderRow(<TableHeaderRow data-testid="row" />);
    expect(screen.queryByRole('checkbox')).toBeNull();
    rerender(
      <table>
        <thead>
          <TableHeaderRow data-testid="row" checkbox={<input type="checkbox" aria-label="Select all rows" />}>
            <th scope="col">Name</th>
          </TableHeaderRow>
        </thead>
      </table>
    );
    const checkbox = screen.getByRole('checkbox', { name: 'Select all rows' });
    const cell = checkbox.closest('th');
    expect(cell).toHaveClass('tableHeaderRowCheckboxCell');
    expect(cell).toHaveAttribute('scope', 'col');
    expect(screen.getByTestId('row').firstElementChild).toBe(cell);
  });

  it('forwards ref, className and other tr props', () => {
    const ref = createRef<HTMLTableRowElement>();
    renderRow(<TableHeaderRow ref={ref} className="custom" title="Header" />);
    expect(ref.current).toHaveClass('tableHeaderRowRoot', 'custom');
    expect(ref.current).toHaveAttribute('title', 'Header');
  });

  it('has no accessibility violations', async () => {
    const { container } = renderRow(
      <TableHeaderRow checkbox={<input type="checkbox" aria-label="Select all rows" />}>
        <th scope="col">Name</th>
      </TableHeaderRow>
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});
