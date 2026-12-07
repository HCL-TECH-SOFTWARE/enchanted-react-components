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
import { TablePagination } from '../../../components/TablePagination';

describe('TablePagination', () => {
  it('renders a navigation landmark', () => {
    render(<TablePagination aria-label="Table pagination" />);
    const nav = screen.getByRole('navigation', { name: 'Table pagination' });
    expect(nav).toHaveAttribute('part', 'root');
    expect(nav).toHaveClass('tablePaginationRoot');
  });

  it('renders the texts that are given', () => {
    render(
      <TablePagination
        aria-label="Table pagination"
        selectionCount="2 rows selected"
        rangeLabel="1–10 of 21"
        pageCount="of 3"
      />
    );
    expect(screen.getByText('2 rows selected')).toBeInTheDocument();
    expect(screen.getByText('1–10 of 21')).toBeInTheDocument();
    expect(screen.getByText('of 3')).toBeInTheDocument();
  });

  it('renders no text elements when none are given', () => {
    const { container } = render(<TablePagination aria-label="Table pagination" />);
    expect(container.querySelector('span')).toBeNull();
  });

  it('renders the controls in reading order', () => {
    render(
      <TablePagination
        aria-label="Table pagination"
        selectionCount="2 rows selected"
        rowsPerPage={<button type="button">Rows</button>}
        rangeLabel="1–10 of 21"
        firstPageButton={<button type="button">First</button>}
        previousPageButton={<button type="button">Previous</button>}
        pageInput={<input aria-label="Page" />}
        pageCount="of 3"
        nextPageButton={<button type="button">Next</button>}
        lastPageButton={<button type="button">Last</button>}
      />
    );
    const nav = screen.getByRole('navigation');
    const order = ['2 rows selected', 'Rows', '1–10 of 21', 'First', 'Previous', 'of 3', 'Next', 'Last'];
    const text = nav.textContent ?? '';
    const positions = order.map((part) => text.indexOf(part));
    expect(positions.every((position) => position >= 0)).toBe(true);
    expect([...positions].sort((a, b) => a - b)).toEqual(positions);
    expect(screen.getByRole('textbox', { name: 'Page' })).toBeInTheDocument();
  });

  it('forwards ref, className and other nav props', () => {
    const ref = createRef<HTMLElement>();
    render(<TablePagination ref={ref} className="custom" aria-label="Table pagination" id="pager" />);
    expect(ref.current).toHaveClass('tablePaginationRoot', 'custom');
    expect(ref.current).toHaveAttribute('id', 'pager');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <TablePagination
        aria-label="Table pagination"
        rangeLabel="1–10 of 21"
        previousPageButton={<button type="button">Previous</button>}
        nextPageButton={<button type="button">Next</button>}
      />
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});
