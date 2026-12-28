# SidebarListItem

The navigation row of a product sidebar. Built on the Base UI `Collapsible`: the chevron is its trigger and the child list its panel.

## Purpose

A row has an indent, a chevron, an icon, the label link and an optional quick action, with its child items below it while expanded. It is composed from [ListIndent](../ListIndent), [Button](../Button) and [Tooltip](../Tooltip).

## When to use

- Use it for the navigation of a product sidebar.
- For menus and plain lists, use [ListItem](../ListItem). For hierarchical data such as files, use [TreeItem](../TreeItem).
- There is no disabled state: hide items the user cannot use.

## Usage

```tsx
import { SidebarListItem, SidebarListItemCurrent, SidebarListItemLevel } from '@hcl-software/enchanted-react-components';

<nav aria-label="Main">
  <ul>
    <SidebarListItem label="Settings" href="/settings" current={SidebarListItemCurrent.Ancestor} defaultExpanded>
      <SidebarListItem label="Profile" href="/settings/profile" level={SidebarListItemLevel.Two} current={SidebarListItemCurrent.True} showExpandButton={false} />
    </SidebarListItem>
  </ul>
</nav>
```

## Props

Generated from `SidebarListItem.tsx` by `npm run readme:components`. Edit the TSDoc there, not this table.

<!-- props:start -->
`SidebarListItemProps` `extends Omit<ComponentProps<'li'>, 'children'>`. Props of the base type pass through.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` |  | Text of the link. It stays on one line and truncates with an ellipsis, and the full text then shows in a Tooltip on hover and focus. Set `wrap` to let it wrap instead. Figma `label`. |
| `href?` | `string` |  | Where the link goes. The label is rendered as an `<a>` with this `href`. |
| `current?` | `SidebarListItemCurrentType` | `SidebarListItemCurrent.False` | Where the item sits relative to the current page. `True` sets `aria-current="page"` on the link; `ancestor` is visual only. Figma `current`. |
| `icon?` | `ReactNode` | `a Rocket icon` | Icon before the label, shown at 20px. It is decorative. Keep icons consistent per level: all siblings show one, or none do. Figma `icon`. |
| `showIcon?` | `boolean` | `true` | Shows the icon. Figma `showIcon`. |
| `showExpandColumn?` | `boolean` | `true` | Reserves the 24px chevron column. Keep it on for leaf items (with `showExpandButton` off) so their labels line up with siblings that have children; turn it off only when no item in the list has children. Figma `showExpandColumn`. |
| `showExpandButton?` | `boolean` | `true` | Shows the chevron that expands and collapses `children`, inside the expand column. It is its own tab stop and sets `aria-expanded` and `aria-controls`. Ignored when `showExpandColumn` is `false`. Figma `showExpandButton`. |
| `expanded?` | `boolean` |  | Shows `children` (controlled) and turns the chevron down. Figma `expanded`. |
| `defaultExpanded?` | `boolean` | `false` | Initial `expanded` value when uncontrolled. |
| `onExpandedChange?` | `(expanded: boolean, eventDetails: Collapsible.Root.ChangeEventDetails) => void` |  | Called with the new value when the chevron expands or collapses the item. |
| `level?` | `SidebarListItemLevelType` | `SidebarListItemLevel.One` | Nesting depth, from 1 to 3. Each level adds 28px of indent, so a child's chevron sits under its parent's icon. Set a child to its parent's level + 1. Figma `level` on the exposed `indent` instance. |
| `showLevelLines?` | `boolean` | `false` | Draws a guide line under each ancestor's chevron. Rows stack without a gap, so the lines join into continuous guides. Figma `showLevelLines` on the exposed `indent` instance. |
| `wrap?` | `boolean` | `false` | Lets the label wrap onto several lines instead of truncating. The chevron, icon and action stay aligned to the first line and the current indicator stretches with the row. Figma: truncation turned off on the label. |
| `showEndAction?` | `boolean` | `false` | Shows one quick action without leaving the page, such as "Create page". It is an icon-only Button with its own tab stop, an `aria-label` and a Tooltip. Its width is always reserved while shown, so labels do not reflow. Figma `showEndAction`. |
| `endActionIcon?` | `ReactNode` | `an Add icon` | Icon of the quick action. Figma `startIcon` on the exposed `endAction` Button. |
| `endActionLabel?` | `string` | `'Add'` | Accessible name and Tooltip text of the quick action. |
| `onEndActionClick?` | `(event: MouseEvent<HTMLButtonElement>) => void` |  | Called when the quick action is clicked. |
| `expandLabel?` | `string` | `'Expand'` | Accessible name of the chevron while collapsed. The chevron also sets `aria-expanded`. |
| `collapseLabel?` | `string` | `'Collapse'` | Accessible name of the chevron while expanded. |
| `children?` | `ReactNode` |  | Child `SidebarListItem`s, rendered in a nested `ul` while expanded. Give them this item's `level` + 1. Figma `children` slot. |
<!-- props:end -->

The fixed value sets are the exported constants `SidebarListItemCurrent` and `SidebarListItemLevel`.

## Behavior and accessibility

- It renders an `li`. Place items in a `ul` inside a `nav` with an `aria-label`.
- The label is a link whose hit area covers the row. `current` set to `True` sets `aria-current="page"` on it; `ancestor` is visual only.
- The chevron and the quick action are Buttons with their own tab stops. The chevron sets `aria-expanded` and `aria-controls` and is named by `expandLabel` and `collapseLabel`. The quick action has an `aria-label` and a Tooltip.
- The label stays on one line and truncates, and the full text then shows in a Tooltip on hover and focus. Set `wrap` to let it wrap.
- `showExpandButton` is ignored when `showExpandColumn` is `false`. Keep the expand column on for leaf items so their labels line up with siblings that have children.
- Set a child to its parent's `level` + 1. Figma advises at most two levels in a 240px sidebar.
- The icon is decorative. Keep icons consistent per level: all siblings show one, or none do.

## Design tokens

Generated from the compiled `SidebarListItem.shadow.scss`.

<!-- tokens:start -->
| Group | Tokens |
| --- | --- |
| body | `--body-md-font-weight-strong` |
| color | `--color-actions-active-opacity`, `--color-actions-default`, `--color-actions-focus`, `--color-actions-hover-opacity`, `--color-actions-selected`, `--color-actions-selected-active`, `--color-actions-selected-hover`, `--color-actions-selected-opacity`, `--color-actions-selected-opacity-active`, `--color-actions-selected-opacity-hover`, `--color-text-primary` |
| corner | `--corner-radius-md` |
| gap | `--gap-sm`, `--gap-xxs` |
| padding | `--padding-md`, `--padding-sm`, `--padding-xs`, `--padding-xxs`, `--padding-xxxxs` |
| size | `--size-control-md`, `--size-control-sm`, `--size-icon-md` |
| stroke | `--stroke-focus`, `--stroke-strong` |
| type | `--type-body-md-font-size`, `--type-body-md-font-weight`, `--type-body-md-line-height`, `--type-font-family`, `--type-letter-spacing-default` |
<!-- tokens:end -->

## Related

- Stories: `Components/Navigation/SidebarListItem` in Storybook.
- Figma: [SidebarListItem](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=30605-7691).
- Components: [ListItem](../ListItem), [TreeItem](../TreeItem), [ListIndent](../ListIndent), [Button](../Button), [Tooltip](../Tooltip).
