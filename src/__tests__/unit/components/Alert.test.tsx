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
import { Alert, AlertType, AlertVariant } from '../../../components/Alert';

describe('Alert', () => {
  it('renders its message with the Figma defaults', () => {
    render(<Alert data-testid="alert">Saved.</Alert>);
    const alert = screen.getByTestId('alert');
    expect(alert.tagName).toBe('DIV');
    expect(alert).toHaveAttribute('data-type', AlertType.Warning);
    expect(alert).toHaveAttribute('data-variant', AlertVariant.Contained);
    expect(screen.getByText('Saved.')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Close' })).toBeInTheDocument();
  });

  it('exposes the root as the `root` part for ::part styling', () => {
    render(<Alert data-testid="alert">Saved.</Alert>);
    expect(screen.getByTestId('alert')).toHaveAttribute('part', 'root');
  });

  it.each(Object.values(AlertType))('reflects the %s type', (type) => {
    render(
      <Alert data-testid="alert" type={type}>
        Saved.
      </Alert>,
    );
    const alert = screen.getByTestId('alert');
    expect(alert).toHaveAttribute('data-type', type);
    expect(alert.querySelector('.alertIcon svg')).toBeInTheDocument();
  });

  it.each(Object.values(AlertVariant))('reflects the %s variant', (variant) => {
    render(
      <Alert data-testid="alert" variant={variant}>
        Saved.
      </Alert>,
    );
    expect(screen.getByTestId('alert')).toHaveAttribute('data-variant', variant);
  });

  it('hides the status icon from assistive technology', () => {
    render(<Alert data-testid="alert">Saved.</Alert>);
    expect(screen.getByTestId('alert').querySelector('.alertIcon')).toHaveAttribute('aria-hidden', 'true');
  });

  it('uses the status role, and the alert role for errors', () => {
    const { rerender } = render(<Alert data-testid="alert">Saved.</Alert>);
    expect(screen.getByTestId('alert')).toHaveAttribute('role', 'status');
    rerender(
      <Alert data-testid="alert" type={AlertType.Error}>
        Failed.
      </Alert>,
    );
    expect(screen.getByTestId('alert')).toHaveAttribute('role', 'alert');
  });

  it('lets a custom role override the default', () => {
    render(
      <Alert data-testid="alert" type={AlertType.Warning} role="alert">
        Careful.
      </Alert>,
    );
    expect(screen.getByTestId('alert')).toHaveAttribute('role', 'alert');
  });

  it('shows the title only while showTitle is on', () => {
    const { rerender } = render(<Alert title="Heads up">Saved.</Alert>);
    expect(screen.queryByText('Heads up')).not.toBeInTheDocument();
    rerender(
      <Alert showTitle title="Heads up">
        Saved.
      </Alert>,
    );
    expect(screen.getByText('Heads up')).toBeInTheDocument();
  });

  it('shows no title element when showTitle is on without a title', () => {
    render(<Alert showTitle>Saved.</Alert>);
    expect(document.querySelector('.alertTitle')).not.toBeInTheDocument();
  });

  it('hides the message while showMessage is off', () => {
    render(<Alert showMessage={false}>Saved.</Alert>);
    expect(screen.queryByText('Saved.')).not.toBeInTheDocument();
  });

  it('hides the close button while showClose is off', () => {
    render(<Alert showClose={false}>Saved.</Alert>);
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it('calls onClose when the close button is clicked', async () => {
    const onClose = vi.fn();
    render(<Alert onClose={onClose}>Saved.</Alert>);
    await userEvent.click(screen.getByRole('button', { name: 'Close' }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('uses closeLabel as the accessible name of the close button', () => {
    render(<Alert closeLabel="Schließen">Saved.</Alert>);
    expect(screen.getByRole('button', { name: 'Schließen' })).toBeInTheDocument();
  });

  it('merges a custom className and forwards ref and other attributes', () => {
    const ref = createRef<HTMLDivElement>();
    render(
      <Alert ref={ref} className="custom" data-testid="alert" id="a1">
        Saved.
      </Alert>,
    );
    const alert = screen.getByTestId('alert');
    expect(ref.current).toBe(alert);
    expect(alert).toHaveClass('alertRoot', 'custom');
    expect(alert).toHaveAttribute('id', 'a1');
  });

  it.each(Object.values(AlertVariant))('has no accessibility violations (%s)', async (variant) => {
    const { container } = render(
      <Alert type={AlertType.Success} variant={variant} showTitle title="Done">
        Changes saved.
      </Alert>,
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});
