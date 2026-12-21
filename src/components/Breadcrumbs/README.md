# Breadcrumbs

Shows where the current page is in a hierarchy. It has no Base UI primitive, so it renders a native `nav` with an `ol`; the overflow menu is the Base UI `Menu`.

## Purpose

`Breadcrumbs` lets users see the path to the current page and go back to a higher level. You build it from [Breadcrumb](../Breadcrumb) entries. Long trails collapse their middle levels into a menu, and the entries never wrap to a second line.

## When to use

- Use it for a page inside a hierarchy, with the entries ordered from the top level to the current page.
- Put the entries in as [Breadcrumb](../Breadcrumb) children.

## Usage

```tsx
import { Breadcrumbs, Breadcrumb } from '@hcl-software/enchanted-react-components';

<Breadcrumbs>
  <Breadcrumb href="/">Home</Breadcrumb>
  <Breadcrumb href="/docs">Docs</Breadcrumb>
  <Breadcrumb>Getting started</Breadcrumb>
</Breadcrumbs>
```

## Props

Generated from `Breadcrumbs.tsx` by `npm run readme:components`. Edit the TSDoc there, not this table.

<!-- props:start -->
`BreadcrumbsProps` `extends Omit<ComponentProps<'nav'>, 'children'>`. Props of the base type pass through.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children?` | `ReactNode` |  | The entries of the trail, from the top level to the current page: Breadcrumbs. The last one is the current page, unless you set `current` on an entry yourself. Figma `items` slot. |
| `maxItems?` | `number` | `5` | The most entries shown before the middle ones collapse into a menu. Figma: the overflow shows when the trail has more than 5 entries. |
| `itemsBeforeCollapse?` | `number` | `1` | How many entries stay before the menu, from the top. Figma `itemsBeforeCollapse`. |
| `itemsAfterCollapse?` | `number` | `2` | How many entries stay after the menu, counted from the current page back. Figma `itemsAfterCollapse`. |
| `overflowLabel?` | `(count: number) => string` | `(count) => `Show ${count} more levels`` | Accessible name of the button that opens the collapsed levels. It gets the number of levels. Replace it to translate it. |
| `'aria-label'?` | `string` | `'Breadcrumb'` | Accessible name of the trail. Replace it to translate it. |
<!-- props:end -->

## Behavior and accessibility

- The root is a `nav` named `Breadcrumb` by default. Replace `aria-label` to translate it.
- The last entry is the current page, unless you set `current` on an entry yourself.
- The middle entries collapse into a menu when the trail has more than `maxItems` entries (default 5). `itemsBeforeCollapse` and `itemsAfterCollapse` set how many stay on each side.
- The button that opens the menu is named by `overflowLabel`, which gets the number of hidden levels.
- The levels in the menu come from the `href` and the label of each collapsed `Breadcrumb`, so a router link set with `render` shows as a plain link there.
- The trail does not yet collapse when it does not fit its width: only the number of entries decides.

## Design tokens

Generated from the compiled `Breadcrumbs.shadow.scss`.

<!-- tokens:start -->
| Group | Tokens |
| --- | --- |
| color | `--color-actions-default` |
| gap | `--gap-none`, `--gap-xxxs` |
| padding | `--padding-none`, `--padding-xxs` |
| size | `--size-icon-sm` |
<!-- tokens:end -->

## Related

- Stories: `Components/Navigation/Breadcrumbs` in Storybook.
- Figma: [Breadcrumbs](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=30809-6436).
- Components: [Breadcrumb](../Breadcrumb), [Menu](../Menu).
