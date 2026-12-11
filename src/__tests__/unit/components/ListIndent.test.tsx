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
import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { axe } from '../../axe';
import { ListIndent, ListIndentLevel } from '../../../components/ListIndent';

const getRoot = (container: HTMLElement) => container.firstElementChild as HTMLElement;

describe('ListIndent', () => {
  it('renders level 1 with no columns and no lines by default', () => {
    const { container } = render(<ListIndent />);
    const root = getRoot(container);
    expect(root.tagName).toBe('DIV');
    expect(root).toHaveAttribute('data-level', ListIndentLevel.One);
    expect(root).toHaveClass('listIndentRoot');
    expect(root.querySelectorAll('.listIndentColumn')).toHaveLength(0);
    expect(root.querySelectorAll('.listIndentLine')).toHaveLength(0);
  });

  it.each(Object.values(ListIndentLevel))('level %s renders one column per ancestor', (level) => {
    const { container } = render(<ListIndent level={level} />);
    const root = getRoot(container);
    expect(root).toHaveAttribute('data-level', level);
    expect(root.querySelectorAll('.listIndentColumn')).toHaveLength(Number(level) - 1);
  });

  it('draws a line in every column when showLevelLines is on', () => {
    const { container } = render(<ListIndent level={ListIndentLevel.Four} showLevelLines />);
    const root = getRoot(container);
    expect(root.querySelectorAll('.listIndentLine')).toHaveLength(3);
  });

  it('draws no lines when showLevelLines is off', () => {
    const { container } = render(<ListIndent level={ListIndentLevel.Three} showLevelLines={false} />);
    expect(getRoot(container).querySelectorAll('.listIndentLine')).toHaveLength(0);
  });

  it('draws no lines at level 1 even when showLevelLines is on', () => {
    const { container } = render(<ListIndent showLevelLines />);
    expect(getRoot(container).querySelectorAll('.listIndentLine')).toHaveLength(0);
  });

  it('is hidden from assistive technology and exposes the root part', () => {
    const { container } = render(<ListIndent level={ListIndentLevel.Two} />);
    const root = getRoot(container);
    expect(root).toHaveAttribute('aria-hidden', 'true');
    expect(root).toHaveAttribute('part', 'root');
  });

  it('renders another element through the `render` prop', () => {
    const { container } = render(<ListIndent render={<span />} level={ListIndentLevel.Two} />);
    expect(getRoot(container).tagName).toBe('SPAN');
  });

  it('merges a custom className and passes other props through', () => {
    const { container } = render(<ListIndent className="custom" id="indent" data-testid="x" />);
    const root = getRoot(container);
    expect(root).toHaveClass('listIndentRoot', 'custom');
    expect(root).toHaveAttribute('id', 'indent');
    expect(root).toHaveAttribute('data-testid', 'x');
  });

  it('forwards the ref to the element', () => {
    const ref = createRef<HTMLDivElement>();
    const { container } = render(<ListIndent ref={ref} />);
    expect(ref.current).toBe(getRoot(container));
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <ul>
        <li>
          <ListIndent level={ListIndentLevel.Three} showLevelLines />
          Nested row
        </li>
      </ul>,
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});
