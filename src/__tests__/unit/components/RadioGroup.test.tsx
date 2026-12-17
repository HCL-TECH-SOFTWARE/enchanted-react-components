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
import { Radio } from '../../../components/Radio';
import { RadioGroup, RadioGroupInvalid, RadioGroupOrientation } from '../../../components/RadioGroup';
import { axe } from '../../axe';

describe('RadioGroup', () => {
  it('renders a radiogroup with its radios, none checked by default', () => {
    render(
      <RadioGroup aria-label="Options">
        <Radio value="a" label="Option A" />
        <Radio value="b" label="Option B" />
      </RadioGroup>,
    );
    expect(screen.getByRole('radiogroup', { name: 'Options' })).toBeInTheDocument();
    expect(screen.getAllByRole('radio')).toHaveLength(2);
    screen.getAllByRole('radio').forEach((radio) => expect(radio).toHaveAttribute('aria-checked', 'false'));
  });

  it('checks the clicked radio and unchecks the others (uncontrolled)', async () => {
    const user = userEvent.setup();
    render(
      <RadioGroup defaultValue="a">
        <Radio value="a" label="Option A" />
        <Radio value="b" label="Option B" />
      </RadioGroup>,
    );
    expect(screen.getByRole('radio', { name: 'Option A' })).toHaveAttribute('aria-checked', 'true');
    await user.click(screen.getByText('Option B'));
    expect(screen.getByRole('radio', { name: 'Option B' })).toHaveAttribute('aria-checked', 'true');
    expect(screen.getByRole('radio', { name: 'Option A' })).toHaveAttribute('aria-checked', 'false');
  });

  it('reports the change but keeps its state until the parent updates (controlled)', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(
      <RadioGroup value="a" onValueChange={onValueChange}>
        <Radio value="a" label="Option A" />
        <Radio value="b" label="Option B" />
      </RadioGroup>,
    );
    await user.click(screen.getByRole('radio', { name: 'Option B' }));
    expect(onValueChange).toHaveBeenCalledTimes(1);
    expect(onValueChange.mock.calls[0]?.[0]).toBe('b');
    expect(screen.getByRole('radio', { name: 'Option A' })).toHaveAttribute('aria-checked', 'true');
  });

  it('moves the selection with the arrow keys', async () => {
    const user = userEvent.setup();
    render(
      <RadioGroup defaultValue="a">
        <Radio value="a" label="Option A" />
        <Radio value="b" label="Option B" />
      </RadioGroup>,
    );
    await user.tab();
    expect(screen.getByRole('radio', { name: 'Option A' })).toHaveFocus();
    await user.keyboard('{ArrowDown}');
    expect(screen.getByRole('radio', { name: 'Option B' })).toHaveFocus();
    expect(screen.getByRole('radio', { name: 'Option B' })).toHaveAttribute('aria-checked', 'true');
  });

  it('names the group by its label', () => {
    render(
      <RadioGroup label="Plan">
        <Radio value="a" label="Option A" />
      </RadioGroup>,
    );
    expect(screen.getByRole('radiogroup', { name: 'Plan' })).toBeInTheDocument();
  });

  it('hides the label when showLabel is false', () => {
    render(
      <RadioGroup label="Plan" showLabel={false} aria-label="Hidden name">
        <Radio value="a" label="Option A" />
      </RadioGroup>,
    );
    expect(screen.queryByText('Plan')).not.toBeInTheDocument();
    expect(screen.getByRole('radiogroup', { name: 'Hidden name' })).toBeInTheDocument();
  });

  it('applies the Figma defaults: vertical, valid, helper text and error message hidden', () => {
    const { container } = render(
      <RadioGroup label="Plan" helperText="Hint" errorMessage="Required">
        <Radio value="a" label="Option A" />
      </RadioGroup>,
    );
    const root = container.firstElementChild;
    expect(root).toHaveAttribute('data-orientation', RadioGroupOrientation.Vertical);
    expect(root).toHaveAttribute('part', 'root');
    expect(root).not.toHaveAttribute('data-invalid');
    expect(screen.queryByText('Hint')).not.toBeInTheDocument();
    expect(screen.queryByText('Required')).not.toBeInTheDocument();
  });

  it('lays the radios out horizontally', () => {
    const { container } = render(
      <RadioGroup label="Plan" orientation={RadioGroupOrientation.Horizontal}>
        <Radio value="a" label="Option A" />
      </RadioGroup>,
    );
    expect(container.firstElementChild).toHaveAttribute('data-orientation', 'horizontal');
    expect(container.querySelector('.radioGroupItems')).toHaveAttribute('data-orientation', 'horizontal');
  });

  it('shows the helper text as the description of the group', () => {
    render(
      <RadioGroup label="Plan" helperText="Hint" showHelperText>
        <Radio value="a" label="Option A" />
      </RadioGroup>,
    );
    expect(screen.getByText('Hint')).toBeInTheDocument();
    expect(screen.getByRole('radiogroup')).toHaveAccessibleDescription('Hint');
  });

  it('shows the error message and icon, and invalidates the radios, when invalid', () => {
    const { container } = render(
      <RadioGroup label="Plan" invalid={RadioGroupInvalid.True} errorMessage="Required">
        <Radio value="a" label="Option A" />
      </RadioGroup>,
    );
    expect(container.firstElementChild).toHaveAttribute('data-invalid');
    expect(screen.getByText('Required')).toBeInTheDocument();
    expect(container.querySelector('.radioGroupErrorIcon svg')).toBeInTheDocument();
    expect(screen.getByRole('radio', { name: 'Option A' })).toHaveAttribute('data-invalid');
  });

  it('hides the error message when showErrorMessage is false', () => {
    render(
      <RadioGroup label="Plan" invalid errorMessage="Required" showErrorMessage={false}>
        <Radio value="a" label="Option A" />
      </RadioGroup>,
    );
    expect(screen.queryByText('Required')).not.toBeInTheDocument();
  });

  it('disables every radio when the group is disabled', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(
      <RadioGroup disabled onValueChange={onValueChange}>
        <Radio value="a" label="Option A" />
      </RadioGroup>,
    );
    await user.click(screen.getByRole('radio', { name: 'Option A' }));
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it('submits the selected value with a form', () => {
    const { container } = render(
      <form>
        <RadioGroup name="plan" defaultValue="b">
          <Radio value="a" label="Option A" />
          <Radio value="b" label="Option B" />
        </RadioGroup>
      </form>,
    );
    expect(new FormData(container.querySelector('form') as HTMLFormElement).get('plan')).toBe('b');
  });

  it('forwards ref, className and data attributes to the group', () => {
    const ref = createRef<HTMLDivElement>();
    render(
      <RadioGroup ref={ref} className="custom" data-testid="group" aria-label="Options">
        <Radio value="a" label="Option A" />
      </RadioGroup>,
    );
    const group = screen.getByRole('radiogroup');
    expect(ref.current).toBe(group);
    expect(group).toHaveClass('custom');
    expect(screen.getByTestId('group')).toBe(group);
  });

  it('applies style to the root, not to the group element', () => {
    render(
      <RadioGroup aria-label="Options" style={{ width: '123px' }}>
        <Radio value="a" label="Option A" />
      </RadioGroup>,
    );
    expect(screen.getByRole('radiogroup').closest('[part="root"]')).toHaveStyle({ width: '123px' });
    expect(screen.getByRole('radiogroup')).not.toHaveStyle({ width: '123px' });
  });

  it('has no accessibility violations in its default, invalid and disabled states', async () => {
    const { container } = render(
      <>
        <RadioGroup label="Plan" defaultValue="a" helperText="Hint" showHelperText>
          <Radio value="a" label="Option A" />
          <Radio value="b" label="Option B" />
        </RadioGroup>
        <RadioGroup label="Size" invalid errorMessage="Required">
          <Radio value="s" label="Small" />
        </RadioGroup>
        <RadioGroup label="Color" disabled>
          <Radio value="r" label="Red" />
        </RadioGroup>
      </>,
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});
