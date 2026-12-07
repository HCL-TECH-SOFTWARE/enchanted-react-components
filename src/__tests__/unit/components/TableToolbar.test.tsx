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
import { TableToolbar } from '../../../components/TableToolbar';

describe('TableToolbar', () => {
  it('renders a toolbar with its items', () => {
    render(
      <TableToolbar aria-label="Table actions">
        <button type="button">Download</button>
      </TableToolbar>
    );
    const toolbar = screen.getByRole('toolbar', { name: 'Table actions' });
    expect(toolbar).toHaveAttribute('part', 'root');
    expect(toolbar).toHaveClass('tableToolbarRoot');
    expect(screen.getByRole('button', { name: 'Download' })).toBeInTheDocument();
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
      </TableToolbar>
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});
