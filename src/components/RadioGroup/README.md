# RadioGroup

Groups radios so that exactly one can be selected, with a shared label, helper text and error message. Built on the Base UI `RadioGroup`, inside a `Field` and `Fieldset`.

## Purpose

A radio group wraps [Radio](../Radio) children. It adds a label that names the group, helper text, an error message, an invalid look and a vertical or horizontal layout. Set `value` or `defaultValue` to choose the checked radio, and `required` to require a choice.

## When to use

- Use it to select one option in a form.
- For a standalone option, use [Radio](../Radio).

## Usage

```tsx
import { Radio, RadioGroup } from '@hcl-software/enchanted-react-components';

<RadioGroup label="Plan" name="plan" defaultValue="a">
  <Radio value="a" label="Option A" />
  <Radio value="b" label="Option B" />
</RadioGroup>
```

## Props

Generated from `RadioGroup.tsx` by `npm run readme:components`. Edit the TSDoc there, not this table.

<!-- props:start -->
`RadioGroupProps` `extends Omit<ComponentProps<typeof BaseRadioGroup>, 'children' \| 'className' \| 'render' \| 'style'>`. Props of the base type pass through.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children?` | `ReactNode` |  | The radios of the group. Use Radio. Figma `radioGroup` slot. |
| `className?` | `string` |  | Class name added to the group element. |
| `style?` | `CSSProperties` |  | Inline style for the root element; use it to override tokens for one instance. |
| `label?` | `string` |  | Label above the radios, and the accessible name of the group. Figma `FormLabel` `label`. |
| `showLabel?` | `boolean` | `true` | Whether the label is rendered. When `false` the group has no visible name, so pass `aria-label`. Figma `showLabel`. |
| `helperText?` | `string` |  | Supporting text below the radios, linked to the group as its description. Figma `helperText`. |
| `showHelperText?` | `boolean` | `false` | Whether the helper text is rendered. Figma `showHelperText`. |
| `errorMessage?` | `string` |  | Message shown below the radios while the group is invalid. Figma `errorMessage`. |
| `showErrorMessage?` | `boolean` | `true` | Whether the error message is rendered while the group is invalid. Figma `showErrorMessage`. |
| `invalid?` | `RadioGroupInvalidType` | `RadioGroupInvalid.False` | Draws the group as invalid. The radios inside read it from the group, so they turn invalid too. It does not validate anything. Figma `invalid`. |
| `orientation?` | `RadioGroupOrientationType` | `RadioGroupOrientation.Vertical` | Layout of the radios. Figma `orientation`. |
<!-- props:end -->

The fixed value sets are the exported constants `RadioGroupOrientation` and `RadioGroupInvalid`.

## Behavior and accessibility

- The group element has `role="radiogroup"`. The `label` is its accessible name. With `showLabel` set to `false`, pass `aria-label`.
- The helper text is linked to the group as its description.
- `invalid` only draws the group as invalid: the radios inside turn invalid too, but nothing is validated. The error message and error icon show while it is invalid.
- `showHelperText` is `false` by default, so `helperText` shows only when you turn it on.
- `horizontal` orientation wraps the radios when there is no room.
- Other props go to the Base UI `RadioGroup`, except `children`, `className`, `render` and `style`.

## Design tokens

Generated from the compiled `RadioGroup.shadow.scss`.

<!-- tokens:start -->
| Group | Tokens |
| --- | --- |
| color | `--color-error-default`, `--color-text-disabled`, `--color-text-secondary` |
| font | `--font-family` |
| gap | `--gap-lg`, `--gap-none`, `--gap-sm`, `--gap-xxs` |
| padding | `--padding-none`, `--padding-sm`, `--padding-xxs` |
| size | `--size-icon-sm` |
| type | `--type-body-sm-font-size`, `--type-body-sm-font-weight-strong`, `--type-body-sm-line-height`, `--type-caption-font-size`, `--type-caption-font-weight`, `--type-caption-line-height`, `--type-letter-spacing-default` |
<!-- tokens:end -->

## Related

- Stories: `Components/Inputs/RadioGroup` in Storybook.
- Figma: [RadioGroup](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=3297-34868).
- Components: [Radio](../Radio).
