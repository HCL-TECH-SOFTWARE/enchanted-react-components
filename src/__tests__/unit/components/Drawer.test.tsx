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
import { Drawer, DrawerPlacement, DrawerSize } from '../../../components/Drawer';
import { ShadowRootType, ThemeMode, ThemeProvider } from '../../../theme';

describe('Drawer', () => {
  it('renders nothing while closed', () => {
    render(<Drawer title="Title">Body</Drawer>);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('renders an accessible dialog named by the title and described by the description', () => {
    render(
      <Drawer open title="Order #10234" description="Review the order.">
        Body
      </Drawer>,
    );
    const drawer = screen.getByRole('dialog', { name: 'Order #10234' });
    expect(screen.getByRole('heading', { name: 'Order #10234' })).toBeInTheDocument();
    expect(drawer).toHaveAccessibleDescription('Review the order.');
    expect(screen.getByText('Body')).toBeInTheDocument();
  });

  it('applies the Figma defaults and exposes the root part', () => {
    render(
      <Drawer open title="Title" description="Text">
        Body
      </Drawer>,
    );
    const drawer = screen.getByRole('dialog');
    expect(drawer).toHaveAttribute('data-placement', DrawerPlacement.End);
    expect(drawer).toHaveAttribute('data-size', DrawerSize.Small);
    expect(drawer).not.toHaveAttribute('data-disable-padding');
    expect(drawer).toHaveAttribute('part', 'root');
    expect(screen.getByText('Text')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Open in new window' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Close' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Cancel' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'OK' })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Help' })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Back' })).not.toBeInTheDocument();
  });

  it.each(Object.values(DrawerSize))('reflects the %s size', (size) => {
    render(
      <Drawer open size={size} title="Title">
        Body
      </Drawer>,
    );
    expect(screen.getByRole('dialog')).toHaveAttribute('data-size', size);
  });

  it.each(Object.values(DrawerPlacement))('reflects the %s placement', (placement) => {
    render(
      <Drawer open placement={placement} title="Title">
        Body
      </Drawer>,
    );
    expect(screen.getByRole('dialog')).toHaveAttribute('data-placement', placement);
  });

  it('marks the popup when the content padding is disabled', () => {
    render(
      <Drawer open disablePadding title="Title">
        Body
      </Drawer>,
    );
    expect(screen.getByRole('dialog')).toHaveAttribute('data-disable-padding');
  });

  it('hides the description, header actions, close button and footer when turned off', () => {
    render(
      <Drawer
        open
        title="Title"
        description="Text"
        showDescription={false}
        showHeaderActions={false}
        showClose={false}
        showFooter={false}
      >
        Body
      </Drawer>,
    );
    expect(screen.queryByText('Text')).not.toBeInTheDocument();
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it('renders custom header actions and footer instead of the defaults', () => {
    render(
      <Drawer open title="Title" headerActions={<button>Share</button>} footer={<button>Save</button>}>
        Body
      </Drawer>,
    );
    expect(screen.getByRole('button', { name: 'Share' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Save' })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Open in new window' })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'OK' })).not.toBeInTheDocument();
  });

  it('shows the icon only while showIcon is on, and keeps it out of the heading', () => {
    const { rerender } = render(
      <Drawer open title="Title" icon={<svg data-testid="icon" />}>
        Body
      </Drawer>,
    );
    expect(screen.queryByTestId('icon')).not.toBeInTheDocument();
    rerender(
      <Drawer open showIcon title="Title" icon={<svg data-testid="icon" />}>
        Body
      </Drawer>,
    );
    expect(screen.getByTestId('icon')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Title' })).not.toContainElement(screen.getByTestId('icon'));
  });

  it('shows a help button that calls onHelpClick, with a translatable label', async () => {
    const onHelpClick = vi.fn();
    render(
      <Drawer open showHelp helpLabel="Aide" onHelpClick={onHelpClick} title="Title">
        Body
      </Drawer>,
    );
    await userEvent.click(screen.getByRole('button', { name: 'Aide' }));
    expect(onHelpClick).toHaveBeenCalledTimes(1);
  });

  it('shows a back button that calls onBackClick without closing the drawer', async () => {
    const onBackClick = vi.fn();
    const onOpenChange = vi.fn();
    render(
      <Drawer open showBackButton onBackClick={onBackClick} onOpenChange={onOpenChange} title="Title">
        Body
      </Drawer>,
    );
    await userEvent.click(screen.getByRole('button', { name: 'Back' }));
    expect(onBackClick).toHaveBeenCalledTimes(1);
    expect(onOpenChange).not.toHaveBeenCalled();
  });

  it('calls onLaunchClick from the default header action', async () => {
    const onLaunchClick = vi.fn();
    render(
      <Drawer open onLaunchClick={onLaunchClick} title="Title">
        Body
      </Drawer>,
    );
    await userEvent.click(screen.getByRole('button', { name: 'Open in new window' }));
    expect(onLaunchClick).toHaveBeenCalledTimes(1);
  });

  it('uses a translatable label for the close button', () => {
    render(
      <Drawer open closeLabel="Fermer" title="Title">
        Body
      </Drawer>,
    );
    expect(screen.getByRole('button', { name: 'Fermer' })).toBeInTheDocument();
  });

  it('merges className onto the popup and passes popupProps to it', () => {
    render(
      <Drawer open className="custom" popupProps={{ id: 'my-drawer', className: 'ignored' } as never} title="Title">
        Body
      </Drawer>,
    );
    const drawer = screen.getByRole('dialog');
    expect(drawer).toHaveClass('drawerRoot', 'custom');
    expect(drawer).toHaveAttribute('id', 'my-drawer');
  });

  it('closes with the close button, reporting the reason', async () => {
    const onOpenChange = vi.fn();
    render(
      <Drawer open onOpenChange={onOpenChange} title="Title">
        Body
      </Drawer>,
    );
    await userEvent.click(screen.getByRole('button', { name: 'Close' }));
    expect(onOpenChange).toHaveBeenCalledWith(false, expect.anything());
  });

  it('closes with the default Cancel and OK buttons', async () => {
    const onOpenChange = vi.fn();
    render(
      <Drawer open onOpenChange={onOpenChange} title="Title">
        Body
      </Drawer>,
    );
    await userEvent.click(screen.getByRole('button', { name: 'Cancel' }));
    await userEvent.click(screen.getByRole('button', { name: 'OK' }));
    expect(onOpenChange).toHaveBeenCalledTimes(2);
  });

  it('closes with Escape', async () => {
    const onOpenChange = vi.fn();
    render(
      <Drawer open onOpenChange={onOpenChange} title="Title">
        Body
      </Drawer>,
    );
    await userEvent.keyboard('{Escape}');
    expect(onOpenChange).toHaveBeenCalledWith(false, expect.anything());
  });

  it('moves focus into the drawer when it opens', async () => {
    render(
      <Drawer open title="Title">
        Body
      </Drawer>,
    );
    await vi.waitFor(() => expect(screen.getByRole('dialog').contains(document.activeElement)).toBe(true));
  });

  it('keeps the scrollable body out of the tab order while the content fits', () => {
    render(
      <Drawer open title="Title">
        Body
      </Drawer>,
    );
    // jsdom has no layout, so nothing overflows.
    expect(screen.getByText('Body')).not.toHaveAttribute('tabindex');
  });

  it('renders the popup inside the themed host so it keeps tokens and styles', async () => {
    render(
      <ThemeProvider mode={ThemeMode.Light} shadowRootType={ShadowRootType.None}>
        <Drawer open title="Title">
          Body
        </Drawer>
      </ThemeProvider>,
    );
    const drawer = await screen.findByRole('dialog');
    expect(drawer.closest('[data-theme="light"]')).not.toBeNull();
  });

  it('has no detectable accessibility violations', async () => {
    render(
      <Drawer open title="Title" description="Text">
        Body
      </Drawer>,
    );
    expect(await axe(screen.getByRole('dialog'))).toHaveNoViolations();
  });
});
