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
import { describe, expect, it, vi } from 'vitest';
import { axe } from '../../axe';
import { Fab, FabVariant } from '../../../components/Fab';

describe('Fab', () => {
  it('renders an icon-only contained button with the Figma defaults', () => {
    const { container } = render(<Fab aria-label="Add" />);
    const button = screen.getByRole('button', { name: 'Add' });
    expect(button).toHaveAttribute('data-variant', FabVariant.Contained);
    expect(button).not.toHaveAttribute('data-extended');
    expect(button).toHaveAttribute('part', 'root');
    // The default icon is the AI sparkle, drawn inside the icon slot.
    expect(container.querySelector('.fabIcon svg')).toBeInTheDocument();
    expect(container.querySelector('.fabLabel')).toBeNull();
  });

  it.each(Object.values(FabVariant))('reflects the %s variant', (variant) => {
    render(<Fab variant={variant} aria-label="Add" />);
    expect(screen.getByRole('button')).toHaveAttribute('data-variant', variant);
  });

  it('shows a custom icon instead of the default', () => {
    const { container } = render(<Fab aria-label="Add" icon={<span data-testid="custom" />} />);
    expect(screen.getByTestId('custom')).toBeInTheDocument();
    expect(container.querySelector('.fabIcon svg')).toBeNull();
  });

  it('shows the label only when extended', () => {
    const { rerender } = render(<Fab extended label="Compose" />);
    const button = screen.getByRole('button', { name: 'Compose' });
    expect(button).toHaveAttribute('data-extended', 'true');
    expect(screen.getByText('Compose')).toBeInTheDocument();

    rerender(<Fab label="Compose" aria-label="Compose" />);
    expect(screen.queryByText('Compose')).not.toBeInTheDocument();
    expect(screen.getByRole('button')).not.toHaveAttribute('data-extended');
  });

  it('shows no label when extended without one', () => {
    const { container } = render(<Fab extended aria-label="Add" />);
    expect(container.querySelector('.fabLabel')).toBeNull();
  });

  it('calls onClick', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(<Fab aria-label="Add" onClick={onClick} />);
    await user.click(screen.getByRole('button', { name: 'Add' }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('does not fire when disabled', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(<Fab aria-label="Add" disabled onClick={onClick} />);
    const button = screen.getByRole('button', { name: 'Add' });
    expect(button).toHaveAttribute('data-disabled');
    await user.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });

  it('can be reached and pressed with the keyboard', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(<Fab aria-label="Add" onClick={onClick} />);
    await user.tab();
    expect(screen.getByRole('button', { name: 'Add' })).toHaveFocus();
    await user.keyboard('{Enter}');
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('merges a string or function className and forwards style and ref', () => {
    const ref = createRef<HTMLButtonElement>();
    const { rerender } = render(<Fab aria-label="Add" className="custom" style={{ opacity: 0.5 }} ref={ref} />);
    const button = screen.getByRole('button');
    expect(button).toHaveClass('fabRoot', 'custom');
    expect(button).toHaveStyle({ opacity: '0.5' });
    expect(ref.current).toBe(button);

    rerender(<Fab aria-label="Add" className={() => 'dynamic'} />);
    expect(screen.getByRole('button')).toHaveClass('fabRoot', 'dynamic');
  });

  it('works without a ThemeProvider', () => {
    render(<Fab aria-label="Add" />);
    expect(screen.getByRole('button', { name: 'Add' })).toBeInTheDocument();
  });

  it('has no accessibility violations in its main states', async () => {
    const { container } = render(
      <>
        <Fab aria-label="Contained" />
        <Fab variant={FabVariant.Outlined} aria-label="Outlined" />
        <Fab variant={FabVariant.Ai} extended label="Ask AI" />
        <Fab aria-label="Disabled" disabled />
      </>,
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});
