# CheckboxGroup

Groups related checkboxes under one label, with shared helper text and error message. Built on the Base UI `CheckboxGroup`.

## Purpose

A checkbox group lets users select several options in a form. It renders the label as a fieldset legend and links the helper text and the error message to the group.

## When to use

- Use it to select several options in a form. For a single option, use one [Checkbox](../Checkbox).
- Pass each `Checkbox` its own `value` as `children`.

## Usage

The TSDoc has no `@example`. This example follows the props in `CheckboxGroup.tsx`.

```tsx
import { Checkbox, CheckboxGroup } from '@hcl-software/enchanted-react-components';

<CheckboxGroup label="Notifications" defaultValue={['email']}>
  <Checkbox value="email" label="Email" />
  <Checkbox value="sms" label="SMS" />
</CheckboxGroup>
```

## Props

Generated from `CheckboxGroup.tsx` by `npm run readme:components`. Edit the TSDoc there, not this table.

<!-- props:start -->
`CheckboxGroupProps` `extends Omit<ReactComponentProps<typeof BaseCheckboxGroup>, 'children' \| 'className' \| 'style'>`. Props of the base type pass through.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `className?` | `string` |  | Extra class name for the root element. Unlike the Base UI prop, it cannot be a function of the state. Figma `className`. |
| `style?` | `CSSProperties` |  | Inline style for the root element; use it to override tokens for one instance. |
| `children?` | `ReactNode` |  | The `Checkbox` elements of the group (the Figma `formGroup` slot). Pass each checkbox its own `value`. |
| `label?` | `string` |  | Text of the group label. Not a Figma property of CheckboxGroup itself: it is the `label` of the FormLabel nested in the design. Without it, no label is rendered and the group needs an `aria-label`. |
| `showLabel?` | `boolean` | `true` | Shows the group `label`. Set to `false` for a group without visible text; then provide an `aria-label`. Figma `showLabel`. |
| `required?` | `boolean` | `false` | Shows an asterisk after the label (the `required` property of the nested FormLabel). It does not validate anything; set `required` on the checkboxes for that. |
| `orientation?` | `CheckboxGroupOrientationType` | `CheckboxGroupOrientation.Vertical` | Lays the checkboxes out in a column or in a wrapping row. Figma `orientation`. |
| `helperText?` | `string` |  | Supporting text under the checkboxes. Rendered only when set and `showHelperText` is `true`. Figma `helperText`. |
| `showHelperText?` | `boolean` | `false` | Shows the `helperText`. Figma `showHelperText`. |
| `errorMessage?` | `string` |  | Message shown under the checkboxes while `invalid` is `true`. Ignored otherwise. Figma `errorMessage`. |
| `showErrorMessage?` | `boolean` | `true` | Shows the `errorMessage` while `invalid` is `true`. Figma `showErrorMessage`. |
| `invalid?` | `boolean` | `false` | Marks the group as failing validation: error label color, the error icon, and the `errorMessage`. Set `invalid` on the checkboxes too to color their controls. Figma `invalid`. |
| `disabled?` | `boolean` | `false` | Disables every checkbox in the group (Base UI `CheckboxGroup` `disabled`). Figma `disabled`. |
<!-- props:end -->

The fixed value set is the exported constant `CheckboxGroupOrientation`.

## Behavior and accessibility

- It builds on the Base UI `CheckboxGroup` inside `Field` and `Fieldset`. The label is the fieldset legend.
- The helper text and the error message are linked to the group with `aria-describedby`.
- Without `label`, or with `showLabel` set to `false`, no label is rendered and the group needs an `aria-label`.
- `required` only adds an asterisk to the label. It does not validate: set `required` on the checkboxes for that.
- `invalid` shows the error label color, the error icon and the `errorMessage`. Set `invalid` on the checkboxes too to color their controls.
- `disabled` disables every checkbox in the group.

## Design tokens

Generated from the compiled `CheckboxGroup.shadow.scss`.

<!-- tokens:start -->
| Group | Tokens |
| --- | --- |
| color | `--color-error-default`, `--color-text-disabled`, `--color-text-secondary` |
| gap | `--gap-md`, `--gap-sm`, `--gap-xxs` |
| padding | `--padding-sm`, `--padding-xxs` |
| size | `--size-icon-sm` |
| type | `--type-body-sm-font-size`, `--type-body-sm-font-weight-strong`, `--type-body-sm-line-height`, `--type-caption-font-size`, `--type-caption-font-weight`, `--type-caption-line-height`, `--type-font-family`, `--type-letter-spacing-default` |
<!-- tokens:end -->

## Related

- Stories: `Components/Inputs/CheckboxGroup` in Storybook.
- Figma: [CheckboxGroup](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=3297-35178).
- Components: [Checkbox](../Checkbox).
