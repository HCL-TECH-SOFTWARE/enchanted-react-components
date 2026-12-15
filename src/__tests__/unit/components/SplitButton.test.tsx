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
import type { ReactElement } from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import CaretDownIcon from '@hcl-software/enchanted-icons-react/carbon/es/caret--down';
import CaretUpIcon from '@hcl-software/enchanted-icons-react/carbon/es/caret--up';
import { describe, expect, it, vi } from 'vitest';
import { axe } from '../../axe';
import { MenuItem, MenuSize } from '../../../components/Menu';
import {
  SplitButton,
  SplitButtonColor,
  SplitButtonSize,
  SplitButtonVariant,
} from '../../../components/SplitButton';
import type { SplitButtonProps } from '../../../components/SplitButton';
import { ShadowRootType, ThemeMode, ThemeProvider } from '../../../theme';

const renderSplit = (props: Partial<SplitButtonProps> = {}) =>
  render(
    <SplitButton
      triggerLabel="More save options"
      menuItems={
        <>
          <MenuItem>Save as draft</MenuItem>
          <MenuItem>Save as template</MenuItem>
        </>
      }
      {...props}
    >
      {props.children ?? 'Save'}
    </SplitButton>,
  );

const getMain = () => screen.getByRole('button', { name: 'Save' });
const getTrigger = () => screen.getByRole('button', { name: 'More save options' });
// The icons have no accessible name, so the trigger's icon is compared by its markup. Rendering into
// a detached container keeps the reference icon out of the `screen` queries.
const iconMarkup = (icon: ReactElement) =>
  render(icon, { container: document.createElement('div') }).container.innerHTML;
const triggerIconMarkup = () => getTrigger().querySelector('.buttonStartIcon')?.innerHTML;

