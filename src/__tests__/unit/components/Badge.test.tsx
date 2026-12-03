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
import { Badge, BadgeBackground, BadgeColor, BadgeVariant } from '../../../components/Badge';

describe('Badge', () => {
  it('renders its text with the Figma defaults', () => {
    render(<Badge data-testid="badge">3</Badge>);
    const badge = screen.getByTestId('badge');
    expect(badge).toHaveTextContent('3');
    expect(badge).toHaveAttribute('data-variant', BadgeVariant.Standard);
    expect(badge).toHaveAttribute('data-color', BadgeColor.Brand);
    expect(badge).toHaveAttribute('data-background', BadgeBackground.Primary);
    expect(badge).not.toHaveAttribute('aria-hidden');
  });

  it('exposes the root as the `root` part for ::part styling', () => {
    render(<Badge data-testid="badge">3</Badge>);
    expect(screen.getByTestId('badge')).toHaveAttribute('part', 'root');
  });

  it.each(Object.values(BadgeVariant))('reflects the %s variant', (variant) => {
    render(<Badge data-testid="badge" variant={variant} />);
    expect(screen.getByTestId('badge')).toHaveAttribute('data-variant', variant);
  });

  it.each(Object.values(BadgeColor))('reflects the %s color', (color) => {
    render(
      <Badge data-testid="badge" color={color}>
        3
      </Badge>
    );
    expect(screen.getByTestId('badge')).toHaveAttribute('data-color', color);
  });

  it.each(Object.values(BadgeBackground))('reflects the %s background', (background) => {
    render(
      <Badge data-testid="badge" background={background}>
        3
      </Badge>
    );
    expect(screen.getByTestId('badge')).toHaveAttribute('data-background', background);
  });

  it('hides a dot from assistive technology and renders no text', () => {
    render(
      <Badge data-testid="badge" variant={BadgeVariant.Dot}>
        3
      </Badge>
    );
    const badge = screen.getByTestId('badge');
    expect(badge).toHaveAttribute('aria-hidden', 'true');
    expect(badge).toBeEmptyDOMElement();
  });

  it('forwards ref, className and other span props', () => {
    const ref = createRef<HTMLSpanElement>();
    render(
      <Badge ref={ref} className="custom" title="Unread">
        3
      </Badge>
    );
    expect(ref.current).toHaveClass('badgeRoot', 'custom');
    expect(ref.current).toHaveAttribute('title', 'Unread');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <>
        <Badge>3</Badge>
        <Badge variant={BadgeVariant.Dot} />
      </>
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});
