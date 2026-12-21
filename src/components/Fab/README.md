# Fab

The main action of a screen, drawn as a raised button. Built on the Base UI `Button`.

## Purpose

A floating action button gives the most important action of a screen a strong look. It comes in three looks (`variant`) and two forms: an icon-only 40×40px square, or an extended button that shows a `label` next to the icon.

## When to use

- Use at most one per screen, and only when it is the most suitable way to present the main action.
- For ordinary actions, use [Button](../Button).
- It does not fix itself to a corner: its position on the screen is up to you.

## Usage

```tsx
import { Fab } from '@hcl-software/enchanted-react-components';

<Fab icon={<AddIcon />} aria-label="Add item" onClick={addItem} />

<Fab extended label="Compose" icon={<EditIcon />} />
```

## Props

Generated from `Fab.tsx` by `npm run readme:components`. Edit the TSDoc there, not this table.

<!-- props:start -->
`FabProps` `extends Omit<ComponentProps<typeof BaseButton>, 'children'>`. Props of the base type pass through.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant?` | `FabVariantType` | `FabVariant.Contained` | Look of the button: `contained`, `outlined` or `ai`. Figma `variant`. |
| `extended?` | `boolean` | `false` | Shows the `label` next to the icon, which makes the button wider. Without it the button is a 40×40px square and needs an `aria-label`. Figma `extended`. |
| `label?` | `string` |  | Text next to the icon. Shown only when `extended` is `true`. Figma `label`. |
| `icon?` | `ReactNode` | `<AiSparkleIcon />` | Icon of the button. Figma `icon`, an instance swap whose default in Figma is the AI sparkle, which is also the default here. Pass the icon that matches the action. |
<!-- props:end -->

The fixed value set is the exported constant `FabVariant`.

## Behavior and accessibility

- All other props go to the Base UI `Button`, so `onClick`, `type`, `disabled` and `aria-*` work as on a native button.
- Without `extended` the button is an icon-only square and needs an `aria-label`.
- `label` is shown only when `extended` is `true`.
- `icon` defaults to the AI sparkle icon, as in Figma. Pass the icon that matches the action.
- Hover, focus and active looks have no prop.
- The Figma `showBadge` property is not implemented.

## Design tokens

Generated from the compiled `Fab.shadow.scss`.

<!-- tokens:start -->
| Group | Tokens |
| --- | --- |
| color | `--color-actions-active-opacity`, `--color-actions-disabled`, `--color-actions-disabled-background`, `--color-actions-focus`, `--color-actions-hover-opacity`, `--color-ai-background`, `--color-ai-background-active`, `--color-ai-background-hover`, `--color-background-primary`, `--color-brand-active`, `--color-brand-default`, `--color-brand-hover`, `--color-text-primary-inverse` |
| corner | `--corner-radius-lg`, `--corner-radius-lg-focus` |
| gap | `--gap-sm` |
| padding | `--padding-none`, `--padding-sm`, `--padding-xxs` |
| shadow | `--shadow-16` |
| size | `--size-icon-lg` |
| stroke | `--stroke-focus`, `--stroke-strong` |
| type | `--type-font-family`, `--type-label-sm-font-size`, `--type-label-sm-font-weight`, `--type-label-sm-line-height`, `--type-letter-spacing-default` |
| z | `--z-index-docked` |
<!-- tokens:end -->

## Related

- Stories: `Components/Inputs/Fab` in Storybook.
- Figma: [Fab](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=19860-177710).
- Components: [Button](../Button).
