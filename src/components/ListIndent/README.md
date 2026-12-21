# ListIndent

The indent at the start of a nested row. It is a layout building block with no Base UI primitive; it renders a `div` that you can swap with the Base UI `render` prop.

## Purpose

`ListIndent` draws one 24px column plus a 4px gap (28px) per ancestor level, with optional vertical guide lines. Level 1 is the top level and takes no space. Place it before the content of a row.

## When to use

- Use it inside a sidebar or tree row, before the row's content. Sidebar rows use levels 1 to 3 and tree rows 1 to 5.
- It draws the indent only. Show the row itself with a component such as [SidebarListItem](../SidebarListItem) or [TreeItem](../TreeItem).

## Usage

```tsx
import { ListIndent, ListIndentLevel } from '@hcl-software/enchanted-react-components';

<div style={{ display: 'flex' }}>
  <ListIndent level={ListIndentLevel.Three} showLevelLines />
  <span>Nested row</span>
</div>
```

## Props

Generated from `ListIndent.tsx` by `npm run readme:components`. Edit the TSDoc there, not this table.

<!-- props:start -->
`ListIndentProps` `extends useRender.ComponentProps<'div'>`. Props of the base type pass through.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `level?` | `ListIndentLevelType` | `ListIndentLevel.One` | How deep the row is nested. Level `n` draws `n - 1` columns. Figma `level`. |
| `showLevelLines?` | `boolean` | `false` | Draws a vertical guide line at the end of each column, under the chevron of the ancestor. The lines span the full height of the row, so stacked rows form continuous guides. Figma `showLevelLines`. |
<!-- props:end -->

The fixed value set is the exported constant `ListIndentLevel`.

## Behavior and accessibility

- It is decorative and hidden from assistive technology (`aria-hidden`). Convey the nesting with the row's own semantics, for example `aria-level` on a tree item.
- Level `n` draws `n - 1` columns.
- With `showLevelLines`, the guide lines span the full height of the row, so stacked rows form continuous guides.

## Design tokens

Generated from the compiled `ListIndent.shadow.scss`.

<!-- tokens:start -->
| Group | Tokens |
| --- | --- |
| color | `--color-border-secondary` |
| gap | `--gap-xxs` |
| padding | `--padding-none`, `--padding-xxs` |
| size | `--size-control-md`, `--size-control-sm` |
| stroke | `--stroke-default` |
<!-- tokens:end -->

## Related

- Stories: `Components/Navigation/ListIndent` in Storybook.
- Figma: [ListIndent](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=30613-6439).
- Components: [SidebarListItem](../SidebarListItem), [TreeItem](../TreeItem).
