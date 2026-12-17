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

import type { Decorator, Meta, StoryObj } from '@storybook/react-vite';
import { Fragment } from 'react';
import { fn } from 'storybook/test';
import { Direction, ThemeMode } from '../../theme/ThemeProvider';
import { ProgressListItem, ProgressListItemStatus } from './ProgressListItem';
import { Link } from '../Link';

// Width of the demo list; not a design value.
const DEMO_WIDTH = '320px';

const getEnumValues = <T extends Record<string, string>>(options: T): T[keyof T][] =>
  Object.entries(options)
    .filter(([key]) => key !== 'displayName' && key !== '__docgenInfo')
    .map(([, value]) => value as T[keyof T]);

// A list item must sit in a list, so every story renders it inside a `ul`, at the width of the Figma item.
// The AllVariants stories build their own lists in a grid, so they skip it.
const inList: Decorator = (Story, { tags }) =>
  tags.includes('visual') ? (
    <Story />
  ) : (
    <ul style={{ margin: 0, padding: 0, listStyle: 'none', inlineSize: DEMO_WIDTH, fontFamily: 'var(--font-family)' }}>
      <Story />
    </ul>
  );

const meta = {
  // Chromatic snapshots only the AllVariants stories, which cover this component in both themes.
  parameters: { chromatic: { disableSnapshot: true } },
  title: 'Components/Feedback/ProgressListItem',
  component: ProgressListItem,
  tags: ['autodocs'],
  decorators: [inList],
  args: { fileName: 'File name', fileSize: '00.00 KB' },
  argTypes: {
    status: { control: 'select', options: getEnumValues(ProgressListItemStatus) },
  },
} satisfies Meta<typeof ProgressListItem>;

export default meta;

type Story = StoryObj<typeof meta>;

/**
 * A file that is being uploaded. Start here: every other story changes one thing about it. Hover it,
 * press it or Tab to its action button to see the other looks.
 */
export const Default: Story = {};

/**
 * `processing` for an item that is being handled, `pending` for one that waits, `success` when it
 * finished and `error` when it failed. The color is not enough: the status text says the same.
 */
export const Statuses: Story = {
  render: (args) => (
    <>
      {getEnumValues(ProgressListItemStatus).map((status) => (
        <ProgressListItem key={status} {...args} status={status} />
      ))}
    </>
  ),
};

/** Pass `progress` (0 to 100) when the amount done is known. Without it the ring turns without an end. */
export const WithProgress: Story = { args: { progress: 60 } };

/** A failed item can offer a link, such as "Learn more", after its status text. Only `error` shows it. */
export const WithLink: Story = {
  args: { status: ProgressListItemStatus.Error, link: <Link href="#learn-more">Learn more</Link> },
};

/**
 * Set `onAction` to show an icon button that stops, shows the location of, or retries the item,
 * depending on its status. It shows while the row is hovered, focused or pressed, and Tab reaches it.
 */
export const WithAction: Story = {
  args: { status: ProgressListItemStatus.Success, onAction: fn() },
};

/** Set `showSize` to `false` when the size is not known. */
export const WithoutSize: Story = { args: { showSize: false } };

/** Set `showDivider` to `false` for the last item of a list. */
export const WithoutDivider: Story = { args: { showDivider: false } };

/** A long name is cut with an ellipsis, so the row keeps its height. */
export const LongFileName: Story = {
  args: { fileName: 'Quarterly-financial-report-with-an-extremely-long-file-name-final-v2.pdf' },
};

/** Content configurations shown by the AllVariants stories, covering `showSize`, `showDivider` and `onAction`. */
const contentConfigs = [
  { name: 'Default', props: {} },
  { name: 'Without size', props: { showSize: false } },
  { name: 'Without divider', props: { showDivider: false } },
  { name: 'With action', props: { onAction: () => undefined } },
] as const;

const AllVariantsGrid = (args: Parameters<typeof ProgressListItem>[0]) => (
  <div
    style={{
      display: 'grid',
      gridTemplateColumns: `max-content repeat(${contentConfigs.length}, ${DEMO_WIDTH})`,
      alignItems: 'start',
      gap: 'calc(var(--padding-sm) * 3)',
      fontFamily: 'var(--font-family)',
    }}
  >
    <span />
    {contentConfigs.map(({ name }) => (
      <strong key={name}>{name}</strong>
    ))}
    {getEnumValues(ProgressListItemStatus).map((status) => (
      <Fragment key={status}>
        <span>{status}</span>
        {contentConfigs.map(({ name, props }) => (
          <ul key={name} style={{ margin: 0, padding: 0, listStyle: 'none' }}>
            <ProgressListItem {...args} {...props} status={status} link={<Link href="#learn-more">Learn more</Link>} />
          </ul>
        ))}
      </Fragment>
    ))}
  </div>
);

/**
 * Every status with each size, divider and action configuration, in the light theme, for visual regression
 * review. Not documentation: learn from the stories above. Statuses are rows and configurations are columns.
 */
export const AllVariantsLight: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Light',
  tags: ['visual'],
  globals: { theme: ThemeMode.Light },
  render: (args) => <AllVariantsGrid {...args} />,
};

/**
 * Every status with each size, divider and action configuration, in the dark theme, for visual regression
 * review. Not documentation: learn from the stories above. Statuses are rows and configurations are columns.
 */
export const AllVariantsDark: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Dark',
  tags: ['visual'],
  globals: { theme: ThemeMode.Dark },
  render: (args) => <AllVariantsGrid {...args} />,
};

/**
 * Every status with each size, divider and action configuration, in the light theme, for visual regression
 * review. Not documentation: learn from the stories above. Statuses are rows and configurations are columns. Same as the left-to-right story, in right-to-left (RTL).
 */
export const AllVariantsLightRtl: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Light-RTL',
  tags: ['visual'],
  globals: { theme: ThemeMode.Light, direction: Direction.Rtl },
  render: (args) => <AllVariantsGrid {...args} />,
};

/**
 * Every status with each size, divider and action configuration, in the dark theme, for visual regression
 * review. Not documentation: learn from the stories above. Statuses are rows and configurations are columns. Same as the left-to-right story, in right-to-left (RTL).
 */
export const AllVariantsDarkRtl: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Dark-RTL',
  tags: ['visual'],
  globals: { theme: ThemeMode.Dark, direction: Direction.Rtl },
  render: (args) => <AllVariantsGrid {...args} />,
};
