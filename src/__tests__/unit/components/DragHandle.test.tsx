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

import { createRef, useState } from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { axe } from '../../axe';
import { DragHandle, DragHandlePanelSide } from '../../../components/DragHandle';

const getHandle = () => screen.getByRole('separator', { name: 'Resize panel' });

describe('DragHandle', () => {
  it('renders a focusable vertical separator with the Figma defaults', () => {
    const { container } = render(<DragHandle aria-label="Resize panel" min={200} max={600} />);
    const handle = getHandle();
    expect(handle).toHaveAttribute('aria-orientation', 'vertical');
    expect(handle).toHaveAttribute('aria-valuemin', '200');
    expect(handle).toHaveAttribute('aria-valuemax', '600');
    expect(handle).toHaveAttribute('aria-valuenow', '200');
    expect(handle).toHaveAttribute('part', 'root');
    expect(handle).toHaveAttribute('tabindex', '0');
    expect(handle).not.toHaveAttribute('aria-disabled');
    expect(handle).not.toHaveAttribute('data-disabled');
    expect(container.querySelector('.dragHandleIcon')).toHaveAttribute('aria-hidden', 'true');
  });

  it('marks the handle disabled and out of the tab order', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<DragHandle aria-label="Resize panel" min={200} max={600} disabled onValueChange={onValueChange} />);
    const handle = getHandle();
    expect(handle).toHaveAttribute('aria-disabled', 'true');
    expect(handle).toHaveAttribute('data-disabled', 'true');
    expect(handle).toHaveAttribute('tabindex', '-1');
    await user.tab();
    expect(handle).not.toHaveFocus();
    handle.focus();
    await user.keyboard('{ArrowRight}{End}{Enter}');
    await user.dblClick(handle);
    fireEvent.pointerDown(handle, { button: 0, clientX: 0 });
    fireEvent.pointerMove(handle, { clientX: 50 });
    expect(onValueChange).not.toHaveBeenCalled();
    expect(handle).not.toHaveAttribute('data-dragging');
  });

  it('starts at defaultValue and clamps it between min and max', () => {
    const { rerender } = render(<DragHandle aria-label="Resize panel" min={200} max={600} defaultValue={320} />);
    expect(getHandle()).toHaveAttribute('aria-valuenow', '320');
    rerender(<DragHandle aria-label="Resize panel" min={200} max={600} value={900} />);
    expect(getHandle()).toHaveAttribute('aria-valuenow', '600');
  });

  it('changes the size with the arrow keys by step, and stops at the limits', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(
      <DragHandle aria-label="Resize panel" min={200} max={232} defaultValue={216} onValueChange={onValueChange} />,
    );
    await user.tab();
    expect(getHandle()).toHaveFocus();
    await user.keyboard('{ArrowRight}');
    expect(getHandle()).toHaveAttribute('aria-valuenow', '232');
    expect(onValueChange).toHaveBeenLastCalledWith(232);
    await user.keyboard('{ArrowRight}');
    expect(onValueChange).toHaveBeenCalledTimes(1);
    await user.keyboard('{ArrowLeft}{ArrowLeft}{ArrowLeft}');
    expect(getHandle()).toHaveAttribute('aria-valuenow', '200');
  });

  it('uses a custom step', async () => {
    const user = userEvent.setup();
    render(<DragHandle aria-label="Resize panel" min={0} max={100} defaultValue={50} step={5} />);
    await user.tab();
    await user.keyboard('{ArrowRight}');
    expect(getHandle()).toHaveAttribute('aria-valuenow', '55');
  });

  it('reverses the arrow keys when the panel is after the handle', async () => {
    const user = userEvent.setup();
    render(
      <DragHandle
        aria-label="Resize panel"
        min={0}
        max={100}
        defaultValue={50}
        panelSide={DragHandlePanelSide.End}
      />,
    );
    await user.tab();
    await user.keyboard('{ArrowRight}');
    expect(getHandle()).toHaveAttribute('aria-valuenow', '34');
  });

  it('reverses the arrow keys in right-to-left text', async () => {
    const user = userEvent.setup();
    render(
      <div dir="rtl">
        <DragHandle aria-label="Resize panel" min={0} max={100} defaultValue={50} />
      </div>,
    );
    await user.tab();
    await user.keyboard('{ArrowRight}');
    expect(getHandle()).toHaveAttribute('aria-valuenow', '34');
  });

  it('goes to the limits with Home and End', async () => {
    const user = userEvent.setup();
    render(<DragHandle aria-label="Resize panel" min={200} max={600} defaultValue={320} />);
    await user.tab();
    await user.keyboard('{End}');
    expect(getHandle()).toHaveAttribute('aria-valuenow', '600');
    await user.keyboard('{Home}');
    expect(getHandle()).toHaveAttribute('aria-valuenow', '200');
  });

  it('collapses to min and restores the earlier size with Enter', async () => {
    const user = userEvent.setup();
    render(<DragHandle aria-label="Resize panel" min={200} max={600} defaultValue={320} />);
    await user.tab();
    await user.keyboard('{Enter}');
    expect(getHandle()).toHaveAttribute('aria-valuenow', '200');
    await user.keyboard('{Enter}');
    expect(getHandle()).toHaveAttribute('aria-valuenow', '320');
  });

  it('restores defaultValue with Enter when it started collapsed', async () => {
    const user = userEvent.setup();
    render(<DragHandle aria-label="Resize panel" min={200} max={600} defaultValue={200} />);
    await user.tab();
    await user.keyboard('{Enter}');
    expect(getHandle()).toHaveAttribute('aria-valuenow', '200');
  });

  it('returns to defaultValue on double-click', async () => {
    const user = userEvent.setup();
    render(<DragHandle aria-label="Resize panel" min={200} max={600} defaultValue={320} />);
    await user.tab();
    await user.keyboard('{End}');
    await user.dblClick(getHandle());
    expect(getHandle()).toHaveAttribute('aria-valuenow', '320');
  });

  it('resizes by dragging, clamped, and shows the dragging state', () => {
    const onValueChange = vi.fn();
    render(
      <DragHandle aria-label="Resize panel" min={200} max={400} defaultValue={300} onValueChange={onValueChange} />,
    );
    const handle = getHandle();
    // A move before the pointer is down does nothing.
    fireEvent.pointerMove(handle, { clientX: 500 });
    expect(onValueChange).not.toHaveBeenCalled();
    // Only the primary button starts a drag.
    fireEvent.pointerDown(handle, { button: 2, clientX: 100 });
    expect(handle).not.toHaveAttribute('data-dragging');

    fireEvent.pointerDown(handle, { button: 0, clientX: 100 });
    expect(handle).toHaveAttribute('data-dragging', 'true');
    fireEvent.pointerMove(handle, { clientX: 130 });
    expect(handle).toHaveAttribute('aria-valuenow', '330');
    fireEvent.pointerMove(handle, { clientX: 900 });
    expect(handle).toHaveAttribute('aria-valuenow', '400');
    fireEvent.pointerUp(handle);
    expect(handle).not.toHaveAttribute('data-dragging');
    fireEvent.pointerMove(handle, { clientX: 0 });
    expect(handle).toHaveAttribute('aria-valuenow', '400');
  });

  it('ends a drag on pointer cancel', () => {
    render(<DragHandle aria-label="Resize panel" min={200} max={400} defaultValue={300} />);
    const handle = getHandle();
    fireEvent.pointerDown(handle, { button: 0, clientX: 0 });
    fireEvent.pointerCancel(handle);
    expect(handle).not.toHaveAttribute('data-dragging');
  });

  it('shrinks the panel on a drag away from it when the panel is after the handle', () => {
    render(
      <DragHandle
        aria-label="Resize panel"
        min={200}
        max={400}
        defaultValue={300}
        panelSide={DragHandlePanelSide.End}
      />,
    );
    const handle = getHandle();
    fireEvent.pointerDown(handle, { button: 0, clientX: 100 });
    fireEvent.pointerMove(handle, { clientX: 130 });
    expect(handle).toHaveAttribute('aria-valuenow', '270');
  });

  it('is controlled by value and reports changes without changing it itself', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<DragHandle aria-label="Resize panel" min={0} max={100} value={40} onValueChange={onValueChange} />);
    await user.tab();
    await user.keyboard('{ArrowRight}');
    expect(onValueChange).toHaveBeenCalledWith(56);
    expect(getHandle()).toHaveAttribute('aria-valuenow', '40');
  });

  it('follows a controlled value that the parent updates', async () => {
    const user = userEvent.setup();
    const Parent = () => {
      const [value, setValue] = useState(40);
      return <DragHandle aria-label="Resize panel" min={0} max={100} value={value} onValueChange={setValue} />;
    };
    render(<Parent />);
    await user.tab();
    await user.keyboard('{ArrowRight}');
    expect(getHandle()).toHaveAttribute('aria-valuenow', '56');
  });

  it('still calls the consumer event handlers, and lets them prevent the built-in behavior', async () => {
    const user = userEvent.setup();
    const onKeyDown = vi.fn((event: { preventDefault: () => void }) => event.preventDefault());
    const onPointerDown = vi.fn();
    const onDoubleClick = vi.fn();
    render(
      <DragHandle
        aria-label="Resize panel"
        min={0}
        max={100}
        defaultValue={50}
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onDoubleClick={onDoubleClick}
        onPointerMove={vi.fn()}
        onPointerUp={vi.fn()}
        onPointerCancel={vi.fn()}
      />,
    );
    await user.tab();
    await user.keyboard('{ArrowRight}');
    expect(onKeyDown).toHaveBeenCalled();
    expect(getHandle()).toHaveAttribute('aria-valuenow', '50');
    await user.dblClick(getHandle());
    expect(onDoubleClick).toHaveBeenCalled();
    fireEvent.pointerDown(getHandle(), { button: 0 });
    expect(onPointerDown).toHaveBeenCalled();
  });

  it('ignores keys it does not handle', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<DragHandle aria-label="Resize panel" min={0} max={100} onValueChange={onValueChange} />);
    await user.tab();
    await user.keyboard('a{ArrowUp}');
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it('merges className and forwards style, aria props and ref', () => {
    const ref = createRef<HTMLDivElement>();
    render(
      <DragHandle
        aria-label="Resize panel"
        aria-controls="panel"
        min={0}
        max={100}
        className="custom"
        style={{ opacity: 0.5 }}
        ref={ref}
      />,
    );
    const handle = getHandle();
    expect(handle).toHaveClass('dragHandleRoot', 'custom');
    expect(handle).toHaveStyle({ opacity: '0.5' });
    expect(handle).toHaveAttribute('aria-controls', 'panel');
    expect(ref.current).toBe(handle);
  });

  it('works without a ThemeProvider', () => {
    render(<DragHandle aria-label="Resize panel" min={0} max={100} />);
    expect(getHandle()).toBeInTheDocument();
  });

  it('has no accessibility violations in its main states', async () => {
    const { container } = render(
      <>
        <DragHandle aria-label="Resize panel" min={200} max={600} defaultValue={320} />
        <DragHandle aria-label="Resize disabled panel" min={200} max={600} disabled />
      </>,
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});
