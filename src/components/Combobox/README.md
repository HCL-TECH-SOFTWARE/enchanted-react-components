# Combobox

Lets a user pick one option, or several, from a list, and type to filter it. Built on the Base UI `Combobox`.

## Purpose

A combobox is a text field with a list of options. Typing filters the list by option `label`. With `multiple` the chosen options show as chips. It includes a label, helper text and an error message, which are linked to the text box.

## When to use

- Use it for a longer list whose value must come from the list.
- For a short list, use [Select](../Select). For free text, use [TextField](../TextField).
- Set `multiple` to let the user choose several options.

## Usage

```tsx
import { Combobox } from '@hcl-software/enchanted-react-components';

<Combobox
  label="Fruit"
  placeholder="Pick a fruit"
  options={[
    { value: 'apple', label: 'Apple' },
    { value: 'pear', label: 'Pear' },
  ]}
/>

<Combobox multiple label="Fruits" options={fruits} defaultValue={['apple']} />
```

## Props

Generated from `Combobox.tsx` by `npm run readme:components`. Edit the TSDoc there, not this table.

<!-- props:start -->
### ComboboxBaseProps

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `className?` | `string` |  | Extra class name for the root element. |
| `style?` | `CSSProperties` |  | Inline style for the root element. |
| `options` | `ComboboxOption[]` |  | The choices in the list. Typing in the field filters them by `label`. Pass a stable array (for example a constant or a memoized value) so the list is not rebuilt on every render. |
| `size?` | `ComboboxSizeType` | `ComboboxSize.Medium` | Height of the field: `medium` (36px) or `small` (24px). |
| `inverse?` | `boolean` | `false` | Uses light colors so the field stays readable on a dark or colored background. The popup keeps its light surface, as in Figma. Figma `inverse`. |
| `invalid?` | `boolean` | `false` | Marks the field as failing validation: error colors and icon, `aria-invalid`, and the `errorMessage`. Figma `invalid`. |
| `disabled?` | `boolean` | `false` | Blocks interaction and dims the field. Figma `disabled`. |
| `readOnly?` | `boolean` | `false` | Shows the chosen value without a border, fill or interaction states (the label keeps its color on focus). The user can read it but not change it; a click does not focus the text box, no text caret or hover state appears, and the list never opens. Keyboard focus still reaches it. Figma `readOnly`. |
| `required?` | `boolean` | `false` | Marks the field as required for form validation and shows an asterisk after the `label`. |
| `placeholder?` | `string` |  | Hint shown, in italic, while nothing is chosen and nothing is typed. Figma `placeholder`. |
| `label?` | `string` |  | Text above the field, linked to it. Without it the field needs an `aria-label`. `required` also shows an asterisk after it. Figma `label` (on the nested FormLabel). |
| `showLabel?` | `boolean` | `true` | Shows the `label`. Set to `false` for a field without visible text; then provide an `aria-label`. Figma `showLabel`. |
| `helperText?` | `string` |  | Supporting text under the field. Rendered only when set and `showHelperText` is `true`. Figma `helperText`. |
| `showHelperText?` | `boolean` | `true` | Shows the `helperText`. Figma `showHelperText` (off by default there, but the text only renders when you set it). |
| `errorMessage?` | `string` |  | Message shown under the field while `invalid` is `true`. Ignored otherwise. Figma `errorMessage`. |
| `showErrorMessage?` | `boolean` | `true` | Shows the `errorMessage` while `invalid` is `true`. Figma `showErrorMessage`. |
| `startAdornment?` | `ReactNode` |  | Content before the text, such as an icon. Figma `startAdornment` (instance swap). |
| `showStartAdornment?` | `boolean` | `true` | Shows the `startAdornment`. Figma `showStartAdornment` (off by default there, but the slot only renders when you set it). |
| `showTrigger?` | `boolean` | `true` | Shows the caret button that opens and closes the list. Hidden automatically while `readOnly`. Figma `showTrigger`. |
| `showClearIcon?` | `boolean` | `true` | Shows the button that clears the chosen option(s) while something is chosen. Never shown when `readOnly` or `disabled`. Figma `showClearIcon`. |
| `showItemIndicator?` | `boolean` | `false` | Shows a check mark in front of the chosen option(s) in the list. Reserves the space for it, as the Figma ListItem `showIndicator` does. Chosen options are always marked for assistive technology, whether or not the check mark is shown. |
| `open?` | `boolean` |  | Whether the list is open, when controlled. Figma `open`. Use `defaultOpen` for an uncontrolled field. |
| `defaultOpen?` | `boolean` |  | Whether the list starts open, when uncontrolled. |
| `onOpenChange?` | `(open: boolean) => void` |  | Called when the list opens or closes. |
| `onInputValueChange?` | `(inputValue: string) => void` |  | Called with the text in the field whenever the user types or a choice changes it. |
| `name?` | `string` |  | Name submitted with a form. |
| `id?` | `string` |  | `id` of the text box, which the label points to. |
| `'aria-label'?` | `string` |  | Accessible name of the text box. Needed when there is no visible `label`. |
| `labelProps?` | `Omit<FormLabelProps, 'label' \| 'required' \| 'invalid' \| 'disabled' \| 'inverse' \| 'part'>` |  | Extra options of the label, which is a FormLabel: the help icon, an action, an error icon and helper text under the label. Figma exposes these on the nested FormLabel instance (`showHelpIcon`, `showActionButton`, `showErrorIcon`, `showHelperText`, `helperText`). The label text, `required`, `invalid`, `disabled` and `inverse` come from the field's own props. |
| `clearLabel?` | `string` | `'Clear'` | Accessible name of the button that clears the value. Pass a translated string in non-English UIs. |
| `triggerLabel?` | `string` | `'Open options'` | Accessible name of the caret button. Pass a translated string in non-English UIs. |

