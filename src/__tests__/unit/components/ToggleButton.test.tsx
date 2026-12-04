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
import { ToggleButton, ToggleButtonSize, ToggleButtonVariant } from '../../../components/ToggleButton';
import { axe } from '../../axe';

describe('ToggleButton', () => {
  it('renders a button that is off by default, outlined and medium', () => {
    render(<ToggleButton aria-label="Favorite" icon={<svg data-testid="icon" />} />);
    const button = screen.getByRole('button', { name: 'Favorite' });
    expect(button).toHaveAttribute('aria-pressed', 'false');
    expect(button).not.toHaveAttribute('data-pressed');
    expect(button).toHaveAttribute('part', 'root');
    expect(button).toHaveAttribute('data-variant', 'outlined');
    expect(button).toHaveAttribute('data-size', 'medium');
    expect(button).not.toHaveAttribute('data-inverse');
    expect(button).not.toHaveAttribute('data-disable-padding');
  });

  it('uses the label as its accessible name', () => {
    render(<ToggleButton>Bold</ToggleButton>);
    expect(screen.getByRole('button', { name: 'Bold' })).toBeInTheDocument();
  });

  it('toggles on click and calls onPressedChange', async () => {
    const user = userEvent.setup();
    const onPressedChange = vi.fn();
    render(<ToggleButton onPressedChange={onPressedChange}>Bold</ToggleButton>);
    const button = screen.getByRole('button', { name: 'Bold' });
    await user.click(button);
    expect(button).toHaveAttribute('aria-pressed', 'true');
    expect(button).toHaveAttribute('data-pressed');
    expect(onPressedChange).toHaveBeenLastCalledWith(true, expect.anything());
    await user.click(button);
    expect(button).toHaveAttribute('aria-pressed', 'false');
    expect(onPressedChange).toHaveBeenLastCalledWith(false, expect.anything());
  });

  it('starts pressed with defaultPressed', () => {
    render(<ToggleButton defaultPressed>Bold</ToggleButton>);
    expect(screen.getByRole('button', { name: 'Bold' })).toHaveAttribute('aria-pressed', 'true');
  });

  it('follows the pressed prop when controlled', async () => {
    const user = userEvent.setup();
    const Controlled = () => {
      const [pressed, setPressed] = useState(false);
      return (
        <>
          <ToggleButton pressed={pressed} onPressedChange={setPressed}>
            Bold
          </ToggleButton>
          <button onClick={() => setPressed(true)}>Turn on</button>
        </>
      );
    };
    render(<Controlled />);
    await user.click(screen.getByRole('button', { name: 'Turn on' }));
    expect(screen.getByRole('button', { name: 'Bold' })).toHaveAttribute('aria-pressed', 'true');
  });

  it('does not toggle when disabled', async () => {
    const user = userEvent.setup();
    const onPressedChange = vi.fn();
    render(
      <ToggleButton disabled onPressedChange={onPressedChange}>
        Bold
      </ToggleButton>,
    );
    const button = screen.getByRole('button', { name: 'Bold' });
    expect(button).toHaveAttribute('data-disabled');
    await user.click(button);
    expect(onPressedChange).not.toHaveBeenCalled();
    expect(button).toHaveAttribute('aria-pressed', 'false');
  });

  it('toggles from the keyboard', async () => {
    const user = userEvent.setup();
    render(<ToggleButton>Bold</ToggleButton>);
    await user.tab();
    expect(screen.getByRole('button', { name: 'Bold' })).toHaveFocus();
    await user.keyboard('{Enter}');
    expect(screen.getByRole('button', { name: 'Bold' })).toHaveAttribute('aria-pressed', 'true');
    await user.keyboard(' ');
    expect(screen.getByRole('button', { name: 'Bold' })).toHaveAttribute('aria-pressed', 'false');
  });

  it('exposes the variant, size and inverse as data attributes', () => {
    render(
      <ToggleButton variant={ToggleButtonVariant.Text} size={ToggleButtonSize.ExtraSmall} inverse>
        Label
      </ToggleButton>,
    );
    const button = screen.getByRole('button', { name: 'Label' });
    expect(button).toHaveAttribute('data-variant', 'text');
    expect(button).toHaveAttribute('data-size', 'extraSmall');
    expect(button).toHaveAttribute('data-inverse');
  });

  it('applies disablePadding to the outlined variant only', () => {
    render(
      <>
        <ToggleButton disablePadding>Outlined</ToggleButton>
        <ToggleButton disablePadding variant={ToggleButtonVariant.Text}>
          Text
        </ToggleButton>
      </>,
    );
    expect(screen.getByRole('button', { name: 'Outlined' })).toHaveAttribute('data-disable-padding');
    expect(screen.getByRole('button', { name: 'Text' })).not.toHaveAttribute('data-disable-padding');
  });

  it('shows the icon, and the pressed icon only while pressed through CSS state', async () => {
    const user = userEvent.setup();
    render(
      <ToggleButton aria-label="Favorite" icon={<svg data-testid="rest" />} pressedIcon={<svg data-testid="on" />} />,
    );
    const button = screen.getByRole('button', { name: 'Favorite' });
    // Both render; the stylesheet shows the one that matches data-pressed.
    expect(screen.getByTestId('rest').parentElement).toHaveAttribute('data-state', 'rest');
    expect(screen.getByTestId('on').parentElement).toHaveAttribute('data-state', 'pressed');
    expect(button).not.toHaveAttribute('data-pressed');
    await user.click(button);
    expect(button).toHaveAttribute('data-pressed');
  });

  it('renders a single icon without a state when there is no pressed icon', () => {
    render(<ToggleButton aria-label="Favorite" icon={<svg data-testid="rest" />} />);
    expect(screen.getByTestId('rest').parentElement).not.toHaveAttribute('data-state');
  });

  it('merges a className string and a className function', () => {
    render(
      <>
        <ToggleButton className="custom">One</ToggleButton>
        <ToggleButton className={(state) => (state.pressed ? 'is-on' : 'is-off')}>Two</ToggleButton>
      </>,
    );
    expect(screen.getByRole('button', { name: 'One' })).toHaveClass('toggleButtonRoot', 'custom');
    expect(screen.getByRole('button', { name: 'Two' })).toHaveClass('toggleButtonRoot', 'is-off');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <>
        <ToggleButton aria-label="Favorite" icon={<svg aria-hidden="true" />} />
        <ToggleButton defaultPressed>Bold</ToggleButton>
        <ToggleButton disabled>Italic</ToggleButton>
      </>,
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});
