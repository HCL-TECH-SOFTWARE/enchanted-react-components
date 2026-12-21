# TableHeaderRow

The header row of a [Table](../Table). It has no Base UI primitive; it renders a `tr`.

## Purpose

A table header row holds the header cells of a table and an optional leading checkbox cell. Hover and focus looks are CSS, not props.

## When to use

- Pass it as the `header` of [Table](../Table), with [TableHeaderCell](../TableHeaderCell)s as `children`.
- Set `size` to match the `size` of the table, the rows and the cells. `size` uses `TableSize`, defined in `Table`.
- For body rows, use [TableRow](../TableRow).

## Usage

The TSDoc has no `@example`. This example is the one in the [Table](../Table) README.

```tsx
import { Table, TableHeaderRow, TableHeaderCell, TableRow, TableCell } from '@hcl-software/enchanted-react-components';

<Table aria-label="People" header={<TableHeaderRow><TableHeaderCell>Name</TableHeaderCell></TableHeaderRow>}>
  <TableRow><TableCell>Ada Lovelace</TableCell></TableRow>
</Table>
```

## Props

Generated from `TableHeaderRow.tsx` by `npm run readme:components`. Edit the TSDoc there, not this table.

<!-- props:start -->
`TableHeaderRowProps` `extends ComponentProps<'tr'>`. Props of the base type pass through.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size?` | `TableSizeType` | `TableSize.Medium` | Row height. |
| `checkbox?` | `ReactNode` |  | Checkbox in a leading cell. Shown when set. Maps to the Figma `showCheckbox` property. |
| `children?` | `ReactNode` |  | The cells of the row. Maps to the Figma `content` slot. |
<!-- props:end -->

## Behavior and accessibility

- `checkbox` renders in a leading `th` with `scope="col"`. The cell is shown only when `checkbox` is set.
- The `children` are the cells of the row and map to the Figma `content` slot.
- Hover and focus looks are CSS and have no prop.

## Design tokens

Generated from the compiled `TableHeaderRow.shadow.scss`.

<!-- tokens:start -->
| Group | Tokens |
| --- | --- |
| color | `--color-border-secondary` |
| padding | `--padding-md`, `--padding-none`, `--padding-sm` |
| stroke | `--stroke-default` |
<!-- tokens:end -->

## Related

- Stories: `Components/Data display/TableHeaderRow` in Storybook.
- Figma: [TableHeaderRow](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=30477-24738).
- Components: [Table](../Table), [TableHeaderCell](../TableHeaderCell), [TableRow](../TableRow), [TableCell](../TableCell).