### ComboboxSingleProps

`ComboboxSingleProps` `extends ComboboxBaseProps`. Props of the base type pass through.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `multiple?` | `false` | `false` | Lets the user choose one option. Figma `multiple` is `False`. |
| `value?` | `string \| null` |  | `value` of the chosen option, when controlled. `null` means nothing is chosen. |
| `defaultValue?` | `string \| null` |  | `value` of the option chosen at the start, when uncontrolled. |
| `onValueChange?` | `(value: string \| null) => void` |  | Called with the `value` of the chosen option, or `null` once the field is cleared. |

### ComboboxMultipleProps

`ComboboxMultipleProps` `extends ComboboxBaseProps`. Props of the base type pass through.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `multiple` | `true` |  | Lets the user choose several options, shown as chips. Figma `multiple` is `True`. |
| `value?` | `string[]` |  | `value`s of the chosen options, when controlled. |
| `defaultValue?` | `string[]` |  | `value`s of the options chosen at the start, when uncontrolled. |
| `onValueChange?` | `(value: string[]) => void` |  | Called with the `value`s of all chosen options each time one is added or removed. |
<!-- props:end -->

The fixed value set is the exported constant `ComboboxSize`.

## Behavior and accessibility

- `multiple` decides the type of `value`: a string (or `null`) for one option, a list of strings for several.
- The field needs a visible `label` or an `aria-label`. The label, helper text and error message are linked to the text box.
- Pass a stable `options` array (a constant or a memoized value) so the list is not rebuilt on every render.
- `readOnly` shows the value only: the list never opens and the caret button is hidden.
- The clear button is never shown when `readOnly` or `disabled`.
- Chosen options are always marked for assistive technology. `showItemIndicator` only adds the visible check mark.
- The error message shows only while `invalid` is `true`.
- The list opens in a portal that stays inside the `ThemeProvider` boundary, so it keeps its styles.
- Hover and focus looks, and `filled`, are CSS states and have no prop.

## Design tokens

Generated from the compiled `Combobox.shadow.scss`.

<!-- tokens:start -->
| Group | Tokens |
| --- | --- |
| color | `--color-actions-default`, `--color-actions-default-inverse`, `--color-actions-disabled-background`, `--color-actions-disabled-background-inverse`, `--color-actions-focus`, `--color-actions-focus-error`, `--color-actions-focus-error-inverse`, `--color-actions-focus-inverse`, `--color-background-primary`, `--color-background-primary-inverse`, `--color-border-inverse-primary`, `--color-border-inverse-primary-hover`, `--color-border-primary`, `--color-border-primary-hover`, `--color-error-default`, `--color-error-hover`, `--color-error-hover-inverse`, `--color-error-inverse`, `--color-text-disabled`, `--color-text-disabled-inverse`, `--color-text-hint`, `--color-text-hint-inverse`, `--color-text-primary`, `--color-text-primary-inverse-persist`, `--color-text-secondary`, `--color-text-secondary-inverse` |
| corner | `--corner-radius-md`, `--corner-radius-sm` |
| gap | `--gap-sm`, `--gap-xxs`, `--gap-xxxs` |
| padding | `--padding-md`, `--padding-none`, `--padding-xs`, `--padding-xxs`, `--padding-xxxs`, `--padding-xxxxs` |
| size | `--size-control-md`, `--size-control-sm`, `--size-icon-md`, `--size-icon-sm` |
| stroke | `--stroke-default`, `--stroke-focus` |
| type | `--type-body-md-font-size`, `--type-body-md-font-weight`, `--type-body-md-line-height`, `--type-caption-font-size`, `--type-caption-font-weight`, `--type-caption-line-height`, `--type-font-family`, `--type-letter-spacing-default` |
<!-- tokens:end -->

## Related

- Stories: `Components/Inputs/Combobox` in Storybook.
- Figma: [Combobox](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=29413-15140).
- Components: [Select](../Select), [TextField](../TextField), [Chip](../Chip), [ListItem](../ListItem), [FormLabel](../FormLabel).