describe('SplitButton', () => {
  it('renders a group with the main action and a menu trigger, with the Figma defaults', () => {
    renderSplit();
    const group = screen.getByRole('group');
    expect(group).toHaveClass('splitButtonRoot');
    expect(group).toHaveAttribute('part', 'root');
    expect(group).toHaveAttribute('data-variant', SplitButtonVariant.Contained);
    expect(group).toHaveAttribute('data-color', SplitButtonColor.Brand);
    expect(group).toHaveAttribute('data-size', SplitButtonSize.Medium);
    expect(group).not.toHaveAttribute('data-inverse');
    expect(group).not.toHaveAttribute('data-disabled');

    for (const button of [getMain(), getTrigger()]) {
      expect(group).toContainElement(button);
      expect(button).toHaveAttribute('data-variant', SplitButtonVariant.Contained);
      expect(button).toHaveAttribute('data-color', SplitButtonColor.Brand);
      expect(button).toHaveAttribute('data-size', SplitButtonSize.Medium);
      expect(button).toBeEnabled();
    }
    expect(getMain()).toHaveClass('splitButtonButton');
    expect(getTrigger()).toHaveClass('splitButtonTrigger');
    expect(getTrigger()).toHaveAttribute('aria-haspopup', 'menu');
    expect(getTrigger()).toHaveAttribute('aria-expanded', 'false');
    expect(getTrigger()).not.toHaveAttribute('aria-pressed');
  });

  it('names the trigger "More options" by default and shows the caret icon', () => {
    render(<SplitButton>Save</SplitButton>);
    const trigger = screen.getByRole('button', { name: 'More options' });
    expect(trigger.querySelector('.buttonStartIcon svg')).toBeInTheDocument();
    expect(trigger.querySelector('.buttonStartIcon')?.innerHTML).toBe(iconMarkup(<CaretDownIcon />));
  });

  it('uses a custom trigger icon', () => {
    renderSplit({ triggerIcon: <span data-testid="trigger-icon" /> });
    expect(getTrigger()).toContainElement(screen.getByTestId('trigger-icon'));
  });

  it('keeps a custom trigger icon while the menu is open', () => {
    renderSplit({ triggerIcon: <span data-testid="trigger-icon" />, menuProps: { defaultOpen: true } });
    expect(getTrigger()).toContainElement(screen.getByTestId('trigger-icon'));
  });

  it.each(Object.values(SplitButtonVariant))('passes the %s variant to both segments', (variant) => {
    renderSplit({ variant });
    expect(screen.getByRole('group')).toHaveAttribute('data-variant', variant);
    expect(getMain()).toHaveAttribute('data-variant', variant);
    expect(getTrigger()).toHaveAttribute('data-variant', variant);
  });

  it.each(Object.values(SplitButtonColor))('passes the %s color to both segments', (color) => {
    renderSplit({ color });
    expect(screen.getByRole('group')).toHaveAttribute('data-color', color);
    expect(getMain()).toHaveAttribute('data-color', color);
    expect(getTrigger()).toHaveAttribute('data-color', color);
  });

  it.each(Object.values(SplitButtonSize))('passes the %s size to both segments', (size) => {
    renderSplit({ size });
    expect(screen.getByRole('group')).toHaveAttribute('data-size', size);
    expect(getMain()).toHaveAttribute('data-size', size);
    expect(getTrigger()).toHaveAttribute('data-size', size);
  });

  it('marks both segments inverse', () => {
    renderSplit({ inverse: true });
    expect(screen.getByRole('group')).toHaveAttribute('data-inverse', 'true');
    expect(getMain()).toHaveAttribute('data-inverse', 'true');
    expect(getTrigger()).toHaveAttribute('data-inverse', 'true');
  });

  it('disables both segments with `disabled`', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    renderSplit({ disabled: true, onClick });
    expect(screen.getByRole('group')).toHaveAttribute('data-disabled', 'true');
    expect(getMain()).toBeDisabled();
    expect(getTrigger()).toBeDisabled();
    await user.click(getMain());
    await user.click(getTrigger());
    expect(onClick).not.toHaveBeenCalled();
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
  });

  it('disables only the main action through `buttonProps` and keeps the menu usable', async () => {
    const user = userEvent.setup();
    renderSplit({ buttonProps: { disabled: true, focusableWhenDisabled: true } });
    expect(screen.getByRole('group')).not.toHaveAttribute('data-disabled');
    expect(getMain()).toHaveAttribute('aria-disabled', 'true');
    expect(getTrigger()).toBeEnabled();
    await user.click(getTrigger());
    expect(await screen.findByRole('menu')).toBeInTheDocument();
  });

  it('calls onClick from the main action only', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    renderSplit({ onClick });
    await user.click(getMain());
    expect(onClick).toHaveBeenCalledTimes(1);
    await user.click(getTrigger());
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('renders start and end icons on the main action', () => {
    renderSplit({ startIcon: <span data-testid="start" />, endIcon: <span data-testid="end" /> });
    expect(getMain().firstElementChild).toContainElement(screen.getByTestId('start'));
    expect(getMain().lastElementChild).toContainElement(screen.getByTestId('end'));
  });

  it('opens the menu from the trigger, shows it active with a caret up and closes on Escape', async () => {
    const user = userEvent.setup();
    renderSplit();
    await user.click(getTrigger());
    expect(await screen.findByRole('menu')).toBeInTheDocument();
    expect(screen.getAllByRole('menuitem').map((item) => item.textContent)).toEqual([
      'Save as draft',
      'Save as template',
    ]);
    expect(getTrigger()).toHaveAttribute('aria-expanded', 'true');
    expect(getTrigger()).toHaveAttribute('data-active', 'true');
    expect(triggerIconMarkup()).toBe(iconMarkup(<CaretUpIcon />));
    // The trigger opens a menu and is not a toggle, so it is never pressed.
    expect(getTrigger()).not.toHaveAttribute('data-pressed');
    expect(getTrigger()).not.toHaveAttribute('aria-pressed');

    await user.keyboard('{Escape}');
    await waitFor(() => expect(screen.queryByRole('menu')).not.toBeInTheDocument());
    expect(getTrigger()).not.toHaveAttribute('data-active');
    expect(triggerIconMarkup()).toBe(iconMarkup(<CaretDownIcon />));
  });

  it('moves focus from the main action to the trigger with Tab and opens the menu with Enter', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    renderSplit({ onClick });
    await user.tab();
    expect(getMain()).toHaveFocus();
    await user.keyboard('{Enter}');
    expect(onClick).toHaveBeenCalledTimes(1);
    await user.tab();
    expect(getTrigger()).toHaveFocus();
    await user.keyboard('{Enter}');
    expect(await screen.findByRole('menu')).toBeInTheDocument();
  });

  it('calls a menu item and closes the menu', async () => {
    const user = userEvent.setup();
    const onDraft = vi.fn();
    renderSplit({ menuItems: <MenuItem onClick={onDraft}>Save as draft</MenuItem> });
    await user.click(getTrigger());
    await user.click(await screen.findByRole('menuitem', { name: 'Save as draft' }));
    expect(onDraft).toHaveBeenCalledTimes(1);
    await waitFor(() => expect(screen.queryByRole('menu')).not.toBeInTheDocument());
  });

  it('supports an uncontrolled menu that starts open', () => {
    renderSplit({ menuProps: { defaultOpen: true } });
    expect(screen.getByRole('menu')).toBeInTheDocument();
    expect(getTrigger()).toHaveAttribute('data-active', 'true');
    expect(getTrigger()).not.toHaveAttribute('aria-pressed');
  });

  it('supports a controlled menu and reports open changes', async () => {
    const user = userEvent.setup();
    const onOpenChange = vi.fn();
    const items = <MenuItem>Save as draft</MenuItem>;
    const { rerender } = renderSplit({ menuProps: { open: false, onOpenChange } });
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
    expect(getTrigger()).not.toHaveAttribute('data-active');

    rerender(
      <SplitButton triggerLabel="More save options" menuProps={{ open: true, onOpenChange }} menuItems={items}>
        Save
      </SplitButton>,
    );
    expect(await screen.findByRole('menu')).toBeInTheDocument();
    expect(getTrigger()).toHaveAttribute('data-active', 'true');

    // The parent owns `open`, so the menu reports the request to close and stays open.
    await user.keyboard('{Escape}');
    expect(onOpenChange).toHaveBeenCalledWith(false, expect.anything());
    expect(screen.getByRole('menu')).toBeInTheDocument();
  });

  it('passes menu props such as size to the Menu', () => {
    renderSplit({ menuProps: { defaultOpen: true, size: MenuSize.Small } });
    expect(screen.getByRole('menu')).toHaveAttribute('data-size', MenuSize.Small);
  });

  it('forwards ref, className and other props to the root', () => {
    const ref = createRef<HTMLDivElement>();
    renderSplit({ ref, className: 'custom', 'aria-label': 'Save actions', id: 'split' });
    const group = screen.getByRole('group', { name: 'Save actions' });
    expect(ref.current).toBe(group);
    expect(group).toHaveClass('splitButtonRoot', 'custom');
    expect(group).toHaveAttribute('id', 'split');
  });

  it('forwards buttonProps to the main action, merging both className forms', () => {
    const { unmount } = renderSplit({ buttonProps: { className: 'main', type: 'submit' } });
    expect(getMain()).toHaveClass('splitButtonButton', 'main');
    expect(getMain()).toHaveAttribute('type', 'submit');
    unmount();

    renderSplit({ buttonProps: { className: () => 'from-state' } });
    expect(getMain()).toHaveClass('splitButtonButton', 'from-state');
  });

  it('works inside the ThemeProvider boundary', async () => {
    const user = userEvent.setup();
    render(
      <ThemeProvider mode={ThemeMode.Light} shadowRootType={ShadowRootType.None}>
        <SplitButton triggerLabel="More save options" menuItems={<MenuItem>Save as draft</MenuItem>}>
          Save
        </SplitButton>
      </ThemeProvider>,
    );
    await user.click(getTrigger());
    expect(await screen.findByRole('menuitem', { name: 'Save as draft' })).toBeInTheDocument();
  });

  it('has no axe violations closed, disabled, inverse and open', async () => {
    const { container, unmount } = renderSplit();
    expect(await axe(container)).toHaveNoViolations();
    unmount();

    const disabled = renderSplit({ disabled: true, variant: SplitButtonVariant.Outlined });
    expect(await axe(disabled.container)).toHaveNoViolations();
    disabled.unmount();

    const inverse = renderSplit({ inverse: true, size: SplitButtonSize.Small });
    expect(await axe(inverse.container)).toHaveNoViolations();
    inverse.unmount();

    const { baseElement } = renderSplit({ menuProps: { defaultOpen: true } });
    expect(await axe(baseElement, { rules: { region: { enabled: false } } })).toHaveNoViolations();
  });
});
