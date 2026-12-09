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
import { Link, LinkColor, LinkUnderline } from '../../../components/Link';

describe('Link', () => {
  it('renders a native link with the Figma defaults', () => {
    render(<Link href="/docs">Docs</Link>);
    const link = screen.getByRole('link', { name: 'Docs' });
    expect(link.tagName).toBe('A');
    expect(link).toHaveAttribute('href', '/docs');
    expect(link).toHaveAttribute('part', 'root');
    expect(link).toHaveAttribute('data-color', LinkColor.Brand);
    expect(link).toHaveAttribute('data-underline', LinkUnderline.Always);
    expect(link).not.toHaveAttribute('data-inverse');
    expect(link).not.toHaveAttribute('target');
  });

  it('works without a ThemeProvider', () => {
    render(<Link href="#">Docs</Link>);
    expect(screen.getByRole('link', { name: 'Docs' })).toBeInTheDocument();
  });

  it.each(Object.values(LinkColor))('reflects the %s color', (color) => {
    render(
      <Link href="#" color={color}>
        Docs
      </Link>,
    );
    expect(screen.getByRole('link')).toHaveAttribute('data-color', color);
  });

  it.each(Object.values(LinkUnderline))('reflects the %s underline', (underline) => {
    render(
      <Link href="#" underline={underline}>
        Docs
      </Link>,
    );
    expect(screen.getByRole('link')).toHaveAttribute('data-underline', underline);
  });

  it('reflects the inverse variant', () => {
    render(
      <Link href="#" inverse>
        Docs
      </Link>,
    );
    expect(screen.getByRole('link')).toHaveAttribute('data-inverse');
  });

  describe('external', () => {
    it('opens in a new tab with a safe rel, an icon and hidden text', () => {
      render(
        <Link href="https://example.com" external>
          Example
        </Link>,
      );
      const link = screen.getByRole('link', { name: 'Example (opens in new tab)' });
      expect(link).toHaveAttribute('target', '_blank');
      expect(link).toHaveAttribute('rel', 'noopener noreferrer');
      expect(link.querySelector('.linkExternalIcon')).toBeInTheDocument();
      expect(link.querySelector('.linkExternalIcon')).toHaveAttribute('aria-hidden', 'true');
    });

    it('uses externalLabel as the hidden text', () => {
      render(
        <Link href="https://example.com" external externalLabel="(öffnet in neuem Tab)">
          Example
        </Link>,
      );
      expect(screen.getByRole('link', { name: 'Example (öffnet in neuem Tab)' })).toBeInTheDocument();
    });

    it('is not external by default', () => {
      render(<Link href="https://example.com">Example</Link>);
      const link = screen.getByRole('link');
      expect(link).not.toHaveAttribute('rel');
      expect(link.querySelector('.linkExternalIcon')).not.toBeInTheDocument();
    });
  });

  describe('disabled', () => {
    it('renders without href and with aria-disabled', () => {
      render(
        <Link href="/docs" disabled>
          Docs
        </Link>,
      );
      const link = screen.getByRole('link', { name: 'Docs' });
      expect(link).not.toHaveAttribute('href');
      expect(link).toHaveAttribute('aria-disabled', 'true');
      expect(link).toHaveAttribute('data-disabled');
    });

    it('is not external while disabled', () => {
      render(
        <Link href="https://example.com" disabled external>
          Example
        </Link>,
      );
      const link = screen.getByRole('link', { name: 'Example' });
      expect(link).not.toHaveAttribute('target');
      expect(link.querySelector('.linkExternalIcon')).not.toBeInTheDocument();
    });

    it('is not in the tab order', async () => {
      const user = userEvent.setup();
      render(
        <>
          <Link href="/docs" disabled>
            Docs
          </Link>
          <button type="button">Next</button>
        </>,
      );
      await user.tab();
      expect(screen.getByRole('button', { name: 'Next' })).toHaveFocus();
    });
  });

  it('is reachable and followed with the keyboard', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn((event: React.MouseEvent) => event.preventDefault());
    render(
      <Link href="/docs" onClick={onClick}>
        Docs
      </Link>,
    );
    await user.tab();
    expect(screen.getByRole('link')).toHaveFocus();
    await user.keyboard('{Enter}');
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('renders as another element through render', () => {
    render(
      <Link render={<span data-testid="custom" />} color={LinkColor.Neutral}>
        Docs
      </Link>,
    );
    const element = screen.getByTestId('custom');
    expect(element.tagName).toBe('SPAN');
    expect(element).toHaveClass('linkRoot');
    expect(element).toHaveTextContent('Docs');
  });

  it('merges a custom className and forwards ref and other attributes', () => {
    const ref = createRef<HTMLAnchorElement>();
    render(
      <Link ref={ref} href="#" className="custom" id="l1" data-testid="link">
        Docs
      </Link>,
    );
    const link = screen.getByTestId('link');
    expect(ref.current).toBe(link);
    expect(link).toHaveClass('linkRoot', 'custom');
    expect(link).toHaveAttribute('id', 'l1');
  });

  describe('accessibility', () => {
    it.each([
      ['default', {}],
      ['neutral', { color: LinkColor.Neutral }],
      ['underline on hover', { underline: LinkUnderline.Hover }],
      ['inverse', { inverse: true }],
      ['external', { external: true }],
      ['disabled', { disabled: true }],
    ])('has no accessibility violations (%s)', async (_name, props) => {
      const { container } = render(
        <Link href="/docs" {...props}>
          Docs
        </Link>,
      );
      expect(await axe(container)).toHaveNoViolations();
    });
  });
});
