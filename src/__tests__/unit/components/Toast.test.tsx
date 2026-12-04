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

import { useRef } from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { axe } from '../../axe';
import { ToastProvider, ToastType, useToast } from '../../../components/Toast';
import type { ToastOptions, ToastProviderProps } from '../../../components/Toast';

/** Buttons that show, close and close all toasts, so each test drives `useToast` like an app would. */
const Harness = ({ options, changes }: { options: ToastOptions; changes?: Partial<ToastOptions> }) => {
  const toast = useToast();
  const lastId = useRef<string | undefined>(undefined);
  return (
    <>
      <button
        type="button"
        onClick={() => {
          lastId.current = toast.add(options);
        }}
      >
        show
      </button>
      <button type="button" onClick={() => lastId.current && toast.update(lastId.current, changes ?? {})}>
        change
      </button>
      <button type="button" onClick={() => toast.close(lastId.current)}>
        hide
      </button>
      <button type="button" onClick={() => toast.close()}>
        hide all
      </button>
    </>
  );
};

const setup = (
  options: Partial<ToastOptions> = {},
  providerProps: Partial<ToastProviderProps> = {},
  changes?: Partial<ToastOptions>,
) => {
  const user = userEvent.setup();
  const result = render(
    <ToastProvider {...providerProps}>
      <Harness options={{ message: 'Saved.', ...options }} changes={changes} />
    </ToastProvider>,
  );
  return { user, ...result };
};

const getToast = (text = 'Saved.') => screen.getByText(text).closest('.toastRoot') as HTMLElement;

