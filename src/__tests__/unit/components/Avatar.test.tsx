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
import {
  Avatar,
  AvatarColor,
  AvatarEmphasis,
  AvatarSize,
  AvatarVariant,
} from '../../../components/Avatar';

describe('Avatar', () => {
  it('renders the Figma defaults with the user icon', () => {
    const { container } = render(<Avatar data-testid="avatar" />);
    const avatar = screen.getByTestId('avatar');
    expect(avatar).toHaveAttribute('data-variant', AvatarVariant.Circular);
    expect(avatar).toHaveAttribute('data-size', AvatarSize.Size40);
    expect(avatar).toHaveAttribute('data-color', AvatarColor.Default);
    expect(avatar).toHaveAttribute('data-emphasis', AvatarEmphasis.Subtle);
    expect(avatar).toHaveAttribute('data-border');
    expect(container.querySelector('.avatarIcon svg')).toBeInTheDocument();
    expect(container.querySelector('.avatarBadge')).not.toBeInTheDocument();
  });

  it('exposes the root as the `root` part for ::part styling', () => {
    render(<Avatar data-testid="avatar" />);
    expect(screen.getByTestId('avatar')).toHaveAttribute('part', 'root');
  });

  it.each(Object.values(AvatarVariant))('reflects the %s variant', (variant) => {
    render(<Avatar data-testid="avatar" variant={variant} />);
    expect(screen.getByTestId('avatar')).toHaveAttribute('data-variant', variant);
  });

  it.each(Object.values(AvatarSize))('reflects the %s size', (size) => {
    render(<Avatar data-testid="avatar" size={size} />);
    expect(screen.getByTestId('avatar')).toHaveAttribute('data-size', size);
  });

  it.each(Object.values(AvatarColor))('reflects the %s color', (color) => {
    render(<Avatar data-testid="avatar" color={color} />);
    expect(screen.getByTestId('avatar')).toHaveAttribute('data-color', color);
  });

  it.each(Object.values(AvatarEmphasis))('reflects the %s emphasis', (emphasis) => {
    render(<Avatar data-testid="avatar" emphasis={emphasis} />);
    expect(screen.getByTestId('avatar')).toHaveAttribute('data-emphasis', emphasis);
  });

  it('draws the border only on a subtle avatar with `border` on', () => {
    const { rerender } = render(<Avatar data-testid="avatar" border={false} />);
    expect(screen.getByTestId('avatar')).not.toHaveAttribute('data-border');

    rerender(<Avatar data-testid="avatar" emphasis={AvatarEmphasis.Bold} />);
    expect(screen.getByTestId('avatar')).not.toHaveAttribute('data-border');
  });

  it('shows letters instead of the icon', () => {
    const { container } = render(<Avatar>AB</Avatar>);
    expect(screen.getByText('AB')).toBeInTheDocument();
    expect(container.querySelector('.avatarIcon')).not.toBeInTheDocument();
  });

  it('shows a custom icon instead of the default one', () => {
    const { container } = render(<Avatar icon={<span data-testid="custom" />} />);
    expect(screen.getByTestId('custom')).toBeInTheDocument();
    expect(container.querySelector('.avatarIcon svg')).not.toBeInTheDocument();
  });

  it('treats empty children as no letters', () => {
    const { container } = render(<Avatar>{''}</Avatar>);
    expect(container.querySelector('.avatarIcon')).toBeInTheDocument();
    expect(container.querySelector('.avatarLetters')).not.toBeInTheDocument();
  });

  it('shows the fallback while an image has not loaded', () => {
    // jsdom never loads images, so the image stays unloaded and the fallback applies.
    render(<Avatar src="/photo.jpg" alt="Ada Lovelace">AL</Avatar>);
    expect(screen.queryByRole('img', { name: 'Ada Lovelace' })).not.toBeInTheDocument();
  });

  it('shows the badge with the given status, `available` by default', () => {
    const { container, rerender } = render(<Avatar showBadge />);
    expect(container.querySelector('.avatarBadge')).toHaveAttribute('data-status', 'available');

    rerender(<Avatar showBadge badgeStatus="away" />);
    expect(container.querySelector('.avatarBadge')).toHaveAttribute('data-status', 'away');
  });

  it('gives the badge a canvas ring by default and the given background otherwise', () => {
    const { container, rerender } = render(<Avatar showBadge />);
    expect(container.querySelector('.avatarBadge')).toHaveAttribute('data-background', 'canvas');

    rerender(<Avatar showBadge badgeBackground="secondary" />);
    expect(container.querySelector('.avatarBadge')).toHaveAttribute('data-background', 'secondary');
  });

  it('renders the badge only for circular avatars from 24px to 72px', () => {
    const { container, rerender } = render(<Avatar showBadge />);
    expect(container.querySelector('.avatarBadge')).toBeInTheDocument();

    rerender(<Avatar showBadge variant={AvatarVariant.Rounded} />);
    expect(container.querySelector('.avatarBadge')).not.toBeInTheDocument();

    rerender(<Avatar showBadge size={AvatarSize.Size16} />);
    expect(container.querySelector('.avatarBadge')).not.toBeInTheDocument();

    rerender(<Avatar showBadge size={AvatarSize.Thumbnail} />);
    expect(container.querySelector('.avatarBadge')).not.toBeInTheDocument();

    rerender(<Avatar showBadge size={AvatarSize.Size24} />);
    expect(container.querySelector('.avatarBadge')).toBeInTheDocument();
  });

  it('makes the thumbnail rounded whatever the variant', () => {
    render(<Avatar data-testid="avatar" size={AvatarSize.Thumbnail} variant={AvatarVariant.Circular} />);
    expect(screen.getByTestId('avatar')).toHaveAttribute('data-variant', AvatarVariant.Rounded);
  });

  it('merges className, string or function, and forwards ref and attributes', () => {
    const ref = createRef<HTMLSpanElement>();
    const { rerender } = render(
      <Avatar ref={ref} className="extra" data-testid="avatar" aria-label="Ada Lovelace" />,
    );
    const avatar = screen.getByTestId('avatar');
    expect(ref.current).toBe(avatar);
    expect(avatar).toHaveClass('avatarRoot', 'extra');
    expect(avatar).toHaveAttribute('aria-label', 'Ada Lovelace');

    rerender(<Avatar className={() => 'from-function'} data-testid="avatar" />);
    expect(screen.getByTestId('avatar')).toHaveClass('avatarRoot', 'from-function');
  });

  it('has no axe violations', async () => {
    const { container } = render(
      <div>
        <Avatar aria-label="Ada Lovelace" role="img" />
        <Avatar>AB</Avatar>
        <Avatar emphasis={AvatarEmphasis.Bold} color={AvatarColor.Blue} showBadge>
          AB
        </Avatar>
        <Avatar variant={AvatarVariant.Rounded} size={AvatarSize.Thumbnail} />
      </div>,
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});
