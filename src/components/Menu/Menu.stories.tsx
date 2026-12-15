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

import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import EditIcon from '@hcl-software/enchanted-icons-react/carbon/es/edit';
import { Menu as BaseMenu } from '@base-ui/react/menu';
import { Button, ButtonVariant } from '../Button';
import { ListItem } from '../ListItem';
import { Menu, MenuSize } from './Menu';
import { MenuItem } from './MenuItem';
import { ThemeMode } from '../../theme/ThemeProvider';

/**
 * Values of an `as const` object. Storybook's docgen plugin adds `displayName` (a string) and
 * `__docgenInfo` (an object) to these exports, and `Object.values` would return both as extra values.
 */
const values = <T extends Record<string, string>>(options: T): T[keyof T][] =>
  Object.entries(options)
    .filter(([key]) => key !== 'displayName' && key !== '__docgenInfo')
    .map(([, value]) => value as T[keyof T]);

const meta = {
  title: 'Components/Navigation/Menu',
  component: Menu,
  tags: ['autodocs'],
  args: {
    trigger: <Button variant={ButtonVariant.Outlined}>Open menu</Button>,
    defaultOpen: true,
    modal: false,
    children: (
      <>
        <MenuItem>Item 1</MenuItem>
        <MenuItem>Item 2</MenuItem>
        <MenuItem>Item 3</MenuItem>
        <MenuItem>Item 4</MenuItem>
      </>
    ),
  },
  argTypes: {
    size: { control: 'select', options: values(MenuSize) },
    // Nodes and callbacks have no useful control.
    trigger: { control: false },
    children: { control: false },
    footerAction: { control: false },
    actionsRef: { control: false },
    onOpenChange: { control: false },
    onOpenChangeComplete: { control: false },
  },
  // The popup is portaled and positioned, so the canvas needs room for it.
  decorators: [(Story) => <div style={{ minHeight: 'calc(var(--padding-md) * 20)' }}>{Story()}</div>],
} satisfies Meta<typeof Menu>;

export default meta;

type Story = StoryObj<typeof meta>;

/** An open menu of four items. Start here: every other story changes one thing about it. */
export const Default: Story = {};

/** `medium` (36px rows) is the default; `small` (30px rows, 12px text) suits dense menus. Figma `size`. */
export const Small: Story = { args: { size: MenuSize.Small } };

/** `showFooterAction` adds a divider and the `footerAction` content under the items. Figma `showFooterAction`. */
export const WithFooterAction: Story = {
  args: {
    showFooterAction: true,
    footerAction: <BaseMenu.Item nativeButton render={<Button variant={ButtonVariant.Text} />}>Button</BaseMenu.Item>,
  },
};

/** Items can carry an icon, a description, a shortcut and a submenu arrow. Figma `ListItem` properties. */
export const RichItems: Story = {
  args: {
    children: (
      <>
        <MenuItem showIcon icon={<EditIcon />} showEndActions showShortcut shortcut="F2">
          Rename
        </MenuItem>
        <MenuItem showDescription description="Optional">
          Duplicate
        </MenuItem>
        <MenuItem showEndActions showSubmenuIndicator showDivider>
          Move to
        </MenuItem>
        <MenuItem disabled>Delete</MenuItem>
      </>
    ),
  },
};

/**
 * `showCheckbox` makes an item a checkbox item: it shows the Enchanted Checkbox, follows `checked` and
 * reports toggles through `onCheckedChange`. The menu stays open while items are toggled.
 */
export const WithCheckboxItems: Story = {
  render: (args) => {
    const [checked, setChecked] = useState({ grid: true, ruler: false });
    return (
      <Menu {...args}>
        <MenuItem
          showCheckbox
          checked={checked.grid}
          closeOnClick={false}
          onCheckedChange={(grid) => setChecked((state) => ({ ...state, grid }))}
        >
          Show grid
        </MenuItem>
        <MenuItem
          showCheckbox
          checked={checked.ruler}
          closeOnClick={false}
          onCheckedChange={(ruler) => setChecked((state) => ({ ...state, ruler }))}
        >
          Show ruler
        </MenuItem>
      </Menu>
    );
  },
};

