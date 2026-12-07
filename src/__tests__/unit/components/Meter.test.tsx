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
import { Meter, MeterStatus } from '../../../components/Meter';

describe('Meter', () => {
  it('renders a meter named by its label, with the value exposed to assistive technology', () => {
    render(<Meter label="Storage" value={40} valueLabel="40 of 100 GB" />);
    const meter = screen.getByRole('meter', { name: 'Storage' });
    expect(meter).toHaveAttribute('aria-valuenow', '40');
    expect(meter).toHaveAttribute('aria-valuemin', '0');
    expect(meter).toHaveAttribute('aria-valuemax', '100');
    expect(screen.getByText('40 of 100 GB')).toBeInTheDocument();
  });

  it('applies the Figma defaults', () => {
    render(<Meter label="Storage" value={40} />);
    const meter = screen.getByRole('meter');
    expect(meter).toHaveAttribute('data-status', MeterStatus.Default);
    expect(meter.querySelector('.meterIndicator')).toBeInTheDocument();
    expect(meter.querySelector('.meterHelperText')).not.toBeInTheDocument();
    expect(meter.querySelector('.meterIcon')).not.toBeInTheDocument();
  });

  it('exposes the root as the `root` part for ::part styling', () => {
    render(<Meter label="Storage" value={40} />);
    expect(screen.getByRole('meter')).toHaveAttribute('part', 'root');
  });

  it.each(Object.values(MeterStatus))('reflects the %s status', (status) => {
    render(<Meter label="Storage" value={40} status={status} />);
    expect(screen.getByRole('meter')).toHaveAttribute('data-status', status);
  });

  it.each([
    [MeterStatus.Critical, true],
    [MeterStatus.Warning, true],
    [MeterStatus.Default, false],
    [MeterStatus.Success, false],
    [MeterStatus.NoValue, false],
  ])('for status %s shows the icon: %s', (status, hasIcon) => {
    render(<Meter label="Storage" value={40} status={status} />);
    const icon = screen.getByRole('meter').querySelector('.meterIcon');
    if (hasIcon) {
      expect(icon).toBeInTheDocument();
      expect(icon).toHaveAttribute('aria-hidden', 'true');
    } else {
      expect(icon).not.toBeInTheDocument();
    }
  });

  it('sizes the indicator to the share of the range', () => {
    render(<Meter label="Storage" value={25} min={0} max={50} />);
    expect(screen.getByRole('meter').querySelector('.meterIndicator')).toHaveStyle({ width: '50%' });
  });

  it('shows the Base UI formatted value when no `valueLabel` is given', () => {
    render(<Meter label="Storage" value={40} />);
    expect(screen.getByRole('meter').querySelector('.meterValue')).toHaveTextContent('40');
  });

  it('hides the label when `showLabel` is false and keeps the accessible name from `aria-label`', () => {
    render(<Meter label="Storage" showLabel={false} aria-label="Disk" value={40} />);
    expect(screen.queryByText('Storage')).not.toBeInTheDocument();
    expect(screen.getByRole('meter', { name: 'Disk' })).toBeInTheDocument();
  });

  it('hides the value when `showValue` is false', () => {
    render(<Meter label="Storage" value={40} valueLabel="40 of 100 GB" showValue={false} />);
    expect(screen.queryByText('40 of 100 GB')).not.toBeInTheDocument();
  });

  it('shows the helper text only when `showHelperText` is true and text is set', () => {
    const { rerender } = render(<Meter label="Storage" value={40} helperText="Renews monthly" />);
    expect(screen.queryByText('Renews monthly')).not.toBeInTheDocument();
    rerender(<Meter label="Storage" value={40} helperText="Renews monthly" showHelperText />);
    expect(screen.getByText('Renews monthly')).toBeInTheDocument();
    rerender(<Meter label="Storage" value={40} showHelperText />);
    expect(screen.getByRole('meter').querySelector('.meterHelperText')).not.toBeInTheDocument();
  });

  it('draws only the empty rail when `showTrack` is false', () => {
    render(<Meter label="Storage" value={40} showTrack={false} />);
    const meter = screen.getByRole('meter');
    expect(meter.querySelector('.meterRail')).toBeInTheDocument();
    expect(meter.querySelector('.meterIndicator')).not.toBeInTheDocument();
  });

  it('renders no text block when both value and helper text are hidden', () => {
    render(<Meter label="Storage" value={40} showValue={false} />);
    expect(screen.getByRole('meter').querySelector('.meterText')).not.toBeInTheDocument();
  });

  it('passes `aria-valuetext` through for the noValue status', () => {
    render(<Meter label="Storage" value={0} status={MeterStatus.NoValue} aria-valuetext="Not available" />);
    expect(screen.getByRole('meter')).toHaveAttribute('aria-valuetext', 'Not available');
  });

  it('forwards ref, className, style and other div props', () => {
    const ref = createRef<HTMLDivElement>();
    render(<Meter ref={ref} label="Storage" value={40} className="custom" style={{ width: '120px' }} title="Disk" />);
    expect(ref.current).toHaveClass('meterRoot', 'custom');
    expect(ref.current).toHaveStyle({ width: '120px' });
    expect(ref.current).toHaveAttribute('title', 'Disk');
  });

  it.each(Object.values(MeterStatus))('has no accessibility violations for the %s status', async (status) => {
    const { container } = render(
      <Meter label="Storage" value={40} valueLabel="40 of 100 GB" helperText="Renews monthly" showHelperText status={status} />
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});
