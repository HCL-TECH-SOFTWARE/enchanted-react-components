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

import type { ReactNode } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Field } from '@base-ui/react/field';
import { Direction, ThemeMode } from '../../theme/ThemeProvider';
import { Button, ButtonSize, ButtonVariant } from '../Button';
import { TextField } from '../TextField';
import { FormLabel } from './FormLabel';

/** The text button the Figma `.Actions` instance shows at the end of the label row (Button, text, extra small). */
const ActionButton = () => (
  <Button variant={ButtonVariant.Text} size={ButtonSize.ExtraSmall}>
    Action
  </Button>
);

/** Lays labels out in a wrapping row with space between them. */
const Row = ({ children }: { children: ReactNode }) => (
  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-start', gap: 'calc(var(--padding-sm) * 3)' }}>
    {children}
  </div>
);

const meta = {
  // Chromatic snapshots only the AllVariants stories, which cover this component in both themes.
  parameters: { chromatic: { disableSnapshot: true } },
  title: 'Components/Inputs/FormLabel',
  component: FormLabel,
  tags: ['autodocs'],
  args: { label: 'Label', style: { width: 'calc(var(--padding-md) * 20)' } },
  decorators: [
    // FormLabel needs a Field.Root. A story that renders a TextField has its own, so it opts out.
    (Story, { parameters }) =>
      parameters.ownsField ? (
        Story()
      ) : (
        <Field.Root>
          <Story />
        </Field.Root>
      ),
  ],
  argTypes: {
    // A slot is a ReactNode prop, which has no useful control.
    helpIcon: { control: false },
    actions: { control: false },
  },
} satisfies Meta<typeof FormLabel>;

export default meta;

type Story = StoryObj<typeof meta>;

/** The label above a form control. Start here: every other story changes one thing about it. */
export const Default: Story = {};

/** `required` adds an asterisk after the label. It is decoration; set `required` on the form control too. Figma `required`. */
export const Required: Story = { args: { required: true } };

/** `invalid` switches the label to the error color. Pair it with `showErrorIcon` for a warning icon. Figma `invalid`. */
export const Invalid: Story = { args: { invalid: true, showErrorIcon: true } };

/** `disabled` dims the label and helper text. Figma `disabled`. */
export const Disabled: Story = { args: { disabled: true, helperText: 'Helper text' } };

/** Supporting text under the label, for context the label alone cannot give. Figma `helperText`. */
export const WithHelperText: Story = { args: { helperText: 'Helper text' } };

/** A label and helper text longer than the row wrap to a new line instead of overflowing. */
export const LongText: Story = {
  args: {
    label: 'A label long enough that it has to wrap onto a second line',
    helperText: 'Helper text long enough that it has to wrap onto a second line',
  },
};

/** A label with no spaces breaks mid-word so it stays inside the row and the icons keep their place. */
export const LongUnbrokenText: Story = {
  args: {
    label: 'Label'.repeat(40),
    helperText: 'Helper'.repeat(30),
    showHelpIcon: true,
    showErrorIcon: true,
    invalid: true,
  },
};

/** `showHelpIcon` shows a help icon next to the label; pass `helpIcon` to swap in a button that opens a tooltip. Figma `showHelpIcon`. */
export const WithHelpIcon: Story = { args: { showHelpIcon: true } };

/** `actions` puts a link or text button at the end of the row, such as "Forgot password". Figma `showActionButton`. */
export const WithAction: Story = { args: { showActionButton: true, actions: <ActionButton /> } };

/** `showErrorIcon` shows a warning icon at the end of the row, for a field that failed validation. Figma `showErrorIcon`. */
export const WithErrorIcon: Story = { args: { showErrorIcon: true, invalid: true } };

/**
 * The label names the control and takes the focus color while the control has focus. It is shown
 * with a TextField, which renders a FormLabel for its `label` and brings its own Base UI `Field.Root`.
 * The story args that FormLabel shares with TextField go to the field; the rest go to `labelProps`.
 */
export const WithControl: Story = {
  parameters: { ownsField: true },
  render: ({ label, required, invalid, disabled, inverse, style, ...labelProps }) => (
    <TextField
      label={label}
      required={required}
      invalid={invalid}
      disabled={disabled}
      inverse={inverse}
      placeholder="Placeholder"
      style={style}
      labelProps={labelProps}
    />
  ),
};

/** Every state and option in the light theme, for visual regression review. */
export const AllVariantsLight: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Light',
  tags: ['visual'],
  globals: { theme: ThemeMode.Light },
  render: (args) => (
    <Row>
      <FormLabel {...args} />
      <FormLabel {...args} required />
      <FormLabel {...args} invalid showErrorIcon />
      <FormLabel {...args} disabled helperText="Helper text" />
      <FormLabel {...args} helperText="Helper text" />
      <FormLabel {...args} showHelpIcon />
      <FormLabel {...args} showActionButton actions={<ActionButton />} />
    </Row>
  ),
};

/** Every state and option in the dark theme, for visual regression review. */
export const AllVariantsDark: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Dark',
  tags: ['visual'],
  globals: { theme: ThemeMode.Dark },
  render: (args) => (
    <Row>
      <FormLabel {...args} />
      <FormLabel {...args} required />
      <FormLabel {...args} invalid showErrorIcon />
      <FormLabel {...args} disabled helperText="Helper text" />
      <FormLabel {...args} helperText="Helper text" />
      <FormLabel {...args} showHelpIcon />
      <FormLabel {...args} showActionButton actions={<ActionButton />} />
    </Row>
  ),
};

/** Every state and option in the light theme, for visual regression review. Same as the left-to-right story, in right-to-left (RTL). */
export const AllVariantsLightRtl: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Light-RTL',
  tags: ['visual'],
  globals: { theme: ThemeMode.Light, direction: Direction.Rtl },
  render: (args) => (
    <Row>
      <FormLabel {...args} />
      <FormLabel {...args} required />
      <FormLabel {...args} invalid showErrorIcon />
      <FormLabel {...args} disabled helperText="Helper text" />
      <FormLabel {...args} helperText="Helper text" />
      <FormLabel {...args} showHelpIcon />
      <FormLabel {...args} showActionButton actions={<ActionButton />} />
    </Row>
  ),
};

/** Every state and option in the dark theme, for visual regression review. Same as the left-to-right story, in right-to-left (RTL). */
export const AllVariantsDarkRtl: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Dark-RTL',
  tags: ['visual'],
  globals: { theme: ThemeMode.Dark, direction: Direction.Rtl },
  render: (args) => (
    <Row>
      <FormLabel {...args} />
      <FormLabel {...args} required />
      <FormLabel {...args} invalid showErrorIcon />
      <FormLabel {...args} disabled helperText="Helper text" />
      <FormLabel {...args} helperText="Helper text" />
      <FormLabel {...args} showHelpIcon />
      <FormLabel {...args} showActionButton actions={<ActionButton />} />
    </Row>
  ),
};
