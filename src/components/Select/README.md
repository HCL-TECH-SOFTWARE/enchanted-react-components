# Select

Lets a user choose one option from a list in a popup. Built on the Base UI `Select`. The folder exports two components: `Select` (the field) and `SelectItem` (one option in its list).

## Purpose

`Select` is a form field with an optional label, helper text and error message. The user picks one string value from a popup list. `SelectItem` is one option of that list: a [ListItem](../ListItem) composed with the Base UI `Select.Item`.

## When to use

- Use it for a fixed set of choices. Use a [TextField](../TextField) when the user types the value.
- For plain options, pass `options` (values with labels) to `Select`.
- When options need more than a value and a label, pass `SelectItem`s through the `menu` prop. `options` is ignored when `menu` is set, but its labels are still used for the trigger text.

## Usage

```tsx
import { Select } from '@hcl-software/enchanted-react-components';

<Select
  label="Fruit"
  placeholder="Choose a fruit"
  options={[{ value: 'apple', label: 'Apple' }, { value: 'pear', label: 'Pear' }]}
/>

// Options with more than a value and a label
<Select label="Fruit" menu={<SelectItem value="apple">Apple</SelectItem>} />
```

## Props

Generated from `Select.tsx` by `npm run readme:components`. Edit the TSDoc there, not this table.

<!-- props:start -->
### SelectProps

`SelectProps` `extends Omit< BaseSelect.Root.Props<string, false>, 'children' \| 'items' \| 'multiple' \| 'disabled' \| 'readOnly' \| 'required' \| 'inputRef' >`. Props of the base type pass through.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `className?` | `string` |  | Extra class name for the root element. |
| `style?` | `CSSProperties` |  | Inline style for the root element. |
| `size?` | `SelectSizeType` | `SelectSize.Medium` | Height of the field: `medium` (36px) or `small` (24px). |
| `inverse?` | `boolean` | `false` | Uses light colors so the field stays readable on a dark or colored background. The popup keeps its normal colors. Figma `inverse`. |
| `invalid?` | `boolean` | `false` | Marks the field as failing validation: error colors and icon, `aria-invalid`, and the `errorMessage`. Figma `invalid`. |
| `disabled?` | `boolean` | `false` | Blocks interaction and dims the field. Figma `disabled`. |
| `readOnly?` | `boolean` | `false` | Shows the chosen option without a border or fill, and cannot be changed or opened. Figma `readOnly`. |
| `required?` | `boolean` | `false` | Marks the field as required for form validation and shows an asterisk after the `label`. |
| `placeholder?` | `string` |  | Hint shown, in italic, while no option is chosen. Figma `placeholder`. |
| `options?` | `ReadonlyArray<SelectOption>` |  | The options, as values with labels. Not a Figma property: Figma shows the list as the `menu` instance, and this prop builds that list for the common case. Ignored when `menu` is set. |
| `menu?` | `ReactNode` |  | Content of the popup list, replacing the list built from `options`; use SelectItems. Figma `menu` (instance swap). The labels in `options` are still used for the trigger text. |
| `showIcon?` | `boolean` | `true` | Shows the caret at the end of the field. A read-only field never shows it. Figma `showIcon`. |
| `label?` | `string` |  | Text above the field, linked to it. Without it the field needs an `aria-label`. `required` also shows an asterisk after it. Figma `label` (on the nested FormLabel). |
| `showLabel?` | `boolean` | `true` | Shows the `label`. Set to `false` for a field without visible text; then provide an `aria-label`. Figma `showLabel`. |
| `labelProps?` | `Omit<FormLabelProps, 'label' \| 'required' \| 'invalid' \| 'disabled' \| 'inverse' \| 'part'>` |  | Extra options of the label, which is a FormLabel: the help icon, an action, an error icon and helper text under the label. The label text, `required`, `invalid`, `disabled` and `inverse` come from the field's own props. |
| `helperText?` | `string` |  | Supporting text under the field. Rendered only when set and `showHelperText` is `true`. Figma `helperText`. |
| `showHelperText?` | `boolean` | `true` | Shows the `helperText`. Figma `showHelperText` (off by default there, but the text only renders when you set it). |
| `errorMessage?` | `string` |  | Message shown under the field while `invalid` is `true`. Ignored otherwise. |
| `showErrorMessage?` | `boolean` | `true` | Shows the `errorMessage` while `invalid` is `true`. |
| `'aria-label'?` | `string` |  | Accessible name of the field when there is no visible `label`. |

