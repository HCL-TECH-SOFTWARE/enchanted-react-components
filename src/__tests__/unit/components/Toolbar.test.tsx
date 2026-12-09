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
import { describe, expect, it } from 'vitest';
import { axe } from '../../axe';
import { Button } from '../../../components/Button';
import {
  Toolbar,
  ToolbarButton,
  ToolbarGroup,
  ToolbarSeparator,
  ToolbarSize,
} from '../../../components/Toolbar';

const renderToolbar = (props: Partial<React.ComponentProps<typeof Toolbar>> = {}) =>
  render(
    <Toolbar aria-label="Formatting" {...props}>
      <ToolbarGroup aria-label="Group">
        <ToolbarButton render={<Button aria-label="Bold" />} />
        <ToolbarButton render={<Button aria-label="Italic" />} />
      </ToolbarGroup>
      <ToolbarSeparator />
      <ToolbarButton render={<Button>Action</Button>} />
    </Toolbar>,
  );

describe('Toolbar', () => {
  it('renders a horizontal toolbar with an accessible name and the medium size', () => {
    renderToolbar();
    const toolbar = screen.getByRole('toolbar', { name: 'Formatting' });
    expect(toolbar).toHaveAttribute('aria-orientation', 'horizontal');
    expect(toolbar).toHaveAttribute('data-size', ToolbarSize.Medium);
    expect(toolbar).toHaveClass('toolbarRoot');
    expect(toolbar).toHaveAttribute('part', 'root');
  });

  it.each(Object.values(ToolbarSize))('reflects the %s size', (size) => {
    renderToolbar({ size });
    expect(screen.getByRole('toolbar')).toHaveAttribute('data-size', size);
  });

  it('renders a vertical separator between groups', () => {
    renderToolbar();
    const separator = screen.getByRole('separator');
    expect(separator).toHaveAttribute('aria-orientation', 'vertical');
    expect(separator).toHaveClass('toolbarSeparator');
  });

  it('is one tab stop and moves between items with the arrow keys', async () => {
    const user = userEvent.setup();
    renderToolbar();
    await user.tab();
    expect(screen.getByRole('button', { name: 'Bold' })).toHaveFocus();
    await user.keyboard('{ArrowRight}');
    expect(screen.getByRole('button', { name: 'Italic' })).toHaveFocus();
    await user.keyboard('{ArrowRight}');
    expect(screen.getByRole('button', { name: 'Action' })).toHaveFocus();
    await user.keyboard('{ArrowRight}');
    expect(screen.getByRole('button', { name: 'Bold' })).toHaveFocus();
  });

  it('keeps a disabled item focusable', async () => {
    const user = userEvent.setup();
    render(
      <Toolbar aria-label="Formatting">
        <ToolbarButton disabled render={<Button>Off</Button>} />
      </Toolbar>,
    );
    await user.tab();
    expect(screen.getByRole('button', { name: 'Off' })).toHaveFocus();
  });

  it('forwards ref, className and data attributes to the root', () => {
    const ref = createRef<HTMLDivElement>();
    renderToolbar({ ref, className: 'custom', 'data-testid': 'bar' } as never);
    expect(ref.current).toBe(screen.getByTestId('bar'));
    expect(screen.getByTestId('bar')).toHaveClass('toolbarRoot', 'custom');
  });

  it('accepts a className function', () => {
    renderToolbar({ className: () => 'fromState' });
    expect(screen.getByRole('toolbar')).toHaveClass('toolbarRoot', 'fromState');
  });

  it('accepts a className on the separator, as a string or a function', () => {
    render(
      <Toolbar aria-label="Formatting">
        <ToolbarSeparator className="one" />
        <ToolbarSeparator className={() => 'two'} />
      </Toolbar>,
    );
    const [first, second] = screen.getAllByRole('separator');
    expect(first).toHaveClass('toolbarSeparator', 'one');
    expect(second).toHaveClass('toolbarSeparator', 'two');
  });

  it('has no accessibility violations', async () => {
    const { container } = renderToolbar();
    expect(await axe(container)).toHaveNoViolations();
  });
});
