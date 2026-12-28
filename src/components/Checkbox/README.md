# Checkbox

Lets a user toggle one option, or select several options from a set. Built on the Base UI `Checkbox`.

## Purpose

A checkbox toggles one option or selects several from a set. It can show a label, helper text and an error message next to the control, and supports a checked, unchecked and indeterminate state.

## When to use

- Use it to toggle an option or to pick several options from a set.
- When only one option may be selected, use [Radio](../Radio).
- For a single setting that takes effect immediately, use [Switch](../Switch).

## Usage

```tsx
import { Checkbox } from '@hcl-software/enchanted-react-components';

<Checkbox label="Accept terms" helperText="You can change this later" required />
```

## Props

Generated from `Checkbox.tsx` by `npm run readme:components`. Edit the TSDoc there, not this table.

<!-- props:start -->
`CheckboxProps` `extends Omit<ReactComponentProps<typeof BaseCheckbox.Root>, 'children' \| 'className' \| 'style'>`. Props of the base type pass through.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `className?` | `string` |  | Extra class name for the root element. Unlike the Base UI prop, it cannot be a function of the state. |
| `style?` | `CSSProperties` |  | Inline style for the root element; use it to override tokens for one instance. |
| `label?` | `string` |  | Text shown next to the control. When omitted, no label is rendered and the control needs an `aria-label`. Figma `label`. |
| `showLabel?` | `boolean` | `true` | Shows the `label`. Set to `false` for a control without visible text; then provide an `aria-label`. Figma `showLabel`. |
| `helperText?` | `string` |  | Supporting text under the label. Rendered only when set and `showHelperText` is `true`. Figma `helperText`. |
| `showHelperText?` | `boolean` | `true` | Shows the `helperText`. Figma `showHelperText`. |
| `errorMessage?` | `string` |  | Message shown under the label while `invalid` is `true`. Ignored otherwise. Figma `errorMessage`. |
| `showErrorMessage?` | `boolean` | `true` | Shows the `errorMessage` while `invalid` is `true`. Figma `showErrorMessage`. |
| `invalid?` | `boolean` | `false` | Marks the checkbox as failing validation: error colors, `aria-invalid`, and the `errorMessage`. Figma `invalid`. |
| `disablePadding?` | `boolean` | `false` | Removes the outer padding around the control and label, for dense layouts such as tables. Figma `disablePadding`. |
<!-- props:end -->

## Behavior and accessibility

- Props of the Base UI `Checkbox.Root` pass through to the control.
- Without a visible `label` (omitted, or `showLabel` off), the control needs an `aria-label`.
- `required` also shows an asterisk after the label.
- `invalid` sets `aria-invalid` and shows the `errorMessage`. The message is ignored while `invalid` is `false`.
- The helper text and the error message are linked to the control with `aria-describedby`.
- Hover, focus and active looks (the Figma `state` property) are CSS and have no prop.

## Design tokens

Generated from the compiled `Checkbox.shadow.scss`.

<!-- tokens:start -->
| Group | Tokens |
| --- | --- |
| color | `--color-actions-active`, `--color-actions-active-opacity`, `--color-actions-default`, `--color-actions-disabled`, `--color-actions-focus`, `--color-actions-focus-error`, `--color-actions-hover`, `--color-actions-hover-opacity`, `--color-actions-selected`, `--color-actions-selected-active`, `--color-actions-selected-hover`, `--color-error-active`, `--color-error-default`, `--color-error-hover`, `--color-text-disabled`, `--color-text-primary` |
| corner | `--corner-radius-sm`, `--corner-radius-sm-focus` |
| focus | `--focus-offset` |
| gap | `--gap-xxs` |
| padding | `--padding-xs`, `--padding-xxxs` |
| size | `--size-icon-md` |
| stroke | `--stroke-focus` |
| type | `--type-body-md-font-size`, `--type-body-md-font-weight`, `--type-body-md-line-height`, `--type-caption-font-size`, `--type-caption-font-weight`, `--type-caption-line-height`, `--type-font-family`, `--type-letter-spacing-default` |
<!-- tokens:end -->

## Related

- Stories: `Components/Inputs/Checkbox` in Storybook.
- Figma: [Checkbox](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3--POC-?node-id=1338-466326).
- Components: [Radio](../Radio), [Switch](../Switch).
