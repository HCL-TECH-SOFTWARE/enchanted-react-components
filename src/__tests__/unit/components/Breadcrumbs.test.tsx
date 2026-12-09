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

import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { axe } from '../../axe';
import { Breadcrumb } from '../../../components/Breadcrumb';
import { Breadcrumbs } from '../../../components/Breadcrumbs';

const levels = ['Home', 'Products', 'Hardware', 'Laptops', 'Business', 'ThinkBook'];

const renderTrail = (count: number, props: React.ComponentProps<typeof Breadcrumbs> = {}) =>
  render(
    <Breadcrumbs {...props}>
      {levels.slice(0, count).map((label) => (
        <Breadcrumb key={label} href={`/${label.toLowerCase()}`}>
          {label}
        </Breadcrumb>
      ))}
    </Breadcrumbs>,
  );

describe('Breadcrumbs', () => {
  it('renders a navigation landmark with a list of entries', () => {
    const { container } = renderTrail(3);
    const nav = screen.getByRole('navigation', { name: 'Breadcrumb' });
    expect(nav).toHaveAttribute('part', 'root');
    expect(nav.querySelector('ol')).toBeInTheDocument();
    expect(screen.getAllByRole('listitem')).toHaveLength(3);
    expect(container.querySelector('.breadcrumbsOverflow')).not.toBeInTheDocument();
  });

  it('works without a ThemeProvider', () => {
    renderTrail(2);
    expect(screen.getByRole('navigation')).toBeInTheDocument();
  });

  it('marks the last entry as the current page and the others as links', () => {
    renderTrail(3);
    expect(screen.getAllByRole('link').map((link) => link.textContent)).toEqual(['Home', 'Products']);
    const current = screen.getByText('Hardware').closest('[aria-current]');
    expect(current).toHaveAttribute('aria-current', 'page');
  });

  it('keeps the current page an entry sets itself', () => {
    render(
      <Breadcrumbs>
        <Breadcrumb href="/a" current>
          A
        </Breadcrumb>
        <Breadcrumb href="/b">B</Breadcrumb>
      </Breadcrumbs>,
    );
    expect(screen.getByText('A').closest('[aria-current]')).toHaveAttribute('aria-current', 'page');
  });

  it('uses aria-label as the name of the trail', () => {
    renderTrail(2, { 'aria-label': 'Fil d’Ariane' });
    expect(screen.getByRole('navigation', { name: 'Fil d’Ariane' })).toBeInTheDocument();
  });

  it('ignores children that are not entries', () => {
    render(
      <Breadcrumbs>
        {null}
        <Breadcrumb href="/">Home</Breadcrumb>
        text
        <Breadcrumb>Here</Breadcrumb>
      </Breadcrumbs>,
    );
    expect(screen.getAllByRole('listitem')).toHaveLength(2);
  });

  describe('overflow', () => {
    it('does not collapse a trail of maxItems entries', () => {
      const { container } = renderTrail(5);
      expect(container.querySelector('.breadcrumbsOverflow')).not.toBeInTheDocument();
      expect(screen.getAllByRole('listitem')).toHaveLength(5);
    });

    it('collapses the middle levels past maxItems, keeping the first and the last two', () => {
      renderTrail(6);
      const shown = screen.getAllByRole('listitem').map((item) => item.textContent);
      expect(shown).toEqual(['Home', '', 'Business', 'ThinkBook']);
      expect(screen.getByRole('button', { name: 'Show 3 more levels' })).toBeInTheDocument();
    });

    it('lists the collapsed levels as links in a menu, top to bottom', async () => {
      const user = userEvent.setup();
      renderTrail(6);
      await user.click(screen.getByRole('button', { name: 'Show 3 more levels' }));
      const items = await screen.findAllByRole('menuitem');
      expect(items.map((item) => item.textContent)).toEqual(['Products', 'Hardware', 'Laptops']);
      expect(items[0]).toHaveAttribute('href', '/products');
    });

    it('closes the menu with Escape', async () => {
      const user = userEvent.setup();
      renderTrail(6);
      await user.click(screen.getByRole('button', { name: 'Show 3 more levels' }));
      await screen.findAllByRole('menuitem');
      await user.keyboard('{Escape}');
      await waitFor(() => expect(screen.queryByRole('menu')).not.toBeInTheDocument());
    });

    it('respects maxItems, itemsBeforeCollapse and itemsAfterCollapse', () => {
      renderTrail(6, { maxItems: 3, itemsBeforeCollapse: 2, itemsAfterCollapse: 1 });
      const shown = screen.getAllByRole('listitem').map((item) => item.textContent);
      expect(shown).toEqual(['Home', 'Products', '', 'ThinkBook']);
      expect(screen.getByRole('button', { name: 'Show 3 more levels' })).toBeInTheDocument();
    });

    it('names a single collapsed level in the singular', () => {
      renderTrail(4, { maxItems: 3, itemsBeforeCollapse: 1, itemsAfterCollapse: 2 });
      expect(screen.getByRole('button', { name: 'Show 1 more level' })).toBeInTheDocument();
    });

    it('does not collapse when the kept entries leave nothing to hide', () => {
      const { container } = renderTrail(6, { maxItems: 3, itemsBeforeCollapse: 3, itemsAfterCollapse: 3 });
      expect(container.querySelector('.breadcrumbsOverflow')).not.toBeInTheDocument();
      expect(screen.getAllByRole('listitem')).toHaveLength(6);
    });

    it('uses overflowLabel as the name of the button', () => {
      renderTrail(6, { overflowLabel: (count) => `${count} weitere Ebenen` });
      expect(screen.getByRole('button', { name: '3 weitere Ebenen' })).toBeInTheDocument();
    });
  });

  it('merges a custom className and forwards other attributes', () => {
    renderTrail(2, { className: 'custom', id: 'trail' });
    const nav = screen.getByRole('navigation');
    expect(nav).toHaveClass('breadcrumbsRoot', 'custom');
    expect(nav).toHaveAttribute('id', 'trail');
  });

  describe('accessibility', () => {
    it.each([
      ['short trail', 3],
      ['collapsed trail', 6],
    ])('has no accessibility violations (%s)', async (_name, count) => {
      const { container } = renderTrail(count);
      expect(await axe(container)).toHaveNoViolations();
    });
  });
});
