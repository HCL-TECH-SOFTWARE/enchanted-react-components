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
import { Breadcrumb } from '../../../components/Breadcrumb';

// A list item must sit in a list, or axe reports it.
const renderItem = (ui: React.ReactElement) => render(<ol>{ui}</ol>);

describe('Breadcrumb', () => {
  it('renders a list item with a link and a separator, with the Figma defaults', () => {
    renderItem(
      <Breadcrumb href="/docs" data-testid="item">
        Docs
      </Breadcrumb>,
    );
    const item = screen.getByTestId('item');
    expect(item.tagName).toBe('LI');
    expect(item).toHaveAttribute('part', 'root');
    expect(item).not.toHaveAttribute('data-current');
    expect(screen.getByRole('link', { name: 'Docs' })).toHaveAttribute('href', '/docs');
    expect(item.querySelector('.breadcrumbSeparator')).toHaveAttribute('aria-hidden', 'true');
    expect(item.querySelector('.breadcrumbSeparator svg')).toBeInTheDocument();
  });

  it('works without a ThemeProvider', () => {
    renderItem(<Breadcrumb href="/">Home</Breadcrumb>);
    expect(screen.getByRole('link', { name: 'Home' })).toBeInTheDocument();
  });

  it('uses the brand color and an underline on hover for the link', () => {
    renderItem(<Breadcrumb href="/">Home</Breadcrumb>);
    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('data-color', 'brand');
    expect(link).toHaveAttribute('data-underline', 'hover');
  });

  describe('current', () => {
    it('is plain text with aria-current and no separator', () => {
      renderItem(
        <Breadcrumb current href="/ignored" data-testid="item">
          Getting started
        </Breadcrumb>,
      );
      const current = screen.getByText('Getting started').closest('[aria-current]') as HTMLElement;
      expect(current).toHaveAttribute('aria-current', 'page');
      expect(screen.queryByRole('link')).not.toBeInTheDocument();
      expect(screen.getByTestId('item')).toHaveAttribute('data-current');
      expect(screen.getByTestId('item').querySelector('.breadcrumbSeparator')).not.toBeInTheDocument();
    });
  });

  describe('separator', () => {
    it('is hidden while showSeparator is off', () => {
      renderItem(
        <Breadcrumb href="/" showSeparator={false} data-testid="item">
          Home
        </Breadcrumb>,
      );
      expect(screen.getByTestId('item').querySelector('.breadcrumbSeparator')).not.toBeInTheDocument();
    });

    it('can be replaced', () => {
      renderItem(
        <Breadcrumb href="/" separator={<span data-testid="slash">/</span>}>
          Home
        </Breadcrumb>,
      );
      expect(screen.getByTestId('slash')).toBeInTheDocument();
    });
  });

  describe('start icon', () => {
    it('shows only while showStartIcon is on', () => {
      const { rerender } = renderItem(
        <Breadcrumb href="/" startIcon={<span data-testid="icon" />}>
          Home
        </Breadcrumb>,
      );
      expect(screen.queryByTestId('icon')).not.toBeInTheDocument();
      rerender(
        <ol>
          <Breadcrumb href="/" showStartIcon startIcon={<span data-testid="icon" />}>
            Home
          </Breadcrumb>
        </ol>,
      );
      expect(screen.getByTestId('icon')).toBeInTheDocument();
    });
  });

  it('hides the label while showLabel is off', () => {
    renderItem(
      <Breadcrumb href="/" showLabel={false} showStartIcon startIcon={<span data-testid="icon" />}>
        Home
      </Breadcrumb>,
    );
    expect(screen.queryByText('Home')).not.toBeInTheDocument();
    expect(screen.getByTestId('icon')).toBeInTheDocument();
  });

  describe('tooltip', () => {
    it('shows the full label while showTooltip is on', async () => {
      const user = userEvent.setup();
      renderItem(
        <Breadcrumb href="/" showTooltip>
          A very long label
        </Breadcrumb>,
      );
      await user.hover(screen.getByRole('link'));
      expect(await screen.findByText('A very long label', { selector: '.tooltipPopup' })).toBeInTheDocument();
    });

    it('shows no tooltip by default', async () => {
      const user = userEvent.setup();
      renderItem(<Breadcrumb href="/">Home</Breadcrumb>);
      await user.hover(screen.getByRole('link'));
      expect(document.querySelector('.tooltipPopup')).not.toBeInTheDocument();
    });
  });

  it('renders the link as another element through render', () => {
    renderItem(<Breadcrumb render={<span data-testid="custom" />}>Home</Breadcrumb>);
    expect(screen.getByTestId('custom').tagName).toBe('SPAN');
    expect(screen.getByTestId('custom')).toHaveTextContent('Home');
  });

  it('passes linkProps to the link', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn((event: React.MouseEvent) => event.preventDefault());
    renderItem(
      <Breadcrumb href="/" linkProps={{ onClick, 'aria-label': 'Go home' }}>
        Home
      </Breadcrumb>,
    );
    await user.click(screen.getByRole('link', { name: 'Go home' }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('merges a custom className and forwards ref and other attributes', () => {
    const ref = createRef<HTMLLIElement>();
    renderItem(
      <Breadcrumb ref={ref} href="/" className="custom" id="b1" data-testid="item">
        Home
      </Breadcrumb>,
    );
    const item = screen.getByTestId('item');
    expect(ref.current).toBe(item);
    expect(item).toHaveClass('breadcrumbRoot', 'custom');
    expect(item).toHaveAttribute('id', 'b1');
  });

  it('is reachable with the keyboard', async () => {
    const user = userEvent.setup();
    renderItem(<Breadcrumb href="/">Home</Breadcrumb>);
    await user.tab();
    expect(screen.getByRole('link')).toHaveFocus();
  });

  describe('accessibility', () => {
    it.each([
      ['link', { href: '/' }],
      ['current', { current: true }],
      ['with start icon', { href: '/', showStartIcon: true, startIcon: <svg aria-hidden="true" /> }],
      ['without separator', { href: '/', showSeparator: false }],
    ])('has no accessibility violations (%s)', async (_name, props) => {
      const { container } = renderItem(<Breadcrumb {...props}>Docs</Breadcrumb>);
      expect(await axe(container)).toHaveNoViolations();
    });
  });
});
