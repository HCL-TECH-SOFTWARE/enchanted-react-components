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
import { Switch } from '../../../components/Switch';
import { axe } from '../../axe';

describe('Switch', () => {
  it('renders a switch with its label as the accessible name, off by default', () => {
    render(<Switch label="Notifications" />);
    const toggle = screen.getByRole('switch', { name: 'Notifications' });
    expect(toggle).not.toBeChecked();
    expect(toggle).not.toHaveAttribute('data-checked');
  });

  it('renders without a label or helper text', () => {
    const { container } = render(<Switch aria-label="Bare" />);
    expect(screen.getByRole('switch', { name: 'Bare' })).toBeInTheDocument();
    // Only the switch control renders: no label or helper text block.
    expect(container.firstElementChild?.children).toHaveLength(1);
  });

  it('shows the helper text and links it as the description', () => {
    render(<Switch label="Notifications" helperText="Sent by email" />);
    expect(screen.getByRole('switch', { name: 'Notifications' })).toHaveAccessibleDescription('Sent by email');
  });

  it('toggles when the switch or its label is clicked', async () => {
    const user = userEvent.setup();
    render(<Switch label="Notifications" />);
    const toggle = screen.getByRole('switch', { name: 'Notifications' });
    await user.click(toggle);
    expect(toggle).toBeChecked();
    expect(toggle).toHaveAttribute('data-checked');
    await user.click(screen.getByText('Notifications'));
    expect(toggle).not.toBeChecked();
  });

  it('toggles with the keyboard', async () => {
    const user = userEvent.setup();
    render(<Switch label="Notifications" />);
    await user.tab();
    const toggle = screen.getByRole('switch', { name: 'Notifications' });
    expect(toggle).toHaveFocus();
    await user.keyboard(' ');
    expect(toggle).toBeChecked();
  });

  it('supports an uncontrolled initial value', () => {
    render(<Switch label="Notifications" defaultChecked />);
    expect(screen.getByRole('switch', { name: 'Notifications' })).toBeChecked();
  });

  it('calls onCheckedChange with the new value', async () => {
    const user = userEvent.setup();
    const onCheckedChange = vi.fn();
    render(<Switch label="Notifications" onCheckedChange={onCheckedChange} />);
    await user.click(screen.getByRole('switch', { name: 'Notifications' }));
    expect(onCheckedChange).toHaveBeenCalledTimes(1);
    expect(onCheckedChange).toHaveBeenCalledWith(true, expect.anything());
  });

  it('stays controlled until the parent updates checked', async () => {
    const user = userEvent.setup();
    const onCheckedChange = vi.fn();
    const { rerender } = render(<Switch label="Notifications" checked={false} onCheckedChange={onCheckedChange} />);
    const toggle = screen.getByRole('switch', { name: 'Notifications' });
    await user.click(toggle);
    expect(onCheckedChange).toHaveBeenCalledTimes(1);
    expect(toggle).not.toBeChecked();
    rerender(<Switch label="Notifications" checked onCheckedChange={onCheckedChange} />);
    expect(toggle).toBeChecked();
  });

  it('follows a parent that owns the state', async () => {
    const user = userEvent.setup();
    const Parent = () => {
      const [on, setOn] = useState(false);
      return <Switch label="Notifications" checked={on} onCheckedChange={setOn} />;
    };
    render(<Parent />);
    const toggle = screen.getByRole('switch', { name: 'Notifications' });
    await user.click(toggle);
    expect(toggle).toBeChecked();
  });

  it('does not toggle or fire when disabled', async () => {
    const user = userEvent.setup();
    const onCheckedChange = vi.fn();
    const { container } = render(<Switch label="Notifications" disabled onCheckedChange={onCheckedChange} />);
    const toggle = screen.getByRole('switch', { name: 'Notifications' });
    expect(toggle).toHaveAttribute('aria-disabled', 'true');
    expect(toggle).toHaveAttribute('data-disabled');
    expect(container.firstElementChild).toHaveAttribute('data-disabled');
    await user.click(toggle);
    await user.click(screen.getByText('Notifications'));
    expect(onCheckedChange).not.toHaveBeenCalled();
    expect(toggle).not.toBeChecked();
  });

  it('marks the root as inverse only when inverse is set', () => {
    const { container, rerender } = render(<Switch label="Notifications" />);
    expect(container.firstElementChild).not.toHaveAttribute('data-inverse');
    rerender(<Switch label="Notifications" inverse />);
    expect(container.firstElementChild).toHaveAttribute('data-inverse');
  });

  it('exposes the root as a styling part and applies className and style to it', () => {
    const { container } = render(<Switch label="Notifications" className="custom" style={{ opacity: 0.5 }} />);
    const root = container.firstElementChild;
    expect(root).toHaveAttribute('part', 'root');
    expect(root).toHaveClass('custom');
    expect(root).toHaveStyle({ opacity: '0.5' });
  });

  it('forwards primitive props and the input ref to the switch', () => {
    const inputRef = { current: null as HTMLInputElement | null };
    render(<Switch label="Notifications" name="alerts" value="on" id="alerts" inputRef={inputRef} />);
    expect(inputRef.current).toBeInstanceOf(HTMLInputElement);
    expect(inputRef.current).toHaveAttribute('name', 'alerts');
  });

  it('submits its value in a form only when on', async () => {
    const user = userEvent.setup();
    const { container } = render(
      <form>
        <Switch label="Notifications" name="alerts" value="yes" />
      </form>,
    );
    const form = container.querySelector('form') as HTMLFormElement;
    expect(new FormData(form).get('alerts')).toBeNull();
    await user.click(screen.getByRole('switch', { name: 'Notifications' }));
    expect(new FormData(form).get('alerts')).toBe('yes');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(<Switch label="Notifications" helperText="Sent by email" />);
    expect(await axe(container)).toHaveNoViolations();
  });

  it('has no accessibility violations when on, disabled, or inverse', async () => {
    const { container } = render(
      <>
        <Switch label="On" defaultChecked />
        <Switch label="Disabled" disabled />
        <Switch label="Inverse" inverse />
      </>,
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});
