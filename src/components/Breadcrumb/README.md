# Breadcrumb

One entry of a [Breadcrumbs](../Breadcrumbs) trail: a link to a higher level, or the current page. It has no Base UI primitive; it renders a native `li` and builds on [Link](../Link).

## Purpose

A breadcrumb entry is either a link to a higher level or, with `current`, the current page as plain text. It can show a start icon, a separator after it and a tooltip with the full label.

## When to use

- Use it inside [Breadcrumbs](../Breadcrumbs), which renders the `nav` and the trail.
- Put `current` on the last entry of a trail.
- It has no disabled state, because every level of a trail can be reached. Render a level the user cannot open as plain text.

## Usage

```tsx
import { Breadcrumb } from '@hcl-software/enchanted-react-components';

<Breadcrumb href="/docs">Docs</Breadcrumb>
<Breadcrumb current>Getting started</Breadcrumb>
```

## Props

Generated from `Breadcrumb.tsx` by `npm run readme:components`. Edit the TSDoc there, not this table.

<!-- props:start -->
`BreadcrumbProps` `extends Omit<ComponentProps<'li'>, 'children'>`. Props of the base type pass through.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `current?` | `boolean` | `false` | Marks the entry as the current page. It then is plain text with `aria-current="page"`, not a link, and has no separator. Put it on the last entry of a trail. Figma `current`. |
| `children?` | `ReactNode` |  | Text of the entry. Figma `label`. |
| `showLabel?` | `boolean` | `true` | Shows the label. Figma `showLabel`. |
| `showStartIcon?` | `boolean` | `false` | Shows `startIcon` before the label. Figma `showStartIcon`. |
| `startIcon?` | `ReactNode` |  | Icon shown before the label while `showStartIcon` is on. Figma `startIcon` (INSTANCE_SWAP). |
| `showSeparator?` | `boolean` | `true` | Shows the separator after a link. The current entry never has one. Figma `showSeparator`. |
| `separator?` | `ReactNode` |  | The separator between this entry and the next. Defaults to a chevron; use a slash only for technical paths. Figma `separator` (INSTANCE_SWAP). |
| `showTooltip?` | `boolean` | `false` | Shows the full label in a Tooltip, for a label that is cut at 240px. |
| `href?` | `string` |  | Where the link goes. Not used by the current entry. |
| `render?` | `LinkProps['render']` |  | Renders the link as another element, such as a router link: `render={<RouterLink to="/docs" />}`. Not used by the current entry. |
| `linkProps?` | `Omit<ComponentProps<'a'>, 'children' \| 'href' \| 'className' \| 'color'>` |  | Extra props of the link, such as `onClick` or `target`. Not used by the current entry. |
<!-- props:end -->

## Behavior and accessibility

- The current entry is plain text with `aria-current="page"`, not a link, and has no separator. `href`, `render` and `linkProps` are not used by it.
- The separator is decorative (`aria-hidden`). It defaults to a chevron; use a slash only for technical paths.
- `showTooltip` shows the full label in a [Tooltip](../Tooltip), for a label that is cut at 240px.
- The Figma `state` property (default, hover, focus, active) has no prop: it is CSS.
- Use `render` to swap the link for another element, such as a router link.

## Design tokens

Generated from the compiled `Breadcrumb.shadow.scss`.

<!-- tokens:start -->
| Group | Tokens |
| --- | --- |
| breadcrumb | `--breadcrumb-label-max-width` |
| color | `--color-actions-default`, `--color-text-primary` |
| corner | `--corner-radius-sm` |
| gap | `--gap-xxs`, `--gap-xxxs` |
| padding | `--padding-none`, `--padding-xxs`, `--padding-xxxs` |
| size | `--size-control-sm`, `--size-icon-sm` |
| stroke | `--stroke-focus` |
| type | `--type-body-sm-font-size`, `--type-body-sm-font-weight`, `--type-body-sm-line-height`, `--type-font-family`, `--type-letter-spacing-default` |
<!-- tokens:end -->

## Related

- Stories: `Components/Navigation/Breadcrumb` in Storybook.
- Figma: [Breadcrumb](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=1388-21353).
- Components: [Breadcrumbs](../Breadcrumbs), [Link](../Link), [Tooltip](../Tooltip).
