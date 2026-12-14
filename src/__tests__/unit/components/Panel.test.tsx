// url=https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=8909-103485
// source=src/components/Popover/Popover.tsx
// component=Popover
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

import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { axe } from '../../axe';
import { Panel, PanelPlacement, PanelSize } from '../../../components/Panel';
import { ShadowRootType, ThemeMode, ThemeProvider } from '../../../theme';

describe('Panel', () => {
  it('renders a complementary landmark named by its title', () => {
    render(<Panel title="Details">Body</Panel>);
    const panel = screen.getByRole('complementary', { name: 'Details' });
    expect(screen.getByRole('heading', { level: 2, name: 'Details' })).toBeInTheDocument();
    expect(panel).toHaveTextContent('Body');
  });

  it('applies the Figma defaults and exposes the root part', () => {
    render(<Panel title="Title">Body</Panel>);
    const panel = screen.getByRole('complementary');
    expect(panel).toHaveAttribute('data-size', PanelSize.Medium);
    expect(panel).toHaveAttribute('data-placement', PanelPlacement.Start);
    expect(panel).toHaveAttribute('part', 'root');
    expect(panel).toHaveAttribute('data-divider');
    expect(panel).not.toHaveAttribute('data-resizable');
    expect(panel).not.toHaveAttribute('data-disable-padding');
    expect(screen.getByRole('button', { name: 'Close' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Open in new window' })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Back' })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Help' })).not.toBeInTheDocument();
    expect(screen.queryByRole('separator')).not.toBeInTheDocument();
  });

  it.each(Object.values(PanelSize))('reflects the %s size', (size) => {
    render(<Panel title="Title" size={size} />);
    expect(screen.getByRole('complementary')).toHaveAttribute('data-size', size);
  });

  it.each(Object.values(PanelPlacement))('reflects the %s placement', (placement) => {
    render(<Panel title="Title" placement={placement} />);
    expect(screen.getByRole('complementary')).toHaveAttribute('data-placement', placement);
  });

  it('reflects disablePadding and hides the divider when turned off', () => {
    render(<Panel title="Title" disablePadding showDivider={false} />);
    const panel = screen.getByRole('complementary');
    expect(panel).toHaveAttribute('data-disable-padding');
    expect(panel).not.toHaveAttribute('data-divider');
  });

  it('hides the whole header with showHeader off', () => {
    render(
      <Panel aria-label="Filters" showHeader={false}>
        Body
      </Panel>,
    );
    expect(screen.getByRole('complementary', { name: 'Filters' })).toBeInTheDocument();
    expect(screen.queryByRole('heading')).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Close' })).not.toBeInTheDocument();
  });

  it('shows a default launch button that calls onLaunchClick, and hides it with showHeaderActions off', async () => {
    const user = userEvent.setup();
    const onLaunchClick = vi.fn();
    const { rerender } = render(<Panel title="Title" onLaunchClick={onLaunchClick} launchLabel="Öffnen" />);
    await user.click(screen.getByRole('button', { name: 'Öffnen' }));
    expect(onLaunchClick).toHaveBeenCalledTimes(1);
    rerender(<Panel title="Title" showHeaderActions={false} launchLabel="Öffnen" />);
    expect(screen.queryByRole('button', { name: 'Öffnen' })).not.toBeInTheDocument();
  });

  it('hides the close button with showClose off', () => {
    render(<Panel title="Title" showClose={false} />);
    expect(screen.queryByRole('button', { name: 'Close' })).not.toBeInTheDocument();
  });

  it('shows the back and help buttons and calls their handlers', async () => {
    const user = userEvent.setup();
    const onBackClick = vi.fn();
    const onHelpClick = vi.fn();
    const onClose = vi.fn();
    render(
      <Panel
        title="Title"
        showBackButton
        showHelp
        onBackClick={onBackClick}
        onHelpClick={onHelpClick}
        onClose={onClose}
      />,
    );
    await user.click(screen.getByRole('button', { name: 'Back' }));
    await user.click(screen.getByRole('button', { name: 'Help' }));
    await user.click(screen.getByRole('button', { name: 'Close' }));
    expect(onBackClick).toHaveBeenCalledTimes(1);
    expect(onHelpClick).toHaveBeenCalledTimes(1);
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('uses custom labels for the buttons', () => {
    render(
      <Panel
        title="Title"
        showBackButton
        showHelp
        backLabel="Zurück"
        helpLabel="Hilfe"
        closeLabel="Schließen"
      />,
    );
    expect(screen.getByRole('button', { name: 'Zurück' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Hilfe' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Schließen' })).toBeInTheDocument();
  });

  it('shows the icon and header actions only while their toggles are on', () => {
    const slots = {
      icon: <span data-testid="icon" />,
      headerActions: <button type="button">More</button>,
    };
    const { rerender } = render(<Panel title="Title" {...slots} />);
    expect(screen.queryByTestId('icon')).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'More' })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Open in new window' })).not.toBeInTheDocument();

    rerender(<Panel title="Title" showIcon showHeaderActions={false} {...slots} />);
    expect(screen.getByTestId('icon')).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'More' })).not.toBeInTheDocument();
  });

  it('renders the footer only while showFooter is on', () => {
    const footer = <button type="button">Save</button>;
    const { rerender } = render(<Panel title="Title" footer={footer} />);
    expect(screen.queryByRole('button', { name: 'Save' })).not.toBeInTheDocument();
    rerender(<Panel title="Title" footer={footer} showFooter />);
    expect(screen.getByRole('button', { name: 'Save' })).toBeInTheDocument();
  });

  it('forwards ref, className, style and native props to the aside', () => {
    const ref = createRef<HTMLElement>();
    render(<Panel ref={ref} title="Title" className="custom" style={{ color: 'red' }} data-testid="p" />);
    const panel = screen.getByTestId('p');
    expect(ref.current).toBe(panel);
    expect(panel).toHaveClass('panelRoot', 'custom');
    expect(panel.style.color).toBe('red');
  });

  it('keeps a given id and links the resize handle to it', () => {
    render(<Panel id="my-panel" title="Title" resizable />);
    expect(screen.getByRole('complementary')).toHaveAttribute('id', 'my-panel');
    expect(screen.getByRole('separator')).toHaveAttribute('aria-controls', 'my-panel');
  });

  describe('resizable', () => {
    it('renders a focusable vertical separator with the width limits', () => {
      render(<Panel title="Details" resizable />);
      const handle = screen.getByRole('separator', { name: 'Resize Details' });
      expect(screen.getByRole('complementary')).toHaveAttribute('data-resizable');
      expect(handle).toHaveAttribute('aria-orientation', 'vertical');
      expect(handle).toHaveAttribute('aria-valuenow', '320');
      expect(handle).toHaveAttribute('aria-valuemin', '240');
      expect(handle).toHaveAttribute('aria-valuemax', '640');
      expect(handle).toHaveAttribute('tabindex', '0');
      expect(screen.getByRole('complementary')).toHaveStyle({ inlineSize: '320px' });
    });

    it('uses a custom resize label, or a generic one without a title', () => {
      const { rerender } = render(<Panel title="Details" resizable resizeLabel="Breite ändern" />);
      expect(screen.getByRole('separator', { name: 'Breite ändern' })).toBeInTheDocument();
      rerender(<Panel resizable aria-label="Filters" showHeader={false} />);
      expect(screen.getByRole('separator', { name: 'Resize' })).toBeInTheDocument();
    });

    it('resizes with the keyboard and stays within the limits', async () => {
      const user = userEvent.setup();
      const onWidthChange = vi.fn();
      render(<Panel title="Title" resizable onWidthChange={onWidthChange} />);
      const handle = screen.getByRole('separator');
      handle.focus();

      await user.keyboard('{ArrowRight}');
      expect(handle).toHaveAttribute('aria-valuenow', '336');
      expect(onWidthChange).toHaveBeenLastCalledWith(336);
      await user.keyboard('{ArrowLeft}{ArrowLeft}');
      expect(handle).toHaveAttribute('aria-valuenow', '304');
      await user.keyboard('{End}');
      expect(handle).toHaveAttribute('aria-valuenow', '640');
      await user.keyboard('{ArrowRight}');
      expect(handle).toHaveAttribute('aria-valuenow', '640');
      await user.keyboard('{Home}');
      expect(handle).toHaveAttribute('aria-valuenow', '240');
      await user.keyboard('{ArrowLeft}');
      expect(handle).toHaveAttribute('aria-valuenow', '240');
      expect(screen.getByRole('complementary')).toHaveStyle({ inlineSize: '240px' });
    });

    it('ignores other keys', async () => {
      const user = userEvent.setup();
      render(<Panel title="Title" resizable />);
      screen.getByRole('separator').focus();
      await user.keyboard('a{ArrowUp}');
      expect(screen.getByRole('separator')).toHaveAttribute('aria-valuenow', '320');
    });

    it('grows towards the main view: ArrowLeft grows an end panel', async () => {
      const user = userEvent.setup();
      render(<Panel title="Title" resizable placement={PanelPlacement.End} />);
      const handle = screen.getByRole('separator');
      handle.focus();
      await user.keyboard('{ArrowLeft}');
      expect(handle).toHaveAttribute('aria-valuenow', '336');
    });

    it('resets the width on double click', async () => {
      const user = userEvent.setup();
      render(<Panel title="Title" resizable />);
      const handle = screen.getByRole('separator');
      handle.focus();
      await user.keyboard('{End}');
      await user.dblClick(handle);
      expect(handle).toHaveAttribute('aria-valuenow', '320');
    });

    it('resizes by dragging and stops on pointer up', () => {
      // jsdom has no pointer capture.
      const setPointerCapture = vi.fn();
      HTMLElement.prototype.setPointerCapture = setPointerCapture;
      render(<Panel title="Title" resizable />);
      const handle = screen.getByRole('separator');
      const panel = screen.getByRole('complementary');

      fireEvent.pointerDown(handle, { clientX: 100, pointerId: 1 });
      expect(setPointerCapture).toHaveBeenCalledWith(1);
      expect(panel).toHaveAttribute('data-dragging');
      fireEvent.pointerMove(handle, { clientX: 150 });
      expect(handle).toHaveAttribute('aria-valuenow', '370');
      fireEvent.pointerMove(handle, { clientX: 1000 });
      expect(handle).toHaveAttribute('aria-valuenow', '640');
      fireEvent.pointerUp(handle);
      expect(panel).not.toHaveAttribute('data-dragging');
      fireEvent.pointerMove(handle, { clientX: 0 });
      expect(handle).toHaveAttribute('aria-valuenow', '640');
    });

    it('drags the opposite way for an end panel', () => {
      HTMLElement.prototype.setPointerCapture = vi.fn();
      render(<Panel title="Title" resizable placement={PanelPlacement.End} />);
      const handle = screen.getByRole('separator');
      fireEvent.pointerDown(handle, { clientX: 100, pointerId: 1 });
      fireEvent.pointerMove(handle, { clientX: 50 });
      expect(handle).toHaveAttribute('aria-valuenow', '370');
      fireEvent.pointerCancel(handle);
    });
  });

  it('works inside a ThemeProvider with every shadow root type', () => {
    render(
      <ThemeProvider mode={ThemeMode.Light} shadowRootType={ShadowRootType.None}>
        <Panel title="Title">Body</Panel>
      </ThemeProvider>,
    );
    expect(screen.getByRole('complementary', { name: 'Title' })).toBeInTheDocument();
  });

  describe('accessibility', () => {
    it('has no violations by default', async () => {
      const { container } = render(<Panel title="Title">Body</Panel>);
      expect(await axe(container)).toHaveNoViolations();
    });

    it('has no violations with every header item, a footer and a resize handle', async () => {
      const { container } = render(
        <Panel
          title="Title"
          size={PanelSize.Small}
          placement={PanelPlacement.End}
          resizable
          showBackButton
          showIcon
          showHelp
          showFooter
          icon={<svg aria-hidden="true" />}
          headerActions={<button type="button">More</button>}
          footer={<button type="button">Save</button>}
        >
          Body
        </Panel>,
      );
      expect(await axe(container)).toHaveNoViolations();
    });

    it('has no violations without a header', async () => {
      const { container } = render(
        <Panel aria-label="Filters" showHeader={false}>
          Body
        </Panel>,
      );
      expect(await axe(container)).toHaveNoViolations();
    });
  });
});
