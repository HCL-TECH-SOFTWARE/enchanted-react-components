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
import { AvatarGroup, AvatarGroupSize, AvatarGroupSurface } from '../../../components/AvatarGroup';
import { Avatar, AvatarSize, AvatarVariant } from '../../../components/Avatar';
import { ButtonColor, ButtonVariant } from '../../../components/Button';
import { Menu, MenuItem } from '../../../components/Menu';
import { ThemeProvider, ShadowRootType, ThemeMode } from '../../../theme/ThemeProvider';

const threeAvatars = [
  <Avatar key="a" data-testid="avatar-a">
    AB
  </Avatar>,
  <Avatar key="b" data-testid="avatar-b" size={AvatarSize.Size72}>
    CD
  </Avatar>,
  <Avatar key="c" data-testid="avatar-c">
    EF
  </Avatar>,
];

describe('AvatarGroup', () => {
  it('renders its avatars and the overflow count with the Figma defaults', () => {
    render(<AvatarGroup data-testid="group">{threeAvatars}</AvatarGroup>);
    const group = screen.getByTestId('group');
    expect(group).toHaveAttribute('data-size', AvatarGroupSize.Size32);
    expect(group).toHaveAttribute('data-surface', AvatarGroupSurface.Canvas);
    expect(screen.getByText('AB')).toBeInTheDocument();
    expect(screen.getByText('EF')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '+99' })).toBeInTheDocument();
  });

  it('exposes the root as the `root` part for ::part styling', () => {
    render(<AvatarGroup data-testid="group">{threeAvatars}</AvatarGroup>);
    expect(screen.getByTestId('group')).toHaveAttribute('part', 'root');
  });

  it.each(Object.values(AvatarGroupSize))('gives every avatar the %s group size', (size) => {
    render(
      <AvatarGroup data-testid="group" size={size}>
        {threeAvatars}
      </AvatarGroup>,
    );
    expect(screen.getByTestId('group')).toHaveAttribute('data-size', size);
    for (const id of ['avatar-a', 'avatar-b', 'avatar-c']) {
      expect(screen.getByTestId(id)).toHaveAttribute('data-size', size);
    }
  });

  it('turns off the avatar border unless an avatar sets it', () => {
    render(
      <AvatarGroup>
        <Avatar data-testid="plain">AB</Avatar>
        <Avatar data-testid="bordered" border>
          CD
        </Avatar>
      </AvatarGroup>,
    );
    expect(screen.getByTestId('plain')).not.toHaveAttribute('data-border');
    expect(screen.getByTestId('bordered')).toHaveAttribute('data-border');
  });

  it.each(Object.values(AvatarGroupSurface))('reflects the %s surface', (surface) => {
    render(
      <AvatarGroup data-testid="group" surface={surface}>
        {threeAvatars}
      </AvatarGroup>,
    );
    expect(screen.getByTestId('group')).toHaveAttribute('data-surface', surface);
  });

  it('stacks the first avatar on top', () => {
    render(<AvatarGroup>{threeAvatars}</AvatarGroup>);
    const zIndexOf = (id: string) => Number(screen.getByTestId(id).parentElement?.style.zIndex);
    expect(zIndexOf('avatar-a')).toBeGreaterThan(zIndexOf('avatar-b'));
    expect(zIndexOf('avatar-b')).toBeGreaterThan(zIndexOf('avatar-c'));
  });

  it('renders children that are not avatars unchanged', () => {
    render(
      <AvatarGroup>
        {'text child'}
        <span data-testid="other" data-size="custom" />
      </AvatarGroup>,
    );
    expect(screen.getByText('text child')).toBeInTheDocument();
    expect(screen.getByTestId('other')).toHaveAttribute('data-size', 'custom');
  });

  it('renders no avatar container without children', () => {
    const { container } = render(<AvatarGroup />);
    expect(container.querySelector('.avatarGroupAvatars')).toBeNull();
    expect(screen.getByRole('button', { name: '+99' })).toBeInTheDocument();
  });

  it('renders the overflow count as a neutral contained Button with the given label', () => {
    render(<AvatarGroup overflowLabel="+3">{threeAvatars}</AvatarGroup>);
    const overflow = screen.getByRole('button', { name: '+3' });
    expect(overflow).toHaveClass('buttonRoot', 'avatarGroupOverflow');
    expect(overflow).toHaveAttribute('data-variant', ButtonVariant.Contained);
    expect(overflow).toHaveAttribute('data-color', ButtonColor.Neutral);
    expect(overflow).not.toHaveAttribute('data-inverse');
  });

  it.each([AvatarGroupSurface.PrimaryInverse, AvatarGroupSurface.CanvasInverse])(
    'uses the inverse Button on the %s surface',
    (surface) => {
      render(<AvatarGroup surface={surface}>{threeAvatars}</AvatarGroup>);
      expect(screen.getByRole('button', { name: '+99' })).toHaveAttribute('data-inverse');
    },
  );

  it('hides the overflow count when showOverflow is false', () => {
    render(<AvatarGroup showOverflow={false}>{threeAvatars}</AvatarGroup>);
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it('names the overflow button with overflowAriaLabel', () => {
    render(
      <AvatarGroup overflowLabel="+3" overflowAriaLabel="Show 3 more people">
        {threeAvatars}
      </AvatarGroup>,
    );
    expect(screen.getByRole('button', { name: 'Show 3 more people' })).toHaveTextContent('+3');
  });

  it('calls onOverflowClick when the overflow button is clicked', async () => {
    const user = userEvent.setup();
    const onOverflowClick = vi.fn();
    render(<AvatarGroup onOverflowClick={onOverflowClick}>{threeAvatars}</AvatarGroup>);
    await user.click(screen.getByRole('button', { name: '+99' }));
    expect(onOverflowClick).toHaveBeenCalledTimes(1);
  });

  it('can be reached with the keyboard on the overflow button only', async () => {
    const user = userEvent.setup();
    render(<AvatarGroup overflowAriaLabel="Show more people">{threeAvatars}</AvatarGroup>);
    await user.tab();
    expect(screen.getByRole('button', { name: 'Show more people' })).toHaveFocus();
  });

  it('opens a Menu from the overflow button through renderOverflow', async () => {
    const user = userEvent.setup();
    render(
      <AvatarGroup
        overflowLabel="+1"
        overflowAriaLabel="Show 1 more person"
        renderOverflow={(button) => (
          <Menu trigger={button}>
            <MenuItem>Dennis Ritchie</MenuItem>
          </Menu>
        )}
      >
        {threeAvatars}
      </AvatarGroup>,
    );
    await user.click(screen.getByRole('button', { name: 'Show 1 more person' }));
    expect(await screen.findByRole('menuitem', { name: /Dennis Ritchie/ })).toBeVisible();
    // The open popup is portaled outside any landmark, so the page-level `region` rule does not apply.
    expect(await axe(document.body, { rules: { region: { enabled: false } } })).toHaveNoViolations();
  });

  it('opens a Menu of the remaining people, with avatar and name, from overflowPeople', async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    render(
      <AvatarGroup
        overflowLabel="+2"
        overflowAriaLabel="Show 2 more people"
        overflowPeople={[{ name: 'Dennis Ritchie', onSelect }, { name: 'Barbara Liskov' }]}
      >
        {threeAvatars}
      </AvatarGroup>,
    );
    await user.click(screen.getByRole('button', { name: 'Show 2 more people' }));
    const items = await screen.findAllByRole('menuitem');
    expect(items).toHaveLength(2);
    // Each row shows the initials avatar built from the name, then the name.
    expect(items[0]).toHaveTextContent('DR');
    expect(items[0]).toHaveTextContent('Dennis Ritchie');
    expect(items[1]).toHaveTextContent('BL');
    // People are circular, and borderless like the avatars in the group.
    const avatar = items[0]?.querySelector('.avatarRoot');
    expect(avatar).toHaveAttribute('data-variant', 'circular');
    expect(avatar).not.toHaveAttribute('data-border');
    await user.click(items[0] as HTMLElement);
    expect(onSelect).toHaveBeenCalledTimes(1);
  });

  it('gives a given Avatar in overflowPeople the circular, borderless look unless it sets its own', async () => {
    const user = userEvent.setup();
    render(
      <AvatarGroup
        overflowAriaLabel="Show more people"
        overflowPeople={[
          { name: 'Plain', avatar: <Avatar>PL</Avatar> },
          { name: 'Custom', avatar: <Avatar variant={AvatarVariant.Rounded} border>CU</Avatar> },
          { name: 'Node', avatar: <span data-testid="node">N</span> },
          { name: 'Single' },
          { name: '  ' },
        ]}
      >
        {threeAvatars}
      </AvatarGroup>,
    );
    await user.click(screen.getByRole('button', { name: 'Show more people' }));
    const items = await screen.findAllByRole('menuitem');
    const [plain, custom, node, single] = items;
    expect(plain?.querySelector('.avatarRoot')).toHaveAttribute('data-variant', 'circular');
    expect(plain?.querySelector('.avatarRoot')).not.toHaveAttribute('data-border');
    expect(custom?.querySelector('.avatarRoot')).toHaveAttribute('data-variant', 'rounded');
    expect(custom?.querySelector('.avatarRoot')).toHaveAttribute('data-border');
    // A node that is not an Avatar is used as given.
    expect(node).toContainElement(screen.getByTestId('node'));
    // Initials come from the first and last word of the name; a blank name has none.
    expect(single).toHaveTextContent('SSingle');
  });

  it('lets renderOverflow win over overflowPeople', () => {
    render(
      <AvatarGroup
        overflowPeople={[{ name: 'Dennis Ritchie' }]}
        renderOverflow={(button) => <div data-testid="custom">{button}</div>}
      >
        {threeAvatars}
      </AvatarGroup>,
    );
    expect(screen.getByTestId('custom')).toBeInTheDocument();
  });

  it('forwards ref, className and other div props', () => {
    const ref = createRef<HTMLDivElement>();
    render(
      <AvatarGroup ref={ref} className="custom" aria-label="Editors" role="group">
        {threeAvatars}
      </AvatarGroup>,
    );
    expect(ref.current).toHaveClass('avatarGroupRoot', 'custom');
    expect(screen.getByRole('group', { name: 'Editors' })).toBe(ref.current);
  });

  it('works inside a ThemeProvider without a shadow root', () => {
    render(
      <ThemeProvider mode={ThemeMode.Light} shadowRootType={ShadowRootType.None}>
        <AvatarGroup overflowAriaLabel="Show more people">{threeAvatars}</AvatarGroup>
      </ThemeProvider>,
    );
    expect(screen.getByRole('button', { name: 'Show more people' })).toBeInTheDocument();
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <AvatarGroup overflowAriaLabel="Show 99 more people">{threeAvatars}</AvatarGroup>,
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  it('has no accessibility violations without the overflow count, on an inverse surface', async () => {
    const { container } = render(
      <AvatarGroup showOverflow={false} surface={AvatarGroupSurface.CanvasInverse}>
        {threeAvatars}
      </AvatarGroup>,
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});
