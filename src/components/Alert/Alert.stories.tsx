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

import { Fragment } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Alert, AlertType, AlertVariant } from './Alert';
import { Direction, ThemeMode } from '../../theme/ThemeProvider';

// Width of each demo column; not a design value.
const DEMO_COLUMN_WIDTH = '280px';

const getEnumValues = <T extends Record<string, string>>(options: T): T[keyof T][] =>
  Object.entries(options)
    .filter(([key]) => key !== 'displayName' && key !== '__docgenInfo')
    .map(([, value]) => value as T[keyof T]);

const meta = {
  // Chromatic snapshots only the AllVariants stories, which cover this component in both themes.
  parameters: { chromatic: { disableSnapshot: true } },
  title: 'Components/Feedback/Alert',
  component: Alert,
  tags: ['autodocs'],
  args: { children: 'Alert message.' },
  argTypes: {
    type: { control: 'select', options: getEnumValues(AlertType) },
    variant: { control: 'select', options: getEnumValues(AlertVariant) },
    onClose: { action: 'closed' },
  },
} satisfies Meta<typeof Alert>;

export default meta;

type Story = StoryObj<typeof meta>;

/** A contained warning alert with a message and a close button. Start here: it is the default alert. */
export const Default: Story = {};

const column = { display: 'flex', flexDirection: 'column', gap: 'calc(var(--padding-sm) * 2)' } as const;

/** `warning` for things that need attention, `success` for completed states, `error` for failures, `info` for neutral information and `neutral` for no particular status. The color is not enough: say the meaning in the text too. */
export const Types: Story = {
  render: (args) => (
    <div style={column}>
      {getEnumValues(AlertType).map((type) => (
        <Alert key={type} {...args} type={type}>
          {type}
        </Alert>
      ))}
    </div>
  ),
};

/** `contained` (tinted fill) suits most alerts; `outlined` (border only) is quieter. */
export const Variants: Story = {
  render: (args) => (
    <div style={column}>
      {getEnumValues(AlertVariant).map((variant) => (
        <Alert key={variant} {...args} variant={variant}>
          {variant}
        </Alert>
      ))}
    </div>
  ),
};

/** Use `showTitle` with `title` to put a bold title before the message. */
export const WithTitle: Story = { args: { showTitle: true, title: 'Title' } };

/** Set `showClose` to `false` for an alert that cannot be dismissed. */
export const WithoutClose: Story = { args: { showClose: false } };

/** Set `showMessage` to `false` to show the title alone. */
export const TitleOnly: Story = { args: { showTitle: true, title: 'Title', showMessage: false } };

/** Content configurations shown by the AllVariants stories, covering `showTitle`, `showMessage` and `showClose`. */
const contentConfigs = [
  { name: 'Message', props: { showTitle: false, showMessage: true, showClose: true } },
  { name: 'Title and message', props: { showTitle: true, showMessage: true, showClose: true } },
  { name: 'Title only', props: { showTitle: true, showMessage: false, showClose: true } },
  { name: 'Message, no close', props: { showTitle: false, showMessage: true, showClose: false } },
  { name: 'Title and message, no close', props: { showTitle: true, showMessage: true, showClose: false } },
] as const;

const AllVariantsGrid = (args: Parameters<typeof Alert>[0]) => {
  const variants = getEnumValues(AlertVariant);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'calc(var(--padding-sm) * 4)' }}>
      {contentConfigs.map(({ name, props }) => (
        <section key={name}>
          <h4 style={{ margin: '0 0 calc(var(--padding-sm) * 2)' }}>{name}</h4>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: `max-content repeat(${variants.length}, ${DEMO_COLUMN_WIDTH})`,
              alignItems: 'start',
              gap: 'calc(var(--padding-sm) * 2) calc(var(--padding-sm) * 3)',
            }}
          >
            <span />
            {variants.map((variant) => (
              <strong key={variant}>{variant}</strong>
            ))}
            {getEnumValues(AlertType).map((type) => (
              <Fragment key={type}>
                <span>{type}</span>
                {variants.map((variant) => (
                  <Alert key={variant} {...args} {...props} type={type} variant={variant} title="Title">
                    Alert message.
                  </Alert>
                ))}
              </Fragment>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
};

/**
 * Every type and variant combination with each title, message and close button configuration, in the light theme, for visual regression review. Not documentation: learn
 * from the axis stories above. Types are rows and variants are columns, repeated per configuration.
 */
export const AllVariantsLight: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Light',
  tags: ['visual'],
  globals: { theme: ThemeMode.Light },
  render: (args) => <AllVariantsGrid {...args} />,
};

/**
 * Every type and variant combination with each title, message and close button configuration, in the dark theme, for visual regression review. Not documentation: learn
 * from the axis stories above. Types are rows and variants are columns, repeated per configuration.
 */
export const AllVariantsDark: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Dark',
  tags: ['visual'],
  globals: { theme: ThemeMode.Dark },
  render: (args) => <AllVariantsGrid {...args} />,
};

/**
 * Every type and variant combination with each title, message and close button configuration, in the light theme, for visual regression review. Not documentation: learn
 * from the axis stories above. Types are rows and variants are columns, repeated per configuration. Same as the left-to-right story, in right-to-left (RTL).
 */
export const AllVariantsLightRtl: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Light-RTL',
  tags: ['visual'],
  globals: { theme: ThemeMode.Light, direction: Direction.Rtl },
  render: (args) => <AllVariantsGrid {...args} />,
};

/**
 * Every type and variant combination with each title, message and close button configuration, in the dark theme, for visual regression review. Not documentation: learn
 * from the axis stories above. Types are rows and variants are columns, repeated per configuration. Same as the left-to-right story, in right-to-left (RTL).
 */
export const AllVariantsDarkRtl: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Dark-RTL',
  tags: ['visual'],
  globals: { theme: ThemeMode.Dark, direction: Direction.Rtl },
  render: (args) => <AllVariantsGrid {...args} />,
};
