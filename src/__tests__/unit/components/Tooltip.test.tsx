// url=https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3--POC-?node-id=1338-465763
// source=src/components/Button/Button.tsx
// component=Button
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
import { describe, expect, it } from 'vitest';
import { axe } from '../../axe';
import { Tooltip, TooltipSize } from '../../../components/Tooltip';

const renderTooltip = (props: Partial<React.ComponentProps<typeof Tooltip>> = {}) =>
  render(
    <Tooltip title="Add item" {...props}>
      <button type="button" aria-label="Add item">
        +
      </button>
    </Tooltip>
  );

describe('Tooltip', () => {
  it('stays closed until the trigger is hovered, then shows its title', async () => {
    const user = userEvent.setup();
    renderTooltip();
    expect(screen.queryByText('Add item', { selector: '.tooltipPopup' })).toBeNull();
    await user.hover(screen.getByRole('button'));
    expect(await screen.findByText('Add item', { selector: '.tooltipPopup' })).toBeInTheDocument();
  });

  it('shows when the trigger gets keyboard focus', async () => {
    const user = userEvent.setup();
    renderTooltip();
    await user.tab();
    expect(await screen.findByText('Add item', { selector: '.tooltipPopup' })).toBeInTheDocument();
  });

  it('renders open with the Figma defaults and the root part', () => {
    renderTooltip({ defaultOpen: true });
    const popup = screen.getByText('Add item', { selector: '.tooltipPopup' });
    expect(popup).toHaveAttribute('part', 'root');
    expect(popup).toHaveAttribute('data-size', TooltipSize.Medium);
  });

  it.each(Object.values(TooltipSize))('reflects the %s size', (size) => {
    renderTooltip({ defaultOpen: true, size });
    expect(screen.getByText('Add item', { selector: '.tooltipPopup' })).toHaveAttribute('data-size', size);
  });

  it('does not open when disabled', async () => {
    const user = userEvent.setup();
    renderTooltip({ disabled: true });
    await user.hover(screen.getByRole('button'));
    expect(screen.queryByText('Add item', { selector: '.tooltipPopup' })).toBeNull();
  });

  it('merges className into the popup', () => {
    renderTooltip({ defaultOpen: true, className: 'custom' });
    expect(screen.getByText('Add item', { selector: '.tooltipPopup' })).toHaveClass('tooltipPopup', 'custom');
  });

  it('applies style to the popup', () => {
    renderTooltip({ defaultOpen: true, style: { width: '123px' } });
    expect(screen.getByText('Add item', { selector: '.tooltipPopup' })).toHaveStyle({ width: '123px' });
  });

  it('keeps the trigger ref', () => {
    const ref = createRef<HTMLButtonElement>();
    render(
      <Tooltip title="Add item">
        <button type="button" ref={ref}>
          +
        </button>
      </Tooltip>
    );
    expect(ref.current).toBe(screen.getByRole('button'));
  });

  it('has no accessibility violations', async () => {
    const { container } = renderTooltip({ defaultOpen: true });
    expect(await axe(container)).toHaveNoViolations();
  });
});
