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
import SettingsIcon from '@hcl-software/enchanted-icons-react/carbon/es/settings';
import { Direction, ThemeMode } from '../../theme';
import { TabsDynamic } from '../TabsDynamic';
import { TabDynamic, TabDynamicWidth } from './TabDynamic';
import { TabDynamicSurface } from './TabDynamicSurfaceContext';

const values = <T extends Record<string, string>>(options: T): T[keyof T][] =>
  Object.entries(options)
    .filter(([key]) => key !== 'displayName' && key !== '__docgenInfo')
    .map(([, value]) => value as T[keyof T]);

const meta = {
  // Chromatic snapshots only the AllVariants stories, which cover this component in both themes.
  parameters: { chromatic: { disableSnapshot: true } },
  title: 'Components/Navigation/TabDynamic',
  component: TabDynamic,
  tags: ['autodocs'],
  args: { value: 'tab', children: 'Tab' },
  argTypes: {
    width: { control: 'select', options: values(TabDynamicWidth) },
    surface: { control: 'select', options: values(TabDynamicSurface) },
    startIcon: { control: false },
  },
  // A tab only works inside a Tabs root, so TabsDynamic provides it without its add button.
  render: (args) => (
    <TabsDynamic defaultValue={args.value} showAddButton={false}>
      <TabDynamic {...args} />
    </TabsDynamic>
  ),
} satisfies Meta<typeof TabDynamic>;

export default meta;

type Story = StoryObj<typeof meta>;

/** A selected, closable tab. Hover it to see the close button. Start here: every other story changes one thing. */
export const Default: Story = {};

/**
 * `contentBased` fits the label, from 80px to 200px, and fades a longer label out. `consistentWidth`
 * is a fixed 160px, so every tab in a strip lines up.
 */
export const Widths: Story = {
  render: (args) => (
    <div style={{ display: 'grid', gap: 'var(--padding-lg)', justifyItems: 'start' }}>
      {values(TabDynamicWidth).map((width) => (
        <TabsDynamic key={width} defaultValue="tab" showAddButton={false}>
          <TabDynamic {...args} width={width}>
            {width}
          </TabDynamic>
        </TabsDynamic>
      ))}
    </div>
  ),
};

/**
 * Set `surface` to the background the tab sits on. On `canvas` the selected tab is white; on
 * `primary` it is tinted and its close button is brand. Use the same surface for every tab in a strip.
 */
export const Surfaces: Story = {
  render: (args) => (
    <div style={{ display: 'grid', gap: 'var(--padding-lg)', justifyItems: 'start' }}>
      {values(TabDynamicSurface).map((surface) => (
        <div
          key={surface}
          style={{
            padding: 'var(--padding-sm)',
            background:
              surface === TabDynamicSurface.Canvas ? 'var(--color-background-canvas)' : 'var(--color-background-primary)',
          }}
        >
          <TabsDynamic defaultValue="tab" showAddButton={false}>
            <TabDynamic {...args} surface={surface}>
              {surface}
            </TabDynamic>
          </TabsDynamic>
        </div>
      ))}
    </div>
  ),
};

/** Use `startIcon` to mark the kind of document a tab holds. Icons are 20px. */
export const WithStartIcon: Story = { args: { startIcon: <SettingsIcon /> } };

/** Set `showClose={false}` for a tab that cannot be closed, such as a pinned view. */
export const WithoutClose: Story = { args: { showClose: false } };

/** `showDivider` draws a line at the end of the tab. It hides itself next to the selected or hovered tab. */
export const WithDivider: Story = {
  render: (args) => (
    <TabsDynamic defaultValue="b" showAddButton={false}>
      <TabDynamic {...args} value="a" showDivider>
        First
      </TabDynamic>
      <TabDynamic {...args} value="b" showDivider>
        Second
      </TabDynamic>
      <TabDynamic {...args} value="c" showDivider>
        Third
      </TabDynamic>
    </TabsDynamic>
  ),
};

/** A label longer than 200px fades out at the end instead of changing the tab's width. */
export const LongLabel: Story = { args: { children: 'A document with a very long name that does not fit' } };

/** A disabled tab cannot be selected or closed. */
export const Disabled: Story = { args: { disabled: true } };

const renderAllVariants: NonNullable<Story['render']> = (args) => (
  <div style={{ display: 'grid', gap: 'var(--padding-sm)', justifyItems: 'start', fontFamily: 'var(--font-family)' }}>
    {values(TabDynamicSurface).flatMap((surface) =>
      values(TabDynamicWidth).flatMap((width) =>
        [true, false].flatMap((showClose) =>
          [false, true].flatMap((withIcon) =>
            [false, true].map((disabled) => (
              <div
                key={`${surface}-${width}-${String(showClose)}-${String(withIcon)}-${String(disabled)}`}
                style={{
                  padding: 'var(--padding-sm)',
                  background:
                    surface === TabDynamicSurface.Canvas
                      ? 'var(--color-background-canvas)'
                      : 'var(--color-background-primary)',
                }}
              >
                <TabsDynamic defaultValue="selected" showAddButton={false}>
                  {['selected', 'unselected'].map((value) => (
                    <TabDynamic
                      key={value}
                      {...args}
                      value={value}
                      surface={surface}
                      width={width}
                      showClose={showClose}
                      startIcon={withIcon ? <SettingsIcon /> : undefined}
                      disabled={disabled}
                      showDivider
                    >
                      {value}
                    </TabDynamic>
                  ))}
                </TabsDynamic>
              </div>
            )),
          ),
        ),
      ),
    )}
  </div>
);

/** Review every TabDynamic variant (surface, width, close, icon, selected, disabled) against the light theme during visual regression checks. */
export const AllVariantsLight: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Light',
  tags: ['visual'],
  globals: { theme: ThemeMode.Light },
  render: renderAllVariants,
};

/** Review every TabDynamic variant (surface, width, close, icon, selected, disabled) against the dark theme during visual regression checks. */
export const AllVariantsDark: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Dark',
  tags: ['visual'],
  globals: { theme: ThemeMode.Dark },
  render: renderAllVariants,
};

/** Review every TabDynamic variant (surface, width, close, icon, selected, disabled) against the light theme during visual regression checks. Same as the left-to-right story, in right-to-left (RTL). */
export const AllVariantsLightRtl: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Light-RTL',
  tags: ['visual'],
  globals: { theme: ThemeMode.Light, direction: Direction.Rtl },
  render: renderAllVariants,
};

/** Review every TabDynamic variant (surface, width, close, icon, selected, disabled) against the dark theme during visual regression checks. Same as the left-to-right story, in right-to-left (RTL). */
export const AllVariantsDarkRtl: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Dark-RTL',
  tags: ['visual'],
  globals: { theme: ThemeMode.Dark, direction: Direction.Rtl },
  render: renderAllVariants,
};
