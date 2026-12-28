# Popover

Shows contextual content next to the element that opened it, pointing at it with an arrow. Built on the Base UI `Popover`.

## Purpose

A popover shows a title, a description and further content next to its trigger. Users dismiss it with the close button, `Esc` or a click outside. It renders into the `ThemeProvider` boundary so it keeps its tokens and styles.

## When to use

- Use it when the content is too long for a [Tooltip](../Tooltip), for feature prompts in guided tours, or when a contextual anchor is needed that a [Dialog](../Dialog) cannot provide.
- Put actions in `children`: the popover has no separate footer.

## Usage

```tsx
import { Button, Popover } from '@hcl-software/enchanted-react-components';

<Popover
  trigger={<Button>Show tip</Button>}
  title="Tip"
  description="Drag a column header to reorder."
/>
```

## Props

Generated from `Popover.tsx` by `npm run readme:components`. Edit the TSDoc there, not this table.

<!-- props:start -->
`PopoverProps` `extends Omit<ComponentProps<typeof BasePopover.Root>, 'children'>`. Props of the base type pass through.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `trigger?` | `ReactElement` |  | Element the popover opens from and points at. Pass a single element such as a `Button`; it becomes the Base UI `Popover.Trigger`. Omit it to control the popover with `open` and `anchor` yourself. |
| `side?` | `PopoverSideType` | `PopoverSide.Bottom` | Side of the trigger the popover opens on. Base UI flips it when there is not enough room. |
| `align?` | `PopoverAlignType` | `PopoverAlign.Center` | Alignment along `side`. |
| `inverse?` | `boolean` | `false` | Uses the dark surface with light text, for light backgrounds that need more emphasis. Figma `inverse`. |
| `showArrow?` | `boolean` | `true` | Shows the arrow that points at the trigger. Figma `showArrow`. |
| `showClose?` | `boolean` | `true` | Shows the close button in the top corner. It sets no accessible name by itself, see `closeLabel`. Figma `showClose`. |
| `title?` | `string` |  | Title text, rendered as the accessible name of the popover. Figma `title`. |
| `description?` | `string` |  | Description text below the title, the accessible description. Figma `description`. |
| `children?` | `ReactNode` |  | Further content below the description, for example a step count and action buttons. Actions belong here; the popover has no separate footer. Figma `content`. |
| `sideOffset?` | `number` | `8` | Distance in pixels between the trigger and the popover, which leaves room for the arrow. |
| `closeLabel?` | `string` | `'Close'` | Accessible name of the close button. Not a Figma property; it exists so the label can be translated. |
| `className?` | `string` |  | Class name for the popover popup. |
| `popupProps?` | `Omit<ComponentProps<typeof BasePopover.Popup>, 'children' \| 'className'>` |  | Extra props for the popup element, for example `role: 'dialog'`. The component's own `className` takes precedence. |
<!-- props:end -->

The fixed value sets are the exported constants `PopoverSide` and `PopoverAlign`.

## Behavior and accessibility

- `trigger` becomes the Base UI `Popover.Trigger`. Omit it to control the popover with `open` and `anchor` yourself.
- `title` is the accessible name of the popover and `description` is its accessible description.
- Base UI flips `side` when there is not enough room.
- The close button sets no accessible name by itself: `closeLabel` (default `Close`) names it so it can be translated.
- Open state props (`open`, `defaultOpen`, `onOpenChange`, `modal`, `openOnHover` and others) pass through to the Base UI `Popover.Root`.
- Use `popupProps` for extra props on the popup, for example `role: 'dialog'`.

## Design tokens

Generated from the compiled `Popover.shadow.scss`.

<!-- tokens:start -->
| Group | Tokens |
| --- | --- |
| body | `--body-md-font-size`, `--body-md-font-weight-strong`, `--body-md-line-height`, `--body-sm-font-size`, `--body-sm-font-weight`, `--body-sm-line-height` |
| color | `--color-background-primary`, `--color-background-primary-inverse`, `--color-text-primary`, `--color-text-primary-inverse-persist` |
| corner | `--corner-radius-lg` |
| font | `--font-family` |
| gap | `--gap-none`, `--gap-sm` |
| letter | `--letter-spacing-default` |
| padding | `--padding-md`, `--padding-none`, `--padding-xl`, `--padding-xxxxs` |
| shadow | `--shadow-4` |
| z | `--z-index-popup` |
<!-- tokens:end -->

## Related

- Stories: `Components/Feedback/Popover` in Storybook.
- Figma: [Popover](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=8909-103485).
- Components: [Tooltip](../Tooltip), [Dialog](../Dialog), [Button](../Button).
