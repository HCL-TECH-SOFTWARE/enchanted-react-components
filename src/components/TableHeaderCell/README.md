# TableHeaderCell

A column header cell of a table. It has no Base UI primitive, so it renders a `th` with `scope="col"`.

## Purpose

A table header cell shows the label of a column, with optional alignment and a sort state. It shows the sort state only: making the header sortable is up to the consumer.

## When to use

- Use it for the column headers of a [Table](../Table), inside a [TableHeaderRow](../TableHeaderRow).
- For body cells, use [TableCell](../TableCell).

## Usage

```tsx
import { TableHeaderCell, TableHeaderCellSort } from '@hcl-software/enchanted-react-components';

<TableHeaderCell sort={TableHeaderCellSort.Ascending} showSortIcon>Name</TableHeaderCell>
```

## Props

Generated from `TableHeaderCell.tsx` by `npm run readme:components`. Edit the TSDoc there, not this table.

<!-- props:start -->
`TableHeaderCellProps` `extends ComponentProps<'th'>`. Props of the base type pass through.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `align?` | `TableHeaderCellAlignType` | `TableHeaderCellAlign.Left` | Horizontal alignment of the label. |
| `sort?` | `TableHeaderCellSortType` | `TableHeaderCellSort.None` | Sort direction of the column. `ascending` and `descending` set `aria-sort`. |
| `showSortIcon?` | `boolean` | `false` | Shows the sort icon. Maps to the Figma `showSortIcon` property. |
| `children?` | `ReactNode` |  | Column label. |
<!-- props:end -->

The fixed value sets are the exported constants `TableHeaderCellAlign` and `TableHeaderCellSort`.

## Behavior and accessibility

- It renders a `th` with `scope="col"`.
- `ascending` and `descending` set `aria-sort`. `none` sets nothing.
- Click handling and the sort state are up to the consumer. The component only shows the state.
- The sort icon is hidden from assistive technology. It shows an up arrow for `ascending` and a down arrow otherwise.
- Hover and focus looks are CSS and have no prop.

## Design tokens

Generated from the compiled `TableHeaderCell.shadow.scss`.

<!-- tokens:start -->
| Group | Tokens |
| --- | --- |
| color | `--color-actions-active`, `--color-actions-default`, `--color-actions-focus`, `--color-actions-hover`, `--color-actions-hover-opacity` |
| corner | `--corner-radius-md` |
| gap | `--gap-xxs` |
| padding | `--padding-md`, `--padding-none` |
| size | `--size-icon-sm` |
| stroke | `--stroke-focus` |
| type | `--type-body-sm-font-size`, `--type-body-sm-font-weight-strong`, `--type-body-sm-line-height`, `--type-font-family`, `--type-letter-spacing-default` |
<!-- tokens:end -->

## Related

- Stories: `Components/Data display/TableHeaderCell` in Storybook.
- Figma: [TableHeaderCell](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=30475-23340).
- Components: [Table](../Table), [TableHeaderRow](../TableHeaderRow), [TableCell](../TableCell).
