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
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { axe } from '../../axe';
import { AvatarSize, AvatarVariant } from '../../../components/Avatar';
import { Button } from '../../../components/Button';
import { Card, CardSize } from '../../../components/Card';
import type { CardSizeType } from '../../../components/Card';
import { RadioGroup } from '../../../components/RadioGroup';
import { ShadowRootType, ThemeMode, ThemeProvider } from '../../../theme';

const root = (container: HTMLElement) => container.querySelector('.cardRoot') as HTMLElement;

describe('Card', () => {
  it('renders the title and applies the Figma defaults', () => {
    const { container } = render(<Card title="Weekly report" />);
    const card = root(container);
    expect(screen.getByText('Weekly report')).toBeInTheDocument();
    expect(card).toHaveAttribute('part', 'root');
    expect(card).toHaveAttribute('data-size', CardSize.Small);
    expect(card).not.toHaveAttribute('data-selected');
    expect(card).not.toHaveAttribute('data-disabled');
    expect(card).not.toHaveAttribute('data-interactive');
    expect(screen.queryByRole('checkbox')).not.toBeInTheDocument();
    expect(screen.queryByRole('radio')).not.toBeInTheDocument();
    expect(container.querySelector('.cardContent')).not.toBeInTheDocument();
    expect(container.querySelector('.cardFooter')).not.toBeInTheDocument();
    expect(container.querySelector('.cardHeaderActions')).not.toBeInTheDocument();
  });

  it.each(Object.values(CardSize))('sets data-size for %s', (size) => {
    const { container } = render(<Card title="Title" size={size} />);
    expect(root(container)).toHaveAttribute('data-size', size);
  });

  describe('header', () => {
    it('shows the description only when given', () => {
      const { rerender } = render(<Card title="Title" />);
      expect(screen.queryByText('Updated today')).not.toBeInTheDocument();
      rerender(<Card title="Title" description="Updated today" />);
      expect(screen.getByText('Updated today')).toBeInTheDocument();
    });

    it('shows the icon only when given', () => {
      const { container, rerender } = render(<Card title="Title" />);
      expect(container.querySelector('.cardIcon')).not.toBeInTheDocument();
      rerender(<Card title="Title" icon={<svg data-testid="icon" aria-hidden />} />);
      expect(container.querySelector('.cardIcon')).toContainElement(screen.getByTestId('icon'));
    });

    it.each([
      [CardSize.Small, AvatarSize.Size32],
      [CardSize.Medium, AvatarSize.Size40],
      [CardSize.Large, AvatarSize.Size56],
    ] as [CardSizeType, string][])('sizes the avatar for %s cards', (size, avatarSize) => {
      const { container } = render(<Card title="Title" size={size} avatar={{ children: 'UN' }} />);
      const avatar = container.querySelector('.cardAvatar [part="root"]');
      expect(avatar).toHaveAttribute('data-size', avatarSize);
      expect(avatar).toHaveAttribute('data-variant', AvatarVariant.Rounded);
      expect(screen.getByText('UN')).toBeInTheDocument();
    });

    it('lets the avatar variant be overridden but not its size', () => {
      const { container } = render(
        <Card title="Title" avatar={{ children: 'UN', variant: AvatarVariant.Circular }} />,
      );
      const avatar = container.querySelector('.cardAvatar [part="root"]');
      expect(avatar).toHaveAttribute('data-variant', AvatarVariant.Circular);
      expect(avatar).toHaveAttribute('data-size', AvatarSize.Size32);
    });

    it('renders the header actions', () => {
      render(<Card title="Title" headerActions={<Button aria-label="Download" />} />);
      expect(screen.getByRole('button', { name: 'Download' })).toBeInTheDocument();
    });

    it('hides the whole header, including the selection control, when showHeader is off', () => {
      const { container } = render(
        <Card title="Title" showHeader={false} showCheckbox headerActions={<Button aria-label="Download" />}>
          Body
        </Card>,
      );
      expect(container.querySelector('.cardHeader')).not.toBeInTheDocument();
      expect(screen.queryByText('Title')).not.toBeInTheDocument();
      expect(screen.queryByRole('checkbox')).not.toBeInTheDocument();
      expect(root(container)).not.toHaveAttribute('data-interactive');
      expect(screen.getByText('Body')).toBeInTheDocument();
    });
  });

  describe('content and footer', () => {
    it('renders children in the content area', () => {
      const { container } = render(<Card title="Title">Body text</Card>);
      expect(container.querySelector('.cardContent')).toHaveTextContent('Body text');
    });

    it('renders the footer actions in the footer', () => {
      const { container } = render(
        <Card
          title="Title"
          footerActions={
            <>
              <Button>Secondary</Button>
              <Button>Primary</Button>
            </>
          }
        />,
      );
      const footer = container.querySelector('.cardFooter');
      expect(footer).toContainElement(screen.getByRole('button', { name: 'Secondary' }));
      expect(footer).toContainElement(screen.getByRole('button', { name: 'Primary' }));
    });

    it.each([
      ['null', null],
      ['false', false],
    ])('treats %s slots as empty', (_label, empty) => {
      const { container } = render(
        <Card title="Title" headerActions={empty} footerActions={empty}>
          {empty}
        </Card>,
      );
      expect(container.querySelector('.cardHeaderActions')).not.toBeInTheDocument();
      expect(container.querySelector('.cardContent')).not.toBeInTheDocument();
      expect(container.querySelector('.cardFooter')).not.toBeInTheDocument();
    });
  });

  describe('checkbox selection', () => {
    it('names the checkbox with the title and marks the card interactive', () => {
      const { container } = render(<Card title="Weekly report" showCheckbox />);
      expect(screen.getByRole('checkbox', { name: 'Weekly report' })).not.toBeChecked();
      expect(root(container)).toHaveAttribute('data-interactive');
    });

    it('toggles an uncontrolled card and reports the change', async () => {
      const user = userEvent.setup();
      const onSelectedChange = vi.fn();
      const { container } = render(<Card title="Title" showCheckbox onSelectedChange={onSelectedChange} />);
      const checkbox = screen.getByRole('checkbox', { name: 'Title' });
      await user.click(checkbox);
      expect(onSelectedChange).toHaveBeenLastCalledWith(true);
      expect(checkbox).toBeChecked();
      expect(root(container)).toHaveAttribute('data-selected');
      await user.click(checkbox);
      expect(onSelectedChange).toHaveBeenLastCalledWith(false);
      expect(root(container)).not.toHaveAttribute('data-selected');
    });

    it('toggles with the Space key', async () => {
      const user = userEvent.setup();
      render(<Card title="Title" showCheckbox />);
      await user.tab();
      const checkbox = screen.getByRole('checkbox', { name: 'Title' });
      expect(checkbox).toHaveFocus();
      await user.keyboard(' ');
      expect(checkbox).toBeChecked();
    });

    it('starts selected with defaultSelected', () => {
      const { container } = render(<Card title="Title" showCheckbox defaultSelected />);
      expect(screen.getByRole('checkbox', { name: 'Title' })).toBeChecked();
      expect(root(container)).toHaveAttribute('data-selected');
    });

    it('follows a controlled selected value', async () => {
      const user = userEvent.setup();
      const onSelectedChange = vi.fn();
      const { container, rerender } = render(
        <Card title="Title" showCheckbox selected={false} onSelectedChange={onSelectedChange} />,
      );
      const checkbox = screen.getByRole('checkbox', { name: 'Title' });
      await user.click(checkbox);
      expect(onSelectedChange).toHaveBeenCalledWith(true);
      // The parent has not updated `selected`, so the card stays unselected.
      expect(checkbox).not.toBeChecked();
      expect(root(container)).not.toHaveAttribute('data-selected');
      rerender(<Card title="Title" showCheckbox selected onSelectedChange={onSelectedChange} />);
      expect(checkbox).toBeChecked();
      expect(root(container)).toHaveAttribute('data-selected');
    });

    it('works with parent state', async () => {
      const user = userEvent.setup();
      const Controlled = () => {
        const [selected, setSelected] = useState(false);
        return (
          <>
            <Card title="Title" showCheckbox selected={selected} onSelectedChange={setSelected} />
            <span>{selected ? 'on' : 'off'}</span>
          </>
        );
      };
      render(<Controlled />);
      await user.click(screen.getByRole('checkbox', { name: 'Title' }));
      expect(screen.getByText('on')).toBeInTheDocument();
    });

    it('sets data-selected without a checkbox', () => {
      const { container } = render(<Card title="Title" selected />);
      expect(root(container)).toHaveAttribute('data-selected');
      expect(root(container)).not.toHaveAttribute('data-interactive');
    });
  });

  describe('radio selection', () => {
    it('checks the radio of the card whose value the group holds', () => {
      render(
        <RadioGroup label="Plan" defaultValue="standard">
          <Card title="Basic" showRadio value="basic" />
          <Card title="Standard" showRadio value="standard" />
        </RadioGroup>,
      );
      expect(screen.getByRole('radio', { name: 'Basic' })).not.toBeChecked();
      expect(screen.getByRole('radio', { name: 'Standard' })).toBeChecked();
    });

    it('selects one card at a time', async () => {
      const user = userEvent.setup();
      const onValueChange = vi.fn();
      const { container } = render(
        <RadioGroup label="Plan" defaultValue="basic" onValueChange={onValueChange}>
          <Card title="Basic" showRadio value="basic" />
          <Card title="Standard" showRadio value="standard" />
        </RadioGroup>,
      );
      await user.click(screen.getByRole('radio', { name: 'Standard' }));
      expect(onValueChange).toHaveBeenCalledWith('standard', expect.anything());
      expect(screen.getByRole('radio', { name: 'Standard' })).toBeChecked();
      expect(screen.getByRole('radio', { name: 'Basic' })).not.toBeChecked();
      container.querySelectorAll('.cardRoot').forEach((card) => expect(card).toHaveAttribute('data-interactive'));
    });

    it('gives each card a distinct value when none is passed', async () => {
      const user = userEvent.setup();
      render(
        <RadioGroup label="Plan">
          <Card title="First" showRadio />
          <Card title="Second" showRadio />
        </RadioGroup>,
      );
      await user.click(screen.getByRole('radio', { name: 'First' }));
      expect(screen.getByRole('radio', { name: 'First' })).toBeChecked();
      expect(screen.getByRole('radio', { name: 'Second' })).not.toBeChecked();
    });

    it('shows only the checkbox when both controls are on', () => {
      render(<Card title="Title" showCheckbox showRadio />);
      expect(screen.getByRole('checkbox', { name: 'Title' })).toBeInTheDocument();
      expect(screen.queryByRole('radio')).not.toBeInTheDocument();
    });
  });

  describe('disabled', () => {
    it('marks the card disabled, disables the checkbox and drops the interactive looks', () => {
      const { container } = render(<Card title="Title" showCheckbox disabled />);
      expect(root(container)).toHaveAttribute('data-disabled');
      expect(root(container)).not.toHaveAttribute('data-interactive');
      expect(screen.getByRole('checkbox', { name: 'Title' })).toHaveAttribute('aria-disabled', 'true');
    });

    it('does not toggle the checkbox', async () => {
      const user = userEvent.setup();
      const onSelectedChange = vi.fn();
      render(<Card title="Title" showCheckbox disabled onSelectedChange={onSelectedChange} />);
      await user.click(screen.getByRole('checkbox', { name: 'Title' }));
      expect(onSelectedChange).not.toHaveBeenCalled();
    });

    it('disables the radio', () => {
      render(
        <RadioGroup label="Plan">
          <Card title="Basic" showRadio value="basic" disabled />
        </RadioGroup>,
      );
      expect(screen.getByRole('radio', { name: 'Basic' })).toHaveAttribute('aria-disabled', 'true');
    });
  });

  describe('forwarding', () => {
    it('forwards className and other props to the root', () => {
      render(<Card title="Title" className="custom" data-testid="card" id="card-1" />);
      const card = screen.getByTestId('card');
      expect(card).toHaveClass('cardRoot', 'custom');
      expect(card).toHaveAttribute('id', 'card-1');
    });

    it('forwards ref to the root', () => {
      const ref = createRef<HTMLDivElement>();
      const { container } = render(<Card title="Title" ref={ref} />);
      expect(ref.current).toBe(root(container));
    });
  });

  it('works inside ThemeProvider for every shadow root type', () => {
    for (const shadowRootType of Object.values(ShadowRootType)) {
      const { container, unmount } = render(
        <ThemeProvider mode={ThemeMode.Light} shadowRootType={shadowRootType}>
          <Card title="Title" />
        </ThemeProvider>,
      );
      expect(container.firstElementChild).toBeInTheDocument();
      unmount();
    }
  });

  it('renders inside ThemeProvider without a shadow root, where it can be queried', () => {
    render(
      <ThemeProvider mode={ThemeMode.Light} shadowRootType={ShadowRootType.None}>
        <Card title="Title" showCheckbox />
      </ThemeProvider>,
    );
    expect(screen.getByRole('checkbox', { name: 'Title' })).toBeInTheDocument();
  });

  describe('accessibility', () => {
    it('has no axe violations in the default state', async () => {
      const { container } = render(
        <Card title="Title" headerActions={<Button aria-label="Download" />} footerActions={<Button>Primary</Button>}>
          Body
        </Card>,
      );
      expect(await axe(container)).toHaveNoViolations();
    });

    it('has no axe violations when selected with a checkbox, avatar, icon and description', async () => {
      const { container } = render(
        <Card
          title="Title"
          description="Description"
          icon={<svg aria-hidden />}
          avatar={{ children: 'UN' }}
          showCheckbox
          selected
        >
          Body
        </Card>,
      );
      expect(await axe(container)).toHaveNoViolations();
    });

    it('has no axe violations for radio cards in a group', async () => {
      const { container } = render(
        <RadioGroup label="Plan" defaultValue="basic">
          <Card title="Basic" showRadio value="basic" />
          <Card title="Standard" showRadio value="standard" />
        </RadioGroup>,
      );
      expect(await axe(container)).toHaveNoViolations();
    });

    it('has no axe violations when disabled', async () => {
      const { container } = render(<Card title="Title" showCheckbox disabled />);
      expect(await axe(container)).toHaveNoViolations();
    });
  });
});
