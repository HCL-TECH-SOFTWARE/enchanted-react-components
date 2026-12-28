# Table

A data table with an optional header and pagination. It has no Base UI primitive, so it renders a semantic `table`.

## Purpose

`Table` is the frame of a data table. It renders a wrapper `div` with a `table` (`thead` for the header, `tbody` for the rows) and the pagination under it. The rows, cells, header and pagination are separate components that you compose inside it.

## When to use

- Use it for tabular data that users scan, compare or select from.
- Build the content from the Table family instead of raw `tr`, `td` or `th` elements:

| Part | Component |
| --- | --- |
| Header row | [TableHeaderRow](../TableHeaderRow) with [TableHeaderCell](../TableHeaderCell) |
| Body row | [TableRow](../TableRow) with [TableCell](../TableCell) |
| Pagination | [TablePagination](../TablePagination), passed as `pagination` |
| Toolbar above the table | [TableToolbar](../TableToolbar) |

## Usage

```tsx
import { Table, TableHeaderRow, TableHeaderCell, TableRow, TableCell } from '@hcl-software/enchanted-react-components';

<Table aria-label="People" header={<TableHeaderRow><TableHeaderCell>Name</TableHeaderCell></TableHeaderRow>}>
  <TableRow><TableCell>Ada Lovelace</TableCell></TableRow>
</Table>
```

## Props

Generated from `Table.tsx` by `npm run readme:components`. Edit the TSDoc there, not this table.

<!-- props:start -->
`TableProps` `extends Omit<ComponentProps<'table'>, 'className' \| 'style'>`. Props of the base type pass through.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `className?` | `string` |  | Class name of the wrapper `div`, not of the `table`. |
| `style?` | `ComponentProps<'div'>['style']` |  | Inline style of the wrapper `div`, not of the `table`. |
| `size?` | `TableSizeType` | `TableSize.Medium` | Density of the table. It does not reach the rows: set `size` on each `TableRow`, `TableHeaderRow` and `TableCell` to match. |
| `header?` | `ReactNode` |  | Header row, usually a `TableHeaderRow`. Rendered in the `thead`. |
| `children?` | `ReactNode` |  | The rows of the table, usually `TableRow`s. Maps to the Figma `rows` slot. Rendered in the `tbody`. |
| `pagination?` | `ReactNode` |  | Pagination under the table, usually a `TablePagination`. Shown when set. Maps to `showPagination`. |
<!-- props:end -->

The fixed value set is the exported constant `TableSize`.

## Behavior and accessibility

- Give the table an accessible name with `aria-label`. It goes to the `table` element.
- `className` and `style` apply to the wrapper, not the `table`.
- `size` does not reach the rows. Set `size` on each `TableRow`, `TableHeaderRow` and `TableCell` to match.
- The header is rendered only when `header` is set, and the pagination only when `pagination` is set.

## Design tokens

Generated from the compiled `Table.shadow.scss`.

<!-- tokens:start -->
| Group | Tokens |
| --- | --- |
| color | `--color-background-primary`, `--color-border-tertiary` |
| corner | `--corner-radius-lg` |
| padding | `--padding-md`, `--padding-none`, `--padding-sm` |
| stroke | `--stroke-default` |
<!-- tokens:end -->

## Related

- Stories: `Components/Data display/Table` in Storybook.
- Figma: [Table](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=30478-25803).
- Components: the Table family in the table above.
