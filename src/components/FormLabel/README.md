# FormLabel

The label above a form control. Built on the Base UI `Field.Label` and `Field.Description`.

## Purpose

A form label names a form control. It can show a required marker, a help icon, an action, an error icon and helper text.

## When to use

- It is built into [TextField](../TextField) and the other inputs. Use it on its own only when composing a custom input.
- Place it inside a Base UI `Field.Root`.

## Usage

```tsx
import { FormLabel } from '@hcl-software/enchanted-react-components';

<Field.Root>
  <FormLabel label="Email" required helperText="We never share it" />
  <Field.Control />
</Field.Root>
```

## Props

Generated from `FormLabel.tsx` by `npm run readme:components`. Edit the TSDoc there, not this table.

<!-- props:start -->
`FormLabelProps` `extends Omit<ComponentProps<typeof Field.Label>, 'children' \| 'className' \| 'style'>`. Props of the base type pass through.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `className?` | `string` |  | Extra class name for the root element. |
| `style?` | `CSSProperties` |  | Inline style for the root element. |
| `part?` | `string` | `'root'` | Name of the shadow part on the root element. Components that contain a FormLabel set their own name, so `::part(root)` on a field does not also restyle its label. |
| `label` | `string` |  | Text of the label. Figma `label`. |
| `required?` | `boolean` | `false` | Shows an asterisk after the label. It is decoration only: set `required` on the form control so validation and assistive technology know. Figma `required`. |
| `invalid?` | `boolean` | `false` | Error color for the label. Figma `invalid`. |
| `disabled?` | `boolean` | `false` | Disabled color for the label and helper text. Figma `disabled`. |
| `inverse?` | `boolean` | `false` | Light colors, so the label stays readable on a dark or colored background. Figma `inverse`. |
| `showHelpIcon?` | `boolean` | `false` | Shows the `helpIcon` next to the label. Figma `showHelpIcon`. |
| `helpIcon?` | `ReactNode` |  | Icon or control shown next to the label while `showHelpIcon` is on, such as a button that opens a tooltip. Defaults to an icon-only extra small text Button with the help icon, labelled "Help", which follows `inverse` and `disabled`. Figma help icon instance. |
| `showActionButton?` | `boolean` | `false` | Shows the `actions` at the end of the row. Figma `showActionButton`. |
| `actions?` | `ReactNode` |  | Link or text button at the end of the row, such as "Forgot password". Figma `.Actions` instance. |
| `showErrorIcon?` | `boolean` | `false` | Shows a warning icon at the end of the row. Figma `showErrorIcon`. |
| `helperText?` | `string` |  | Supporting text under the label. Rendered only when set and `showHelperText` is `true`. Figma `helperText`. |
| `showHelperText?` | `boolean` | `true` | Shows the `helperText`. Figma `showHelperText` (off by default there, but the text only renders when you set it). |
<!-- props:end -->

## Behavior and accessibility

- It must be placed inside a `Field.Root`. It labels the field's control automatically and the helper text describes it.
- `required` shows an asterisk only. Set `required` on the form control so validation and assistive technology know.
- Inside a Base UI `Field`, the label turns to the focus color while its control has focus. This is CSS and has no prop.
- The default help icon is an icon-only extra small text [Button](../Button) labelled "Help". It follows `inverse` and `disabled`. Pass `helpIcon` to replace it.
- The actions show only when `showActionButton` is on and `actions` is set. The helper text shows only when `showHelperText` is on and `helperText` is set.
- `part` sets the shadow part name of the root (default `root`). Components that contain a FormLabel set their own name, so `::part(root)` on a field does not also restyle its label.

## Design tokens

Generated from the compiled `FormLabel.shadow.scss`.

<!-- tokens:start -->
| Group | Tokens |
| --- | --- |
| color | `--color-brand-default`, `--color-brand-inverse`, `--color-error-default`, `--color-error-inverse`, `--color-text-disabled`, `--color-text-disabled-inverse`, `--color-text-secondary`, `--color-text-secondary-inverse` |
| gap | `--gap-sm`, `--gap-xxs`, `--gap-xxxs` |
| padding | `--padding-sm`, `--padding-xxs` |
| size | `--size-icon-sm` |
| type | `--type-caption-font-size`, `--type-caption-font-weight`, `--type-caption-line-height`, `--type-font-family`, `--type-label-sm-font-size`, `--type-label-sm-font-weight`, `--type-label-sm-line-height`, `--type-letter-spacing-default` |
<!-- tokens:end -->

## Related

- Stories: `Components/Inputs/FormLabel` in Storybook.
- Figma: [FormLabel](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3--POC-?node-id=22891-21455).
- Components: [TextField](../TextField), [Button](../Button).
