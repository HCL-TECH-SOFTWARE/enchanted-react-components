# TableRow

A body row of a table. It has no Base UI primitive, so it renders a `tr`.

## Purpose

`TableRow` holds the [TableCell](../TableCell)s of one row. It can show a checkbox in a leading cell and can be marked as selected. It also moves focus between the controls of the row with the arrow keys.

## When to use

- Use it as a child of [Table](../Table), with [TableCell](../TableCell)s as its children. For the header row use [TableHeaderRow](../TableHeaderRow).
- Pass a checkbox as `checkbox` to select rows. It is rendered in a leading cell.

## Usage

```tsx
import { Table, TableRow, TableCell } from '@hcl-software/enchanted-react-components';

<Table aria-label="People">
  <TableRow><TableCell>Ada Lovelace</TableCell></TableRow>
</Table>
```

## Props

Generated from `TableRow.tsx` by `npm run readme:components`. Edit the TSDoc there, not this table.

<!-- props:start -->
`TableRowProps` `extends ComponentProps<'tr'>`. Props of the base type pass through.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size?` | `TableSizeType` | `TableSize.Medium` | Row height. |
| `checkbox?` | `ReactNode` |  | Checkbox in a leading cell. Shown when set. Maps to the Figma `showCheckbox` property. |
| `selected?` | `boolean` | `false` | Marks the row as selected. |
| `showCheckboxAtRest?` | `boolean` | `false` | Shows the checkbox without hover or focus. Maps to the Figma `showCheckboxAtRest` property. |
| `children?` | `ReactNode` |  | The cells of the row. Maps to the Figma `content` slot. |
<!-- props:end -->

## Behavior and accessibility

- While focus is inside the row, ArrowLeft and ArrowRight move focus to the previous or next control of the row, such as the checkbox, switch or actions. They are mirrored in a right-to-left row.
- ArrowUp and ArrowDown move focus to the control at the same position in the row above or below. A row with fewer controls gets its last one, and a row without controls is skipped.
- Arrow keys are left alone in text inputs, textareas and selects, where they move the caret or change the value. They are also left alone when a modifier key is held or the event is already handled.
- `size` does not come from the table. Set it on each row to match the `Table`.
- `selected` marks the row as selected. `showCheckboxAtRest` shows the checkbox without hover or focus.
- Hover and focus looks are CSS and have no prop.
- Other props go to the `tr`. Your `onKeyDown` runs before the arrow-key handling.

## Design tokens

Generated from the compiled `TableRow.shadow.scss`.

<!-- tokens:start -->
| Group | Tokens |
| --- | --- |
| color | `--color-actions-focus`, `--color-actions-hover-opacity`, `--color-actions-selected-opacity`, `--color-actions-selected-opacity-hover`, `--color-border-tertiary` |
| corner | `--corner-radius-lg` |
| padding | `--padding-md`, `--padding-none`, `--padding-sm` |
| stroke | `--stroke-default`, `--stroke-focus` |
<!-- tokens:end -->

## Related

- Stories: `Components/Data display/TableRow` in Storybook.
- Figma: [TableRow](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=30477-24621).
- Components: [Table](../Table), [TableCell](../TableCell), [TableHeaderRow](../TableHeaderRow).
