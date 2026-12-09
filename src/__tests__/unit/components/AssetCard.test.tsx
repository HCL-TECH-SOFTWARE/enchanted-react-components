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
import { AssetCard, AssetCardTitlePosition, AssetCardVariant } from '../../../components/AssetCard';
import { MenuItem } from '../../../components/Menu';
import { ShadowRootType, ThemeMode, ThemeProvider } from '../../../theme';

const root = (container: HTMLElement) => container.firstElementChild as HTMLElement;

describe('AssetCard', () => {
  it('renders the title and applies the Figma defaults', () => {
    const { container } = render(<AssetCard title="Product photo.jpg" />);
    const card = root(container);
    expect(screen.getByText('Product photo.jpg')).toBeInTheDocument();
    expect(card).toHaveAttribute('part', 'root');
    expect(card).toHaveClass('assetCardRoot');
    expect(card).toHaveAttribute('data-variant', AssetCardVariant.Filled);
    expect(card).toHaveAttribute('data-title-position', AssetCardTitlePosition.Top);
    expect(card).not.toHaveAttribute('data-selected');
    expect(card).not.toHaveAttribute('data-disabled');
    expect(card).not.toHaveAttribute('data-has-preview');
  });

  it('shows the checkbox and the favorite toggle by default, and no menu button without items', () => {
    render(<AssetCard title="Photo" />);
    expect(screen.getByRole('checkbox', { name: 'Select Photo' })).not.toBeChecked();
    expect(screen.getByRole('button', { name: 'Favorite Photo' })).toHaveAttribute('aria-pressed', 'false');
    expect(screen.queryByRole('button', { name: 'More actions for Photo' })).not.toBeInTheDocument();
  });

  it.each(Object.values(AssetCardVariant))('sets data-variant for %s', (variant) => {
    const { container } = render(<AssetCard title="Photo" variant={variant} />);
    expect(root(container)).toHaveAttribute('data-variant', variant);
  });

  it.each(Object.values(AssetCardTitlePosition))('sets data-title-position for %s', (position) => {
    const { container } = render(<AssetCard title="Photo" titlePosition={position} />);
    expect(root(container)).toHaveAttribute('data-title-position', position);
  });

  it('keeps the title row before the preview in the DOM for both title positions', () => {
    const { container } = render(
      <AssetCard title="Photo" titlePosition={AssetCardTitlePosition.Bottom} preview={<span>Preview</span>} />,
    );
    const [first, second] = Array.from(root(container).children);
    expect(first).toHaveClass('assetCardHeader');
    expect(second).toHaveClass('assetCardPreviewWrapper');
  });

  it('shows the description only when given', () => {
    const { rerender } = render(<AssetCard title="Photo" />);
    expect(screen.queryByText('JPG · Dec 31, 2026')).not.toBeInTheDocument();
    rerender(<AssetCard title="Photo" description="JPG · Dec 31, 2026" />);
    expect(screen.getByText('JPG · Dec 31, 2026')).toBeInTheDocument();
  });

  describe('title', () => {
    // jsdom does not load the component styles, so the ellipsis itself needs a browser check (the
    // `LongTitle` story). These tests cover what the truncation relies on: the full name stays
    // available and the title is one element that the styles can truncate.
    describe.each([
      ['plain text', {}, 'span'],
      ['a link', { href: '/a' }, 'a'],
      ['a button', { onOpen: () => undefined }, 'button'],
    ])('long title as %s', (_label, props, tag) => {
      const longTitle = 'A very long product photo file name that cannot fit on one line of the card (final, v2).jpg';

      it('keeps the full name in the text and the title attribute on one truncatable element', () => {
        const { container } = render(<AssetCard title={longTitle} {...props} />);
        const title = container.querySelector('.assetCardTitleAction') as HTMLElement;
        expect(title.tagName.toLowerCase()).toBe(tag);
        expect(title).toHaveTextContent(longTitle);
        expect(title).toHaveAttribute('title', longTitle);
        expect(container.querySelector('.assetCardTitle')).toContainElement(title);
      });

      it('keeps the full name in the accessible names of the controls', () => {
        render(<AssetCard title={longTitle} {...props} menuItems={<MenuItem>Rename</MenuItem>} />);
        expect(screen.getByRole('checkbox', { name: `Select ${longTitle}` })).toBeInTheDocument();
        expect(screen.getByRole('button', { name: `Favorite ${longTitle}` })).toBeInTheDocument();
        expect(screen.getByRole('button', { name: `More actions for ${longTitle}` })).toBeInTheDocument();
      });
    });

    it('is plain text without href or onOpen', () => {
      render(<AssetCard title="Photo" showCheckbox={false} showFavoriteToggle={false} />);
      expect(screen.queryByRole('link')).not.toBeInTheDocument();
      expect(screen.queryByRole('button')).not.toBeInTheDocument();
    });

    it('is a link with href', () => {
      render(<AssetCard title="Photo" href="/assets/1" />);
      expect(screen.getByRole('link', { name: 'Photo' })).toHaveAttribute('href', '/assets/1');
    });

    it('is a button that calls onOpen', async () => {
      const user = userEvent.setup();
      const onOpen = vi.fn();
      render(<AssetCard title="Photo" onOpen={onOpen} />);
      await user.click(screen.getByRole('button', { name: 'Photo' }));
      expect(onOpen).toHaveBeenCalledTimes(1);
    });

    it('prefers href over onOpen', () => {
      render(<AssetCard title="Photo" href="/a" onOpen={() => undefined} />);
      expect(screen.getByRole('link', { name: 'Photo' })).toBeInTheDocument();
      expect(screen.queryByRole('button', { name: 'Photo' })).not.toBeInTheDocument();
    });

    it('opens with the keyboard', async () => {
      const user = userEvent.setup();
      const onOpen = vi.fn();
      render(<AssetCard title="Photo" onOpen={onOpen} showCheckbox={false} />);
      await user.tab();
      expect(screen.getByRole('button', { name: 'Photo' })).toHaveFocus();
      await user.keyboard('{Enter}');
      expect(onOpen).toHaveBeenCalledTimes(1);
    });

    it('is not interactive while disabled', async () => {
      const user = userEvent.setup();
      const onOpen = vi.fn();
      render(<AssetCard title="Photo" href="/a" onOpen={onOpen} disabled />);
      expect(screen.queryByRole('link')).not.toBeInTheDocument();
      await user.click(screen.getByText('Photo'));
      expect(onOpen).not.toHaveBeenCalled();
    });
  });

  describe('selection', () => {
    it('toggles uncontrolled and calls onSelectedChange', async () => {
      const user = userEvent.setup();
      const onSelectedChange = vi.fn();
      const { container } = render(<AssetCard title="Photo" onSelectedChange={onSelectedChange} />);
      await user.click(screen.getByRole('checkbox', { name: 'Select Photo' }));
      expect(screen.getByRole('checkbox')).toBeChecked();
      expect(root(container)).toHaveAttribute('data-selected');
      expect(onSelectedChange).toHaveBeenCalledWith(true);
    });

    it('starts selected with defaultSelected', () => {
      const { container } = render(<AssetCard title="Photo" defaultSelected />);
      expect(screen.getByRole('checkbox')).toBeChecked();
      expect(root(container)).toHaveAttribute('data-selected');
    });

    it('does not change until the parent updates a controlled selected', async () => {
      const user = userEvent.setup();
      const onSelectedChange = vi.fn();
      const { container } = render(<AssetCard title="Photo" selected={false} onSelectedChange={onSelectedChange} />);
      await user.click(screen.getByRole('checkbox'));
      expect(onSelectedChange).toHaveBeenCalledWith(true);
      expect(screen.getByRole('checkbox')).not.toBeChecked();
      expect(root(container)).not.toHaveAttribute('data-selected');
    });

    it('follows a controlled selected that the parent updates', async () => {
      const user = userEvent.setup();
      const Controlled = () => {
        const [selected, setSelected] = useState(false);
        return <AssetCard title="Photo" selected={selected} onSelectedChange={setSelected} />;
      };
      const { container } = render(<Controlled />);
      await user.click(screen.getByRole('checkbox'));
      expect(screen.getByRole('checkbox')).toBeChecked();
      expect(root(container)).toHaveAttribute('data-selected');
    });

    it('toggles with the keyboard', async () => {
      const user = userEvent.setup();
      render(<AssetCard title="Photo" />);
      await user.tab();
      expect(screen.getByRole('checkbox')).toHaveFocus();
      await user.keyboard(' ');
      expect(screen.getByRole('checkbox')).toBeChecked();
    });

    it('hides the checkbox with showCheckbox={false}', () => {
      render(<AssetCard title="Photo" showCheckbox={false} />);
      expect(screen.queryByRole('checkbox')).not.toBeInTheDocument();
    });

    it('sets aria-selected only on a role that allows it', () => {
      const { container, rerender } = render(<AssetCard title="Photo" selected />);
      expect(root(container)).not.toHaveAttribute('aria-selected');
      rerender(<AssetCard title="Photo" selected role="gridcell" />);
      expect(root(container)).toHaveAttribute('aria-selected', 'true');
      rerender(<AssetCard title="Photo" selected={false} role="gridcell" />);
      expect(root(container)).toHaveAttribute('aria-selected', 'false');
    });
  });

  describe('favorite toggle', () => {
    it('toggles uncontrolled and calls onFavoriteChange', async () => {
      const user = userEvent.setup();
      const onFavoriteChange = vi.fn();
      render(<AssetCard title="Photo" onFavoriteChange={onFavoriteChange} />);
      const toggle = screen.getByRole('button', { name: 'Favorite Photo' });
      await user.click(toggle);
      expect(toggle).toHaveAttribute('aria-pressed', 'true');
      expect(onFavoriteChange).toHaveBeenLastCalledWith(true);
      await user.click(toggle);
      expect(toggle).toHaveAttribute('aria-pressed', 'false');
      expect(onFavoriteChange).toHaveBeenLastCalledWith(false);
    });

    it('starts pressed with defaultFavorite', () => {
      render(<AssetCard title="Photo" defaultFavorite />);
      expect(screen.getByRole('button', { name: 'Favorite Photo' })).toHaveAttribute('aria-pressed', 'true');
    });

    it('does not change until the parent updates a controlled favorite', async () => {
      const user = userEvent.setup();
      const onFavoriteChange = vi.fn();
      render(<AssetCard title="Photo" favorite={false} onFavoriteChange={onFavoriteChange} />);
      await user.click(screen.getByRole('button', { name: 'Favorite Photo' }));
      expect(onFavoriteChange).toHaveBeenCalledWith(true);
      expect(screen.getByRole('button', { name: 'Favorite Photo' })).toHaveAttribute('aria-pressed', 'false');
    });

    it('is hidden with showFavoriteToggle={false}', () => {
      render(<AssetCard title="Photo" showFavoriteToggle={false} />);
      expect(screen.queryByRole('button', { name: 'Favorite Photo' })).not.toBeInTheDocument();
    });
  });

  describe('actions menu', () => {
    it('shows a menu button when menuItems is set and opens the items', async () => {
      const user = userEvent.setup();
      render(
        <AssetCard
          title="Photo"
          menuItems={
            <>
              <MenuItem>Rename</MenuItem>
              <MenuItem>Delete</MenuItem>
            </>
          }
        />,
      );
      expect(screen.queryByRole('menu')).not.toBeInTheDocument();
      await user.click(screen.getByRole('button', { name: 'More actions for Photo' }));
      expect(await screen.findByRole('menu')).toBeInTheDocument();
      expect(screen.getAllByRole('menuitem').map((item) => item.textContent)).toEqual(['Rename', 'Delete']);
    });

    it('opens from the keyboard', async () => {
      const user = userEvent.setup();
      render(<AssetCard title="Photo" showCheckbox={false} showFavoriteToggle={false} menuItems={<MenuItem>Rename</MenuItem>} />);
      await user.tab();
      expect(screen.getByRole('button', { name: 'More actions for Photo' })).toHaveFocus();
      await user.keyboard('{Enter}');
      expect(await screen.findByRole('menu')).toBeInTheDocument();
    });

    it('forwards menuProps to the menu', async () => {
      const onOpenChange = vi.fn();
      render(<AssetCard title="Photo" menuItems={<MenuItem>Rename</MenuItem>} menuProps={{ onOpenChange }} />);
      await userEvent.setup().click(screen.getByRole('button', { name: 'More actions for Photo' }));
      // The menu opens asynchronously, so wait for it before checking the callback.
      await screen.findByRole('menu');
      expect(onOpenChange).toHaveBeenCalledWith(true, expect.anything());
    });

    it('shows the actions group with only a menu button', () => {
      render(<AssetCard title="Photo" showFavoriteToggle={false} menuItems={<MenuItem>Rename</MenuItem>} />);
      expect(screen.getByRole('button', { name: 'More actions for Photo' })).toBeInTheDocument();
    });
  });

  describe('preview and notices', () => {
    it('renders the preview and marks the card', () => {
      const { container } = render(<AssetCard title="Photo" preview={<img alt="" src="data:," />} />);
      expect(root(container)).toHaveAttribute('data-has-preview');
      expect(container.querySelector('.assetCardPreview')).toBeInTheDocument();
    });

    it('renders no preview area without a preview', () => {
      const { container } = render(<AssetCard title="Photo" />);
      expect(container.querySelector('.assetCardPreviewWrapper')).not.toBeInTheDocument();
    });

    it('shows the lock notice with the username, hiding its icon from assistive technology', () => {
      const { container } = render(<AssetCard title="Photo" preview={<span>P</span>} lockedBy="Username" />);
      expect(screen.getByText('Username')).toBeInTheDocument();
      expect(container.querySelector('.assetCardLockNotice .assetCardNoticeIcon')).toHaveAttribute('aria-hidden', 'true');
    });

    it('shows the time notice with the default clock icon', () => {
      const { container } = render(<AssetCard title="Photo" preview={<span>P</span>} time="2:52:24" />);
      expect(screen.getByText('2:52:24')).toBeInTheDocument();
      expect(container.querySelector('.assetCardTimeNotice svg')).toBeInTheDocument();
    });

    it('swaps the time icon', () => {
      render(<AssetCard title="Photo" preview={<span>P</span>} time="2:52:24" timeIcon={<span data-testid="custom-icon" />} />);
      expect(screen.getByTestId('custom-icon')).toBeInTheDocument();
    });

    it('shows no notices without a preview', () => {
      render(<AssetCard title="Photo" lockedBy="Username" time="2:52:24" />);
      expect(screen.queryByText('Username')).not.toBeInTheDocument();
      expect(screen.queryByText('2:52:24')).not.toBeInTheDocument();
    });
  });

  describe('disabled', () => {
    it('marks the card and disables every control', () => {
      const { container } = render(
        <AssetCard title="Photo" disabled menuItems={<MenuItem>Rename</MenuItem>} preview={<span>P</span>} />,
      );
      expect(root(container)).toHaveAttribute('data-disabled');
      expect(screen.getByRole('checkbox')).toHaveAttribute('aria-disabled', 'true');
      expect(screen.getByRole('button', { name: 'Favorite Photo' })).toBeDisabled();
      expect(screen.getByRole('button', { name: 'More actions for Photo' })).toBeDisabled();
    });

    it('does not select or favorite', async () => {
      const user = userEvent.setup();
      const onSelectedChange = vi.fn();
      const onFavoriteChange = vi.fn();
      render(<AssetCard title="Photo" disabled onSelectedChange={onSelectedChange} onFavoriteChange={onFavoriteChange} />);
      await user.click(screen.getByRole('checkbox'));
      await user.click(screen.getByRole('button', { name: 'Favorite Photo' }));
      expect(onSelectedChange).not.toHaveBeenCalled();
      expect(onFavoriteChange).not.toHaveBeenCalled();
    });

    it('sets aria-disabled only on a role that allows it', () => {
      const { container, rerender } = render(<AssetCard title="Photo" disabled />);
      expect(root(container)).not.toHaveAttribute('aria-disabled');
      rerender(<AssetCard title="Photo" disabled role="gridcell" />);
      expect(root(container)).toHaveAttribute('aria-disabled', 'true');
    });
  });

  describe('forwarding', () => {
    it('forwards className and other props to the root', () => {
      render(<AssetCard title="Photo" className="custom" data-testid="card" id="asset-1" />);
      const card = screen.getByTestId('card');
      expect(card).toHaveClass('assetCardRoot', 'custom');
      expect(card).toHaveAttribute('id', 'asset-1');
    });

    it('forwards ref to the root', () => {
      const ref = createRef<HTMLDivElement>();
      const { container } = render(<AssetCard title="Photo" ref={ref} />);
      expect(ref.current).toBe(root(container));
    });
  });

  it('works inside ThemeProvider for every shadow root type', async () => {
    for (const shadowRootType of Object.values(ShadowRootType)) {
      const { container, unmount } = render(
        <ThemeProvider mode={ThemeMode.Light} shadowRootType={shadowRootType}>
          <AssetCard title="Photo" />
        </ThemeProvider>,
      );
      expect(container.firstElementChild).toBeInTheDocument();
      unmount();
    }
  });

  describe('accessibility', () => {
    it('has no axe violations in the default state', async () => {
      const { container } = render(<AssetCard title="Photo" description="JPG" onOpen={() => undefined} />);
      expect(await axe(container)).toHaveNoViolations();
    });

    it('has no axe violations when selected, with a preview, notices and a menu', async () => {
      const { container } = render(
        <AssetCard
          title="Photo"
          description="JPG"
          href="/a"
          selected
          defaultFavorite
          preview={<img alt="" src="data:," />}
          lockedBy="Username"
          time="2:52:24"
          menuItems={<MenuItem>Rename</MenuItem>}
        />,
      );
      expect(await axe(container)).toHaveNoViolations();
    });

    it('has no axe violations when disabled', async () => {
      const { container } = render(<AssetCard title="Photo" description="JPG" disabled />);
      expect(await axe(container)).toHaveNoViolations();
    });
  });
});
