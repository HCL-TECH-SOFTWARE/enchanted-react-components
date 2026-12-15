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
import { Button, ButtonVariant } from '../Button';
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

// Tree items belong in a `role="tree"` list. It is a plain column without a surface, like the
// ListItem stories; the 280px width matches the TreeItem component in Figma.
const Tree = ({ children, label = 'Files' }: { children: ReactNode; label?: string }) => (
  <ul
    role="tree"
    aria-label={label}
    style={{ inlineSize: 280, margin: 0, padding: 0, fontFamily: 'var(--font-family)' }}
  >
    {children}
  </ul>
);

/** One node of the sample trees: a folder when it has `children`, a file otherwise. */
interface SampleNode {
  id: string;
  label: string;
  details?: string;
  disabled?: boolean;
  children?: SampleNode[];
}

// Levels by depth, from the exported object so the stories follow the component's range.
const LEVELS = getEnumValues(ListIndentLevel);

/** Ids of the files under a node, or the node itself when it is a file. */
const collectFiles = (node: SampleNode): string[] =>
  node.children ? node.children.flatMap(collectFiles) : [node.id];

// The tree of the Figma examples "Level lines + subSelection", "Defaults" and "Multi-selection".
// Collapsed folders get sample contents so their chevrons work.
const campaigns: SampleNode = {
  id: 'campaigns',
  label: 'Campaigns',
  children: [
    {
      id: 'spring',
      label: 'Spring 2026',
      children: [
        { id: 'hero', label: 'hero-banner.png' },
        { id: 'social', label: 'social-tile.png' },
      ],
    },
    { id: 'summer', label: 'Summer 2026', children: [{ id: 'teaser', label: 'teaser.mp4' }] },
  ],
};
const brand: SampleNode = { id: 'brand', label: 'Brand', children: [{ id: 'logo', label: 'logo.svg' }] };
const archive: SampleNode = { id: 'archive', label: 'Archive', children: [{ id: 'archive-2025', label: '2025.zip' }] };
const assetsTree: SampleNode[] = [
  {
    id: 'assets',
    label: 'Assets',
    children: [campaigns, brand, { id: 'products', label: 'Products', children: [{ id: 'catalog', label: 'catalog.pdf' }] }],
  },
  archive,
];

// The tree of the Figma example "Five levels".
const documentsTree: SampleNode[] = [
  {
    id: 'documents',
    label: 'Documents',
    children: [
      {
        id: 'legal',
        label: 'Legal',
        details: '124',
        children: [
          {
            id: 'legal-2026',
            label: '2026',
            children: [
              {
                id: 'contracts',
                label: 'Contracts',
                children: [
                  { id: 'final', label: 'final-v3-approved.pdf' },
                  { id: 'draft', label: 'draft.pdf' },
                ],
              },
            ],
          },
        ],
      },
      { id: 'marketing', label: 'Marketing', details: '38', children: [{ id: 'plan', label: 'plan.pdf' }] },
    ],
  },
];

interface SelectionTreeProps {
  nodes: SampleNode[];
  initialValue: string;
  initialExpanded: string[];
  showLevelLines?: boolean;
  /** Marks the descendants of the selected folder as `subSelection`. */
  subSelection?: boolean;
  /**
   * Shows the quick action and overflow menu on the selected row.
   * @default true
   */
  showActions?: boolean;
}

/**
 * A single-selection tree. By default the selected row shows its quick action and overflow menu, as
 * Figma recommends showing them on selection.
 */
const SelectionTree = ({
  nodes,
  initialValue,
  initialExpanded,
  showLevelLines = false,
  subSelection = false,
  showActions = true,
}: SelectionTreeProps) => {
  const [value, setValue] = useState(initialValue);
  const renderNodes = (items: SampleNode[], depth: number, insideSelected: boolean): ReactNode =>
    items.map((node) => {
      const isSelected = node.id === value;
      const selected: TreeItemSelectedType = isSelected
        ? TreeItemSelected.Selected
        : subSelection && insideSelected
          ? TreeItemSelected.SubSelection
          : TreeItemSelected.None;
      return (
        <TreeItem
          key={node.id}
          label={node.label}
          level={LEVELS[depth]}
          showLevelLines={showLevelLines}
          icon={node.children ? undefined : <DocumentIcon />}
          showExpandButton={Boolean(node.children)}
          defaultExpanded={initialExpanded.includes(node.id)}
          selected={selected}
          onItemSelect={() => setValue(node.id)}
          showDetails={Boolean(node.details)}
          details={node.details}
          showEndAction={showActions && isSelected}
          showMenuAction={showActions && isSelected}
          disabled={node.disabled}
        >
          {node.children && renderNodes(node.children, depth + 1, insideSelected || isSelected)}
        </TreeItem>
      );
    });
  return <>{renderNodes(nodes, 0, false)}</>;
};

/**
 * A multi-selection tree with checkboxes, as in the Figma example "Multi-selection". The topmost
 * fully checked row is `selected` and its descendants are `subSelection`, so they read as one block.
 * A folder with only some files checked is `indeterminate` and not selected.
 */
