# ListItem

One row of a list or popup. It builds on the Base UI `useRender` hook, so it can compose with another element such as a Base UI `Menu.Item`.

## Purpose

A list item is one row with optional icon, avatar, checkbox, description, shortcut and submenu arrow. On its own it is layout only. It comes in two sizes (`size`).

## When to use

- Use it as a row of a list or popup.
- Inside a popup, compose it with the Base UI item through `render`. `MenuItem` (see [Menu](../Menu)) and `SelectItem` (see [Select](../Select)) do this.

## Usage

```tsx
import { ListItem } from '@hcl-software/enchanted-react-components';

<ListItem label="Rename" showIcon icon={<EditIcon />} showEndActions showShortcut shortcut="F2" />
```

## Props

Generated from `ListItem.tsx` by `npm run readme:components`. Edit the TSDoc there, not this table.

<!-- props:start -->
| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size?` | `ListItemSizeType` | `ListItemSize.Medium` | Height and text size of the row. |
| `label?` | `ReactNode` |  | Text of the row. Figma `label`. |
| `disabled?` | `boolean` | `false` | Dims the row and removes it from interaction. In a popup, also pass it to the Base UI item, which `MenuItem` and `SelectItem` do for you. |
| `showIndicator?` | `boolean` | `false` | Shows the checkmark column; the checkmark itself appears while `selected`, or while a Base UI item inside a popup is selected or checked. Figma `showIndicator`. |
| `selected?` | `boolean` | `false` | Shows the checkmark while `showIndicator` is on. Figma `selected`. |
| `showDraggable?` | `boolean` | `false` | Shows the draggable handle at the start of the row. Figma `showDraggable`. |
| `showCheckbox?` | `boolean` | `false` | Shows a checkbox before the text. It is the Enchanted Checkbox, drawn for display only: the row (or its Base UI item) is the control, so the checkbox is hidden from assistive technology and ignores pointer input. Figma `showCheckbox`. |
| `checked?` | `boolean` | `false` | Whether the checkbox is checked while `showCheckbox` is on. Not a Figma property: Figma sets it on the nested Checkbox instance. In a `MenuItem` it is the checked state of the menu item. |
| `showAvatar?` | `boolean` | `false` | Shows `avatar` before the text. Figma `showAvatar`. |
| `avatar?` | `ReactNode` | `<UserIcon />` | Content of the avatar tile. Figma `Avatar` instance. |
| `showIcon?` | `boolean` | `false` | Shows `icon` before the text. Figma `showIcon`. |
| `icon?` | `ReactNode` |  | Icon shown while `showIcon` is on. Figma `icon` (INSTANCE_SWAP). |
| `showDescription?` | `boolean` | `false` | Shows `description` under the label. Figma `showDescription`. |
| `description?` | `ReactNode` |  | Secondary text under the label. Figma `description`. |
| `showDescriptionIcon?` | `boolean` | `false` | Shows `descriptionIcon` before the description. Figma `showDescriptionIcon`. |
| `descriptionIcon?` | `ReactNode` |  | Small icon before the description. Figma `descriptionIcon` (INSTANCE_SWAP). |
| `showEndActions?` | `boolean` | `false` | Shows the end actions area, which holds the shortcut and the submenu indicator. Figma `showEndActions`. |
| `showShortcut?` | `boolean` | `false` | Shows `shortcut` while `showEndActions` is on. Figma `showShortcut`. |
| `shortcut?` | `string` |  | Keyboard shortcut text, for example `⇧⌘K`. Figma `shortcut`. |
| `showSubmenuIndicator?` | `boolean` | `false` | Shows the submenu arrow while `showEndActions` is on. Figma `showSubmenuIndicator`. |
| `showDivider?` | `boolean` | `false` | Shows a divider line under the row. Figma `showDivider`. |
<!-- props:end -->

The fixed value set is the exported constant `ListItemSize`.

## Behavior and accessibility

- `ListItemOwnProps` holds the Figma properties. They are also the content props of `MenuItem` and `SelectItem`, where the label is `children` and the Base UI `label` prop keeps its own meaning.
- On its own the row has no role or keyboard handling. Composing it with a Base UI item through `render` adds the role, keyboard handling and the `data-highlighted`, `data-selected` and `data-disabled` states the styles rely on.
- The Figma `state` property (default, hover, focus, active) has no prop. It is CSS.
- With `showCheckbox`, the checkbox is for display only: it is hidden from assistive technology and ignores pointer input, because the row is the control.
- The checkmark shows when `showIndicator` is on and the row is `selected`, or a Base UI item inside a popup is selected or checked.
- `disabled` dims the row. In a popup, also pass it to the Base UI item, which `MenuItem` and `SelectItem` do for you.
- `showDivider` renders a `role="separator"` element after the row.

## Design tokens

Generated from the compiled `ListItem.shadow.scss`.

<!-- tokens:start -->
| Group | Tokens |
| --- | --- |
| color | `--color-accent-grey-subtle-background`, `--color-accent-grey-subtle-border`, `--color-actions-active`, `--color-actions-active-opacity`, `--color-actions-default`, `--color-actions-focus`, `--color-actions-hover`, `--color-actions-hover-opacity`, `--color-border-secondary`, `--color-text-disabled`, `--color-text-primary`, `--color-text-secondary` |
| corner | `--corner-radius-md`, `--corner-radius-sm` |
| gap | `--gap-md`, `--gap-sm`, `--gap-xxs` |
| padding | `--padding-md`, `--padding-none`, `--padding-sm`, `--padding-xs`, `--padding-xxs`, `--padding-xxxs`, `--padding-xxxxs` |
| size | `--size-control-sm`, `--size-icon-md`, `--size-icon-sm` |
| stroke | `--stroke-default`, `--stroke-focus` |
| type | `--type-body-md-font-size`, `--type-body-md-font-weight`, `--type-body-md-line-height`, `--type-body-sm-font-size`, `--type-body-sm-line-height`, `--type-caption-font-size`, `--type-caption-font-weight`, `--type-caption-line-height`, `--type-font-family`, `--type-letter-spacing-default` |
<!-- tokens:end -->

## Related

- Stories: `Components/Data display/ListItem` in Storybook.
- Figma: [ListItem](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3--POC-?node-id=1341-549439).
- Components: [Menu](../Menu), [Select](../Select), [Checkbox](../Checkbox).
