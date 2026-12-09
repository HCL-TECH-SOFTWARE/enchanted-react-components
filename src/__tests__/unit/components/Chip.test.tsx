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
import { Chip, ChipVariant } from '../../../components/Chip';

const getRoot = (container: HTMLElement) => container.querySelector('.chipRoot') as HTMLElement;

describe('Chip', () => {
  it('renders its label as a filled, unpressed chip with the Figma defaults', () => {
    const { container } = render(<Chip label="Design" />);
    const root = getRoot(container);
    expect(screen.getByText('Design')).toBeInTheDocument();
    expect(root).toHaveAttribute('data-variant', ChipVariant.Filled);
    expect(root).not.toHaveAttribute('data-inverse');
    expect(root).not.toHaveAttribute('data-pressed');
    expect(root).not.toHaveAttribute('data-disabled');
  });

  it('exposes the root as the `root` part for ::part styling', () => {
    const { container } = render(<Chip label="Design" />);
    expect(getRoot(container)).toHaveAttribute('part', 'root');
  });

  it.each(Object.values(ChipVariant))('reflects the %s variant', (variant) => {
    const { container } = render(<Chip label="Design" variant={variant} />);
    expect(getRoot(container)).toHaveAttribute('data-variant', variant);
  });

  it('marks inverse and disabled chips', () => {
    const { container } = render(<Chip label="Design" inverse disabled />);
    const root = getRoot(container);
    expect(root).toHaveAttribute('data-inverse', 'true');
    expect(root).toHaveAttribute('data-disabled', 'true');
  });

  it('is only a label when no pressed prop is set', () => {
    render(<Chip label="Design" showClose={false} />);
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it('turns the label into a toggle when pressed is set, and reports both states', () => {
    const { container, rerender } = render(<Chip label="Open" pressed showClose={false} />);
    const toggle = screen.getByRole('button', { name: 'Open' });
    expect(toggle).toHaveAttribute('aria-pressed', 'true');
    expect(getRoot(container)).toHaveAttribute('data-pressed', 'true');

    rerender(<Chip label="Open" pressed={false} showClose={false} />);
    expect(toggle).toHaveAttribute('aria-pressed', 'false');
    expect(getRoot(container)).not.toHaveAttribute('data-pressed');
  });

  it('toggles uncontrolled and calls onPressedChange', async () => {
    const user = userEvent.setup();
    const onPressedChange = vi.fn();
    const { container } = render(<Chip label="Open" onPressedChange={onPressedChange} showClose={false} />);
    await user.click(screen.getByRole('button', { name: 'Open' }));
    expect(onPressedChange).toHaveBeenCalledWith(true);
    expect(getRoot(container)).toHaveAttribute('data-pressed', 'true');
  });

  it('supports defaultPressed', () => {
    const { container } = render(<Chip label="Open" defaultPressed showClose={false} />);
    expect(getRoot(container)).toHaveAttribute('data-pressed', 'true');
  });

  it('does not change until the parent updates a controlled pressed', async () => {
    const user = userEvent.setup();
    const onPressedChange = vi.fn();
    render(<Chip label="Open" pressed={false} onPressedChange={onPressedChange} showClose={false} />);
    await user.click(screen.getByRole('button', { name: 'Open' }));
    expect(onPressedChange).toHaveBeenCalledTimes(1);
    expect(screen.getByRole('button', { name: 'Open' })).toHaveAttribute('aria-pressed', 'false');
  });

  it('toggles with Enter and Space', async () => {
    const user = userEvent.setup();
    const onPressedChange = vi.fn();
    render(<Chip label="Open" onPressedChange={onPressedChange} showClose={false} />);
    await user.tab();
    expect(screen.getByRole('button', { name: 'Open' })).toHaveFocus();
    await user.keyboard('{Enter}');
    await user.keyboard(' ');
    expect(onPressedChange).toHaveBeenCalledTimes(2);
  });

  it('shows a close button named after the label and calls onClose', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    render(<Chip label="Design" onClose={onClose} />);
    await user.click(screen.getByRole('button', { name: 'Remove Design' }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('uses a custom closeLabel', () => {
    render(<Chip label="Design" closeLabel="Delete" />);
    expect(screen.getByRole('button', { name: 'Delete' })).toBeInTheDocument();
  });

  it('hides the close button with showClose={false} and every action with showActions={false}', () => {
    const { rerender } = render(<Chip label="Design" showClose={false} />);
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
    rerender(<Chip label="Design" showActions={false} showToggleButton />);
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it('shows the avatar only when showAvatar is true', () => {
    const { rerender } = render(<Chip label="Design" avatar={<span data-testid="avatar" />} />);
    expect(screen.queryByTestId('avatar')).not.toBeInTheDocument();
    rerender(<Chip label="Design" showAvatar avatar={<span data-testid="avatar" />} />);
    expect(screen.getByTestId('avatar')).toBeInTheDocument();
  });

  it('shows the default placeholder avatar when showAvatar is true and no avatar is given', () => {
    const { container, rerender } = render(<Chip label="Design" />);
    expect(container.querySelector('.chipAvatar')).not.toBeInTheDocument();
    rerender(<Chip label="Design" showAvatar />);
    const placeholder = container.querySelector('.chipAvatar .avatarRoot');
    expect(placeholder).toHaveTextContent('AA');
    expect(placeholder).toHaveAttribute('aria-hidden', 'true');
  });

  it('shows the like and count buttons only when showToggleButton is true', () => {
    const { rerender } = render(<Chip label="Design" />);
    expect(screen.queryByRole('button', { name: 'Like' })).not.toBeInTheDocument();
    rerender(<Chip label="Design" showToggleButton likeCount={3} />);
    expect(screen.getByRole('button', { name: 'Like' })).toHaveAttribute('aria-pressed', 'false');
    expect(screen.getByRole('button', { name: '3 likes, show who liked this' })).toHaveTextContent('3');
  });

  it('colors the count and close buttons with the brand color only while the chip is pressed', () => {
    const { rerender } = render(<Chip label="Design" showToggleButton likeCount={3} />);
    const count = () => screen.getByRole('button', { name: '3 likes, show who liked this' });
    const like = () => screen.getByRole('button', { name: 'Like' });
    const close = () => screen.getByRole('button', { name: 'Remove Design' });
    expect(count()).toHaveAttribute('data-color', 'neutral');
    expect(close()).toHaveAttribute('data-color', 'neutral');
    rerender(<Chip label="Design" showToggleButton likeCount={3} pressed />);
    expect(count()).toHaveAttribute('data-color', 'brand');
    expect(close()).toHaveAttribute('data-color', 'brand');
    // The like action is a ToggleButton, which has no color prop, so it keeps its own look in a pressed chip.
    expect(like()).toHaveAttribute('data-variant', 'text');
    expect(like()).toHaveAttribute('data-size', 'extraSmall');
  });

  it('toggles the like uncontrolled, calls onLikedChange, and calls onLikeCountClick', async () => {
    const user = userEvent.setup();
    const onLikedChange = vi.fn();
    const onLikeCountClick = vi.fn();
    render(
      <Chip
        label="Design"
        showToggleButton
        likeCount={2}
        onLikedChange={onLikedChange}
        onLikeCountClick={onLikeCountClick}
      />,
    );
    await user.click(screen.getByRole('button', { name: 'Like' }));
    expect(onLikedChange).toHaveBeenCalledWith(true);
    expect(screen.getByRole('button', { name: 'Like' })).toHaveAttribute('aria-pressed', 'true');
    await user.click(screen.getByRole('button', { name: '2 likes, show who liked this' }));
    expect(onLikeCountClick).toHaveBeenCalledTimes(1);
  });

  it('does not change a controlled like until the parent updates it', async () => {
    const user = userEvent.setup();
    const onLikedChange = vi.fn();
    render(<Chip label="Design" showToggleButton liked={false} onLikedChange={onLikedChange} />);
    await user.click(screen.getByRole('button', { name: 'Like' }));
    expect(onLikedChange).toHaveBeenCalledWith(true);
    expect(screen.getByRole('button', { name: 'Like' })).toHaveAttribute('aria-pressed', 'false');
  });

  it('disables the toggle, like, count, and close buttons when disabled', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    const onPressedChange = vi.fn();
    render(<Chip label="Design" disabled showToggleButton onClose={onClose} onPressedChange={onPressedChange} />);
    const buttons = screen.getAllByRole('button');
    expect(buttons).toHaveLength(4);
    buttons.forEach((button) => expect(button).toBeDisabled());
    await user.click(screen.getByRole('button', { name: 'Remove Design' }));
    await user.click(screen.getByRole('button', { name: 'Design' }));
    expect(onClose).not.toHaveBeenCalled();
    expect(onPressedChange).not.toHaveBeenCalled();
  });

  it('forwards ref-less div props and merges className after the library class', () => {
    const { container } = render(<Chip label="Design" className="custom" data-testid="chip" id="c1" />);
    const root = getRoot(container);
    expect(root).toHaveClass('chipRoot', 'custom');
    expect(root).toHaveAttribute('data-testid', 'chip');
    expect(root).toHaveAttribute('id', 'c1');
  });

  it('forwards a ref to the root div', () => {
    const ref = createRef<HTMLDivElement>();
    const { container } = render(<Chip label="Design" ref={ref} />);
    expect(ref.current).toBe(getRoot(container));
  });

  it('works without a ThemeProvider', () => {
    render(<Chip label="Design" />);
    expect(screen.getByText('Design')).toBeInTheDocument();
  });

  it('has no accessibility violations in its main states', async () => {
    const { container } = render(
      <>
        <Chip label="Default" />
        <Chip label="Outlined" variant={ChipVariant.Outlined} />
        <Chip label="Pressed" pressed />
        <Chip label="Disabled" disabled />
        <Chip label="Inverse" inverse />
        <Chip label="Avatar" showAvatar avatar={<span aria-hidden="true">A</span>} />
        <Chip label="Like" showToggleButton likeCount={3} />
      </>,
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});
