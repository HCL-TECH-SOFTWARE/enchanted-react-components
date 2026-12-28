# Menu

A temporary surface of actions, opened from a trigger such as a button. Built on the Base UI `Menu`. The folder also exports `MenuItem`, one row of the menu.

## Purpose

`Menu` opens a popup of rows from a `trigger`. It renders into the `ThemeProvider` boundary so it keeps its tokens and styles. It has two row sizes (`size`) and an optional footer action under a divider. Select uses the same surface for its list.

`MenuItem` is one row: a [ListItem](../ListItem) composed with the Base UI `Menu.Item`, so it has the menu item role, keyboard navigation and highlight states.

## When to use

- Use it for a list of actions that opens from a button or other trigger. Fill it with `MenuItem`s.
- Rows can also be `ListItem`-based rows and separators.
- With `showCheckbox`, a `MenuItem` is a Base UI `Menu.CheckboxItem` and shows the Enchanted [Checkbox](../Checkbox).

## Usage

```tsx
import { Button, Menu, MenuItem } from '@hcl-software/enchanted-react-components';

<Menu trigger={<Button variant="outlined">Actions</Button>}>
  <MenuItem onClick={rename}>Rename</MenuItem>
  <MenuItem onClick={remove}>Delete</MenuItem>
</Menu>
```

```tsx
<MenuItem showEndActions showShortcut shortcut="F2" onClick={rename}>Rename</MenuItem>
```

## Props

Generated from `Menu.tsx` by `npm run readme:components`. Edit the TSDoc there, not this table.

<!-- props:start -->
### MenuProps

`MenuProps` `extends Omit<ComponentProps<typeof BaseMenu.Root>, 'children' \| 'handle'>`. Props of the base type pass through.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size?` | `MenuSizeType` | `MenuSize.Medium` | Size of the rows in the menu. |
| `trigger?` | `ReactElement` |  | Element that opens the menu, such as a button. It is rendered as the Base UI `Menu.Trigger`. Leave it out to control the menu with `open` and an anchor of your own. |
| `children?` | `ReactNode` |  | The rows: `MenuItem`s, `ListItem`-based rows and separators. Figma `ul` slot. |
| `align?` | `ComponentProps<typeof BaseMenu.Positioner>['align']` | `'start'` | How the popup lines up with the trigger along the side it opens on. `start` aligns its start edge with the trigger's, which suits a menu wider than its trigger. Passed to the Base UI positioner. |
| `modal?` | `boolean` | `true` | Whether the open menu limits interaction to itself. While `true`, the page behind it cannot be scrolled and clicks on the rest of the page are blocked, so the first click only closes the menu. While `false`, the page stays scrollable and usable. It has no visual effect: Menu adds no backdrop. Passed to the Base UI `Menu.Root`. |
| `showFooterAction?` | `boolean` | `false` | Shows `footerAction` under a divider. Figma `showFooterAction`. |
| `footerAction?` | `ReactNode` |  | Content of the footer, as in Figma a text `Button`. It sits inside `role="menu"`, where a plain button is not allowed, so render the `Button` through a Base UI menu item. That gives it `role="menuitem"` and arrow-key navigation: `<BaseMenu.Item nativeButton render={<Button variant="text" />}>Action</BaseMenu.Item>`. |
| `className?` | `string` |  | Class name for the menu popup. |
| `style?` | `CSSProperties` |  | Inline style for the menu popup; use it to override tokens for one instance. |

### MenuItemProps

`MenuItemProps` `extends Omit<ComponentProps<typeof BaseMenu.Item>, 'render' \| 'children'>, Omit<ListItemOwnProps, 'label' \| 'disabled'>`. Props of the base type pass through.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children?` | `ReactNode` |  | Text of the item. Figma `label`. |
| `onCheckedChange?` | `ComponentProps<typeof BaseMenu.CheckboxItem>['onCheckedChange']` |  | Called when the checkbox of an item with `showCheckbox` is toggled. Pass `checked` to control it; the item then has the menu item checkbox role. |
<!-- props:end -->

The fixed value set is the exported constant `MenuSize`.

`MenuItem` takes the Base UI `Menu.Item` props (`onClick`, `closeOnClick`, `disabled`, `label` for typeahead) and the [ListItem](../ListItem) Figma properties. The visible label is `children`, and `onCheckedChange` is called when the checkbox of an item with `showCheckbox` is toggled. See `MenuItemProps` in `MenuItem.tsx`.

## Behavior and accessibility

- Other props go to the Base UI `Menu.Root`, except `handle` (use `trigger`). Leave `trigger` out to control the menu with `open` and an anchor of your own.
- `modal` defaults to `true`: the page behind the open menu cannot be scrolled, and the first click outside only closes the menu. It has no visual effect, as Menu adds no backdrop.
- `align` defaults to `start`.
- `footerAction` sits inside `role="menu"`, where a plain button is not allowed. Render the `Button` through a Base UI menu item: `<BaseMenu.Item nativeButton render={<Button variant="text" />}>Action</BaseMenu.Item>`.
- A `MenuItem` with `showCheckbox` follows `checked`; pass `checked` to control it and the item gets the menu item checkbox role.
- Restyle with tokens, `className`, `style` or `::part(root)` on the `ThemeProvider` host.

## Design tokens

Generated from the compiled `Menu.shadow.scss`.

<!-- tokens:start -->
| Group | Tokens |
| --- | --- |
| color | `--color-background-primary`, `--color-border-secondary`, `--color-text-primary` |
| corner | `--corner-radius-lg` |
| gap | `--gap-none`, `--gap-xxxs` |
| padding | `--padding-none`, `--padding-xxs` |
| shadow | `--shadow-6` |
| stroke | `--stroke-default` |
| type | `--type-body-md-font-size`, `--type-body-md-line-height`, `--type-body-sm-font-size`, `--type-body-sm-line-height`, `--type-font-family`, `--type-letter-spacing-default` |
| z | `--z-index-popup` |
<!-- tokens:end -->

## Related

- Stories: `Components/Navigation/Menu` in Storybook.
- Figma: [Menu](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3--POC-?node-id=1343-550541).
- Components: [ListItem](../ListItem), [Select](../Select), [Checkbox](../Checkbox), [Button](../Button).
