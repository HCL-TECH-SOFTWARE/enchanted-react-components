# ListSubheader

A label for a group of related items inside a list or menu. It has no Base UI primitive; it renders a `div` through the Base UI `useRender` hook, so `render` can swap the element.

## Purpose

A list subheader is a text label only. It has no hover, focus or press state and is not interactive.

## When to use

- Use it to name a group of items in a list or menu. Match its `size` to the list or menu it sits in.
- Inside a Base UI group, render it as the group label through `render` so the group is named for assistive technology: `Menu.GroupLabel`, `Select.GroupLabel` or `Combobox.GroupLabel`. See [Menu](../Menu), [Select](../Select) and [Combobox](../Combobox).

## Usage

```tsx
import { ListSubheader, MenuItem } from '@hcl-software/enchanted-react-components';

<Menu.Group>
  <ListSubheader render={<Menu.GroupLabel />}>Recent</ListSubheader>
  <MenuItem>Report.pdf</MenuItem>
</Menu.Group>
```

## Props

Generated from `ListSubheader.tsx` by `npm run readme:components`. Edit the TSDoc there, not this table.

<!-- props:start -->
`ListSubheaderProps` `extends useRender.ComponentProps<'div'>`. Props of the base type pass through.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size?` | `ListSubheaderSizeType` | `ListSubheaderSize.Medium` | Padding of the subheader. Use the same size as the list or menu it sits in. Figma `size`. |
<!-- props:end -->

The fixed value set is the exported constant `ListSubheaderSize`.

## Behavior and accessibility

- On its own it renders a `div` with no role.
- Render it with `render={<Menu.GroupLabel />}` (or the `Select` or `Combobox` equivalent) inside the matching Base UI group so the group has an accessible name.
- It is not interactive and has no states.

## Design tokens

Generated from the compiled `ListSubheader.shadow.scss`.

<!-- tokens:start -->
| Group | Tokens |
| --- | --- |
| color | `--color-text-secondary` |
| gap | `--gap-xxs` |
| padding | `--padding-md`, `--padding-sm`, `--padding-xxs` |
| type | `--type-body-sm-font-size`, `--type-body-sm-font-weight-strong`, `--type-body-sm-line-height`, `--type-font-family`, `--type-letter-spacing-default` |
<!-- tokens:end -->

## Related

- Stories: `Components/Data display/ListSubheader` in Storybook.
- Figma: [ListSubheader](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=30159-160220).
- Components: [Menu](../Menu), [Select](../Select), [Combobox](../Combobox).
