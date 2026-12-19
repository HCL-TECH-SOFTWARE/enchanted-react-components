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
import { expect, fn, userEvent, within } from 'storybook/test';
import { useState } from 'react';
import { Direction, ThemeMode } from '../../theme';
import { Checkbox } from '../Checkbox';
import { CheckboxGroup, CheckboxGroupOrientation } from './CheckboxGroup';
import type { CheckboxGroupProps } from './CheckboxGroup';

/**
 * Extract enum values from const objects while filtering out Storybook's injected metadata
 * (`displayName` and `__docgenInfo`).
 */
const getEnumValues = <T extends Record<string, string>>(options: T): T[keyof T][] =>
  Object.entries(options)
    .filter(([key]) => key !== 'displayName' && key !== '__docgenInfo')
    .map(([, value]) => value as T[keyof T]);

const meta = {
  // Chromatic snapshots only the AllVariants stories, which cover this component in both themes.
  parameters: { chromatic: { disableSnapshot: true } },
  title: 'Components/Inputs/CheckboxGroup',
  component: CheckboxGroup,
  tags: ['autodocs'],
  args: { label: 'Label' },
  argTypes: {
    orientation: { control: 'select', options: getEnumValues(CheckboxGroupOrientation) },
  }
} satisfies Meta<typeof CheckboxGroup>;

export default meta;

type Story = StoryObj<typeof meta>;

// Four options, as in the Figma design; `invalid` is forwarded so the controls take the error color.
const Options = ({ invalid }: Pick<CheckboxGroupProps, 'invalid'>) => (
  <>
    {['1', '2', '3', '4'].map((value) => (
      <Checkbox key={value} value={value} label="Label" invalid={invalid} />
    ))}
  </>
);

const renderGroup: Story['render'] = (args) => (
  <CheckboxGroup {...args}>
    <Options invalid={args.invalid} />
  </CheckboxGroup>
);

const renderAllVariants: NonNullable<Story['render']> = (args) => (
  <div style={{ display: 'grid', gap: 'var(--gap-sm)', fontFamily: 'var(--font-family)' }}>
    {getEnumValues(CheckboxGroupOrientation).flatMap((orientation) =>
      [false, true].flatMap((disabled) =>
        [false, true].map((invalid) => (
          <div key={`${orientation}-${disabled}-${invalid}`}>
            <div>
              {orientation} / {disabled ? 'Disabled' : 'Enabled'} / {invalid ? 'Invalid' : 'Valid'}
            </div>
            <CheckboxGroup
              {...args}
              orientation={orientation}
              disabled={disabled}
              invalid={invalid}
              errorMessage="Error message"
              value={['2', '4']}
            >
              <Options invalid={invalid} />
            </CheckboxGroup>
          </div>
        )),
      ),
    )}
  </div>
);

/** A labelled group of four options. Start here: every other story changes one thing about it. */
export const Default: Story = { render: renderGroup };

/** `orientation` lays the checkboxes out in a column (default) or a wrapping row. Figma `orientation`. */
export const Orientation: Story = {
  render: (args) => (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: 'calc(var(--padding-xl) * 2)',
        alignItems: 'flex-start',
      }}
    >
      <CheckboxGroup {...args} label="Vertical" orientation={CheckboxGroupOrientation.Vertical}>
        <Options />
      </CheckboxGroup>
      <CheckboxGroup {...args} label="Horizontal" orientation={CheckboxGroupOrientation.Horizontal}>
        <Options />
      </CheckboxGroup>
    </div>
  ),
};

/** `invalid` turns the label red, adds the error icon, and shows the `errorMessage`. Figma `invalid`. */
export const Invalid: Story = {
  args: { invalid: true, errorMessage: 'Error message' },
  render: renderGroup,
};

/** `invalid` with the horizontal layout. Figma `invalid` and `orientation`. */
export const InvalidHorizontal: Story = {
  args: {
    invalid: true,
    errorMessage: 'Error message',
    orientation: CheckboxGroupOrientation.Horizontal,
  },
  render: renderGroup,
};

/** `disabled` blocks interaction on every checkbox and dims the label. Figma `disabled`. */
export const Disabled: Story = {
  args: { disabled: true },
  render: renderGroup,
};

/** `disabled` with the horizontal layout. Figma `disabled` and `orientation`. */
export const DisabledHorizontal: Story = {
  args: { disabled: true, orientation: CheckboxGroupOrientation.Horizontal },
  render: renderGroup,
};

/** `disabled` together with `invalid`: the label is dimmed, the error icon and message keep the error color. */
export const DisabledInvalid: Story = {
  args: { disabled: true, invalid: true, errorMessage: 'Error message' },
  render: renderGroup,
};

/** `disabled` and `invalid` with the horizontal layout. Figma `disabled`, `invalid` and `orientation`. */
export const DisabledInvalidHorizontal: Story = {
  args: {
    disabled: true,
    invalid: true,
    errorMessage: 'Error message',
    orientation: CheckboxGroupOrientation.Horizontal,
  },
  render: renderGroup,
};

/** Supporting text under the checkboxes. Figma `helperText` and `showHelperText`. */
export const WithHelperText: Story = {
  args: { helperText: 'This is a helper text.', showHelperText: true },
  render: renderGroup,
};

/** Error text under the checkboxes while `invalid`; `showErrorMessage={false}` hides it. Figma `errorMessage` and `showErrorMessage`. */
export const WithErrorMessage: Story = {
  args: {
    invalid: true,
    errorMessage: 'Error message',
    showErrorMessage: true,
  },
  render: renderGroup,
};

