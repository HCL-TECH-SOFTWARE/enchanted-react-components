# TableToolbar

The toolbar above a table, for the selection and the bulk actions. Built on the Base UI `Toolbar`.

## Purpose

A table toolbar shows the selection text, a clear selection button and the action buttons for the selected rows. You pass the selection text and the actions as props, or custom items as `children`.

## When to use

- Use it above a [Table](../Table) for the selection and bulk actions.
- Its buttons are text [Button](../Button)s. Use the `error` color for destructive actions such as delete.

## Usage

```tsx
import { TableToolbar } from '@hcl-software/enchanted-react-components';

<TableToolbar
  aria-label="Table actions"
  selectionLabel="2 selected"
  clearSelectionLabel="Clear selection"
  onClearSelection={clear}
  actions={[{ label: 'Delete', icon: <DeleteIcon />, color: 'error', onClick: remove }]}
/>
```

## Props

Generated from `TableToolbar.tsx` by `npm run readme:components`. Edit the TSDoc there, not this table.

<!-- props:start -->
`TableToolbarProps` `extends Omit<ReactComponentProps<typeof BaseToolbar.Root>, 'className'>`. Props of the base type pass through.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `className?` | `string` |  |  |
| `selectionLabel?` | `string` |  | Selection text, for example `2 selected`. Shown when set. |
| `clearSelectionLabel?` | `string` |  | Accessible name of the clear selection button, for example `Clear selection`. The button is shown when set. |
| `onClearSelection?` | `() => void` |  | Called when the clear selection button is pressed. |
| `actions?` | `ReadonlyArray<TableToolbarAction>` |  | The action buttons, after a separator that divides them from the selection. |
<!-- props:end -->

## Behavior and accessibility

- The Base UI `Toolbar` provides `role="toolbar"` and arrow-key navigation between its items.
- Give the toolbar an accessible name with `aria-label`.
- The selection text is rendered with `role="status"` and shows only when `selectionLabel` is set.
- The clear selection button is an icon button named by `clearSelectionLabel`, and shows only when that is set.
- Each action with an `icon` is an icon button named by its `label`. An action without an `icon` shows its `label` as text. Actions default to the `neutral` color.
- A separator divides the actions from the selection, and shows only when there is a selection text or clear button.
- Any `children` are rendered after the actions.
- The Figma component has no properties of its own.

## Design tokens

Generated from the compiled `TableToolbar.shadow.scss`.

<!-- tokens:start -->
| Group | Tokens |
| --- | --- |
| color | `--color-background-primary`, `--color-border-secondary`, `--color-text-primary` |
| corner | `--corner-radius-lg` |
| gap | `--gap-xxs` |
| padding | `--padding-md`, `--padding-none`, `--padding-xxs` |
| shadow | `--shadow-6` |
| size | `--size-icon-lg` |
| stroke | `--stroke-default` |
| type | `--type-body-md-font-size`, `--type-body-md-font-weight`, `--type-body-md-line-height`, `--type-font-family`, `--type-letter-spacing-default` |
<!-- tokens:end -->

## Related

- Stories: `Components/Data display/TableToolbar` in Storybook.
- Figma: [TableToolbar](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=30498-26302).
- Components: [Table](../Table), [Button](../Button).
