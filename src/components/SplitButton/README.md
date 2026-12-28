# SplitButton

Pairs a primary action with a menu of related actions. There is no Base UI split button: it composes the library [Button](../Button) and [Menu](../Menu).

## Purpose

A split button has a main action and an icon-only trigger that opens a menu of related actions, such as Save with Save as draft in the menu. It comes in two variants (`contained`, `outlined`), three colors and two sizes. It renders a `div` with `role="group"`.

## When to use

- Use it when one action is clearly the most common and the others are close alternatives.
- For unrelated actions, use a group of [Button](../Button)s.
- For a button that only opens a menu, use a [Menu](../Menu) with a [Button](../Button) trigger.

## Usage

```tsx
import { MenuItem, SplitButton } from '@hcl-software/enchanted-react-components';

<SplitButton
  onClick={save}
  triggerLabel="More save options"
  menuItems={<MenuItem onClick={saveDraft}>Save as draft</MenuItem>}
>
  Save
</SplitButton>
```

## Props

Generated from `SplitButton.tsx` by `npm run readme:components`. Edit the TSDoc there, not this table.

<!-- props:start -->
`SplitButtonProps` `extends Omit<ComponentProps<'div'>, 'children' \| 'color' \| 'onClick'>`. Props of the base type pass through.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant?` | `SplitButtonVariantType` | `SplitButtonVariant.Contained` | How strongly the button stands out: `contained` (filled, with a divider between the segments) or `outlined` (border only). |
| `color?` | `SplitButtonColorType` | `SplitButtonColor.Brand` | Color of both segments: `brand` for normal actions, `neutral` for quiet ones, `error` for destructive ones. |
| `size?` | `SplitButtonSizeType` | `SplitButtonSize.Medium` | Height of the button: `medium` (36px) or `small` (24px). |
| `inverse?` | `boolean` | `false` | Uses light colors so the button stays readable on a dark or colored background. |
| `disabled?` | `boolean` | `false` | Disables both segments. To disable only the main action, for example while it is loading, pass `buttonProps={{ disabled: true, focusableWhenDisabled: true }}` instead and keep the menu usable. |
| `children?` | `ReactNode` |  | Label of the main action. Figma: the `label` of the nested `button` instance. |
| `onClick?` | `ButtonProps['onClick']` |  | Called when the main action is clicked. |
| `startIcon?` | `ReactNode` |  | Icon shown before the label of the main action. Figma: `startIcon` of the nested `button`. |
| `endIcon?` | `ReactNode` |  | Icon shown after the label of the main action. Figma: `endIcon` of the nested `button`. |
| `buttonProps?` | `SplitButtonButtonProps` |  | Other props of the main action's `Button`, such as `type`, `disabled` or `focusableWhenDisabled`. |
| `triggerLabel?` | `string` | `'More options'` | Accessible name of the menu trigger, which shows only an icon. Name the related actions, for example "More save options". |
| `triggerIcon?` | `ReactNode` | `<CaretDownIcon /> while closed, <CaretUpIcon /> while open` | Icon of the menu trigger. Figma: `startIcon` of the nested `trigger`. A custom icon is shown whether the menu is open or closed. |
| `menuItems?` | `ReactNode` |  | The related actions: `MenuItem`s and separators. Do not repeat the main action. |
| `menuProps?` | `SplitButtonMenuProps` |  | Other props of the `Menu`, such as `open`, `defaultOpen`, `onOpenChange`, `size` or `align`. |
<!-- props:end -->

The fixed value sets are the exported constants `SplitButtonVariant`, `SplitButtonColor` and `SplitButtonSize`.

## Behavior and accessibility

- The root has `role="group"`. Give it an `aria-label` when the label of the main action does not name the group.
- The trigger shows only an icon, so `triggerLabel` is its accessible name (default `More options`). Name the related actions, for example "More save options".
- `disabled` disables both segments. To disable only the main action, pass `buttonProps={{ disabled: true, focusableWhenDisabled: true }}` and the menu stays usable.
- `menuItems` holds the related actions. Do not repeat the main action in it.
- The trigger reports its state with `aria-expanded`, not `aria-pressed`, and keeps its active look while the menu is open.
- The default trigger icon is a caret that points down while closed and up while open. A custom `triggerIcon` does not change.
- `buttonProps` and `menuProps` pass other props to the main `Button` and the `Menu`. The `Button` look props are set by the split button.
- Hover, focus and active looks are applied automatically and have no prop.

## Design tokens

Generated from the compiled `SplitButton.shadow.scss`.

<!-- tokens:start -->
| Group | Tokens |
| --- | --- |
| color | `--color-actions-background-hover`, `--color-actions-background-hover-inverse`, `--color-border-disabled`, `--color-border-disabled-inverse`, `--color-brand-hover`, `--color-brand-hover-inverse`, `--color-error-hover`, `--color-error-hover-inverse` |
| stroke | `--stroke-default` |
<!-- tokens:end -->

## Related

- Stories: `Components/Inputs/SplitButton` in Storybook.
- Figma: [SplitButton](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=31099-17849).
- Components: [Button](../Button), [Menu](../Menu).
