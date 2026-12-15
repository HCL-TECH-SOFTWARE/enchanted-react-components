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
import { RadioGroup } from '@base-ui/react/radio-group';
import { describe, expect, it, vi } from 'vitest';
import { Radio, RadioDisablePadding, RadioInvalid } from '../../../components/Radio';
import { ShadowRootType, ThemeMode, ThemeProvider } from '../../../theme/ThemeProvider';
import { axe } from '../../axe';

describe('Radio', () => {
  it('renders a radio named by its label, unchecked by default', () => {
    render(
      <RadioGroup aria-label="Options">
        <Radio value="a" label="Option A" />
      </RadioGroup>,
    );
    expect(screen.getByRole('radio', { name: 'Option A' })).toHaveAttribute('aria-checked', 'false');
    expect(screen.getByRole('radiogroup', { name: 'Options' })).toBeInTheDocument();
  });

  it('applies the Figma defaults: label shown, helper text hidden, valid, with padding', () => {
    render(
      <RadioGroup>
        <Radio value="a" label="Option A" helperText="Hint" />
      </RadioGroup>,
    );
    const radio = screen.getByRole('radio', { name: 'Option A' });
    expect(screen.queryByText('Hint')).not.toBeInTheDocument();
    expect(radio).not.toHaveAttribute('aria-invalid');
    expect(radio).not.toHaveAttribute('aria-describedby');
    const root = radio.closest('label');
    expect(root).not.toHaveAttribute('data-invalid');
    expect(root).not.toHaveAttribute('data-disable-padding');
  });

  it('hides the label when showLabel is false', () => {
    render(
      <RadioGroup>
        <Radio value="a" label="Option A" showLabel={false} aria-label="Hidden name" />
      </RadioGroup>,
    );
    expect(screen.queryByText('Option A')).not.toBeInTheDocument();
    expect(screen.getByRole('radio', { name: 'Hidden name' })).toBeInTheDocument();
  });

  it('shows helper text and exposes it as the description', () => {
    render(
      <RadioGroup>
        <Radio value="a" label="Option A" helperText="Hint" showHelperText />
      </RadioGroup>,
    );
    expect(screen.getByRole('radio', { name: 'Option A' })).toHaveAccessibleDescription('Hint');
  });

  it('marks the radio invalid', () => {
    render(
      <RadioGroup>
        <Radio value="a" label="Option A" invalid={RadioInvalid.True} />
      </RadioGroup>,
    );
    const radio = screen.getByRole('radio', { name: 'Option A' });
    expect(radio).toHaveAttribute('aria-invalid', 'true');
    expect(radio.closest('label')).toHaveAttribute('data-invalid');
  });

  it('removes the vertical padding when disablePadding is true', () => {
    render(
      <RadioGroup>
        <Radio value="a" label="Option A" disablePadding={RadioDisablePadding.True} />
      </RadioGroup>,
    );
    expect(screen.getByRole('radio').closest('label')).toHaveAttribute('data-disable-padding');
  });

  it('disables the radio and ignores clicks', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(
      <RadioGroup onValueChange={onValueChange}>
        <Radio value="a" label="Option A" disabled />
      </RadioGroup>,
    );
    const radio = screen.getByRole('radio', { name: 'Option A' });
    expect(radio).toHaveAttribute('aria-disabled', 'true');
    expect(radio.closest('label')).toHaveAttribute('data-disabled');
    await user.click(radio);
    expect(onValueChange).not.toHaveBeenCalled();
    expect(radio).toHaveAttribute('aria-checked', 'false');
  });

  it('forwards ref, className and data attributes to the radio control', () => {
    const ref = createRef<HTMLSpanElement>();
    render(
      <RadioGroup>
        <Radio ref={ref} className="custom" data-testid="control" value="a" label="Option A" />
      </RadioGroup>,
    );
    const radio = screen.getByRole('radio', { name: 'Option A' });
    expect(ref.current).toBe(radio);
    expect(radio).toHaveClass('radioControl', 'custom');
    expect(screen.getByTestId('control')).toBe(radio);
  });

  it('exposes the root part for ::part(root)', () => {
    render(
      <RadioGroup>
        <Radio value="a" label="Option A" />
      </RadioGroup>,
    );
    expect(screen.getByRole('radio').closest('label')).toHaveAttribute('part', 'root');
  });

  it('applies style to the root, not to the radio control', () => {
    render(
      <RadioGroup>
        <Radio value="a" label="Option A" style={{ width: '123px' }} />
      </RadioGroup>,
    );
    expect(screen.getByRole('radio').closest('[part="root"]')).toHaveStyle({ width: '123px' });
    expect(screen.getByRole('radio')).not.toHaveStyle({ width: '123px' });
  });

  it('works without a ThemeProvider and inside one without a shadow root', () => {
    const { unmount } = render(
      <RadioGroup>
        <Radio value="a" label="Option A" />
      </RadioGroup>,
    );
    expect(screen.getByRole('radio', { name: 'Option A' })).toBeInTheDocument();
    unmount();
    render(
      <ThemeProvider mode={ThemeMode.Light} shadowRootType={ShadowRootType.None}>
        <RadioGroup>
          <Radio value="a" label="Option A" />
        </RadioGroup>
      </ThemeProvider>,
    );
    expect(screen.getByRole('radio', { name: 'Option A' })).toBeInTheDocument();
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <RadioGroup aria-label="Options" defaultValue="a">
        <Radio value="a" label="Option A" helperText="Hint" showHelperText />
        <Radio value="b" label="Option B" invalid={RadioInvalid.True} />
        <Radio value="c" label="Option C" disabled />
      </RadioGroup>,
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});
