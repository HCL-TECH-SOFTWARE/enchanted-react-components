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
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { axe } from '../../axe';
import { ButtonColor, ButtonVariant } from '../../../components/Button';
import { FilterButton, FilterButtonSize } from '../../../components/FilterButton';
import { Menu, MenuItem } from '../../../components/Menu';
import { Popover } from '../../../components/Popover';

describe('FilterButton', () => {
  it('renders its label as an outlined, neutral Button with the Figma defaults', () => {
    render(<FilterButton>Status</FilterButton>);
    const button = screen.getByRole('button', { name: 'Status' });
    expect(button).toHaveClass('buttonRoot', 'filterButtonRoot');
    expect(button).toHaveAttribute('data-variant', ButtonVariant.Outlined);
    expect(button).toHaveAttribute('data-color', ButtonColor.Neutral);
    expect(button).toHaveAttribute('data-size', FilterButtonSize.Medium);
    expect(button).not.toHaveAttribute('data-inverse');
    expect(button).not.toHaveAttribute('data-pressed');
    expect(button).not.toHaveAttribute('aria-pressed');
    expect(button).not.toBeDisabled();
  });

  it('exposes the root as the `root` part for ::part styling', () => {
    render(<FilterButton>Status</FilterButton>);
    expect(screen.getByRole('button')).toHaveAttribute('part', 'root');
  });

  it.each(Object.values(FilterButtonSize))('reflects the %s size', (size) => {
    render(<FilterButton size={size}>Status</FilterButton>);
    expect(screen.getByRole('button')).toHaveAttribute('data-size', size);
  });

  it('marks an inverse button', () => {
    render(<FilterButton inverse>Status</FilterButton>);
    expect(screen.getByRole('button')).toHaveAttribute('data-inverse', 'true');
  });

  it('shows the pressed look with `pressed`, and is no toggle while not pressed', () => {
    const { rerender } = render(<FilterButton pressed>Status</FilterButton>);
    const button = screen.getByRole('button', { name: 'Status' });
    expect(button).toHaveAttribute('data-pressed', 'true');
    expect(button).toHaveAttribute('aria-pressed', 'true');

    rerender(<FilterButton pressed={false}>Status</FilterButton>);
    expect(button).not.toHaveAttribute('data-pressed');
    expect(button).not.toHaveAttribute('aria-pressed');
  });

  it('shows the count only when one is given', () => {
    const { rerender } = render(<FilterButton>Status</FilterButton>);
    expect(screen.getByRole('button')).toHaveTextContent(/^Status$/);

    rerender(<FilterButton count="3">Status</FilterButton>);
    expect(screen.getByText('3')).toBeInTheDocument();
  });

  it('renders the default caret end icon, and hides it with `showEndIcon={false}`', () => {
    const { rerender } = render(<FilterButton>Status</FilterButton>);
    expect(screen.getByRole('button').querySelector('svg')).not.toBeNull();

    rerender(<FilterButton showEndIcon={false}>Status</FilterButton>);
    expect(screen.getByRole('button').querySelector('svg')).toBeNull();
  });

  it('renders the start icon, label, count and end icon in Figma order', () => {
    render(
      <FilterButton startIcon={<span data-testid="start" />} count="2" endIcon={<span data-testid="end" />}>
        Status
      </FilterButton>,
    );
    const parts = Array.from(screen.getByRole('button').children);
    expect(parts).toHaveLength(3);
    expect(parts[0]).toContainElement(screen.getByTestId('start'));
    // Button's label slot holds the label and then the count.
    expect(Array.from(parts[1]?.children ?? []).map((part) => part.textContent)).toEqual(['Status', '2']);
    expect(parts[2]).toContainElement(screen.getByTestId('end'));
  });

  it('renders no start icon unless one is given', () => {
    render(<FilterButton showEndIcon={false}>Status</FilterButton>);
    expect(screen.getByRole('button').children).toHaveLength(1);
  });

  it('renders a count without a label', () => {
    render(<FilterButton count="2" showEndIcon={false} aria-label="2 filters applied" />);
    expect(screen.getByRole('button', { name: '2 filters applied' })).toHaveTextContent(/^2$/);
  });

  it('renders no label slot when there is neither a label nor a count', () => {
    render(<FilterButton showEndIcon={false} aria-label="Filter" />);
    expect(screen.getByRole('button', { name: 'Filter' })).toBeEmptyDOMElement();
  });

  it('uses `aria-label` as the accessible name so the count is announced with its meaning', () => {
    render(
      <FilterButton count="2" aria-label="Status, 2 filters applied">
        Status
      </FilterButton>,
    );
    expect(screen.getByRole('button', { name: 'Status, 2 filters applied' })).toBeInTheDocument();
  });

  it('calls onClick, also from Enter and Space', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(<FilterButton onClick={onClick}>Status</FilterButton>);
    await user.click(screen.getByRole('button', { name: 'Status' }));
    await user.tab();
    await user.tab({ shift: true });
    expect(screen.getByRole('button')).toHaveFocus();
    await user.keyboard('{Enter}');
    await user.keyboard(' ');
    expect(onClick).toHaveBeenCalledTimes(3);
  });

  it('does not fire when disabled', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <FilterButton disabled onClick={onClick}>
        Status
      </FilterButton>,
    );
    const button = screen.getByRole('button', { name: 'Status' });
    await user.click(button);
    expect(onClick).not.toHaveBeenCalled();
    expect(button).toBeDisabled();
    expect(button).toHaveAttribute('data-disabled');
  });

  it('forwards ref, className, data and aria attributes to the button', () => {
    const ref = createRef<HTMLButtonElement>();
    render(
      <FilterButton ref={ref} className="custom" data-testid="filter" aria-describedby="hint">
        Status
      </FilterButton>,
    );
    const button = screen.getByTestId('filter');
    expect(ref.current).toBe(button);
    expect(button).toHaveClass('filterButtonRoot', 'custom');
    expect(button).toHaveAttribute('aria-describedby', 'hint');
  });

  it('merges a className function with its own class', () => {
    render(<FilterButton className={() => 'from-state'}>Status</FilterButton>);
    expect(screen.getByRole('button')).toHaveClass('filterButtonRoot', 'from-state');
  });

  it('opens a Menu as its trigger and marks itself open while the menu is open', async () => {
    const user = userEvent.setup();
    render(
      <Menu trigger={<FilterButton count="1">Status</FilterButton>}>
        <MenuItem showCheckbox checked closeOnClick={false}>
          Open
        </MenuItem>
      </Menu>,
    );
    const button = screen.getByRole('button', { name: /Status/ });
    expect(button).not.toHaveAttribute('data-popup-open');
    expect(button).not.toHaveAttribute('data-pressed');
    await user.click(button);
    expect(await screen.findByRole('menu')).toBeInTheDocument();
    expect(button).toHaveAttribute('data-popup-open');
    expect(button).toHaveAttribute('data-active', 'true');
    expect(button).not.toHaveAttribute('data-pressed');
    expect(button).toHaveAttribute('aria-expanded', 'true');
    // The open popup is portaled outside any landmark, so the page-level `region` rule does not apply.
    expect(await axe(document.body, { rules: { region: { enabled: false } } })).toHaveNoViolations();

    await user.keyboard('{Escape}');
    await waitFor(() => expect(screen.queryByRole('menu')).not.toBeInTheDocument());
    expect(button).not.toHaveAttribute('data-popup-open');
    expect(button).not.toHaveAttribute('data-active');
  });

  it('opens a Popover as its trigger', async () => {
    const user = userEvent.setup();
    render(<Popover trigger={<FilterButton>Date</FilterButton>} title="Date range" showClose={false} />);
    await user.click(screen.getByRole('button', { name: 'Date' }));
    expect(await screen.findByText('Date range')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Date' })).toHaveAttribute('data-active', 'true');
    expect(screen.getByRole('button', { name: 'Date' })).not.toHaveAttribute('data-pressed');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <FilterButton count="2" aria-label="Status, 2 filters applied">
        Status
      </FilterButton>,
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  it('has no accessibility violations when disabled, pressed or inverse', async () => {
    const { container } = render(
      <>
        <FilterButton disabled>Status</FilterButton>
        <FilterButton pressed>Owner</FilterButton>
        <FilterButton inverse size={FilterButtonSize.Small}>
          Type
        </FilterButton>
      </>,
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});
