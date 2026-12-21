# TreeItem

One row of a hierarchical tree, such as folders, content or assets. Base UI has no Tree primitive, so it renders an `li` with `role="treeitem"`.

## Purpose

A tree item shows an indent, a chevron, an optional checkbox, an icon, a label, optional details and two optional actions, with its child items below it while expanded. It is built from [ListIndent](../ListIndent), [Button](../Button) and [Checkbox](../Checkbox).

## When to use

- Use it for hierarchical data. For flat lists and menus, use [ListItem](../ListItem).
- Place items in a `ul` with `role="tree"` and an accessible name. The component does not provide the tree container.
- Set each child's `level` to the parent's level plus 1.

## Usage

```tsx
import { TreeItem, TreeItemSelected, ListIndentLevel } from '@hcl-software/enchanted-react-components';

<ul role="tree" aria-label="Files">
  <TreeItem label="Documents" defaultExpanded selected={TreeItemSelected.Selected}>
    <TreeItem label="Report.pdf" level={ListIndentLevel.Two} showExpandButton={false} />
  </TreeItem>
</ul>
```

## Props

Generated from `TreeItem.tsx` by `npm run readme:components`. Edit the TSDoc there, not this table.

<!-- props:start -->
`TreeItemProps` `extends Omit<ComponentProps<'li'>, 'children' \| 'onSelect'>`. Props of the base type pass through.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` |  | Text of the row. It truncates with an ellipsis when it does not fit. Figma `label`. |
| `icon?` | `ReactNode` | `a Folder icon` | Icon before the label, shown at 20px. Figma `icon`. |
| `showIcon?` | `boolean` | `true` | Shows the icon. Figma `showIcon`. |
| `showExpandButton?` | `boolean` | `true` | Shows the chevron that expands and collapses the children, and sets `aria-expanded`. Turn it off for leaf items: the 24px column stays, so labels line up. Figma `showExpandButton`. |
| `expanded?` | `boolean` |  | Shows the children (controlled) and turns the chevron down. Ignored when `showExpandButton` is `false`. Figma `expanded`. |
| `defaultExpanded?` | `boolean` | `false` | Initial `expanded` value when uncontrolled. |
| `onExpandedChange?` | `(expanded: boolean, event: MouseEvent \| KeyboardEvent) => void` |  | Called with the new value when the chevron, `ArrowRight` or `ArrowLeft` expands or collapses the item. |
| `selected?` | `TreeItemSelectedType` | `TreeItemSelected.None` | Selection look. `selected` sets `aria-selected="true"`; `subSelection` is visual only. Figma `selected` (`False`, `True`, `subSelection`). |
| `onItemSelect?` | `(event: MouseEvent \| KeyboardEvent) => void` |  | Called when the row is clicked, or `Enter` or `Space` is pressed on the focused item. The item does not change `selected` itself; set it from this callback. Clicks on the chevron, the checkbox and the actions do not call it. |
| `disabled?` | `boolean` | `false` | Dims the row and its Buttons and turns off selection and expansion. It also disables every descendant item, whatever their own `disabled` value. Figma defines it only for unselected rows at rest. Prefer hiding nodes the user cannot access. Figma `disabled`. |
| `level?` | `ListIndentLevelType` | `ListIndentLevel.One` | Nesting depth, from 1 (top level) to 5. Each level adds 28px of indent and sets `aria-level`. Set children to the parent's level + 1. Figma `level` on the exposed `indent` instance. |
| `showLevelLines?` | `boolean` | `false` | Draws a guide line under each ancestor's chevron. Rows stack without a gap, so the lines join into continuous guides. Figma `showLevelLines` on the exposed `indent` instance. |
| `showCheckbox?` | `boolean` | `false` | Shows a checkbox for multi-selection. Every checked row should be `selected`; a parent with only some children checked is `indeterminate` and not selected. Figma `showCheckbox`. |
| `checked?` | `boolean` |  | Whether the checkbox is checked (controlled). While `showCheckbox` is `true`, it also sets `aria-checked` on the treeitem. Figma `checked` on the exposed Checkbox. |
| `indeterminate?` | `boolean` | `false` | Shows the checkbox as partly checked and sets `aria-checked="mixed"` on the treeitem. Figma `indeterminate` on the exposed Checkbox. |
| `onCheckedChange?` | `CheckboxProps['onCheckedChange']` |  | Called when the checkbox is toggled. |
| `checkboxLabel?` | `string` | `'Select'` | Accessible name of the checkbox. |
| `showDetails?` | `boolean` | `false` | Shows `details` before the actions. Figma `showDetails`. |
| `details?` | `string` |  | Short secondary text, such as an item count. Rendered only when `showDetails` is `true`. Figma `details`. |
| `showEndAction?` | `boolean` | `false` | Shows the quick action Button (for example Add). In products, show it on row hover, focus and selection, and offer the same action through a context menu or shortcut. Figma `showEndAction`. |
| `endActionIcon?` | `ReactNode` | `an Add icon` | Icon of the quick action. Figma `startIcon` on the exposed `endAction` Button. |
| `endActionLabel?` | `string` | `'Add'` | Accessible name of the quick action, which shows only an icon. |
| `onEndActionClick?` | `(event: MouseEvent<HTMLButtonElement>) => void` |  | Called when the quick action is clicked. |
| `showMenuAction?` | `boolean` | `false` | Shows the overflow menu Button. It only calls `onMenuActionClick`; open your own menu from it. Figma `showMenuAction`. |
| `menuActionLabel?` | `string` | `'More actions'` | Accessible name of the overflow menu Button. |
| `onMenuActionClick?` | `(event: MouseEvent<HTMLButtonElement>) => void` |  | Called when the overflow menu Button is clicked. |
| `expandLabel?` | `string` | `'Expand'` | Accessible name of the chevron while collapsed. |
| `collapseLabel?` | `string` | `'Collapse'` | Accessible name of the chevron while expanded. |
| `children?` | `ReactNode` |  | Child `TreeItem`s, rendered in a `role="group"` list while expanded. Figma `children` slot. |
<!-- props:end -->

The fixed value set is the exported constant `TreeItemSelected`.

## Behavior and accessibility

- The `li` has `role="treeitem"`, `aria-level`, `aria-selected`, `aria-expanded` (only with an expand button) and `aria-checked` (only with a controlled checkbox; `mixed` when `indeterminate`).
- Every enabled item is a tab stop, and `ArrowUp` and `ArrowDown` do not move focus.
- On the focused item, `ArrowRight` expands it or moves to its first child, and `ArrowLeft` collapses it or moves to its parent. `Enter` or `Space` call `onItemSelect`.
- The item does not change `selected` itself: set it from `onItemSelect`. Clicks on the chevron, the checkbox and the actions do not call it.
- `selected` sets `aria-selected="true"`. `subSelection` is visual only and keeps `aria-selected="false"`; use it for single selection only.
- `disabled` also disables every descendant item.
- The overflow menu button only calls `onMenuActionClick`: open your own menu from it.
- The chevron is not a tab stop, because the arrow keys do the same.
- Child items render in a `role="group"` list while expanded.

## Design tokens

Generated from the compiled `TreeItem.shadow.scss`.

<!-- tokens:start -->
| Group | Tokens |
| --- | --- |
| body | `--body-md-font-weight-strong` |
| color | `--color-actions-active-opacity`, `--color-actions-default`, `--color-actions-disabled`, `--color-actions-focus`, `--color-actions-hover-opacity`, `--color-actions-selected`, `--color-actions-selected-active`, `--color-actions-selected-hover`, `--color-actions-selected-opacity`, `--color-actions-selected-opacity-active`, `--color-actions-selected-opacity-hover`, `--color-text-disabled`, `--color-text-primary`, `--color-text-secondary` |
| corner | `--corner-radius-md` |
| gap | `--gap-sm`, `--gap-xxs` |
| padding | `--padding-md`, `--padding-sm`, `--padding-xs`, `--padding-xxs`, `--padding-xxxxs` |
| size | `--size-control-md`, `--size-control-sm`, `--size-icon-md` |
| stroke | `--stroke-focus`, `--stroke-strong` |
| type | `--type-body-md-font-size`, `--type-body-md-font-weight`, `--type-body-md-line-height`, `--type-body-sm-font-size`, `--type-body-sm-font-weight`, `--type-body-sm-line-height`, `--type-font-family`, `--type-letter-spacing-default` |
<!-- tokens:end -->

## Related

- Stories: `Components/Navigation/TreeItem` in Storybook.
- Figma: [TreeItem](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=30614-7743).
- Components: [ListItem](../ListItem), [ListIndent](../ListIndent), [Button](../Button), [Checkbox](../Checkbox).