### SelectItemProps

`SelectItemProps` `extends Omit<ComponentProps<typeof BaseSelect.Item>, 'render' \| 'children'>, Omit<ListItemOwnProps, 'label' \| 'disabled'>`. Props of the base type pass through.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `ReactNode` |  | Text of the option, shown in the list and, once chosen, in the trigger. |
<!-- props:end -->

The fixed value set is the exported constant `SelectSize`.

`SelectItemProps` (in `SelectItem.tsx`) extends the Base UI `Select.Item` props and the [ListItem](../ListItem) Figma properties (`showIcon`, `showDescription`, `showIndicator` and others). The text of the option is `children`.

## Behavior and accessibility

- The label, helper text and error message are linked to the trigger automatically.
- Without a visible `label` (none set, or `showLabel` is `false`), provide an `aria-label`.
- `invalid` sets `aria-invalid`, shows the error colors and icon, and shows `errorMessage`. `errorMessage` is ignored while `invalid` is `false`.
- `readOnly` shows the chosen option without border or fill, and the field cannot be changed or opened. It never shows the caret.
- `required` marks the field as required for form validation and adds an asterisk after the label.
- `inverse` colors the field only: the popup keeps its normal colors.
- The popup renders inside the `ThemeProvider` boundary.
- The Figma `state` (default, hover, focus) and `filled` properties are CSS states, not props.

## Design tokens

Generated from the compiled `Select.shadow.scss`.

<!-- tokens:start -->
| Group | Tokens |
| --- | --- |
| color | `--color-actions-default`, `--color-actions-default-inverse`, `--color-actions-disabled-background`, `--color-actions-disabled-background-inverse`, `--color-actions-focus`, `--color-actions-focus-error`, `--color-actions-focus-error-inverse`, `--color-actions-focus-inverse`, `--color-background-primary`, `--color-background-primary-inverse`, `--color-border-inverse-primary`, `--color-border-inverse-primary-hover`, `--color-border-primary`, `--color-border-primary-hover`, `--color-brand-default`, `--color-brand-inverse`, `--color-error-default`, `--color-error-hover`, `--color-error-hover-inverse`, `--color-error-inverse`, `--color-text-disabled`, `--color-text-disabled-inverse`, `--color-text-hint`, `--color-text-hint-inverse`, `--color-text-primary`, `--color-text-primary-inverse`, `--color-text-secondary`, `--color-text-secondary-inverse` |
| corner | `--corner-radius-md`, `--corner-radius-sm` |
| gap | `--gap-sm`, `--gap-xxs`, `--gap-xxxs` |
| padding | `--padding-md`, `--padding-none`, `--padding-xs`, `--padding-xxs`, `--padding-xxxs`, `--padding-xxxxs` |
| size | `--size-control-md`, `--size-control-sm`, `--size-icon-md`, `--size-icon-sm` |
| stroke | `--stroke-default`, `--stroke-focus` |
| type | `--type-body-md-font-size`, `--type-body-md-font-weight`, `--type-body-md-line-height`, `--type-caption-font-size`, `--type-caption-font-weight`, `--type-caption-line-height`, `--type-font-family`, `--type-letter-spacing-default` |
| z | `--z-index-popup` |
<!-- tokens:end -->

## Related

- Stories: `Components/Inputs/Select` in Storybook.
- Figma: [Select](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3--POC-?node-id=29412-27437).
- Components: [TextField](../TextField), [ListItem](../ListItem), [FormLabel](../FormLabel).