const MultiSelectionTree = ({ nodes, initialChecked, initialExpanded }: { nodes: SampleNode[]; initialChecked: string[]; initialExpanded: string[] }) => {
  const [checkedFiles, setCheckedFiles] = useState(new Set(initialChecked));
  const toggle = (node: SampleNode, checked: boolean) =>
    setCheckedFiles((previous) => {
      const next = new Set(previous);
      for (const id of collectFiles(node)) {
        if (checked) next.add(id);
        else next.delete(id);
      }
      return next;
    });
  const renderNodes = (items: SampleNode[], depth: number, insideChecked: boolean): ReactNode =>
    items.map((node) => {
      const files = collectFiles(node);
      const checkedCount = files.filter((id) => checkedFiles.has(id)).length;
      const checked = checkedCount === files.length;
      const indeterminate = checkedCount > 0 && !checked;
      return (
        <TreeItem
          key={node.id}
          label={node.label}
          level={LEVELS[depth]}
          icon={node.children ? undefined : <DocumentIcon />}
          showExpandButton={Boolean(node.children)}
          defaultExpanded={initialExpanded.includes(node.id)}
          showCheckbox
          checkboxLabel={`Select ${node.label}`}
          checked={checked}
          indeterminate={indeterminate}
          onCheckedChange={(next) => toggle(node, next)}
          onItemSelect={() => toggle(node, !checked)}
          selected={
            insideChecked
              ? TreeItemSelected.SubSelection
              : checked
                ? TreeItemSelected.Selected
                : TreeItemSelected.None
          }
          disabled={node.disabled}
        >
          {node.children && renderNodes(node.children, depth + 1, insideChecked || checked)}
        </TreeItem>
      );
    });
  return <>{renderNodes(nodes, 0, false)}</>;
};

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
 * `selected` marks the chosen item and `none` is everything else. `subSelection` marks descendants
 * affected by an action on a selected parent (single selection only), so it is never on the same
 * level as the selected item: here the selected folder is expanded and its child uses it. Figma
 * `selected`.
 */
