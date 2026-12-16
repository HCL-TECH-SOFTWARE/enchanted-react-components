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
import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { axe } from '../../axe';
import { Table, TableSize } from '../../../components/Table';

const renderTable = (props = {}) =>
  render(
    <Table aria-label="People" data-testid="table" {...props}>
      <tr>
        <td>Body</td>
      </tr>
    </Table>
  );

describe('Table', () => {
  it('renders a table with the rows in the tbody', () => {
    renderTable();
    const table = screen.getByRole('table', { name: 'People' });
    expect(table.querySelector('tbody')).toHaveTextContent('Body');
    expect(table.querySelector('thead')).toBeNull();
  });

  it('puts the header in the thead and shows the pagination below the table', () => {
    const { container } = renderTable({
      header: (
        <tr>
          <th scope="col">Name</th>
        </tr>
      ),
      pagination: <nav aria-label="Pagination">Page 1</nav>,
    });
    const table = screen.getByRole('table');
    expect(within(table.querySelector('thead') as HTMLElement).getByText('Name')).toBeInTheDocument();
    const root = container.firstElementChild as HTMLElement;
    expect(root.lastElementChild).toBe(screen.getByRole('navigation'));
  });

  it('marks the root with data-pagination only when pagination is given', () => {
    const { container, rerender } = renderTable();
    const root = container.firstElementChild as HTMLElement;
    expect(root).not.toHaveAttribute('data-pagination');
    rerender(
      <Table aria-label="People" pagination={<nav aria-label="Pagination">Page 1</nav>}>
        <tr>
          <td>Body</td>
        </tr>
      </Table>
    );
    expect(container.firstElementChild).toHaveAttribute('data-pagination');
  });

  it('omits the thead and the pagination when they are not given', () => {
    const { container } = renderTable();
    expect(container.querySelector('thead')).toBeNull();
    expect(container.querySelector('nav')).toBeNull();
  });

  it('defaults to the medium size and exposes the root part', () => {
    const { container } = renderTable();
    const root = container.firstElementChild as HTMLElement;
    expect(root).toHaveAttribute('data-size', TableSize.Medium);
    expect(root).toHaveAttribute('part', 'root');
  });

  it.each(Object.values(TableSize))('reflects the %s size', (size) => {
    const { container } = renderTable({ size });
    expect(container.firstElementChild).toHaveAttribute('data-size', size);
  });

  it('applies className and style to the wrapper and other props to the table', () => {
    const { container } = renderTable({ className: 'custom', style: { width: '50%' } });
    const root = container.firstElementChild as HTMLElement;
    expect(root).toHaveClass('tableRoot', 'custom');
    expect(root).toHaveStyle({ width: '50%' });
    expect(screen.getByTestId('table').tagName).toBe('TABLE');
  });

  it('forwards the ref to the table', () => {
    const ref = createRef<HTMLTableElement>();
    render(
      <Table ref={ref} aria-label="People">
        <tr>
          <td>Body</td>
        </tr>
      </Table>
    );
    expect(ref.current?.tagName).toBe('TABLE');
  });

  it('has no accessibility violations', async () => {
    const { container } = renderTable({
      header: (
        <tr>
          <th scope="col">Name</th>
        </tr>
      ),
    });
    expect(await axe(container)).toHaveNoViolations();
  });
});
