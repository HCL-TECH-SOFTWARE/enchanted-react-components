# Autocomplete

A text input with a list of suggestions. Built on the Base UI `Autocomplete`. The folder also exports `AutocompleteItem`, one suggestion in the list.

## Purpose

`Autocomplete` lets users type any text and pick a suggestion to fill the input. The value is the text, not a remembered choice. It has a label, helper text, an error message, optional start adornment, a button that shows the suggestions and a search button.

`AutocompleteItem` is one suggestion: a [ListItem](../ListItem) composed with the Base UI `Autocomplete.Item`.

## When to use

- Use it for search fields and lookups, where users can type any text.
- To pick one item from a short list, use [Select](../Select). To require a value from a long list, use [Combobox](../Combobox).
- Pass plain strings in `items`. Use `AutocompleteItem` in `menu` when a suggestion needs more than its text.

## Usage

```tsx
import { Autocomplete } from '@hcl-software/enchanted-react-components';

<Autocomplete label="City" placeholder="Start typing" items={['Berlin', 'Boston', 'Bristol']} />
```

```tsx
import { Autocomplete, AutocompleteItem } from '@hcl-software/enchanted-react-components';

<Autocomplete label="City" menu={<AutocompleteItem value="Berlin">Berlin</AutocompleteItem>} />
```

## Props

Generated from `Autocomplete.tsx` by `npm run readme:components`. Edit the TSDoc there, not this table.

<!-- props:start -->
### AutocompleteProps

`AutocompleteProps` `extends Omit<BaseAutocomplete.Root.Props<string>, 'children' \| 'items' \| 'disabled' \| 'readOnly' \| 'required'>`. Props of the base type pass through.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `className?` | `string` |  | Extra class name for the root element. |
| `style?` | `CSSProperties` |  | Inline style for the root element. |
| `size?` | `AutocompleteSizeType` | `AutocompleteSize.Medium` | Height of the field: `medium` (36px) or `small` (24px). |
| `inverse?` | `boolean` | `false` | Uses light colors so the field stays readable on a dark or colored background. The popup keeps its normal colors. Figma `inverse`. |
| `invalid?` | `boolean` | `false` | Marks the field as failing validation: error colors and icon, `aria-invalid`, and the `errorMessage`. Figma `invalid`. |
| `disabled?` | `boolean` | `false` | Blocks interaction and dims the field. Figma `disabled`. |
| `readOnly?` | `boolean` | `false` | Shows the text without a border or fill, and cannot be changed or opened. Figma `readOnly`. |
| `required?` | `boolean` | `false` | Marks the field as required for form validation and shows an asterisk after the `label`. |
| `placeholder?` | `string` |  | Hint shown, in italic, while the field is empty. Figma `placeholder`. |
| `items?` | `ReadonlyArray<string>` |  | The suggestions, as plain strings. Typing filters them; picking one fills the input. Not a Figma property: Figma shows the list as the `menu` instance, and this prop builds that list for the common case. Ignored when `menu` is set. |
| `menu?` | `ReactNode` |  | Content of the suggestions list, replacing the list built from `items`; use AutocompleteItems. Figma `menu` (instance swap). You filter it yourself. |
| `showStartAdornment?` | `boolean` | `false` | Shows `startAdornment` before the text, such as a search icon. Figma `showStartAdornment`. |
| `startAdornment?` | `ReactNode` |  | Icon or other content shown before the text while `showStartAdornment` is on. Figma `startAdornment`. |
| `showTrigger?` | `boolean` | `false` | Shows a button at the end that opens and closes the suggestions. A read-only field never shows it. Figma `showTrigger` (off by default). |
| `showSearchButton?` | `boolean` | `false` | Shows a search button at the end that submits the form, for a field that is a search form on its own. Pair it with `submitOnItemClick` so picking a suggestion also submits. A read-only field never shows it. Figma `showSearchButton`. |
| `label?` | `string` |  | Text above the field, linked to it. Without it the field needs an `aria-label`. `required` also shows an asterisk after it. Figma `label` (on the nested FormLabel). |
| `showLabel?` | `boolean` | `true` | Shows the `label`. Set to `false` for a field without visible text; then provide an `aria-label`. Figma `showLabel`. |
| `labelProps?` | `Omit<FormLabelProps, 'label' \| 'required' \| 'invalid' \| 'disabled' \| 'inverse' \| 'part'>` |  | Extra options of the label, which is a FormLabel: the help icon, an action, an error icon and helper text under the label. The label text, `required`, `invalid`, `disabled` and `inverse` come from the field's own props. |
| `helperText?` | `string` |  | Supporting text under the field. Rendered only when set and `showHelperText` is `true`. Figma `helperText`. |
| `showHelperText?` | `boolean` | `true` | Shows the `helperText`. Figma `showHelperText` (off by default there, but the text only renders when you set it). |
| `errorMessage?` | `string` |  | Message shown under the field while `invalid` is `true`. Ignored otherwise. Figma `errorMessage`. |
| `showErrorMessage?` | `boolean` | `true` | Shows the `errorMessage` while `invalid` is `true`. Figma `showErrorMessage`. |
| `clearLabel?` | `string` | `'Clear'` | Accessible name of the clear button, which shows while the field is focused and has text. |
| `triggerLabel?` | `string` | `'Show suggestions'` | Accessible name of the button that shows the suggestions, while `showTrigger` is on. |
| `searchLabel?` | `string` | `'Search'` | Accessible name of the search button, while `showSearchButton` is on. |
| `'aria-label'?` | `string` |  | Accessible name of the field when there is no visible `label`. |

### AutocompleteItemProps

`AutocompleteItemProps` `extends Omit<ComponentProps<typeof BaseAutocomplete.Item>, 'render' \| 'children'>, Omit<ListItemOwnProps, 'label' \| 'disabled'>`. Props of the base type pass through.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `ReactNode` |  | Text of the suggestion. |
<!-- props:end -->

The fixed value set is the exported constant `AutocompleteSize`.

`AutocompleteItem` takes the Base UI `Autocomplete.Item` props (`value` is the text that fills the input, `disabled`) and the [ListItem](../ListItem) Figma properties. The text of the suggestion is `children`. See `AutocompleteItemProps` in `AutocompleteItem.tsx`.

## Behavior and accessibility

- The label, helper text and error message are linked to the input. Without a visible `label`, give the field an `aria-label`.
- `items` is ignored when `menu` is set. You filter `menu` yourself.
- A read-only field never opens the list and never shows the clear, trigger or search buttons.
- The clear button shows while the field is focused and has text. The clear, trigger and search buttons are named by `clearLabel`, `triggerLabel` and `searchLabel`.
- The `errorMessage` shows only while `invalid` is `true`, and `helperText` only when `showHelperText` is `true`.
- Hover and focus looks and `filled` are CSS states, not props. The popup keeps its normal colors when `inverse` is set.

## Design tokens

Generated from the compiled `Autocomplete.shadow.scss`.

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
<!-- tokens:end -->

## Related

- Stories: `Components/Inputs/Autocomplete` in Storybook.
- Figma: [Autocomplete](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=30227-15293).
- Components: [Select](../Select), [Combobox](../Combobox), [ListItem](../ListItem), [FormLabel](../FormLabel).
