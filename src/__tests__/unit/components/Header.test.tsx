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
import { Header, HeaderSize, HeaderSurface } from '../../../components/Header';

const renderHeader = (props: Partial<React.ComponentProps<typeof Header>> = {}) =>
  render(<Header label="Customers" {...props} />);

describe('Header', () => {
  it('renders a header with the medium size and primary surface by default', () => {
    renderHeader();
    const header = screen.getByRole('banner');
    expect(header).toHaveClass('headerRoot');
    expect(header).toHaveAttribute('part', 'root');
    expect(header).toHaveAttribute('data-size', HeaderSize.Medium);
    expect(header).toHaveAttribute('data-surface', HeaderSurface.Primary);
    expect(header).not.toHaveAttribute('data-divider');
  });

  it.each(Object.values(HeaderSize))('reflects the %s size', (size) => {
    renderHeader({ size });
    expect(screen.getByRole('banner')).toHaveAttribute('data-size', size);
  });

  it.each(Object.values(HeaderSurface))('reflects the %s surface', (surface) => {
    renderHeader({ surface });
    expect(screen.getByRole('banner')).toHaveAttribute('data-surface', surface);
  });

  it('renders the label as a level 1 heading, or the level given', () => {
    const { rerender } = renderHeader();
    expect(screen.getByRole('heading', { level: 1, name: 'Customers' })).toBeInTheDocument();
    rerender(<Header label="Customers" labelLevel={3} />);
    expect(screen.getByRole('heading', { level: 3, name: 'Customers' })).toBeInTheDocument();
  });

  it('shows the back button by default, reports its click and can hide it', async () => {
    const onBackClick = vi.fn();
    const { rerender } = renderHeader({ onBackClick });
    await userEvent.click(screen.getByRole('button', { name: 'Back' }));
    expect(onBackClick).toHaveBeenCalledOnce();
    rerender(<Header label="Customers" showBackButton={false} />);
    expect(screen.queryByRole('button', { name: 'Back' })).not.toBeInTheDocument();
  });

  it('shows the icon only while showIcon is on and an icon is given', () => {
    const { rerender } = renderHeader({ icon: <svg data-testid="icon" /> });
    expect(screen.getByTestId('icon')).toBeInTheDocument();
    rerender(<Header label="Customers" icon={<svg data-testid="icon" />} showIcon={false} />);
    expect(screen.queryByTestId('icon')).not.toBeInTheDocument();
  });

  it('shows the breadcrumbs only while showBreadcrumbs is on', () => {
    const { rerender } = renderHeader({ breadcrumbs: <nav aria-label="Trail" /> });
    expect(screen.getByRole('navigation', { name: 'Trail' })).toBeInTheDocument();
    rerender(<Header label="Customers" breadcrumbs={<nav aria-label="Trail" />} showBreadcrumbs={false} />);
    expect(screen.queryByRole('navigation', { name: 'Trail' })).not.toBeInTheDocument();
  });

  it('shows the default avatar, or the one given, while showAvatar is on', () => {
    const { container, rerender } = renderHeader();
    expect(container.querySelector('.avatarRoot')).not.toBeInTheDocument();
    rerender(<Header label="Customers" showAvatar />);
    expect(container.querySelector('.avatarRoot')).toHaveAttribute('data-size', '32px');
    expect(container.querySelector('.avatarRoot')).toHaveAttribute('data-variant', 'circular');
    rerender(<Header label="Customers" showAvatar avatar={<span data-testid="avatar" />} />);
    expect(screen.getByTestId('avatar')).toBeInTheDocument();
    expect(container.querySelector('.avatarRoot')).not.toBeInTheDocument();
  });

  it('shows the description only while showDescription is on', () => {
    const { rerender } = renderHeader({ description: '16 participants' });
    expect(screen.queryByText('16 participants')).not.toBeInTheDocument();
    rerender(<Header label="Customers" description="16 participants" showDescription />);
    expect(screen.getByText('16 participants')).toBeInTheDocument();
  });

  it('shows the edit button on request and reports its click', async () => {
    const onEditClick = vi.fn();
    const { rerender } = renderHeader({ onEditClick });
    expect(screen.queryByRole('button', { name: 'Edit' })).not.toBeInTheDocument();
    rerender(<Header label="Customers" showEditButton onEditClick={onEditClick} />);
    await userEvent.click(screen.getByRole('button', { name: 'Edit' }));
    expect(onEditClick).toHaveBeenCalledOnce();
  });

  it('shows the tag only while showTag is on', () => {
    const { rerender } = renderHeader({ tag: <span>Draft</span> });
    expect(screen.queryByText('Draft')).not.toBeInTheDocument();
    rerender(<Header label="Customers" showTag tag={<span>Draft</span>} />);
    expect(screen.getByText('Draft')).toBeInTheDocument();
  });

  it('translates the button labels', () => {
    renderHeader({ showEditButton: true, backLabel: 'Zurück', editLabel: 'Bearbeiten' });
    expect(screen.getByRole('button', { name: 'Zurück' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Bearbeiten' })).toBeInTheDocument();
  });

  it('renders the actions slot only while showActions is on', () => {
    const { rerender } = renderHeader({ actions: <button type="button">Add</button> });
    expect(screen.getByRole('button', { name: 'Add' })).toBeInTheDocument();
    rerender(<Header label="Customers" showActions={false} actions={<button type="button">Add</button>} />);
    expect(screen.queryByRole('button', { name: 'Add' })).not.toBeInTheDocument();
  });

  it('shows the subheader only while showSubheader is on', () => {
    const { rerender } = renderHeader({ subheader: 'Intro text' });
    expect(screen.queryByText('Intro text')).not.toBeInTheDocument();
    rerender(<Header label="Customers" subheader="Intro text" showSubheader />);
    expect(screen.getByText('Intro text')).toBeInTheDocument();
  });

  it('shows the tabs only while showTabs is on', () => {
    const { rerender } = renderHeader({ tabs: <div data-testid="tabs" /> });
    expect(screen.queryByTestId('tabs')).not.toBeInTheDocument();
    rerender(<Header label="Customers" showTabs tabs={<div data-testid="tabs" />} />);
    expect(screen.getByTestId('tabs')).toBeInTheDocument();
  });

  it('shows the divider with showDivider, or while scrolled', () => {
    const { rerender } = renderHeader({ showDivider: true });
    expect(screen.getByRole('banner')).toHaveAttribute('data-divider');
    rerender(<Header label="Customers" scrolled />);
    expect(screen.getByRole('banner')).toHaveAttribute('data-divider');
    rerender(<Header label="Customers" />);
    expect(screen.getByRole('banner')).not.toHaveAttribute('data-divider');
  });

  it('merges className, forwards the ref and passes other props through', () => {
    const ref = createRef<HTMLElement>();
    renderHeader({ className: 'custom', ref, 'aria-label': 'Page header' });
    const header = screen.getByRole('banner');
    expect(header).toHaveClass('headerRoot', 'custom');
    expect(header).toHaveAttribute('aria-label', 'Page header');
    expect(ref.current).toBe(header);
  });

  it('has no accessibility violations', async () => {
    const { container } = renderHeader({
      icon: <svg aria-hidden="true" />,
      showAvatar: true,
      showEditButton: true,
      showDescription: true,
      description: '16 participants',
      showSubheader: true,
      subheader: 'Intro text',
      showDivider: true,
      actions: <button type="button">Add</button>,
    });
    expect(await axe(container)).toHaveNoViolations();
  });
});