// Stories render inside the ThemeProvider boundary, so `within(canvasElement)` cannot see the component:
// with an open shadow root it lives under `host.shadowRoot`, and with `none` directly under the host.
// A closed root cannot be queried at all, so the play functions skip their checks in that mode.
const findRoot = async (canvasElement: HTMLElement): Promise<HTMLElement | null> => {
  const host = canvasElement.firstElementChild as HTMLElement | null;
  if (!host) return null;
  await waitFor(() => expect(host.shadowRoot ?? host.firstElementChild).not.toBeNull(), { timeout: 1000 }).catch(
    () => undefined,
  );
  if (!host.shadowRoot && !host.firstElementChild) return null;
  return (host.shadowRoot ?? host) as unknown as HTMLElement;
};

/**
 * Controlled use: the parent owns `open` and updates it from `onOpenChange`. The buttons outside the menu
 * stand for other code that opens or closes it, and the menu follows.
 */
export const Controlled: Story = {
  parameters: { chromatic: { disableSnapshot: true } },
  render: (args) => {
    const [open, setOpen] = useState(false);
    return (
      <div style={{ display: 'grid', justifyItems: 'start', gap: 'var(--gap-sm)', fontFamily: 'var(--font-family)' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 'var(--gap-sm)' }}>
          <Button variant={ButtonVariant.Contained} onClick={() => setOpen(true)}>Open from outside</Button>
          <Button variant={ButtonVariant.Contained} onClick={() => setOpen(false)}>Close from outside</Button>
          <output>Parent state: {open ? 'open' : 'closed'}</output>
        </div>
        <Menu {...args} defaultOpen={undefined} open={open} onOpenChange={setOpen} />
      </div>
    );
  },
  play: async ({ canvasElement }) => {
    const root = await findRoot(canvasElement);
    if (!root) return;
    const view = within(root);
    await expect(await view.findByRole('button', { name: 'Open from outside' })).toBeInTheDocument();
    await expect(view.queryByRole('menu')).toBeNull();

    // The parent changes the value: the menu follows.
    await userEvent.click(view.getByRole('button', { name: 'Open from outside' }));
    await expect(await view.findByRole('menu')).toBeInTheDocument();
    await expect(view.getByText('Parent state: open')).toBeInTheDocument();
    await userEvent.click(view.getByRole('button', { name: 'Close from outside' }));
    await waitFor(() => expect(view.queryByRole('menu')).toBeNull());
    await expect(view.getByText('Parent state: closed')).toBeInTheDocument();

    // The user changes the value: the parent state follows.
    await userEvent.click(view.getByRole('button', { name: 'Open menu' }));
    await expect(await view.findByRole('menu')).toBeInTheDocument();
    await expect(view.getByText('Parent state: open')).toBeInTheDocument();
    await userEvent.click(view.getByRole('menuitem', { name: 'Item 1' }));
    await waitFor(() => expect(view.queryByRole('menu')).toBeNull());
    await expect(view.getByText('Parent state: closed')).toBeInTheDocument();
  },
};

/**
 * The menu surface in each size, plain and with a footer action. A real menu is portaled and
 * positioned, so open menus would overlap; this matrix draws the same surface and rows in place.
 */
const MenuSurfaces = () => (
  <div
    style={{
      display: 'flex',
      flexWrap: 'wrap',
      alignItems: 'flex-start',
      gap: 'calc(var(--padding-sm) * 2)',
    }}
  >
    {values(MenuSize).flatMap((size) =>
      [false, true].map((footer) => (
        <div key={`${size}-${footer}`} className="menuPopup" data-size={size}>
          <div className="menuList">
            <ListItem size={size} label="Item 1" />
            <ListItem size={size} label="Item 2 (highlighted)" {...{ 'data-highlighted': '' }} />
            <ListItem
              size={size}
              label="Item 3"
              showEndActions
              showShortcut
              shortcut="⇧⌘K"
              showSubmenuIndicator
              showDivider
            />
            <ListItem size={size} label="Item 4 (disabled)" disabled />
          </div>
          {footer && (
            <div className="menuFooter">
              <div role="separator" className="menuFooterDivider" />
              <Button variant={ButtonVariant.Text} size={size}>
                Button
              </Button>
            </div>
          )}
        </div>
      )),
    )}
  </div>
);

/** Every size, with and without the footer action, in the light theme, for visual regression review. Not documentation. */
export const AllVariantsLight: Story = {
  name: 'AllVariants-Light',
  tags: ['visual'],
  globals: { theme: ThemeMode.Light },
  render: () => <MenuSurfaces />,
};

/** Every size, with and without the footer action, in the dark theme, for visual regression review. Not documentation. */
export const AllVariantsDark: Story = {
  name: 'AllVariants-Dark',
  tags: ['visual'],
  globals: { theme: ThemeMode.Dark },
  render: () => <MenuSurfaces />,
};
