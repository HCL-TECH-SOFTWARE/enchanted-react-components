# Tab

A single tab of a [Tabs](../Tabs) list. Built on the Base UI `Tabs.Tab`.

## Purpose

A tab is one button in a tabs list. Selecting it shows the matching panel. It can show a start icon, a label, a badge and a tooltip.

## When to use

- Use it for 2 to 5 views of the same object or dialog. It must be rendered inside [Tabs](../Tabs).
- For browser-like tabs that users can open and close, use [TabDynamic](../TabDynamic).

## Usage

```tsx
import { Badge, BadgeBackground, Tab, Tabs } from '@hcl-software/enchanted-react-components';

<Tabs defaultValue="overview">
  <Tab value="overview">Overview</Tab>
  <Tab value="activity" badge={<Badge background={BadgeBackground.None}>3</Badge>}>Activity</Tab>
</Tabs>
```

## Props

Generated from `Tab.tsx` by `npm run readme:components`. Edit the TSDoc there, not this table.

<!-- props:start -->
`TabProps` `extends ComponentProps<typeof BaseTabs.Tab>`. Props of the base type pass through.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `startIcon?` | `ReactNode` |  | Icon shown before the label. Omit it to show none. Figma `startIcon` with `showStartIcon`. |
| `badge?` | `ReactNode` |  | A Badge shown after the label, such as an unread count. Omit it to show none. Figma `showBadge`. Pass `background={BadgeBackground.None}` so the badge has no ring. Give the tab an `aria-label` that includes the count, for example "Inbox, 3 new". |
| `showTooltip?` | `boolean` | `false` | Shows a Tooltip beside the tab on hover and focus, with the tab's `aria-label` as its text (or the label, when the tab has no `aria-label`). Figma `showTooltip`. Figma uses it only on vertical tabs, for icon-only tabs; the component does not enforce that. It does not replace the `aria-label`, which an icon-only tab still needs. |
| `children?` | `ReactNode` |  | Label of the tab. Figma `label` with `showLabel`. Omit it for an icon-only tab, which needs an `aria-label`. |
<!-- props:end -->

## Behavior and accessibility

- All other props go to the Base UI `Tabs.Tab`, so `value`, `disabled`, `onClick` and `aria-*` work as on the primitive.
- The selected tab is the one whose `value` matches the `value` of [Tabs](../Tabs). The orientation is set once on `Tabs` and the tab reads it from there. Hover, focus and active looks are CSS.
- An icon-only tab (no `children`) needs an `aria-label`.
- With a `badge`, give the tab an `aria-label` that includes the count, for example "Inbox, 3 new". Pass the badge `background={BadgeBackground.None}` so it has no ring.
- `showTooltip` shows a [Tooltip](../Tooltip) beside the tab, on the right, with the `aria-label` as its text (or the label when there is none). It does not replace the `aria-label`.

## Design tokens

Generated from the compiled `Tab.shadow.scss`.

<!-- tokens:start -->
| Group | Tokens |
| --- | --- |
| color | `--color-actions-active`, `--color-actions-active-opacity`, `--color-actions-default`, `--color-actions-focus`, `--color-actions-hover`, `--color-actions-hover-opacity`, `--color-actions-selected`, `--color-actions-selected-active`, `--color-actions-selected-hover`, `--color-text-disabled` |
| corner | `--corner-radius-md` |
| font | `--font-family` |
| gap | `--gap-sm` |
| padding | `--padding-md`, `--padding-sm`, `--padding-xs`, `--padding-xxxs` |
| size | `--size-control-md`, `--size-icon-md` |
| stroke | `--stroke-focus` |
| type | `--type-label-md-font-size`, `--type-label-md-font-weight`, `--type-label-md-line-height`, `--type-letter-spacing-default` |
<!-- tokens:end -->

## Related

- Stories: `Components/Navigation/Tab` in Storybook.
- Components: [Tabs](../Tabs), [TabDynamic](../TabDynamic), [Badge](../Badge), [Tooltip](../Tooltip).
