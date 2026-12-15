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
import {
  SectionHeader,
  SectionHeaderSize,
  SectionHeaderSurface,
} from '../../../components/SectionHeader';

const renderHeader = (props: Partial<React.ComponentProps<typeof SectionHeader>> = {}) =>
  render(<SectionHeader title="Pricing" {...props} />);

describe('SectionHeader', () => {
  it('renders a header with the small size and canvas surface by default', () => {
    renderHeader();
    const header = screen.getByRole('banner');
    expect(header).toHaveClass('sectionHeaderRoot');
    expect(header).toHaveAttribute('part', 'root');
    expect(header).toHaveAttribute('data-size', SectionHeaderSize.Small);
    expect(header).toHaveAttribute('data-surface', SectionHeaderSurface.Canvas);
    expect(header).toHaveAttribute('data-divider');
  });

  it.each(Object.values(SectionHeaderSize))('reflects the %s size', (size) => {
    renderHeader({ size });
    expect(screen.getByRole('banner')).toHaveAttribute('data-size', size);
  });

  it.each(Object.values(SectionHeaderSurface))('reflects the %s surface', (surface) => {
    renderHeader({ surface });
    expect(screen.getByRole('banner')).toHaveAttribute('data-surface', surface);
  });

  it('renders the title as a level 2 heading, or the level given', () => {
    const { rerender } = renderHeader();
    expect(screen.getByRole('heading', { level: 2, name: 'Pricing' })).toBeInTheDocument();
    rerender(<SectionHeader title="Pricing" titleLevel={4} />);
    expect(screen.getByRole('heading', { level: 4, name: 'Pricing' })).toBeInTheDocument();
  });

  it('hides the divider with showDivider off', () => {
    renderHeader({ showDivider: false });
    expect(screen.getByRole('banner')).not.toHaveAttribute('data-divider');
  });

  it('hides the whole start group with showTitle off', () => {
    renderHeader({ showTitle: false, showBackButton: true, showHelp: true });
    expect(screen.queryByRole('heading')).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Back' })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Help' })).not.toBeInTheDocument();
  });

  it('shows the icon only while showIcon is on', () => {
    const { rerender } = renderHeader({ icon: <svg data-testid="icon" /> });
    expect(screen.getByTestId('icon')).toBeInTheDocument();
    rerender(<SectionHeader title="Pricing" icon={<svg data-testid="icon" />} showIcon={false} />);
    expect(screen.queryByTestId('icon')).not.toBeInTheDocument();
  });

  it('shows the back and help buttons on request and reports their clicks', async () => {
    const onBackClick = vi.fn();
    const onHelpClick = vi.fn();
    renderHeader({ showBackButton: true, showHelp: true, onBackClick, onHelpClick });
    await userEvent.click(screen.getByRole('button', { name: 'Back' }));
    await userEvent.click(screen.getByRole('button', { name: 'Help' }));
    expect(onBackClick).toHaveBeenCalledOnce();
    expect(onHelpClick).toHaveBeenCalledOnce();
  });

  it('hides the back and help buttons by default', () => {
    renderHeader();
    expect(screen.queryByRole('button', { name: 'Back' })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Help' })).not.toBeInTheDocument();
  });

  it('shows the close button by default, reports its click and can hide it', async () => {
    const onClose = vi.fn();
    const { rerender } = renderHeader({ onClose });
    await userEvent.click(screen.getByRole('button', { name: 'Close' }));
    expect(onClose).toHaveBeenCalledOnce();
    rerender(<SectionHeader title="Pricing" showClose={false} />);
    expect(screen.queryByRole('button', { name: 'Close' })).not.toBeInTheDocument();
  });

  it('translates the button labels', () => {
    renderHeader({
      showBackButton: true,
      showHelp: true,
      backLabel: 'Zurück',
      helpLabel: 'Hilfe',
      closeLabel: 'Schließen',
    });
    expect(screen.getByRole('button', { name: 'Zurück' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Hilfe' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Schließen' })).toBeInTheDocument();
  });

  it('renders the tabs slot, and an empty slot as flexible space', () => {
    const { container, rerender } = renderHeader({ tabs: <div data-testid="tabs" /> });
    expect(screen.getByTestId('tabs')).toBeInTheDocument();
    rerender(<SectionHeader title="Pricing" />);
    expect(container.querySelector('.sectionHeaderTabs')).toBeEmptyDOMElement();
  });

  it('renders the actions slot only while showActions is on', () => {
    const { rerender } = renderHeader({ actions: <button type="button">Maximize</button> });
    expect(screen.getByRole('button', { name: 'Maximize' })).toBeInTheDocument();
    rerender(
      <SectionHeader title="Pricing" showActions={false} actions={<button type="button">Maximize</button>} />,
    );
    expect(screen.queryByRole('button', { name: 'Maximize' })).not.toBeInTheDocument();
  });

  it('merges className, forwards the ref and passes other props through', () => {
    const ref = createRef<HTMLElement>();
    renderHeader({ className: 'custom', ref, 'aria-label': 'Area header' });
    const header = screen.getByRole('banner');
    expect(header).toHaveClass('sectionHeaderRoot', 'custom');
    expect(header).toHaveAttribute('aria-label', 'Area header');
    expect(ref.current).toBe(header);
  });

  it('has no accessibility violations', async () => {
    const { container } = renderHeader({
      showBackButton: true,
      showHelp: true,
      icon: <svg aria-hidden="true" />,
      actions: <button type="button">Maximize</button>,
    });
    expect(await axe(container)).toHaveNoViolations();
  });
});
