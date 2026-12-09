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
import type { ReactNode } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, waitFor, within } from 'storybook/test';
import DocumentIcon from '@hcl-software/enchanted-icons-react/carbon/es/document';
import { ThemeMode } from '../../theme';
import { ListIndentLevel } from '../ListIndent';
import { TreeItem, TreeItemSelected } from './TreeItem';
import type { TreeItemSelectedType } from './TreeItem';

/**
 * Values of an `as const` object, without the keys Storybook's docgen adds to it.
 * Used so a new option shows up in the controls and the stories by itself.
 */
const getEnumValues = <T extends Record<string, string>>(options: T): T[keyof T][] =>
  Object.entries(options)
    .filter(([key]) => key !== 'displayName' && key !== '__docgenInfo')
    .map(([, value]) => value as T[keyof T]);

// Tree items belong in a `role="tree"` list. 280px is the width of the rows in the Figma set.
const Tree = ({ children, label = 'Files' }: { children: ReactNode; label?: string }) => (
  <ul role="tree" aria-label={label} style={{ inlineSize: 280, margin: 0, padding: 0, fontFamily: 'var(--font-family)' }}>
    {children}
  </ul>
);

const meta = {
  title: 'Components/Navigation/TreeItem',
  component: TreeItem,
  tags: ['autodocs'],
  args: { label: 'Item', onItemSelect: fn(), onExpandedChange: fn() },
  argTypes: {
    label: { control: 'text' },
    details: { control: 'text' },
    selected: { control: 'select', options: getEnumValues(TreeItemSelected) },
    level: { control: 'select', options: getEnumValues(ListIndentLevel) },
    icon: { control: false },
    endActionIcon: { control: false },
    children: { control: false },
  },
  decorators: [
    (Story) => (
      <Tree>
        <Story />
      </Tree>
    ),
  ],
} satisfies Meta<typeof TreeItem>;

export default meta;

type Story = StoryObj<typeof meta>;

// Stories render inside the ThemeProvider boundary, so `within(canvasElement)` cannot see the tree:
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

/** A collapsed top-level folder. Start here: every other story changes one thing about it. */
export const Default: Story = {};

/**
 * `selected` marks the chosen item, `subSelection` marks descendants affected by an action on a
 * selected parent (single selection only), and `none` is everything else. Figma `selected`.
 */
export const Selected: Story = {
  render: (args) => (
    <>
      {getEnumValues(TreeItemSelected).map((selected) => (
        <TreeItem key={selected} {...args} label={selected} selected={selected} />
      ))}
    </>
  ),
};

/**
 * `expanded` turns the chevron down and shows the children. Give children the parent's level + 1.
 * Figma `expanded`.
 */
export const Expanded: Story = {
  render: (args) => (
    <>
      {[false, true].map((expanded) => (
        <TreeItem key={String(expanded)} {...args} label={expanded ? 'Expanded' : 'Collapsed'} expanded={expanded}>
          <TreeItem label="Child" level={ListIndentLevel.Two} showExpandButton={false} icon={<DocumentIcon />} />
        </TreeItem>
      ))}
    </>
  ),
};

/**
 * Use `disabled` for an item that cannot be opened or chosen. A disabled item also disables all of
 * its descendants. Figma defines it for unselected rows only. Prefer hiding nodes the user cannot
 * access. Figma `disabled`.
 */
export const Disabled: Story = {
  render: (args) => (
    <>
      <TreeItem {...args} label="Disabled" disabled />
      <TreeItem {...args} label="Disabled, expanded" disabled defaultExpanded showDetails details="2 items">
        <TreeItem label="Child folder" level={ListIndentLevel.Two} defaultExpanded showEndAction>
          <TreeItem label="Grandchild" level={ListIndentLevel.Three} showExpandButton={false} icon={<DocumentIcon />} />
        </TreeItem>
        <TreeItem label="Child file" level={ListIndentLevel.Two} showExpandButton={false} icon={<DocumentIcon />} />
      </TreeItem>
    </>
  ),
};

/** Each level adds 28px of indent. Tree items use levels 1 to 5. Figma `level` on the `indent` instance. */
export const Levels: Story = {
  render: (args) => (
    <>
      {getEnumValues(ListIndentLevel).map((level) => (
        <TreeItem key={level} {...args} label={`Level ${level}`} level={level} />
      ))}
    </>
  ),
};

/**
 * Turn on `showLevelLines` on every row of a tree to draw a guide under each ancestor's chevron.
 * The rows stack without a gap, so the lines join into continuous guides.
 */
export const WithLevelLines: Story = {
  render: (args) => (
    <TreeItem {...args} label="Projects" showLevelLines defaultExpanded>
      <TreeItem label="Design" level={ListIndentLevel.Two} showLevelLines defaultExpanded>
        <TreeItem label="Tokens.json" level={ListIndentLevel.Three} showLevelLines showExpandButton={false} icon={<DocumentIcon />} />
        <TreeItem label="Icons.svg" level={ListIndentLevel.Three} showLevelLines showExpandButton={false} icon={<DocumentIcon />} />
      </TreeItem>
      <TreeItem label="Readme.md" level={ListIndentLevel.Two} showLevelLines showExpandButton={false} icon={<DocumentIcon />} />
    </TreeItem>
  ),
};

/**
 * Leaf items turn off `showExpandButton`. The chevron column stays, so the labels line up with
 * their siblings. Pass a different `icon` to show the item type.
 */
export const Leaf: Story = {
  args: { label: 'Report.pdf', showExpandButton: false, icon: <DocumentIcon /> },
};

/**
 * Use `showCheckbox` for multi-selection. Every checked row is `selected`; a parent with only some
 * children checked is `indeterminate` and not selected. Figma `showCheckbox`.
 */
