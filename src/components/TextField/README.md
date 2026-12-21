# TextField

Lets a user enter and edit text, on one line or several. Built on the Base UI `Field`.

## Purpose

A text field takes free-form text. It renders an `<input>`, or a growing `<textarea>` with `multiline`, with an optional label, helper text, error message, unit label, end adornment and content above or below the input row. It comes in two sizes (`size`).

## When to use

- Use it for free-form values.
- To choose from a fixed list, use [Select](../Select).
- The label is a [FormLabel](../FormLabel). Use `labelProps` for its help icon, action, error icon and helper text.

## Usage

```tsx
import { TextField } from '@hcl-software/enchanted-react-components';

<TextField label="Email" type="email" helperText="We never share it" required />
```

## Props

Generated from `TextField.tsx` by `npm run readme:components`. Edit the TSDoc there, not this table.

<!-- props:start -->
`TextFieldProps` `extends Omit<ComponentProps<typeof Field.Control>, 'size' \| 'children' \| 'className' \| 'style' \| 'ref'>`. Props of the base type pass through.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `ref?` | `Ref<HTMLInputElement \| HTMLTextAreaElement>` |  | Ref to the `<input>` or, when `multiline`, the `<textarea>`. |
| `className?` | `string` |  | Extra class name for the root element. |
| `style?` | `CSSProperties` |  | Inline style for the root element. |
| `size?` | `TextFieldSizeType` | `TextFieldSize.Medium` | Height of the field: `medium` (36px) or `small` (24px). |
| `multiline?` | `boolean` | `false` | Renders a `<textarea>` that can grow, instead of a single-line `<input>`. Figma `multiline`. |
| `rows?` | `number` | `1` | Visible lines of a `multiline` field. Native `<textarea rows>`, not a Figma property; the field still grows with its content when `showDragHandle` is on or the text wraps. Ignored otherwise. |
| `inverse?` | `boolean` | `false` | Uses light colors so the field stays readable on a dark or colored background. Figma `inverse`. |
| `invalid?` | `boolean` | `false` | Marks the field as failing validation: error colors and icon, `aria-invalid`, and the `errorMessage`. Figma `invalid`. |
| `disabled?` | `boolean` | `false` | Blocks interaction and dims the field. Figma `disabled`. |
| `readOnly?` | `boolean` | `false` | Shows a value the user can select and copy but not change. The field loses its border and fill. Figma `readOnly`. |
| `required?` | `boolean` | `false` | Marks the input as required for form validation and shows an asterisk after the `label`. |
| `placeholder?` | `string` |  | Hint shown, in italic, while the field is empty. Figma `placeholder`. |
| `label?` | `string` |  | Text above the field, linked to it. Without it the field needs an `aria-label`. `required` also shows an asterisk after it. Figma `label` (on the nested FormLabel). |
| `showLabel?` | `boolean` | `true` | Shows the `label`. Set to `false` for a field without visible text; then provide an `aria-label`. Figma `showLabel`. |
| `helperText?` | `string` |  | Supporting text under the field. Rendered only when set and `showHelperText` is `true`. Figma `helperText`. |
| `showHelperText?` | `boolean` | `true` | Shows the `helperText`. Figma `showHelperText` (off by default there, but the text only renders when you set it). |
| `errorMessage?` | `string` |  | Message shown under the field while `invalid` is `true`. Ignored otherwise. Figma `errorMessage`. |
| `showErrorMessage?` | `boolean` | `true` | Shows the `errorMessage` while `invalid` is `true`. Figma `showErrorMessage`. |
| `unitLabel?` | `string` |  | Short unit text after the value, such as `px`. Rendered only when set and `showUnitLabel` is `true`. Figma `unitLabel`. |
| `showUnitLabel?` | `boolean` | `true` | Shows the `unitLabel`. Figma `showUnitLabel` (off by default there, but the text only renders when you set it). |
| `endAdornment?` | `ReactNode` |  | Content at the end of the field, such as an icon button. Figma `endAdornment` (instance swap). |
| `showEndAdornment?` | `boolean` | `true` | Shows the `endAdornment`. Figma `showEndAdornment` (off by default there, but the slot only renders when you set it). |
| `contentTop?` | `ReactNode` |  | Content above the input row, inside the border. Used for a response or quote while writing a reply, such as the message being answered. Figma `contentTop` (instance swap). |
| `showContentTop?` | `boolean` | `true` | Shows the `contentTop`. Figma `showContentTop` (off by default there, but the slot only renders when you set it). |
| `contentBottom?` | `ReactNode` |  | Content below the input row, inside the border. Used for attachments while writing a message, such as a file or video thumbnail. Figma `contentBottom` (instance swap). |
| `showContentBottom?` | `boolean` | `true` | Shows the `contentBottom`. Figma `showContentBottom` (off by default there, but the slot only renders when you set it). |
| `showDragHandle?` | `boolean` | `false` | Lets the user resize a `multiline` field vertically by dragging its corner. Ignored for a single-line field. Figma `showDragHandle`. |
| `showClearIcon?` | `boolean` | `true` | Shows a clear button while the field is focused and has a value. It is not in the tab order, so keyboard users clear the text by selecting and deleting it. Never shown when `readOnly` or `disabled`. Figma `showClearIcon` (only has an effect in the focus state with a value). |
| `labelProps?` | `Omit<FormLabelProps, 'label' \| 'required' \| 'invalid' \| 'disabled' \| 'inverse' \| 'part'>` |  | Extra options of the label, which is a FormLabel: the help icon, an action, an error icon and helper text under the label. Figma exposes these on the nested FormLabel instance (`showHelpIcon`, `showActionButton`, `showErrorIcon`, `showHelperText`, `helperText`). The label text, `required`, `invalid`, `disabled` and `inverse` come from the field's own props. |
| `clearLabel?` | `string` | `'Clear'` | Accessible name of the clear button. Pass a translated string in non-English UIs. |
<!-- props:end -->

