# Tooltip

Shows a short text label when users hover or focus an element. Built on the Base UI `Tooltip`.

## Purpose

A tooltip labels the element it wraps, for example an icon-only button. It opens on hover and keyboard focus, in two sizes (`size`), on the `side` of the trigger you choose.

## When to use

- Use it as a visual label, for example for an icon-only [Button](../Button).
- It does not open on touch devices, so never put essential information only in a tooltip.

## Usage

```tsx
import { Tooltip, Button } from '@hcl-software/enchanted-react-components';

<Tooltip title="Add item">
  <Button iconButton icon={<AddIcon />} aria-label="Add item" />
</Tooltip>
```

## Props

Generated from `Tooltip.tsx` by `npm run readme:components`. Edit the TSDoc there, not this table.

<!-- props:start -->
`TooltipProps` `extends Omit<ComponentProps<typeof BaseTooltip.Root>, 'children' \| 'handle'>`. Props of the base type pass through.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `ReactNode` |  | The short text of the tooltip. Figma `title`. |
| `size?` | `TooltipSizeType` | `TooltipSize.Medium` | Size of the tooltip. |
| `side?` | `ComponentProps<typeof BaseTooltip.Positioner>['side']` | `'top'` | The side of the trigger the tooltip opens on. Not a Figma property: Figma places the tooltip beside a vertical Tab, so that tab uses `right`. Passed to the Base UI positioner, which flips it when there is no room. |
| `children` | `ReactElement` |  | The element the tooltip describes, such as a button. It is rendered as the Base UI `Tooltip.Trigger`, so the tooltip opens on hover and keyboard focus. |
| `className?` | `string` |  | Class name for the tooltip popup. |
| `style?` | `CSSProperties` |  | Inline style for the tooltip popup; use it to override tokens for one instance. |
<!-- props:end -->

The fixed value set is the exported constant `TooltipSize`.

## Behavior and accessibility

- The trigger still needs an `aria-label` with the same text as the tooltip.
- The child is rendered as the Base UI `Tooltip.Trigger`, so the tooltip opens on hover and keyboard focus.
- It does not open on touch devices.
- `side` is passed to the Base UI positioner, which flips it when there is no room. Figma places the tooltip beside a vertical [Tab](../Tab), so that tab uses `right`.
- It renders into the `ThemeProvider` boundary so it keeps its tokens and styles.
- Props of the Base UI `Tooltip.Root` (`open`, `defaultOpen`, `onOpenChange`, `disabled`, ...) pass through, except `handle`.

## Design tokens

Generated from the compiled `Tooltip.shadow.scss`.

<!-- tokens:start -->
| Group | Tokens |
| --- | --- |
| color | `--color-background-primary-inverse`, `--color-text-primary-inverse-persist` |
| corner | `--corner-radius-md`, `--corner-radius-sm` |
| font | `--font-family` |
| padding | `--padding-sm`, `--padding-xs`, `--padding-xxs` |
| type | `--type-body-sm-font-size`, `--type-body-sm-font-weight`, `--type-body-sm-line-height`, `--type-letter-spacing-default` |
| z | `--z-index-tooltip` |
<!-- tokens:end -->

## Related

- Stories: `Components/Data display/Tooltip` in Storybook.
- Figma: [Tooltip](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=1482-50173).
- Components: [Button](../Button), [Tab](../Tab).
