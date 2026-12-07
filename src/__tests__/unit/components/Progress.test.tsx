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
import { Progress, ProgressSize } from '../../../components/Progress';

const arcOf = (root: HTMLElement) => root.querySelector<HTMLElement>('.progressIndicator');

describe('Progress', () => {
  it('renders a progressbar with the Figma defaults', () => {
    render(<Progress aria-label="Loading" value={25} />);
    const bar = screen.getByRole('progressbar', { name: 'Loading' });
    expect(bar).toHaveAttribute('data-size', ProgressSize.Medium);
    expect(bar).not.toHaveAttribute('data-inverse');
    expect(bar).toHaveAttribute('aria-valuenow', '25');
    expect(bar).toHaveAttribute('part', 'root');
    expect(screen.queryByText('25%')).not.toBeInTheDocument();
  });

  it.each(Object.values(ProgressSize))('reflects the %s size', (size) => {
    render(<Progress aria-label="Loading" size={size} value={10} />);
    expect(screen.getByRole('progressbar')).toHaveAttribute('data-size', size);
  });

  it('sets the arc length from the value, min and max', () => {
    render(<Progress aria-label="Loading" value={30} min={20} max={60} />);
    expect(arcOf(screen.getByRole('progressbar'))?.style.getPropertyValue('--progress-value')).toBe('25');
  });

  it('clamps a value outside the range', () => {
    render(<Progress aria-label="Loading" value={150} />);
    expect(arcOf(screen.getByRole('progressbar'))?.style.getPropertyValue('--progress-value')).toBe('100');
  });

  it('is indeterminate without a value', () => {
    render(<Progress aria-label="Loading" />);
    const bar = screen.getByRole('progressbar');
    expect(bar).toHaveAttribute('data-indeterminate');
    expect(bar).not.toHaveAttribute('aria-valuenow');
    expect(arcOf(bar)?.style.getPropertyValue('--progress-value')).toBe('');
  });

  it('is indeterminate when max does not exceed min', () => {
    render(<Progress aria-label="Loading" value={5} min={10} max={10} />);
    expect(arcOf(screen.getByRole('progressbar'))?.style.getPropertyValue('--progress-value')).toBe('');
  });

  it('shows the value text when showValue is set', () => {
    render(<Progress aria-label="Loading" value={40} showValue />);
    expect(screen.getByText('40%')).toBeInTheDocument();
  });

  it('hides the value text for the small size', () => {
    render(<Progress aria-label="Loading" value={40} size={ProgressSize.Small} showValue />);
    expect(screen.queryByText('40%')).not.toBeInTheDocument();
  });

  it('reflects the inverse variant', () => {
    render(<Progress aria-label="Loading" value={40} inverse />);
    expect(screen.getByRole('progressbar')).toHaveAttribute('data-inverse');
  });

  it('merges a string className with the component class', () => {
    render(<Progress aria-label="Loading" value={40} className="custom" />);
    const bar = screen.getByRole('progressbar');
    expect(bar).toHaveClass('progressRoot');
    expect(bar).toHaveClass('custom');
  });

  it('merges a className function with the component class', () => {
    render(<Progress aria-label="Loading" value={40} className={() => 'fromState'} />);
    const bar = screen.getByRole('progressbar');
    expect(bar).toHaveClass('progressRoot');
    expect(bar).toHaveClass('fromState');
  });

  it('forwards ref and style to the root', () => {
    const ref = createRef<HTMLDivElement>();
    render(<Progress ref={ref} aria-label="Loading" value={40} style={{ opacity: 0.5 }} />);
    expect(ref.current).toBe(screen.getByRole('progressbar'));
    expect(screen.getByRole('progressbar')).toHaveStyle({ opacity: '0.5' });
  });

  it('has no accessibility violations', async () => {
    const { container } = render(<Progress aria-label="Loading" value={40} showValue />);
    expect(await axe(container)).toHaveNoViolations();
  });
});
