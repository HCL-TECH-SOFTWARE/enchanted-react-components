# TabDynamic

A browser-like tab that users can open and close, such as an open document. Built on the Base UI `Tabs.Tab`, rendered as a `div` so the close button is valid HTML inside it.

## Purpose

A tab has an optional start icon, a label, a close button and an optional divider. Assemble tabs in a [TabsDynamic](../TabsDynamic) strip. The selected tab is the one whose `value` matches the `value` of the strip.

## When to use

- Use it for documents or views that users open and close.
- For a fixed set of views, use [Tab](../Tab).

## Usage

```tsx
import { TabsDynamic, TabDynamic } from '@hcl-software/enchanted-react-components';

<TabsDynamic defaultValue="a">
  <TabDynamic value="a" onClose={() => closeTab('a')}>Dashboard</TabDynamic>
</TabsDynamic>
```

## Props

Generated from `TabDynamic.tsx` by `npm run readme:components`. Edit the TSDoc there, not this table.

<!-- props:start -->
`TabDynamicProps` `extends Omit<ComponentProps<typeof BaseTabs.Tab>, 'render' \| 'nativeButton'>`. Props of the base type pass through.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `startIcon?` | `ReactNode` |  | Icon shown before the label. Omit it to show none. Figma `startIcon` with `showStartIcon`. |
| `children?` | `ReactNode` |  | Label of the tab. Figma `label` with `showLabel`. A tab with no label needs an `aria-label`. |
| `width?` | `TabDynamicWidthType` | `TabDynamicWidth.ContentBased` | How wide the tab is: `contentBased` fits the label (80px to 200px, a longer label fades out), `consistentWidth` is a fixed 160px. |
| `surface?` | `TabDynamicSurfaceType` | `TabDynamicSurface.Canvas` | The background the tab sits on. Use the same surface for every tab in a strip. Inside a TabsDynamic it defaults to the strip's `surface`. |
| `showClose?` | `boolean` | `true` | Shows the close button, which appears at the end of the tab on hover, and lets keyboard users close the focused tab with Delete or Backspace. Set it to `false` for a tab that cannot be closed. Figma `showClose`. The tab does not remove itself: do that in `onClose`. |
| `showDivider?` | `boolean` | `false` | Draws a 1px line at the end of the tab. It is hidden next to the selected tab, next to a hovered tab, and on the last tab of a TabsDynamic. Figma `showDivider`. |
| `onClose?` | `() => void` |  | Called when the user clicks the close button or presses Delete or Backspace on the focused tab. |
| `closeLabel?` | `string` |  | Accessible name of the close button. By default `Close` followed by the label, when the label is a string. |
<!-- props:end -->

The fixed value sets are the exported constants `TabDynamicWidth` and `TabDynamicSurface`.

## Behavior and accessibility

- The tab does not remove itself: close it in `onClose`.
- The tab is a single tab stop. The close button is skipped by the keyboard: press Delete or Backspace on the focused tab to close it. This works only while `showClose` is `true` and the tab is not disabled.
- The close button appears on hover, so touch users have no way to close a tab until `onClose` is also offered elsewhere. Clicking it does not select the tab.
- The close button is named `Close <label>` when the label is a string, otherwise `Close`. Set `closeLabel` to change it.
- A tab with no label needs an `aria-label`.
- Inside a `TabsDynamic`, `surface` defaults to the strip's `surface`. Use the same surface for every tab in a strip.
- `selected` and `state` are not props: selection comes from the strip's `value`, and hover, focus and active looks are CSS.

## Design tokens

Generated from the compiled `TabDynamic.shadow.scss`.

<!-- tokens:start -->
| Group | Tokens |
| --- | --- |
| color | `--color-actions-active`, `--color-actions-active-opacity`, `--color-actions-default`, `--color-actions-focus`, `--color-actions-hover`, `--color-actions-hover-opacity`, `--color-actions-selected`, `--color-actions-selected-active`, `--color-actions-selected-hover`, `--color-actions-selected-opacity`, `--color-actions-selected-opacity-active`, `--color-actions-selected-opacity-hover`, `--color-background-primary`, `--color-border-secondary`, `--color-text-disabled` |
| corner | `--corner-radius-md` |
| font | `--font-family` |
| gap | `--gap-sm` |
| padding | `--padding-lg`, `--padding-none`, `--padding-sm`, `--padding-xs`, `--padding-xxxs` |
| size | `--size-control-md`, `--size-icon-md` |
| stroke | `--stroke-default`, `--stroke-focus` |
| type | `--type-label-md-font-size`, `--type-label-md-font-weight`, `--type-label-md-line-height`, `--type-letter-spacing-default` |
<!-- tokens:end -->

## Related

- Stories: `Components/Navigation/TabDynamic` in Storybook.
- Components: [TabsDynamic](../TabsDynamic), [Tab](../Tab).