export const WithCheckbox: Story = {
  render: (args) => (
    <TreeItem {...args} label="Folder" showCheckbox indeterminate defaultExpanded checkboxLabel="Select Folder">
      <TreeItem label="Checked" level={ListIndentLevel.Two} showExpandButton={false} showCheckbox checked selected={TreeItemSelected.Selected} checkboxLabel="Select Checked" />
      <TreeItem label="Unchecked" level={ListIndentLevel.Two} showExpandButton={false} showCheckbox checked={false} checkboxLabel="Select Unchecked" />
    </TreeItem>
  ),
};

/**
 * `showDetails` adds short secondary text such as an item count. `showEndAction` adds a quick
 * action and `showMenuAction` an overflow menu button. In products, show them on row hover, focus
 * and selection, and offer the same actions through a context menu or shortcut.
 */
export const WithDetailsAndActions: Story = {
  args: {
    showDetails: true,
    details: '12 items',
    showEndAction: true,
    showMenuAction: true,
    onEndActionClick: fn(),
    onMenuActionClick: fn(),
  },
  play: async ({ canvasElement, args }) => {
    const root = await findRoot(canvasElement);
    if (!root) return;
    await userEvent.click(await within(root).findByRole('button', { name: 'Add' }));
    await expect(args.onEndActionClick).toHaveBeenCalled();
    await userEvent.click(within(root).getByRole('button', { name: 'More actions' }));
    await expect(args.onMenuActionClick).toHaveBeenCalled();
    await expect(args.onItemSelect).not.toHaveBeenCalled();
  },
};

/** A long label truncates with an ellipsis, so every row keeps the same height. */
export const LongLabel: Story = {
  args: { label: 'A folder name that is much too long to fit in the row', showDetails: true, details: '128 items' },
};

/**
 * A small tree with single selection: click a row or press `Enter` to select it, use the chevron,
 * `ArrowRight` and `ArrowLeft` to expand and collapse. Selecting a folder marks its contents as
 * `subSelection`.
 */
export const SingleSelection: Story = {
  render: function Render(args) {
    const [value, setValue] = useState('projects');
    const selection = (id: string, parentSelected = false): TreeItemSelectedType => {
      if (value === id) return TreeItemSelected.Selected;
      return parentSelected ? TreeItemSelected.SubSelection : TreeItemSelected.None;
    };
    const designSelected = value === 'design';
    return (
      <TreeItem
        {...args}
        label="Projects"
        defaultExpanded
        selected={selection('projects')}
        onItemSelect={(event) => {
          args.onItemSelect?.(event);
          setValue('projects');
        }}
      >
        <TreeItem
          label="Design"
          level={ListIndentLevel.Two}
          defaultExpanded
          selected={selection('design')}
          onItemSelect={() => setValue('design')}
        >
          <TreeItem
            label="Tokens.json"
            level={ListIndentLevel.Three}
            showExpandButton={false}
            icon={<DocumentIcon />}
            selected={selection('tokens', designSelected)}
            onItemSelect={() => setValue('tokens')}
          />
        </TreeItem>
        <TreeItem
          label="Readme.md"
          level={ListIndentLevel.Two}
          showExpandButton={false}
          icon={<DocumentIcon />}
          selected={selection('readme')}
          onItemSelect={() => setValue('readme')}
        />
      </TreeItem>
    );
  },
  play: async ({ canvasElement }) => {
    const root = await findRoot(canvasElement);
    if (!root) return;
    const tree = within(root);
    const design = await tree.findByRole('treeitem', { name: 'Design' });
    await userEvent.click(within(design).getByText('Design'));
    await expect(design).toHaveAttribute('aria-selected', 'true');
    design.focus();
    await userEvent.keyboard('{ArrowLeft}');
    await expect(design).toHaveAttribute('aria-expanded', 'false');
    await userEvent.keyboard('{ArrowRight}');
    await expect(design).toHaveAttribute('aria-expanded', 'true');
  },
};

// Every selected value, expanded or not, plus the two disabled rows Figma defines.
const AllVariantsMatrix = () => (
  <>
    {getEnumValues(TreeItemSelected).flatMap((selected) =>
      [false, true].map((expanded) => (
        <TreeItem
          key={`${selected}-${String(expanded)}`}
          label={`${selected}, ${expanded ? 'expanded' : 'collapsed'}`}
          selected={selected}
          expanded={expanded}
          showCheckbox
          checked={selected === TreeItemSelected.Selected}
          checkboxLabel={`Select ${selected}`}
          showDetails
          details="12 items"
          showEndAction
          showMenuAction
        />
      )),
    )}
    {[false, true].map((expanded) => (
      <TreeItem key={`disabled-${String(expanded)}`} label={`disabled, ${expanded ? 'expanded' : 'collapsed'}`} disabled expanded={expanded} />
    ))}
    {getEnumValues(ListIndentLevel).map((level) => (
      <TreeItem key={`level-${level}`} label={`Level ${level}`} level={level} showLevelLines showExpandButton={false} />
    ))}
  </>
);

/** Every variant in the light theme, for visual regression review. Not documentation: learn from the stories above. */
export const AllVariantsLight: Story = {
  name: 'AllVariants-Light',
  tags: ['visual'],
  globals: { theme: ThemeMode.Light },
  render: () => <AllVariantsMatrix />,
};

/** Every variant in the dark theme, for visual regression review. Not documentation: learn from the stories above. */
export const AllVariantsDark: Story = {
  name: 'AllVariants-Dark',
  tags: ['visual'],
  globals: { theme: ThemeMode.Dark },
  render: () => <AllVariantsMatrix />,
};
