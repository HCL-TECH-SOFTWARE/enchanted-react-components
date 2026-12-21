# Chip

A compact input, attribute or action, such as a selected filter or a removable value. Base UI has no standalone chip, so the root is a `div`; the label becomes a Base UI `Toggle` when the chip is a toggle.

## Purpose

A chip shows a short label, with an optional avatar before it and actions after it: a like button with a count, and a close button. It comes in two looks (`variant`), and the label can act as a toggle for a filter chip.

## When to use

- Use it for a selected filter or a removable value.
- For a plain label that is never interactive, use [Tag](../Tag).

## Usage

```tsx
import { Chip } from '@hcl-software/enchanted-react-components';

<Chip label="Design" onClose={() => remove('design')} />

// Filter chip
<Chip label="Open" pressed={filters.open} onPressedChange={(open) => setFilter('open', open)} showClose={false} />
```

## Props

Generated from `Chip.tsx` by `npm run readme:components`. Edit the TSDoc there, not this table.

<!-- props:start -->
`ChipProps` `extends Omit<ComponentProps<'div'>, 'children' \| 'className'>`. Props of the base type pass through.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `className?` | `string` |  | Extra class name for the root element. |
| `part?` | `string` | `'root'` | Name of the shadow part on the root element. Components that contain a Chip, such as Combobox, set their own name, so `::part(root)` on the field does not also restyle its chips. |
| `label?` | `string` |  | Text of the chip. Figma `label`. |
| `variant?` | `ChipVariantType` | `ChipVariant.Filled` | Look of the chip: `filled` or `outlined`. Figma `variant`. |
| `inverse?` | `boolean` | `false` | Uses light colors so the chip stays readable on a dark or colored background. Figma `inverse`. |
| `disabled?` | `boolean` | `false` | Makes the chip unavailable: it cannot be toggled, removed, or liked. Figma `disabled`. |
| `pressed?` | `boolean` |  | Shows the chip as selected, for a filter chip. Setting it (or `defaultPressed` or `onPressedChange`) turns the label into a toggle button that sets `aria-pressed`. Leave all three out for a chip that is only a label. Figma `pressed`. |
| `defaultPressed?` | `boolean` |  | Initial selected state when the chip is uncontrolled. Use `pressed` to control it instead. |
| `onPressedChange?` | `(pressed: boolean) => void` |  | Called with the new selected state when the user toggles the label. |
| `showAvatar?` | `boolean` | `false` | Shows the `avatar` before the label. Figma `showAvatar`. |
| `avatar?` | `ReactNode` |  | Avatar rendered before the label while `showAvatar` is `true`, 16px in size. When omitted, a grey placeholder circle with the initials "AA" is shown, as in Figma; pass your own avatar for real use. Pass an `Avatar` with `size={AvatarSize.Size16}` and `border={false}` so letters and icons get the same background as the placeholder. Figma `avatar` (instance swap). |
| `showActions?` | `boolean` | `true` | Shows the actions group after the label (the like action and the close button). Figma `showActions`. |
| `showClose?` | `boolean` | `true` | Shows the close button inside the actions. Figma `showClose`. |
| `onClose?` | `() => void` |  | Called when the close button is clicked. Remove the chip from your own state here. |
| `closeLabel?` | `string` |  | Accessible name of the close button. Defaults to `Remove <label>`. |
| `showToggleButton?` | `boolean` | `false` | Shows the like action inside the actions: a `ToggleButton` and a count button. Figma `showToggleButton`. |
| `liked?` | `boolean` |  | Whether the chip is liked, when controlled. Use `defaultLiked` for an uncontrolled chip. |
| `defaultLiked?` | `boolean` |  | Initial liked state when uncontrolled. |
| `onLikedChange?` | `(liked: boolean) => void` |  | Called with the new liked state when the user toggles the like button. |
| `likeCount?` | `number` | `0` | Number shown on the count button next to the like button. |
| `onLikeCountClick?` | `() => void` |  | Called when the count button is clicked, for example to open the list of people who liked the chip. |
| `likeLabel?` | `string` | `'Like'` | Accessible name of the like button. |
| `likeCountLabel?` | `string` |  | Accessible name of the count button. Defaults to `<likeCount> likes, show who liked this`. |
<!-- props:end -->

The fixed value set is the exported constant `ChipVariant`.

## Behavior and accessibility

- Setting `pressed`, `defaultPressed` or `onPressedChange` turns the label into a toggle button that sets `aria-pressed`. Leave all three out for a chip that is only a label.
- The root is not the toggle, because a button cannot nest inside another button.
- The chip does not remove itself: remove it from your state in `onClose`.
- The close button is named `Remove <label>` by default; set `closeLabel` to change it. The like button is named `Like` and the count button `<likeCount> likes, show who liked this`.
- `disabled` stops the chip from being toggled, removed or liked.
- Without `avatar`, `showAvatar` shows a grey placeholder circle with the initials "AA", hidden from assistive technology. Pass your own avatar for real use.
- Hover, focus and active looks have no prop.

## Design tokens

Generated from the compiled `Chip.shadow.scss`.

<!-- tokens:start -->
| Group | Tokens |
| --- | --- |
| color | `--color-actions-active-opacity`, `--color-actions-active-opacity-inverse`, `--color-actions-background`, `--color-actions-background-active`, `--color-actions-background-active-inverse`, `--color-actions-background-hover`, `--color-actions-background-hover-inverse`, `--color-actions-background-inverse`, `--color-actions-disabled-background`, `--color-actions-disabled-background-inverse`, `--color-actions-focus`, `--color-actions-focus-inverse`, `--color-actions-hover-opacity`, `--color-actions-hover-opacity-inverse`, `--color-actions-selected`, `--color-actions-selected-active`, `--color-actions-selected-active-inverse`, `--color-actions-selected-hover`, `--color-actions-selected-hover-inverse`, `--color-actions-selected-inverse`, `--color-actions-selected-opacity`, `--color-actions-selected-opacity-active`, `--color-actions-selected-opacity-active-inverse`, `--color-actions-selected-opacity-hover`, `--color-actions-selected-opacity-hover-inverse`, `--color-actions-selected-opacity-inverse`, `--color-border-inverse-primary`, `--color-border-inverse-primary-hover`, `--color-border-primary`, `--color-border-primary-active`, `--color-border-primary-hover`, `--color-border-secondary`, `--color-text-disabled`, `--color-text-disabled-inverse`, `--color-text-primary`, `--color-text-primary-inverse-persist` |
| corner | `--corner-radius-circular` |
| gap | `--gap-none`, `--gap-sm`, `--gap-xxs` |
| padding | `--padding-xxs` |
| size | `--size-icon-sm` |
| stroke | `--stroke-default`, `--stroke-focus` |
| type | `--type-body-sm-font-size`, `--type-body-sm-font-weight`, `--type-body-sm-line-height`, `--type-font-family`, `--type-letter-spacing-default` |
<!-- tokens:end -->

## Related

- Stories: `Components/Data display/Chip` in Storybook.
- Figma: [Chip](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=1443-48830).
- Components: [Tag](../Tag), [Avatar](../Avatar), [Button](../Button), [ToggleButton](../ToggleButton).