/** `required` adds the asterisk after the label. Figma FormLabel `required`. */
export const Required: Story = {
  args: { required: true },
  render: renderGroup,
};

/** `showLabel={false}` hides the label; give the group an `aria-label` so it keeps an accessible name. Figma `showLabel`. */
export const WithoutLabel: Story = {
  args: { showLabel: false, 'aria-label': 'Label' },
  render: renderGroup,
};

/** Controlled use: the parent owns `value` and updates it from `onValueChange`. */
export const Controlled: Story = {
  args: { onValueChange: fn() },
  render: (args) => {
    const [value, setValue] = useState<string[]>(['2']);
    return (
      <CheckboxGroup
        {...args}
        value={value}
        onValueChange={(next, details) => {
          setValue(next);
          args.onValueChange?.(next, details);
        }}
      >
        <Options />
      </CheckboxGroup>
    );
  },
};

interface NestedNode {
  label: string;
  /** Leaf nodes carry the `value` the group tracks; parents derive their state from their leaves. */
  value?: string;
  children?: NestedNode[];
}

// UX spec: each nesting level is indented by 24px.
const NESTED_INDENT_PX = 24;

const NESTED_TREE: NestedNode = {
  label: 'All items',
  children: [
    {
      label: 'Group A',
      children: [
        { label: 'Item A1', value: 'a1' },
        { label: 'Item A2', value: 'a2' },
      ],
    },
    { label: 'Item B', value: 'b' },
  ],
};

const leafValues = (node: NestedNode): string[] =>
  node.children ? node.children.flatMap(leafValues) : node.value ? [node.value] : [];

/**
 * Use nested checkboxes for hierarchical selections. Each level is indented by 24px. A parent is indeterminate
 * while only some of its descendants are selected; click it to select or clear all of them.
 */
export const NestedIndeterminate: Story = {
  render: (args) => {
    const [value, setValue] = useState<string[]>(['a1']);
    const renderNode = (node: NestedNode, level: number): React.ReactNode => {
      const leaves = leafValues(node);
      const count = leaves.filter((leaf) => value.includes(leaf)).length;
      const all = count === leaves.length;
      return (
        <div
          key={node.label}
          style={{ display: 'grid', paddingInlineStart: level === 0 ? 0 : `${NESTED_INDENT_PX}px` }}
        >
          {node.children ? (
            // Parents have no `value`, so they stay out of the group's value and are controlled here.
            <Checkbox
              label={node.label}
              checked={all}
              indeterminate={count > 0 && !all}
              onCheckedChange={(next) =>
                setValue((current) => {
                  const rest = current.filter((leaf) => !leaves.includes(leaf));
                  return next ? [...rest, ...leaves] : rest;
                })
              }
            />
          ) : (
            <Checkbox value={node.value} label={node.label} />
          )}
          {node.children?.map((child) => renderNode(child, level + 1))}
        </div>
      );
    };
    return (
      <CheckboxGroup {...args} value={value} onValueChange={setValue}>
        {renderNode(NESTED_TREE, 0)}
      </CheckboxGroup>
    );
  },
  play: async ({ canvasElement }) => {
    const host = canvasElement.firstElementChild as HTMLElement | null;
    // A closed shadow root cannot be queried, so skip the checks in that mode.
    if (!host || (!host.shadowRoot && !host.firstElementChild)) return;
    const root = (host.shadowRoot ?? host) as unknown as HTMLElement;
    const [all, groupA, a1, a2, itemB] = await within(root).findAllByRole('checkbox');
    if (!all || !groupA || !a1 || !a2 || !itemB) return;
    // Only A1 is selected, so both ancestors are partly selected.
    await expect(all).toHaveAttribute('aria-checked', 'mixed');
    await expect(groupA).toHaveAttribute('aria-checked', 'mixed');
    await userEvent.click(a2);
    await expect(groupA).toBeChecked();
    await expect(all).toHaveAttribute('aria-checked', 'mixed');
    await userEvent.click(all);
    for (const box of [groupA, a1, a2, itemB]) await expect(box).toBeChecked();
    await userEvent.click(all);
    for (const box of [all, groupA, a1, a2, itemB]) await expect(box).not.toBeChecked();
  },
};

/** Review the full CheckboxGroup state matrix against the light theme during visual regression checks. */
export const AllVariantsLight: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Light',
  tags: ['visual'],
  globals: { theme: ThemeMode.Light },
  render: renderAllVariants,
};

/** Review the full CheckboxGroup state matrix against the dark theme during visual regression checks. */
export const AllVariantsDark: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Dark',
  tags: ['visual'],
  globals: { theme: ThemeMode.Dark },
  render: renderAllVariants,
};

/** Review the full CheckboxGroup state matrix against the light theme during visual regression checks. Same as the left-to-right story, in right-to-left (RTL). */
export const AllVariantsLightRtl: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Light-RTL',
  tags: ['visual'],
  globals: { theme: ThemeMode.Light, direction: Direction.Rtl },
  render: renderAllVariants,
};

/** Review the full CheckboxGroup state matrix against the dark theme during visual regression checks. Same as the left-to-right story, in right-to-left (RTL). */
export const AllVariantsDarkRtl: Story = {
  parameters: { chromatic: { disableSnapshot: false } },
  name: 'AllVariants-Dark-RTL',
  tags: ['visual'],
  globals: { theme: ThemeMode.Dark, direction: Direction.Rtl },
  render: renderAllVariants,
};
