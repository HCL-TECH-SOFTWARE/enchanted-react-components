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
import { TableCell, TableCellSize, TableCellType } from '../../../components/TableCell';

const renderCell = (ui: React.ReactElement) =>
  render(
    <table>
      <tbody>
        <tr>{ui}</tr>
      </tbody>
    </table>
  );

describe('TableCell', () => {
  it('renders its text in a td with the Figma defaults', () => {
    renderCell(<TableCell data-testid="cell">Report</TableCell>);
    const cell = screen.getByTestId('cell');
    expect(cell.tagName).toBe('TD');
    expect(cell).toHaveTextContent('Report');
    expect(cell).toHaveAttribute('data-type', TableCellType.Text);
    expect(cell).toHaveAttribute('data-size', TableCellSize.Medium);
    expect(cell).toHaveAttribute('part', 'root');
  });

  it.each(Object.values(TableCellType))('reflects the %s type', (type) => {
    renderCell(
      <TableCell data-testid="cell" type={type}>
        x
      </TableCell>
    );
    expect(screen.getByTestId('cell')).toHaveAttribute('data-type', type);
  });

  it.each(Object.values(TableCellSize))('reflects the %s size', (size) => {
    renderCell(<TableCell data-testid="cell" size={size} />);
    expect(screen.getByTestId('cell')).toHaveAttribute('data-size', size);
  });

  it('shows the caption, avatar and actions only when they are given', () => {
    renderCell(
      <TableCell
        data-testid="cell"
        caption="Updated today"
        avatar={<span>AV</span>}
        action1={<button type="button">Edit</button>}
        action2={<button type="button">View</button>}
        overflowMenu={<button type="button">More</button>}
      >
        Report
      </TableCell>
    );
    const cell = screen.getByTestId('cell');
    expect(cell).toHaveTextContent('Updated today');
    for (const name of ['AV', 'Edit', 'View', 'More']) {
      expect(cell).toHaveTextContent(name);
    }
  });

  it('renders no caption element without a caption', () => {
    renderCell(<TableCell data-testid="cell">Report</TableCell>);
    expect(screen.getByTestId('cell').querySelector('.tableCellCaption')).toBeNull();
  });

  it('forwards ref, className and other td props', () => {
    const ref = createRef<HTMLTableCellElement>();
    renderCell(
      <TableCell ref={ref} className="custom" colSpan={2}>
        x
      </TableCell>
    );
    expect(ref.current).toHaveClass('tableCellRoot', 'custom');
    expect(ref.current).toHaveAttribute('colspan', '2');
  });

  it('has no accessibility violations', async () => {
    const { container } = renderCell(
      <TableCell caption="Sub-text" action1={<button type="button">Edit</button>}>
        Report
      </TableCell>
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});