export const Selected: Story = {
  render: (args) => (
    <>
      <TreeItem {...args} label="none" selected={TreeItemSelected.None} />
      <TreeItem {...args} label="selected" selected={TreeItemSelected.Selected} defaultExpanded>
        <TreeItem
          label="subSelection"
          level={ListIndentLevel.Two}
          selected={TreeItemSelected.SubSelection}
          showExpandButton={false}
          icon={<DocumentIcon />}
        />
      </TreeItem>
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
 * Figma example "Level lines + subSelection": Campaigns is selected and will be moved with its
 * contents, so its descendants use `subSelection`. Turn on `showLevelLines` on every row of a tree
 * to draw a guide under each ancestor's chevron; the rows stack without a gap, so the lines join.
 */
export const SubSelectionWithLevelLines: Story = {
  render: () => (
    <SelectionTree
      nodes={assetsTree}
      initialValue="campaigns"
      initialExpanded={['assets', 'campaigns', 'spring']}
      showLevelLines
      subSelection
    />
  ),
  play: async ({ canvasElement }) => {
    const root = await findRoot(canvasElement);
    if (!root) return;
    const tree = within(root);
    const spring = await tree.findByRole('treeitem', { name: 'Spring 2026' });
    await expect(spring).toHaveAttribute('data-selected', TreeItemSelected.SubSelection);
    await expect(spring).toHaveAttribute('aria-selected', 'false');
    await expect(tree.getByRole('treeitem', { name: 'Brand' })).toHaveAttribute('data-selected', TreeItemSelected.None);
  },
};

/**
 * Figma example "Multi-selection": turn on `showCheckbox`. Spring 2026 and its files are checked, so
 * Spring 2026 is `selected` and its files are `subSelection`; Campaigns is `indeterminate` because
 * only part of it is checked. Checking a folder checks its contents. Archive is disabled. Figma
 * `showCheckbox`.
 */
export const MultiSelection: Story = {
  render: () => (
    <MultiSelectionTree
      nodes={[campaigns, brand, { ...archive, disabled: true }]}
      initialChecked={['hero', 'social']}
      initialExpanded={['campaigns', 'spring']}
    />
  ),
  play: async ({ canvasElement }) => {
    const root = await findRoot(canvasElement);
    if (!root) return;
    const tree = within(root);
    const campaignsBox = await tree.findByRole('checkbox', { name: 'Select Campaigns' });
    await expect(campaignsBox).toHaveAttribute('aria-checked', 'mixed');
    await expect(tree.getByRole('treeitem', { name: 'Spring 2026' })).toHaveAttribute('aria-selected', 'true');
    await expect(tree.getByRole('treeitem', { name: 'hero-banner.png' })).toHaveAttribute(
      'data-selected',
      TreeItemSelected.SubSelection,
    );
    // Checking the rest of Campaigns makes the folder fully checked and selected.
    await userEvent.click(tree.getByRole('checkbox', { name: 'Select Summer 2026' }));
    await expect(campaignsBox).toHaveAttribute('aria-checked', 'true');
    await expect(tree.getByRole('treeitem', { name: 'Campaigns' })).toHaveAttribute('aria-selected', 'true');
    await expect(tree.getByRole('treeitem', { name: 'Archive' })).toHaveAttribute('aria-disabled', 'true');
  },
};

/**
 * Figma example "Five levels": level lines help most in deep trees. Labels truncate, and details
 * show counts. The selected file shows no actions, as in the example.
 */
export const FiveLevels: Story = {
  render: () => (
    <SelectionTree
      nodes={documentsTree}
      initialValue="final"
      initialExpanded={['documents', 'legal', 'legal-2026', 'contracts']}
      showLevelLines
      showActions={false}
    />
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
 * Figma example "Defaults": the same tree with `showLevelLines` off and without `subSelection`, so
 * only the chosen item is selected. Click a row or press `Enter` to select it; use the chevron,
 * `ArrowRight` and `ArrowLeft` to expand and collapse.
 */
export const SingleSelection: Story = {
  render: () => (
    <SelectionTree nodes={assetsTree} initialValue="campaigns" initialExpanded={['assets', 'campaigns', 'spring']} />
  ),
  play: async ({ canvasElement }) => {
    const root = await findRoot(canvasElement);
    if (!root) return;
    const tree = within(root);
    const brandItem = await tree.findByRole('treeitem', { name: 'Brand' });
    await userEvent.click(within(brandItem).getByText('Brand'));
    await expect(brandItem).toHaveAttribute('aria-selected', 'true');
    await expect(tree.getByRole('treeitem', { name: 'Campaigns' })).toHaveAttribute('aria-selected', 'false');
    brandItem.focus();
    await userEvent.keyboard('{ArrowRight}');
    await expect(brandItem).toHaveAttribute('aria-expanded', 'true');
    await userEvent.keyboard('{ArrowLeft}');
    await expect(brandItem).toHaveAttribute('aria-expanded', 'false');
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

/**
 * Controlled use: the parent owns `expanded` and `selected`, and updates them from `onExpandedChange` and
 * `onItemSelect`. The buttons outside the tree stand for other code, such as "expand all" or a selection
 * made elsewhere, and the item follows.
 */
export const Controlled: Story = {
  parameters: { chromatic: { disableSnapshot: true } },
  render: (args) => {
    const [expanded, setExpanded] = useState(false);
    const [selected, setSelected] = useState(false);
    return (
      <div style={{ display: 'grid', gap: 'var(--gap-sm)', fontFamily: 'var(--font-family)' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 'var(--gap-sm)' }}>
          <Button variant={ButtonVariant.Contained} onClick={() => setExpanded(true)}>Expand from outside</Button>
          <Button variant={ButtonVariant.Contained} onClick={() => setExpanded(false)}>Collapse from outside</Button>
          <Button variant={ButtonVariant.Contained} onClick={() => setSelected(true)}>Select from outside</Button>
          <Button variant={ButtonVariant.Contained} onClick={() => setSelected(false)}>Clear selection from outside</Button>
          <output>Parent state: {expanded ? 'expanded' : 'collapsed'}, {selected ? 'selected' : 'not selected'}</output>
        </div>
        <Tree>
          <TreeItem
            {...args}
            label="Folder"
            expanded={expanded}
            onExpandedChange={setExpanded}
            selected={selected ? TreeItemSelected.Selected : TreeItemSelected.None}
            onItemSelect={() => setSelected(true)}
          >
            <TreeItem label="Child" level={ListIndentLevel.Two} showExpandButton={false} icon={<DocumentIcon />} />
          </TreeItem>
        </Tree>
      </div>
    );
  },
  play: async ({ canvasElement }) => {
    const root = await findRoot(canvasElement);
    if (!root) return;
    const view = within(root);
    const folder = await view.findByRole('treeitem', { name: /^Folder/ });
    await expect(folder).toHaveAttribute('aria-expanded', 'false');
    await expect(folder).toHaveAttribute('aria-selected', 'false');

    // The parent changes the value: the item follows.
    await userEvent.click(view.getByRole('button', { name: 'Expand from outside' }));
    await expect(folder).toHaveAttribute('aria-expanded', 'true');
    await expect(await view.findByRole('treeitem', { name: 'Child' })).toBeInTheDocument();
    await userEvent.click(view.getByRole('button', { name: 'Select from outside' }));
    await expect(folder).toHaveAttribute('aria-selected', 'true');
    await expect(view.getByText('Parent state: expanded, selected')).toBeInTheDocument();
    await userEvent.click(view.getByRole('button', { name: 'Clear selection from outside' }));
    await expect(folder).toHaveAttribute('aria-selected', 'false');
    await userEvent.click(view.getByRole('button', { name: 'Collapse from outside' }));
    await expect(folder).toHaveAttribute('aria-expanded', 'false');

    // The user changes the value: the parent state follows.
    await userEvent.click(view.getByRole('button', { name: 'Expand' }));
    await expect(folder).toHaveAttribute('aria-expanded', 'true');
    await userEvent.click(view.getByText('Folder'));
    await expect(folder).toHaveAttribute('aria-selected', 'true');
    await expect(view.getByText('Parent state: expanded, selected')).toBeInTheDocument();
  },
};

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
