# TableCell

A data cell of a table row. It has no Base UI primitive, so it renders a `td`.

## Purpose

`TableCell` holds the content of one cell in a [TableRow](../TableRow): text, a number, an identifier, or a component such as a tag, switch, text field, select or combobox. It can also show a caption under the content, an avatar before it, and up to two actions and an overflow menu after it.

## When to use

- Use it inside a [TableRow](../TableRow), which sits in a [Table](../Table). For header cells use [TableHeaderCell](../TableHeaderCell).
- Set `type` to the kind of content in the cell. For `tag`, `switch`, `textField`, `select` and `combobox`, pass the matching component as `children`. For `actions`, use the `action1`, `action2` and `overflowMenu` props.

## Usage

```tsx
import { TableCell } from '@hcl-software/enchanted-react-components';

<TableCell caption="Updated today">Quarterly report</TableCell>
```

## Props

Generated from `TableCell.tsx` by `npm run readme:components`. Edit the TSDoc there, not this table.

<!-- props:start -->
`TableCellProps` `extends ComponentProps<'td'>`. Props of the base type pass through.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `type?` | `TableCellTypeType` | `TableCellType.Text` | Kind of content in the cell. For the `tag`, `switch`, `textField`, `select` and `combobox` types, pass the matching component as `children`. |
| `size?` | `TableCellSizeType` | `TableCellSize.Medium` | Density of the cell. |
| `children?` | `ReactNode` |  | Cell content: the text, or the component for the cell `type`. |
| `caption?` | `ReactNode` |  | Secondary line under the content. Shown when set. Maps to `caption` and `showCaption`. |
| `avatar?` | `ReactNode` |  | Avatar before the content. Shown when set. Maps to `showAvatar`. |
| `action1?` | `ReactNode` |  | First action after the content. Shown when set. Maps to `showAction1`. |
| `action2?` | `ReactNode` |  | Second action after the content. Shown when set. Maps to `showAction2`. |
| `overflowMenu?` | `ReactNode` |  | Overflow menu trigger after the actions. Shown when set. Maps to `showOverflowMenu`. |
<!-- props:end -->

The fixed value sets are the exported constants `TableCellType` and `TableCellSize`.

## Behavior and accessibility

- `caption`, `avatar`, `action1`, `action2` and `overflowMenu` render only when set.
- `size` sets the density of this cell only. It is not taken from the table, so set it to match the row and table.
- Hover and focus looks are CSS and have no prop.
- Other props go to the `td`.

## Design tokens

Generated from the compiled `TableCell.shadow.scss`.

<!-- tokens:start -->
| Group | Tokens |
| --- | --- |
| color | `--color-text-primary`, `--color-text-secondary` |
| gap | `--gap-none`, `--gap-sm`, `--gap-xxs` |
| padding | `--padding-md`, `--padding-none`, `--padding-xxs` |
| type | `--type-body-md-font-size`, `--type-body-md-font-weight`, `--type-body-md-line-height`, `--type-body-sm-font-size`, `--type-body-sm-line-height`, `--type-caption-font-weight`, `--type-font-family`, `--type-letter-spacing-default` |
<!-- tokens:end -->

## Related

- Stories: `Components/Data display/TableCell` in Storybook.
- Figma: [TableCell](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=30475-26589).
- Components: [Table](../Table), [TableRow](../TableRow), [TableHeaderCell](../TableHeaderCell).
