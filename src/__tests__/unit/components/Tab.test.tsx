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
import { Badge, BadgeBackground } from '../../../components/Badge';
import { Tab } from '../../../components/Tab';
import { Tabs } from '../../../components/Tabs';

describe('Tab', () => {
  it('renders its label as a tab and marks the selected one', () => {
    render(
      <Tabs defaultValue="a">
        <Tab value="a">Overview</Tab>
        <Tab value="b">Activity</Tab>
      </Tabs>
    );
    const selected = screen.getByRole('tab', { name: 'Overview' });
    expect(selected).toHaveAttribute('aria-selected', 'true');
    expect(selected).toHaveAttribute('data-active');
    expect(screen.getByRole('tab', { name: 'Activity' })).toHaveAttribute('aria-selected', 'false');
  });

  it('exposes the root as the `root` part for ::part styling', () => {
    render(
      <Tabs defaultValue="a">
        <Tab value="a">Overview</Tab>
      </Tabs>
    );
    expect(screen.getByRole('tab')).toHaveAttribute('part', 'root');
  });

  it('selects a tab when it is clicked', async () => {
    const user = userEvent.setup();
    render(
      <Tabs defaultValue="a">
        <Tab value="a">Overview</Tab>
        <Tab value="b">Activity</Tab>
      </Tabs>
    );
    await user.click(screen.getByRole('tab', { name: 'Activity' }));
    expect(screen.getByRole('tab', { name: 'Activity' })).toHaveAttribute('aria-selected', 'true');
  });

  it('reads the orientation from Tabs', () => {
    render(
      <Tabs defaultValue="a" orientation="vertical">
        <Tab value="a">Overview</Tab>
      </Tabs>
    );
    expect(screen.getByRole('tab')).toHaveAttribute('data-orientation', 'vertical');
  });

  it('shows a start icon and a badge around the label', () => {
    render(
      <Tabs defaultValue="a">
        <Tab
          value="a"
          aria-label="Inbox, 3 new"
          startIcon={<svg data-testid="icon" />}
          badge={<Badge background={BadgeBackground.None}>3</Badge>}
        >
          Inbox
        </Tab>
      </Tabs>
    );
    expect(screen.getByTestId('icon')).toBeInTheDocument();
    expect(screen.getByText('3')).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: 'Inbox, 3 new' })).toBeInTheDocument();
  });

  it('renders an icon-only tab without a label', () => {
    render(
      <Tabs defaultValue="a">
        <Tab value="a" aria-label="Settings" startIcon={<svg data-testid="icon" />} />
      </Tabs>
    );
    expect(screen.getByRole('tab', { name: 'Settings' })).toBeInTheDocument();
    expect(document.querySelector('.tabText')).toBeNull();
  });

  it('shows a tooltip with the aria-label on hover when showTooltip is on', async () => {
    const user = userEvent.setup();
    render(
      <Tabs defaultValue="a" orientation="vertical">
        <Tab value="a" aria-label="Settings" showTooltip startIcon={<svg />} />
      </Tabs>
    );
    expect(screen.getByRole('tab', { name: 'Settings' })).toHaveAttribute('part', 'root');
    await user.hover(screen.getByRole('tab'));
    expect(await screen.findByText('Settings', { selector: '.tooltipPopup' })).toBeInTheDocument();
  });

  it('falls back to the label for the tooltip when there is no aria-label', async () => {
    const user = userEvent.setup();
    render(
      <Tabs defaultValue="a">
        <Tab value="a" showTooltip>
          Overview
        </Tab>
      </Tabs>
    );
    await user.hover(screen.getByRole('tab'));
    expect(await screen.findByText('Overview', { selector: '.tooltipPopup' })).toBeInTheDocument();
  });

  it('does not select a disabled tab', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(
      <Tabs defaultValue="a" onValueChange={onValueChange}>
        <Tab value="a">Overview</Tab>
        <Tab value="b" disabled>
          Activity
        </Tab>
      </Tabs>
    );
    const disabled = screen.getByRole('tab', { name: 'Activity' });
    expect(disabled).toHaveAttribute('data-disabled');
    await user.click(disabled);
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it('merges a string or function className and forwards the ref', () => {
    const ref = createRef<HTMLElement>();
    render(
      <Tabs defaultValue="a">
        <Tab value="a" className="custom" ref={ref}>
          One
        </Tab>
        <Tab value="b" className={(state) => (state.active ? 'on' : 'off')}>
          Two
        </Tab>
      </Tabs>
    );
    expect(screen.getByRole('tab', { name: 'One' })).toHaveClass('tabRoot', 'custom');
    expect(ref.current).toBe(screen.getByRole('tab', { name: 'One' }));
    expect(screen.getByRole('tab', { name: 'Two' })).toHaveClass('tabRoot', 'off');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <Tabs
        defaultValue="a"
        panels={<div role="tabpanel" />}
      >
        <Tab value="a">Overview</Tab>
        <Tab value="b">Activity</Tab>
      </Tabs>
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});
