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

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import { ThemeMode } from '../../theme';
import { TabDynamic, TabDynamicSurface } from '../TabDynamic';
import { TabsPanel } from '../Tabs';
import { TabsDynamic } from './TabsDynamic';
import { Button, ButtonVariant } from '../Button';

const values = <T extends Record<string, string>>(options: T): T[keyof T][] =>
  Object.entries(options)
    .filter(([key]) => key !== 'displayName' && key !== '__docgenInfo')
    .map(([, value]) => value as T[keyof T]);

const titles = ['Dashboard', 'Q3 report', 'Pricing rules', 'Customers', 'Orders'];

const meta = {
  title: 'Components/Navigation/TabsDynamic',
  component: TabsDynamic,
  tags: ['autodocs'],
  args: { defaultValue: 'Pricing rules' },
  argTypes: {
    surface: { control: 'select', options: values(TabDynamicSurface) },
    panels: { control: false },
  },
  render: (args) => (
    <div style={{ fontFamily: 'var(--font-family)' }}>
      <TabsDynamic {...args}>
        {titles.map((title, index) => (
          <TabDynamic key={title} value={title} showDivider={index < titles.length - 1}>
            {title}
          </TabDynamic>
        ))}
      </TabsDynamic>
    </div>
  ),
} satisfies Meta<typeof TabsDynamic>;

export default meta;

type Story = StoryObj<typeof meta>;

// Stories render inside the ThemeProvider boundary, so `within(canvasElement)` cannot see the tabs:
// with an open shadow root they live under `host.shadowRoot`, and with `none` directly under the host.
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

/** A strip of five tabs with an add button. Start here: it is the most common strip. */
export const Default: Story = {};

/**
 * `canvas` is for a header on the canvas background, where the selected tab is white. `primary` is
 * for a header on the primary background, where the selected tab is tinted and its close button is
 * brand.
 */
export const Surfaces: Story = {
  render: (args) => (
    <div style={{ display: 'grid', gap: 'var(--padding-lg)', fontFamily: 'var(--font-family)' }}>
      {values(TabDynamicSurface).map((surface) => (
        <div
          key={surface}
          style={{
            padding: 'var(--padding-sm)',
            background:
              surface === TabDynamicSurface.Canvas ? 'var(--color-background-canvas)' : 'var(--color-background-primary)',
          }}
        >
          <TabsDynamic {...args} surface={surface}>
            {titles.slice(0, 3).map((title) => (
              <TabDynamic key={title} value={title}>
                {title}
              </TabDynamic>
            ))}
          </TabsDynamic>
        </div>
      ))}
    </div>
  ),
};

/**
 * Turn on `showOverflowButton` only when the tabs need more space than they have. The button calls
 * `onOverflowClick`; listing the hidden tabs in a menu is up to the app.
 */
export const WithOverflowButton: Story = { args: { showOverflowButton: true } };

/** Set `showAddButton={false}` when users cannot open new tabs. */
export const WithoutAddButton: Story = { args: { showAddButton: false } };

/**
 * The strip keeps no list of tabs. Keep them in state: add one in `onAddClick` and remove one in
 * each tab's `onClose`, which runs for the close button and for Delete or Backspace on the focused tab.
 * The buttons outside the strip stand for other code that selects or adds a tab, and the strip follows.
 */
export const Controlled: Story = {
  parameters: { chromatic: { disableSnapshot: true } },
  render: (args) => {
    const [open, setOpen] = useState(titles.slice(0, 3));
    const [value, setValue] = useState(titles[0]);
    const [count, setCount] = useState(1);
    const addTab = () => {
      const title = `Untitled ${count}`;
      setCount(count + 1);
      setOpen([...open, title]);
      setValue(title);
    };
    return (
      <div style={{ display: 'grid', gap: 'var(--gap-sm)', fontFamily: 'var(--font-family)' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 'var(--gap-sm)' }}>
          <Button variant={ButtonVariant.Contained} onClick={() => setValue('Q3 report')}>Show Q3 report from outside</Button>
          <Button variant={ButtonVariant.Contained} onClick={() => addTab()}>Add tab from outside</Button>
          <output>
            Parent state: {value} ({open.length} tabs)
          </output>
        </div>
        <TabsDynamic
          {...args}
          value={value}
          onValueChange={(next) => setValue(String(next))}
          onAddClick={addTab}
          panels={open.map((title) => (
            <TabsPanel key={title} value={title}>
              {title} content
            </TabsPanel>
          ))}
        >
          {open.map((title) => (
            <TabDynamic
              key={title}
              value={title}
              onClose={() => {
                const next = open.filter((item) => item !== title);
                setOpen(next);
                if (value === title) setValue(next[0] ?? '');
              }}
            >
              {title}
            </TabDynamic>
          ))}
        </TabsDynamic>
      </div>
    );
  },
  play: async ({ canvasElement }) => {
    const root = await findRoot(canvasElement);
    if (!root) return;
    const canvas = within(root);
    await expect(await canvas.findByRole('tab', { name: /Dashboard/ })).toHaveAttribute('aria-selected', 'true');

    // The parent changes the value and the list: the strip follows.
    await userEvent.click(canvas.getByRole('button', { name: 'Show Q3 report from outside' }));
    await expect(await canvas.findByRole('tab', { name: /Q3 report/ })).toHaveAttribute('aria-selected', 'true');
    await userEvent.click(canvas.getByRole('button', { name: 'Add tab from outside' }));
    await expect(await canvas.findByRole('tab', { name: /Untitled 1/ })).toHaveAttribute('aria-selected', 'true');
    await expect(canvas.getByText('Parent state: Untitled 1 (4 tabs)')).toBeInTheDocument();

    // The user changes the list: the parent state follows.
    await userEvent.click(await canvas.findByRole('button', { name: 'New tab' }));
    await expect(await canvas.findByRole('tab', { name: /Untitled 2/ })).toHaveAttribute('aria-selected', 'true');
    await expect(canvas.getByText('Parent state: Untitled 2 (5 tabs)')).toBeInTheDocument();
  },
};

const renderAllVariants: NonNullable<Story['render']> = (args) => (
  <div style={{ display: 'grid', gap: 'var(--padding-lg)', fontFamily: 'var(--font-family)' }}>
    {values(TabDynamicSurface).flatMap((surface) =>
      [false, true].flatMap((showOverflowButton) =>
        [true, false].map((showAddButton) => (
          <div
            key={`${surface}-${String(showOverflowButton)}-${String(showAddButton)}`}
            style={{
              padding: 'var(--padding-sm)',
              background:
                surface === TabDynamicSurface.Canvas ? 'var(--color-background-canvas)' : 'var(--color-background-primary)',
            }}
          >
            <TabsDynamic {...args} surface={surface} showOverflowButton={showOverflowButton} showAddButton={showAddButton}>
              {titles.slice(0, 3).map((title) => (
                <TabDynamic key={title} value={title}>
                  {title}
                </TabDynamic>
              ))}
            </TabsDynamic>
          </div>
        )),
      ),
    )}
  </div>
);

/** Review every TabsDynamic variant (surface, overflow button, add button) against the light theme during visual regression checks. */
export const AllVariantsLight: Story = {
  name: 'AllVariants-Light',
  tags: ['visual'],
  globals: { theme: ThemeMode.Light },
  render: renderAllVariants,
};

/** Review every TabsDynamic variant (surface, overflow button, add button) against the dark theme during visual regression checks. */
export const AllVariantsDark: Story = {
  name: 'AllVariants-Dark',
  tags: ['visual'],
  globals: { theme: ThemeMode.Dark },
  render: renderAllVariants,
};
