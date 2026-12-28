# Button

Triggers an action when clicked. Built on the Base UI `Button`.

## Purpose

A button runs an action on the current page, such as saving a form or opening a dialog. It comes in three emphasis levels (`variant`), three colors, three sizes, a toggle mode (`pressed`), and an icon-only form (`iconButton`).

## When to use

- Use it for actions on the current page. It does not render a link: for navigation use [Link](../Link).
- Use `brand` for normal actions, `neutral` for quiet ones and `error` for destructive ones.
- For one main action with close alternatives in a menu, use [SplitButton](../SplitButton). For an option that turns on or off, use [ToggleButton](../ToggleButton).

## Usage

```tsx
import { Button, ButtonVariant } from '@hcl-software/enchanted-react-components';

<Button variant={ButtonVariant.Outlined} onClick={save}>Save</Button>

// Icon-only: requires `aria-label`
<Button iconButton icon={<AddIcon />} aria-label="Add item" />
```

## Props

Generated from `Button.tsx` by `npm run readme:components`. Edit the TSDoc there, not this table.

<!-- props:start -->
`ButtonProps` `extends ComponentProps<typeof BaseButton>`. Props of the base type pass through.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant?` | `ButtonVariantType` | `ButtonVariant.Contained` | How strongly the button stands out: `contained` (filled), `outlined` (border only) or `text` (no fill or border). |
| `color?` | `ButtonColorType` | `ButtonColor.Brand` | Color of the button: `brand` for normal actions, `neutral` for quiet ones, `error` for destructive ones. |
| `size?` | `ButtonSizeType` | `ButtonSize.Medium` | Height of the button: `medium` (36px), `small` (24px) or `extraSmall` (16px, text variant only). |
| `inverse?` | `boolean` | `false` | Uses light colors so the button stays readable on a dark or colored background. |
| `pressed?` | `boolean` |  | Makes the button a toggle: `true` shows it switched on and `false` switched off, and both set `aria-pressed`. Leave it out for a normal action button. |
| `startIcon?` | `ReactNode` |  | Icon shown before the label. Omit it to show none. When `iconButton` is `true`, this is ignored and `icon` is used instead. |
| `endIcon?` | `ReactNode` |  | Icon shown after the label. Omit it to show none. When `iconButton` is `true`, this is ignored and `icon` is used instead. |
| `children?` | `ReactNode` |  | Label of the button. A button with an icon and no label needs an `aria-label`. |
| `iconButton?` | `boolean` | `false` | Displays only an icon in a square button (36×36px by default) with no label. When `true`, the `icon` prop is required and `aria-label` must be provided for accessibility. The button will be square regardless of the `size` prop: `medium` = 36×36px, `small` = 24×24px, `extraSmall` = 16×16px. |
| `icon?` | `ReactNode` |  | Icon displayed in the center of the button when `iconButton` is `true`. Ignored when `iconButton` is `false` or not set. |
<!-- props:end -->

The fixed value sets are the exported constants `ButtonVariant`, `ButtonColor` and `ButtonSize`.

## Behavior and accessibility

- All other props go to the Base UI `Button`, so `onClick`, `type`, `disabled` and `aria-*` work as on a native button.
- Hover, focus and active looks are CSS and have no prop.
- `pressed` makes the button a toggle and sets `aria-pressed`. Leave it out for a normal button.
- A button with only an icon needs an `aria-label`.
- With `iconButton`, `startIcon`, `endIcon` and `children` are ignored and `icon` is shown.
- The `extraSmall` size is meant for the `text` variant only.

## Design tokens

Generated from the compiled `Button.shadow.scss`.

<!-- tokens:start -->
| Group | Tokens |
| --- | --- |
| color | `--color-actions-active`, `--color-actions-active-opacity`, `--color-actions-active-opacity-inverse`, `--color-actions-background`, `--color-actions-background-active`, `--color-actions-background-active-inverse`, `--color-actions-background-hover`, `--color-actions-background-hover-inverse`, `--color-actions-background-inverse`, `--color-actions-default`, `--color-actions-disabled-background`, `--color-actions-disabled-background-inverse`, `--color-actions-focus`, `--color-actions-focus-inverse`, `--color-actions-hover`, `--color-actions-hover-opacity`, `--color-actions-hover-opacity-inverse`, `--color-actions-selected`, `--color-actions-selected-active`, `--color-actions-selected-active-inverse`, `--color-actions-selected-hover`, `--color-actions-selected-hover-inverse`, `--color-actions-selected-inverse`, `--color-actions-selected-opacity`, `--color-actions-selected-opacity-active`, `--color-actions-selected-opacity-active-inverse`, `--color-actions-selected-opacity-hover`, `--color-actions-selected-opacity-hover-inverse`, `--color-actions-selected-opacity-inverse`, `--color-border-disabled`, `--color-border-disabled-inverse`, `--color-border-inverse-primary`, `--color-border-secondary`, `--color-brand-active`, `--color-brand-active-inverse`, `--color-brand-default`, `--color-brand-hover`, `--color-brand-hover-inverse`, `--color-brand-inverse`, `--color-error-active`, `--color-error-active-inverse`, `--color-error-default`, `--color-error-hover`, `--color-error-hover-inverse`, `--color-error-inverse`, `--color-text-disabled`, `--color-text-disabled-inverse`, `--color-text-primary-inverse`, `--color-text-primary-inverse-persist`, `--color-text-primary-persist` |
| corner | `--corner-radius-md`, `--corner-radius-md-focus`, `--corner-radius-sm`, `--corner-radius-sm-focus` |
| gap | `--gap-none` |
| padding | `--padding-none`, `--padding-sm`, `--padding-xs`, `--padding-xxs`, `--padding-xxxs` |
| size | `--size-control-md`, `--size-control-sm`, `--size-control-xs`, `--size-icon-md`, `--size-icon-sm` |
| stroke | `--stroke-default`, `--stroke-focus` |
| type | `--type-font-family`, `--type-label-md-font-size`, `--type-label-md-font-weight`, `--type-label-md-line-height`, `--type-label-sm-font-size`, `--type-label-sm-line-height`, `--type-letter-spacing-default` |
<!-- tokens:end -->

## Related

- Stories: `Components/Inputs/Button` in Storybook.
- Figma: [Button](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3--POC-?node-id=1338-465763).
- Components: [Link](../Link), [SplitButton](../SplitButton), [ToggleButton](../ToggleButton).
