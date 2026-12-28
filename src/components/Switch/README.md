# Switch

Toggles a single setting on or off, taking effect immediately. Built on the Base UI `Switch` and `Field`.

## Purpose

A switch turns one setting on or off. It can show a label and helper text next to the control, and has an `inverse` form for dark surfaces.

## When to use

- Use it for a setting that takes effect immediately.
- When the choice is part of a form that is confirmed separately, use [Checkbox](../Checkbox).

## Usage

```tsx
import { Switch } from '@hcl-software/enchanted-react-components';

<Switch label="Notifications" helperText="Sent by email" defaultChecked />
```

## Props

Generated from `Switch.tsx` by `npm run readme:components`. Edit the TSDoc there, not this table.

<!-- props:start -->
`SwitchProps` `extends Omit<ComponentProps<typeof BaseSwitch.Root>, 'children' \| 'className' \| 'style'>`. Props of the base type pass through.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label?` | `string` |  | Text shown next to the switch. Figma `label`; the Figma `showLabel` toggle is the presence of this prop. Without it the switch has no accessible name, so pass `aria-label` or `aria-labelledby` instead. |
| `helperText?` | `string` |  | Supporting text shown below the label and linked to the switch as its description. Figma `helperText`; the Figma `showHelperText` toggle is the presence of this prop. |
| `inverse?` | `boolean` | `false` | Renders the switch for dark surfaces. Use it on a background that stays dark in every theme; the label colors do not follow the theme mode. Figma `inverse`. |
| `className?` | `string` |  | Class name for the outermost element (the `part="root"` element). |
| `style?` | `CSSProperties` |  | Inline style for the outermost element; use it to override tokens for one instance. |
<!-- props:end -->

## Behavior and accessibility

- Props of the Base UI `Switch.Root` (`checked`, `defaultChecked`, `disabled`, `onCheckedChange`, `name`, ...) pass through to the switch.
- Without `label`, the switch has no accessible name: pass `aria-label` or `aria-labelledby`.
- `helperText` is linked to the switch as its description.
- The Figma `showLabel` and `showHelperText` toggles are the presence of `label` and `helperText`.
- `inverse` is for a background that stays dark in every theme. The label colors do not follow the theme mode.
- Hover, focus and pressed looks are CSS and have no prop.

## Design tokens

Generated from the compiled `Switch.shadow.scss`.

<!-- tokens:start -->
| Group | Tokens |
| --- | --- |
| color | `--color-actions-active-opacity`, `--color-actions-active-opacity-inverse`, `--color-actions-default`, `--color-actions-default-inverse`, `--color-actions-disabled`, `--color-actions-disabled-inverse`, `--color-actions-focus`, `--color-actions-focus-inverse`, `--color-actions-hover-opacity`, `--color-actions-hover-opacity-inverse`, `--color-actions-selected`, `--color-actions-selected-active`, `--color-actions-selected-active-inverse`, `--color-actions-selected-hover`, `--color-actions-selected-hover-inverse`, `--color-actions-selected-inverse`, `--color-background-canvas-inverse`, `--color-background-primary`, `--color-text-disabled`, `--color-text-disabled-inverse`, `--color-text-primary`, `--color-text-primary-inverse-persist`, `--color-text-secondary`, `--color-text-secondary-inverse-persist` |
| corner | `--corner-radius-circular` |
| font | `--font-family` |
| gap | `--gap-none`, `--gap-xxs` |
| padding | `--padding-lg`, `--padding-none`, `--padding-xxs`, `--padding-xxxs`, `--padding-xxxxs` |
| stroke | `--stroke-focus` |
| type | `--type-body-md-font-size`, `--type-body-md-font-weight`, `--type-body-md-line-height`, `--type-caption-font-size`, `--type-caption-font-weight`, `--type-caption-line-height`, `--type-letter-spacing-default` |
<!-- tokens:end -->

## Related

- Stories: `Components/Inputs/Switch` in Storybook.
- Figma: [Switch](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=1339-468095).
- Components: [Checkbox](../Checkbox).
