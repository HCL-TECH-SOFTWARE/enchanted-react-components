# Radio

Lets users select exactly one option from a visible set. Built on the Base UI `Radio.Root`.

## Purpose

A radio is one option in a group. It shows a control, an optional label and optional helper text. Whether it is checked comes from the value of the group, not from a prop on the radio.

## When to use

- Use it to choose one option from a visible set. Always use it inside a [RadioGroup](../RadioGroup).
- For multi-select, use [Checkbox](../Checkbox).

## Usage

```tsx
import { Radio, RadioGroup } from '@hcl-software/enchanted-react-components';

<RadioGroup defaultValue="a">
  <Radio value="a" label="Option A" />
  <Radio value="b" label="Option B" helperText="Extra detail" showHelperText />
</RadioGroup>
```

## Props

Generated from `Radio.tsx` by `npm run readme:components`. Edit the TSDoc there, not this table.

<!-- props:start -->
`RadioProps` `extends Omit<ComponentProps<typeof BaseRadio.Root>, 'children' \| 'className' \| 'render' \| 'style'>`. Props of the base type pass through.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `className?` | `string` |  | Class name added to the radio control. |
| `style?` | `CSSProperties` |  | Inline style for the root element; use it to override tokens for one instance. |
| `label?` | `string` |  | Text shown next to the radio, and its accessible name. Figma `label`. |
| `showLabel?` | `boolean` | `true` | Whether the label is rendered. When `false` the radio has no visible name, so pass `aria-label`. Figma `showLabel`. |
| `helperText?` | `string` |  | Supporting text below the label, linked to the radio as its description. Figma `helperText`. |
| `showHelperText?` | `boolean` | `false` | Whether the helper text is rendered. Figma `showHelperText`. |
| `invalid?` | `RadioInvalidType` | `RadioInvalid.False` | Draws the radio as invalid and sets `aria-invalid`. It does not validate anything. Figma `invalid`. |
| `disablePadding?` | `RadioDisablePaddingType` | `RadioDisablePadding.False` | Removes the vertical padding of the radio. Figma `disablePadding`. |
<!-- props:end -->

The fixed value sets are the exported constants `RadioInvalid` and `RadioDisablePadding`.

## Behavior and accessibility

- The Base UI `Radio.Root` props are passed through to the radio control, the element with `role="radio"`.
- `label` is the accessible name of the radio. With `showLabel` set to `false` there is no visible name, so pass `aria-label`.
- `helperText` is linked to the radio as its description, and renders only when `showHelperText` is `true`.
- `invalid` draws the error colors and sets `aria-invalid`. It does not validate anything. Set it on every radio of an invalid group.
- Hover, focus and pressed looks are CSS states, not props.

## Design tokens

Generated from the compiled `Radio.shadow.scss`.

<!-- tokens:start -->
| Group | Tokens |
| --- | --- |
| color | `--color-actions-active`, `--color-actions-active-opacity`, `--color-actions-default`, `--color-actions-disabled`, `--color-actions-focus`, `--color-actions-focus-error`, `--color-actions-hover`, `--color-actions-hover-opacity`, `--color-actions-selected`, `--color-actions-selected-active`, `--color-actions-selected-hover`, `--color-error-active`, `--color-error-default`, `--color-error-hover`, `--color-text-disabled`, `--color-text-primary`, `--color-text-secondary` |
| corner | `--corner-radius-circular` |
| focus | `--focus-offset` |
| font | `--font-family` |
| gap | `--gap-none`, `--gap-xxs` |
| padding | `--padding-none`, `--padding-xs`, `--padding-xxxs`, `--padding-xxxxs` |
| size | `--size-icon-md` |
| stroke | `--stroke-focus` |
| type | `--type-body-md-font-size`, `--type-body-md-font-weight`, `--type-body-md-line-height`, `--type-caption-font-size`, `--type-caption-font-weight`, `--type-caption-line-height`, `--type-letter-spacing-default` |
<!-- tokens:end -->

## Related

- Stories: `Components/Inputs/Radio` in Storybook.
- Figma: [Radio](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=1390-23009).
- Components: [RadioGroup](../RadioGroup), [Checkbox](../Checkbox).
