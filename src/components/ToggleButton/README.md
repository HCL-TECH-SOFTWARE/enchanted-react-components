# ToggleButton

Turns one option on or off, such as marking a favorite or setting text to bold. Built on the Base UI `Toggle`.

## Purpose

A toggle button has an on and an off state. It comes in two looks (`variant`), three sizes, an optional icon that can change while pressed, and an inverse form for dark backgrounds.

## When to use

- Use it for one option that is on or off. For a setting that takes effect immediately, use [Switch](../Switch). For a one-off action, use [Button](../Button).
- Use the `outlined` variant in toolbars and inside a [ToggleButtonGroup](../ToggleButtonGroup). Use `text` for favorites, likes and other icon toggles.

## Usage

```tsx
import { ToggleButton } from '@hcl-software/enchanted-react-components';

<ToggleButton icon={<StarIcon />} pressedIcon={<StarFilledIcon />} aria-label="Favorite" />
```

## Props

Generated from `ToggleButton.tsx` by `npm run readme:components`. Edit the TSDoc there, not this table.

<!-- props:start -->
`ToggleButtonProps` `extends ComponentProps<typeof BaseToggle>`. Props of the base type pass through.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant?` | `ToggleButtonVariantType` | `ToggleButtonVariant.Outlined` | `outlined` draws a border, `text` has none. |
| `size?` | `ToggleButtonSizeType` | `ToggleButtonSize.Medium` | Height of the button: `medium` (36px), `small` (24px) or `extraSmall` (16px, for a label inside another component). Inside a `ToggleButtonGroup` the group's size is used instead. |
| `disablePadding?` | `boolean` | `false` | Compact version with less padding: 24px for `medium` and 16px for `small`. Only the `outlined` variant has it. Inside a `ToggleButtonGroup` the group's value is used instead. |
| `inverse?` | `boolean` | `false` | Uses light colors so the button stays readable on a dark or colored background. Inside a `ToggleButtonGroup` the group's value is used instead. |
| `icon?` | `ReactNode` |  | Icon shown before the label. A button with an icon and no label needs an `aria-label`. |
| `pressedIcon?` | `ReactNode` |  | Icon shown instead of `icon` while the button is pressed, such as a filled star. Omit it to keep `icon` in both states. |
| `children?` | `ReactNode` |  | Label of the button. Keep it the same in both states: `aria-pressed` announces on and off. Keep an icon or a label visible. |
<!-- props:end -->

The fixed value sets are the exported constants `ToggleButtonVariant` and `ToggleButtonSize`.

## Behavior and accessibility

- All other props go to the Base UI `Toggle`, so `pressed`, `defaultPressed`, `onPressedChange`, `disabled`, `value` and `aria-*` work as there. It sets `aria-pressed` and `data-pressed`.
- A button with an icon and no label needs an `aria-label`.
- Keep the label the same in both states: `aria-pressed` announces on and off.
- Inside a [ToggleButtonGroup](../ToggleButtonGroup), the group's `size`, `disablePadding` and `inverse` are used instead of the button's own, and the look is `outlined`.
- `disablePadding` applies only to the `outlined` variant.
- The `extraSmall` size is 16px high, for a label inside another component. Keep a 24×24px target or 24px clearance to other targets (WCAG 2.5.8).
- Hover, focus and active looks are applied automatically and have no prop.

## Design tokens

Generated from the compiled `ToggleButton.shadow.scss`.

<!-- tokens:start -->
| Group | Tokens |
| --- | --- |
| color | `--color-actions-active-opacity`, `--color-actions-active-opacity-inverse`, `--color-actions-default`, `--color-actions-disabled-background`, `--color-actions-disabled-background-inverse`, `--color-actions-focus`, `--color-actions-focus-inverse`, `--color-actions-hover-opacity`, `--color-actions-hover-opacity-inverse`, `--color-actions-selected`, `--color-actions-selected-active`, `--color-actions-selected-active-inverse`, `--color-actions-selected-hover`, `--color-actions-selected-hover-inverse`, `--color-actions-selected-inverse`, `--color-actions-selected-opacity`, `--color-actions-selected-opacity-active`, `--color-actions-selected-opacity-active-inverse`, `--color-actions-selected-opacity-hover`, `--color-actions-selected-opacity-hover-inverse`, `--color-actions-selected-opacity-inverse`, `--color-border-disabled`, `--color-border-disabled-inverse`, `--color-border-inverse-primary`, `--color-border-secondary`, `--color-text-disabled`, `--color-text-disabled-inverse`, `--color-text-primary-inverse-persist` |
| corner | `--corner-radius-md`, `--corner-radius-md-focus`, `--corner-radius-sm`, `--corner-radius-sm-focus` |
| gap | `--gap-none` |
| padding | `--padding-none`, `--padding-sm`, `--padding-xs`, `--padding-xxs`, `--padding-xxxs` |
| size | `--size-control-md`, `--size-control-sm`, `--size-control-xs`, `--size-icon-md`, `--size-icon-sm` |
| stroke | `--stroke-default`, `--stroke-focus` |
| type | `--type-font-family`, `--type-label-md-font-size`, `--type-label-md-font-weight`, `--type-label-md-line-height`, `--type-label-sm-font-size`, `--type-label-sm-line-height`, `--type-letter-spacing-default` |
<!-- tokens:end -->

## Related

- Stories: `Components/Inputs/ToggleButton` in Storybook.
- Figma: [ToggleButton](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=6009-64267).
- Components: [ToggleButtonGroup](../ToggleButtonGroup), [Button](../Button), [Switch](../Switch).