The fixed value set is the exported constant `TextFieldSize`.

## Behavior and accessibility

- Props of the Base UI `Field.Control` (`value`, `defaultValue`, `onValueChange`, `name`, `placeholder`, `readOnly`, `id`, `type`, `aria-*`) pass to the `<input>` or `<textarea>`.
- The label, helper text and error message are linked to the control automatically.
- Without a visible `label` (omitted, or `showLabel` off), the field needs an `aria-label`.
- `required` marks the input as required and shows an asterisk after the label.
- `invalid` sets error colors, an error icon and `aria-invalid`, and shows the `errorMessage`. The message is ignored while `invalid` is `false`.
- The clear button shows while the field is focused and has a value. It is not in the tab order, so keyboard users clear the text by selecting and deleting it. It is never shown when `readOnly` or `disabled`.
- `rows` and `showDragHandle` apply to `multiline` fields only.
- The Figma `state` and `filled` properties are CSS states, not props.

## Design tokens

Generated from the compiled `TextField.shadow.scss`.

<!-- tokens:start -->
| Group | Tokens |
| --- | --- |
| color | `--color-actions-default`, `--color-actions-default-inverse`, `--color-actions-disabled-background`, `--color-actions-disabled-background-inverse`, `--color-actions-focus`, `--color-actions-focus-error`, `--color-actions-focus-error-inverse`, `--color-actions-focus-inverse`, `--color-background-primary`, `--color-background-primary-inverse`, `--color-border-inverse-primary`, `--color-border-inverse-primary-hover`, `--color-border-primary`, `--color-border-primary-hover`, `--color-error-default`, `--color-error-hover`, `--color-error-hover-inverse`, `--color-error-inverse`, `--color-text-disabled`, `--color-text-disabled-inverse`, `--color-text-hint`, `--color-text-hint-inverse`, `--color-text-primary`, `--color-text-primary-inverse`, `--color-text-secondary`, `--color-text-secondary-inverse` |
| corner | `--corner-radius-md`, `--corner-radius-sm` |
| gap | `--gap-sm`, `--gap-xxs`, `--gap-xxxs` |
| padding | `--padding-md`, `--padding-none`, `--padding-sm`, `--padding-xs`, `--padding-xxxs`, `--padding-xxxxs` |
| size | `--size-control-md`, `--size-control-sm`, `--size-icon-md`, `--size-icon-sm` |
| stroke | `--stroke-default`, `--stroke-focus` |
| type | `--type-body-md-font-size`, `--type-body-md-font-weight`, `--type-body-md-line-height`, `--type-caption-font-size`, `--type-caption-font-weight`, `--type-caption-line-height`, `--type-font-family`, `--type-letter-spacing-default` |
<!-- tokens:end -->

## Related

- Stories: `Components/Inputs/TextField` in Storybook.
- Figma: [TextField](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3--POC-?node-id=1418-23335).
- Components: [FormLabel](../FormLabel), [Select](../Select).
