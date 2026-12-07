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
import { TableHeaderCell, TableHeaderCellAlign, TableHeaderCellSort } from '../../../components/TableHeaderCell';

const renderHeader = (ui: React.ReactElement) =>
  render(
    <table>
      <thead>
        <tr>{ui}</tr>
      </thead>
    </table>
  );

describe('TableHeaderCell', () => {
  it('renders a column header with the Figma defaults', () => {
    renderHeader(<TableHeaderCell>Name</TableHeaderCell>);
    const header = screen.getByRole('columnheader', { name: 'Name' });
    expect(header).toHaveAttribute('scope', 'col');
    expect(header).toHaveAttribute('data-align', TableHeaderCellAlign.Left);
    expect(header).toHaveAttribute('data-sort', TableHeaderCellSort.None);
    expect(header).toHaveAttribute('part', 'root');
    expect(header).not.toHaveAttribute('aria-sort');
  });

  it.each(Object.values(TableHeaderCellAlign))('reflects the %s alignment', (align) => {
    renderHeader(<TableHeaderCell align={align}>Name</TableHeaderCell>);
    expect(screen.getByRole('columnheader')).toHaveAttribute('data-align', align);
  });

  it.each([TableHeaderCellSort.Ascending, TableHeaderCellSort.Descending])('sets aria-sort for %s', (sort) => {
    renderHeader(<TableHeaderCell sort={sort}>Name</TableHeaderCell>);
    const header = screen.getByRole('columnheader');
    expect(header).toHaveAttribute('aria-sort', sort);
    expect(header).toHaveAttribute('data-sort', sort);
  });

  it('shows the sort icon only when asked to, hidden from assistive technology', () => {
    const { rerender } = renderHeader(<TableHeaderCell>Name</TableHeaderCell>);
    expect(document.querySelector('svg')).toBeNull();
    rerender(
      <table>
        <thead>
          <tr>
            <TableHeaderCell showSortIcon>Name</TableHeaderCell>
          </tr>
        </thead>
      </table>
    );
    expect(document.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
  });

  it('uses a different icon for ascending and descending', () => {
    const { rerender } = renderHeader(
      <TableHeaderCell showSortIcon sort={TableHeaderCellSort.Ascending}>
        Name
      </TableHeaderCell>
    );
    const ascending = document.querySelector('svg')?.innerHTML;
    rerender(
      <table>
        <thead>
          <tr>
            <TableHeaderCell showSortIcon sort={TableHeaderCellSort.Descending}>
              Name
            </TableHeaderCell>
          </tr>
        </thead>
      </table>
    );
    expect(document.querySelector('svg')?.innerHTML).not.toBe(ascending);
  });

  it('forwards ref, className and other th props', () => {
    const ref = createRef<HTMLTableCellElement>();
    renderHeader(
      <TableHeaderCell ref={ref} className="custom" title="Sort by name">
        Name
      </TableHeaderCell>
    );
    expect(ref.current).toHaveClass('tableHeaderCellRoot', 'custom');
    expect(ref.current).toHaveAttribute('title', 'Sort by name');
  });

  it('has no accessibility violations', async () => {
    const { container } = renderHeader(
      <TableHeaderCell sort={TableHeaderCellSort.Ascending} showSortIcon>
        Name
      </TableHeaderCell>
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});
