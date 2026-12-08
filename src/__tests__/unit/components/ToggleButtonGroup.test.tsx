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

import { useState } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { ToggleButton } from '../../../components/ToggleButton';
import { ToggleButtonGroup } from '../../../components/ToggleButtonGroup';
import { axe } from '../../axe';

const Alignment = (props: Partial<React.ComponentProps<typeof ToggleButtonGroup>>) => (
  <ToggleButtonGroup aria-label="Text alignment" {...props}>
    <ToggleButton value="left">Left</ToggleButton>
    <ToggleButton value="center">Center</ToggleButton>
    <ToggleButton value="right">Right</ToggleButton>
  </ToggleButtonGroup>
);

describe('ToggleButtonGroup', () => {
  it('renders a named group of buttons with no button pressed', () => {
    render(<Alignment />);
    const group = screen.getByRole('group', { name: 'Text alignment' });
    expect(group).toHaveAttribute('part', 'root');
    expect(group).toHaveAttribute('data-orientation', 'horizontal');
    expect(screen.getAllByRole('button')).toHaveLength(3);
    screen.getAllByRole('button').forEach((button) => expect(button).toHaveAttribute('aria-pressed', 'false'));
  });

  it('presses one button at a time by default', async () => {
    const user = userEvent.setup();
    render(<Alignment />);
    await user.click(screen.getByRole('button', { name: 'Left' }));
    await user.click(screen.getByRole('button', { name: 'Center' }));
    expect(screen.getByRole('button', { name: 'Left' })).toHaveAttribute('aria-pressed', 'false');
    expect(screen.getByRole('button', { name: 'Center' })).toHaveAttribute('aria-pressed', 'true');
  });

  it('presses several buttons with multiple', async () => {
    const user = userEvent.setup();
    render(<Alignment multiple />);
    await user.click(screen.getByRole('button', { name: 'Left' }));
    await user.click(screen.getByRole('button', { name: 'Center' }));
    expect(screen.getByRole('button', { name: 'Left' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('button', { name: 'Center' })).toHaveAttribute('aria-pressed', 'true');
  });

  it('starts with defaultValue and reports the pressed values as an array', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<Alignment defaultValue={['left']} onValueChange={onValueChange} />);
    expect(screen.getByRole('button', { name: 'Left' })).toHaveAttribute('aria-pressed', 'true');
    await user.click(screen.getByRole('button', { name: 'Right' }));
    expect(onValueChange).toHaveBeenLastCalledWith(['right'], expect.anything());
  });

  it('follows the value prop when controlled', async () => {
    const user = userEvent.setup();
    const Controlled = () => {
      const [value, setValue] = useState<string[]>(['left']);
      return (
        <>
          <Alignment value={value} onValueChange={setValue} />
          <button onClick={() => setValue(['right'])}>Reset</button>
        </>
      );
    };
    render(<Controlled />);
    await user.click(screen.getByRole('button', { name: 'Reset' }));
    expect(screen.getByRole('button', { name: 'Right' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('button', { name: 'Left' })).toHaveAttribute('aria-pressed', 'false');
  });

  it('moves focus between the buttons with the arrow keys and wraps around', async () => {
    const user = userEvent.setup();
    render(<Alignment />);
    await user.tab();
    expect(screen.getByRole('button', { name: 'Left' })).toHaveFocus();
    await user.keyboard('{ArrowRight}');
    expect(screen.getByRole('button', { name: 'Center' })).toHaveFocus();
    await user.keyboard('{ArrowRight}{ArrowRight}');
    expect(screen.getByRole('button', { name: 'Left' })).toHaveFocus();
  });

  it('does not wrap focus when loopFocus is off', async () => {
    const user = userEvent.setup();
    render(<Alignment loopFocus={false} />);
    await user.tab();
    await user.keyboard('{ArrowLeft}');
    expect(screen.getByRole('button', { name: 'Left' })).toHaveFocus();
  });

  it('disables every button with disabled', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<Alignment disabled onValueChange={onValueChange} />);
    screen.getAllByRole('button').forEach((button) => expect(button).toHaveAttribute('data-disabled'));
    await user.click(screen.getByRole('button', { name: 'Left' }));
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it('gives the buttons the size, padding and inverse of the group', () => {
    render(
      <ToggleButtonGroup aria-label="Group" size="small" disablePadding inverse>
        <ToggleButton value="a" size="medium" variant="text">
          A
        </ToggleButton>
        <ToggleButton value="b">B</ToggleButton>
      </ToggleButtonGroup>,
    );
    screen.getAllByRole('button').forEach((button) => {
      expect(button).toHaveAttribute('data-size', 'small');
      expect(button).toHaveAttribute('data-disable-padding');
      expect(button).toHaveAttribute('data-inverse');
      // Buttons in a group are always outlined.
      expect(button).toHaveAttribute('data-variant', 'outlined');
    });
  });

  it('leaves a button outside the group on its own props', () => {
    render(
      <>
        <ToggleButtonGroup aria-label="Group" size="small">
          <ToggleButton value="a">A</ToggleButton>
        </ToggleButtonGroup>
        <ToggleButton>Alone</ToggleButton>
      </>,
    );
    expect(screen.getByRole('button', { name: 'Alone' })).toHaveAttribute('data-size', 'medium');
  });

  it('merges a className string and a className function', () => {
    render(
      <>
        <ToggleButtonGroup aria-label="One" className="custom">
          <ToggleButton value="a">A</ToggleButton>
        </ToggleButtonGroup>
        <ToggleButtonGroup aria-label="Two" className={() => 'from-fn'}>
          <ToggleButton value="b">B</ToggleButton>
        </ToggleButtonGroup>
      </>,
    );
    expect(screen.getByRole('group', { name: 'One' })).toHaveClass('toggleButtonGroupRoot', 'custom');
    expect(screen.getByRole('group', { name: 'Two' })).toHaveClass('toggleButtonGroupRoot', 'from-fn');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(<Alignment multiple defaultValue={['left']} />);
    expect(await axe(container)).toHaveNoViolations();
  });
});
