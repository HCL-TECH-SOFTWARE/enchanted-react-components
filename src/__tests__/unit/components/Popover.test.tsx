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

import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { axe } from '../../axe';
import { Button } from '../../../components/Button';
import { Popover, PopoverAlign, PopoverSide } from '../../../components/Popover';
import { ShadowRootType, ThemeMode, ThemeProvider } from '../../../theme';

describe('Popover', () => {
  it('renders only its trigger while closed', () => {
    render(<Popover trigger={<Button>Show</Button>} title="Title" />);
    expect(screen.getByRole('button', { name: 'Show' })).toBeInTheDocument();
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('renders an accessible popover with the title and description when open', () => {
    render(<Popover open title="Tip" description="Drag a column header." />);
    const popover = screen.getByRole('dialog', { name: 'Tip' });
    expect(screen.getByRole('heading', { name: 'Tip' })).toBeInTheDocument();
    expect(popover).toHaveAccessibleDescription('Drag a column header.');
  });

  it('renders only the text that is given', () => {
    const { rerender } = render(<Popover open title="Only title" />);
    expect(screen.getByText('Only title')).toBeInTheDocument();
    expect(screen.getByRole('dialog')).not.toHaveAccessibleDescription();

    rerender(<Popover open description="Only description" />);
    expect(screen.queryByRole('heading')).not.toBeInTheDocument();
    expect(screen.getByText('Only description')).toBeInTheDocument();
  });

  it('applies the Figma defaults and exposes the root part', () => {
    render(<Popover open title="Title" />);
    const popover = screen.getByRole('dialog');
    expect(popover).toHaveAttribute('data-side', PopoverSide.Bottom);
    expect(popover).toHaveAttribute('data-align', PopoverAlign.Center);
    expect(popover).toHaveAttribute('part', 'root');
    expect(popover).not.toHaveAttribute('data-inverse');
    expect(screen.getByRole('button', { name: 'Close' })).toBeInTheDocument();
    // The arrow has no role or name, so it is found by its class.
    expect(popover.querySelector('.popoverArrow')).toBeInTheDocument();
  });

  it.each(Object.values(PopoverSide))('reflects the %s side', (side) => {
    render(<Popover open side={side} title="Title" />);
    expect(screen.getByRole('dialog')).toHaveAttribute('data-side', side);
  });

  it.each(Object.values(PopoverAlign))('reflects the %s alignment', (align) => {
    render(<Popover open align={align} title="Title" />);
    expect(screen.getByRole('dialog')).toHaveAttribute('data-align', align);
  });

  it('marks the inverse surface and passes it to the close button', () => {
    render(<Popover open inverse title="Title" />);
    expect(screen.getByRole('dialog')).toHaveAttribute('data-inverse');
    expect(screen.getByRole('button', { name: 'Close' })).toHaveAttribute('data-inverse');
  });

  it('hides the arrow and the close button when turned off', () => {
    render(<Popover open showArrow={false} showClose={false} title="Title" />);
    const popover = screen.getByRole('dialog');
    expect(popover.querySelector('.popoverArrow')).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Close' })).not.toBeInTheDocument();
  });

  it('renders the children slot below the text', () => {
    render(
      <Popover open title="Step" description="Pick a name.">
        <button type="button">Next</button>
      </Popover>,
    );
    expect(screen.getByRole('button', { name: 'Next' })).toBeInTheDocument();
  });

  it('uses a translatable close label', () => {
    render(<Popover open closeLabel="Schließen" title="Title" />);
    expect(screen.getByRole('button', { name: 'Schließen' })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Close' })).not.toBeInTheDocument();
  });

  it('merges className and forwards popupProps to the popup', () => {
    render(<Popover open className="custom" popupProps={{ 'aria-label': 'Hint', id: 'tip' }} description="Text" />);
    const popover = screen.getByRole('dialog', { name: 'Hint' });
    expect(popover).toHaveClass('popoverRoot', 'custom');
    expect(popover).toHaveAttribute('id', 'tip');
  });

  describe('opening and closing', () => {
    it('opens from its trigger and reports the change', async () => {
      const user = userEvent.setup();
      const onOpenChange = vi.fn();
      render(<Popover trigger={<Button>Show</Button>} onOpenChange={onOpenChange} title="Title" />);
      await user.click(screen.getByRole('button', { name: 'Show' }));
      expect(onOpenChange).toHaveBeenCalledWith(true, expect.anything());
      expect(await screen.findByRole('dialog', { name: 'Title' })).toBeInTheDocument();
    });

    it('can start open and closes with the close button', async () => {
      const user = userEvent.setup();
      render(<Popover defaultOpen trigger={<Button>Show</Button>} title="Title" />);
      await user.click(await screen.findByRole('button', { name: 'Close' }));
      await vi.waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    });

    it('closes with Escape', async () => {
      const user = userEvent.setup();
      const onOpenChange = vi.fn();
      render(<Popover open onOpenChange={onOpenChange} title="Title" />);
      await user.keyboard('{Escape}');
      expect(onOpenChange).toHaveBeenCalledWith(false, expect.anything());
    });

    it('stays open until the parent updates `open` when controlled', async () => {
      const user = userEvent.setup();
      render(<Popover open title="Title" />);
      await user.click(screen.getByRole('button', { name: 'Close' }));
      expect(screen.getByRole('dialog')).toBeInTheDocument();
    });

    it('moves focus into the popover when it opens', async () => {
      render(<Popover open title="Title" />);
      const popover = screen.getByRole('dialog');
      await vi.waitFor(() => expect(popover).toContainElement(document.activeElement as HTMLElement));
    });
  });

  it('renders the popup inside the themed host so it keeps tokens and styles', async () => {
    const { container } = render(
      <ThemeProvider mode={ThemeMode.Light} shadowRootType={ShadowRootType.None}>
        <Popover open title="Title" />
      </ThemeProvider>,
    );
    const host = container.querySelector('[data-theme]') as HTMLElement;
    await vi.waitFor(() => expect(host).toContainElement(screen.getByRole('dialog')));
  });

  it('has no detectable accessibility violations', async () => {
    render(<Popover open title="Title" description="Description text" />);
    expect(await axe(screen.getByRole('dialog'))).toHaveNoViolations();
  });

  it('has no detectable accessibility violations when inverse and without a close button', async () => {
    render(<Popover open inverse showClose={false} showArrow={false} title="Title" />);
    expect(await axe(screen.getByRole('dialog'))).toHaveNoViolations();
  });
});