describe('Toast', () => {
  it('shows nothing until a toast is added', () => {
    setup();
    expect(screen.queryByText('Saved.')).not.toBeInTheDocument();
  });

  it('names the toast by its message', async () => {
    const { user } = setup();
    await user.click(screen.getByText('show'));
    expect(screen.getByRole('dialog', { name: 'Saved.' })).toBeInTheDocument();
  });

  it('shows the message with the Figma defaults and exposes the root part', async () => {
    const { user } = setup();
    await user.click(screen.getByText('show'));
    const toast = getToast();
    expect(toast).toHaveAttribute('data-type', ToastType.Warning);
    expect(toast).toHaveAttribute('part', 'root');
    expect(toast.querySelector('.toastIcon svg')).toHaveAttribute('aria-hidden', 'true');
    expect(screen.queryByLabelText('Close')).not.toBeInTheDocument();
    expect(toast.querySelectorAll('button')).toHaveLength(0);
  });

  it.each(Object.values(ToastType))('reflects the %s type', async (type) => {
    const { user } = setup({ type });
    await user.click(screen.getByText('show'));
    expect(getToast()).toHaveAttribute('data-type', type);
  });

  it('shows the action button only with an action label, and calls onAction', async () => {
    const onAction = vi.fn();
    const { user } = setup({ actionLabel: 'Undo', onAction });
    await user.click(screen.getByText('show'));
    await user.click(screen.getByRole('button', { name: 'Undo' }));
    expect(onAction).toHaveBeenCalledTimes(1);
    // The toast stays open after the action.
    expect(screen.getByText('Saved.')).toBeInTheDocument();
  });

  it('shows the close button only with showClose, and closes the toast with onClose', async () => {
    const onClose = vi.fn();
    const { user } = setup({ showClose: true, onClose });
    await user.click(screen.getByText('show'));
    // Base UI hides the close button from assistive technology until the toasts are expanded or it has focus,
    // so it is found by its label and not by its role.
    await user.click(screen.getByLabelText('Close'));
    await waitFor(() => expect(screen.queryByText('Saved.')).not.toBeInTheDocument());
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('names the close button with closeLabel', async () => {
    const { user } = setup({ showClose: true }, { closeLabel: 'Dismiss' });
    await user.click(screen.getByText('show'));
    expect(screen.getByLabelText('Dismiss')).toBeInTheDocument();
  });

  it('closes a toast by id, and every toast without one', async () => {
    const { user } = setup({ timeout: 0 });
    await user.click(screen.getByText('show'));
    await user.click(screen.getByText('hide'));
    await waitFor(() => expect(screen.queryByText('Saved.')).not.toBeInTheDocument());

    await user.click(screen.getByText('show'));
    await user.click(screen.getByText('show'));
    expect(screen.getAllByText('Saved.')).toHaveLength(2);
    await user.click(screen.getByText('hide all'));
    await waitFor(() => expect(screen.queryByText('Saved.')).not.toBeInTheDocument());
  });

  it('updates an open toast in place', async () => {
    const { user } = setup({ timeout: 0 }, {}, { type: ToastType.Success, message: 'Done.', showClose: true });
    await user.click(screen.getByText('show'));
    const toast = getToast();
    await user.click(screen.getByText('change'));
    // The same element changes: there is no exit and enter.
    expect(getToast('Done.')).toBe(toast);
    expect(toast).toHaveAttribute('data-type', ToastType.Success);
    expect(screen.getByLabelText('Close')).toBeInTheDocument();
  });

  it('adds, keeps and removes the action button on update', async () => {
    const { user, rerender } = setup({ timeout: 0 }, {}, { actionLabel: 'Undo' });
    await user.click(screen.getByText('show'));
    expect(screen.queryByRole('button', { name: 'Undo' })).not.toBeInTheDocument();
    await user.click(screen.getByText('change'));
    expect(screen.getByRole('button', { name: 'Undo' })).toBeInTheDocument();

    // A change without `actionLabel` keeps the button; a change with `actionLabel: undefined` removes it.
    rerender(
      <ToastProvider>
        <Harness options={{ message: 'Saved.', timeout: 0 }} changes={{ message: 'Again.' }} />
      </ToastProvider>,
    );
    await user.click(screen.getByText('change'));
    expect(screen.getByRole('button', { name: 'Undo' })).toBeInTheDocument();
    rerender(
      <ToastProvider>
        <Harness options={{ message: 'Saved.', timeout: 0 }} changes={{ actionLabel: undefined }} />
      </ToastProvider>,
    );
    await user.click(screen.getByText('change'));
    expect(screen.queryByRole('button', { name: 'Undo' })).not.toBeInTheDocument();
  });

  it('closes by itself after the timeout, and stays open with timeout 0', async () => {
    const { user } = setup({ timeout: 50 });
    await user.click(screen.getByText('show'));
    await waitFor(() => expect(screen.queryByText('Saved.')).not.toBeInTheDocument());
  });

  it('keeps a toast open with timeout 0', async () => {
    const { user } = setup({ timeout: 0 });
    await user.click(screen.getByText('show'));
    await new Promise((resolve) => setTimeout(resolve, 100));
    expect(screen.getByText('Saved.')).toBeInTheDocument();
  });

  it('marks the oldest toasts as limited past the provider limit', async () => {
    const { user } = setup({ timeout: 0 }, { limit: 1 });
    await user.click(screen.getByText('show'));
    await user.click(screen.getByText('show'));
    // Base UI lists the newest toast first.
    const [newest, oldest] = screen.getAllByText('Saved.').map((el) => el.closest('.toastRoot') as HTMLElement);
    expect(oldest).toHaveAttribute('data-limited');
    expect(newest).not.toHaveAttribute('data-limited');
  });

  it('applies a class name to the viewport', async () => {
    const { user } = setup({}, { className: 'custom' });
    await user.click(screen.getByText('show'));
    expect(getToast().closest('.toastViewport')).toHaveClass('toastViewport', 'custom');
  });

  it('has no accessibility violations', async () => {
    const { user, container } = setup({ actionLabel: 'Undo', showClose: true, timeout: 0 });
    await user.click(screen.getByText('show'));
    expect(await axe(container)).toHaveNoViolations();
    expect(await axe(document.body)).toHaveNoViolations();
  });
});
