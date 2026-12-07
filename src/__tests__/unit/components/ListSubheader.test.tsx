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
import { ListSubheader, ListSubheaderSize } from '../../../components/ListSubheader';

describe('ListSubheader', () => {
  it('renders its label in a div with the medium size by default', () => {
    render(<ListSubheader>Recent</ListSubheader>);
    const root = screen.getByText('Recent');
    expect(root.tagName).toBe('DIV');
    expect(root).toHaveAttribute('data-size', ListSubheaderSize.Medium);
    expect(root).toHaveClass('listSubheaderRoot');
  });

  it('exposes the root as the `root` part for ::part styling', () => {
    render(<ListSubheader>Recent</ListSubheader>);
    expect(screen.getByText('Recent')).toHaveAttribute('part', 'root');
  });

  it.each(Object.values(ListSubheaderSize))('reflects the %s size', (size) => {
    render(<ListSubheader size={size}>Recent</ListSubheader>);
    expect(screen.getByText('Recent')).toHaveAttribute('data-size', size);
  });

  it('renders another element through the `render` prop', () => {
    render(<ListSubheader render={<h3 />}>Recent</ListSubheader>);
    expect(screen.getByRole('heading', { level: 3, name: 'Recent' })).toHaveAttribute('data-size', 'medium');
  });

  it('merges a custom className and passes style and other props through', () => {
    render(
      <ListSubheader className="custom" style={{ color: 'red' }} id="group-label">
        Recent
      </ListSubheader>,
    );
    const root = screen.getByText('Recent');
    expect(root).toHaveClass('listSubheaderRoot', 'custom');
    expect(root).toHaveStyle({ color: 'rgb(255, 0, 0)' });
    expect(root).toHaveAttribute('id', 'group-label');
  });

  it('forwards the ref to the element', () => {
    const ref = createRef<HTMLDivElement>();
    render(<ListSubheader ref={ref}>Recent</ListSubheader>);
    expect(ref.current).toBe(screen.getByText('Recent'));
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <div role="group" aria-labelledby="g">
        <ListSubheader id="g">Recent</ListSubheader>
      </div>,
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});
