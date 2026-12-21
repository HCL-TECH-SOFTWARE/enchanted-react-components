# Meter

Shows a value within a known range, such as storage used or licenses remaining. Built on the Base UI `Meter`.

## Purpose

A meter shows a label, a rail with a colored indicator, the value text and optional helper text. Its `status` sets the color: `default`, `success`, `warning`, `critical`, or `noValue` for when no value is available yet. `critical` and `warning` also show an icon next to the label.

## When to use

- Use it for a value in a known range, such as storage used or licenses remaining.
- For the progress of a running task, use [Progress](../Progress).

## Usage

```tsx
import { Meter, MeterStatus } from '@hcl-software/enchanted-react-components';

<Meter label="Storage" value={42} valueLabel="42 of 100 GB" status={MeterStatus.Warning} />
```

## Props

Generated from `Meter.tsx` by `npm run readme:components`. Edit the TSDoc there, not this table.

<!-- props:start -->
`MeterProps` `extends Omit<ComponentProps<typeof BaseMeter.Root>, 'children' \| 'className' \| 'style'>`. Props of the base type pass through.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `status?` | `MeterStatusType` | `MeterStatus.Default` | Visual state. `critical`, `warning` and `success` color the indicator; `critical` and `warning` also show an icon next to the label. Figma `status`. |
| `label?` | `string` |  | Text of the label above the track. Not a Figma property of Meter itself: it is the `label` of the FormLabel nested in the design. It names the meter for assistive technology. |
| `showLabel?` | `boolean` | `true` | Shows the `label`. Set to `false` for a meter without visible text; then provide an `aria-label`. Figma `showLabel`. |
| `valueLabel?` | `string` |  | Text shown below the track, for example "12 of 50 GB". Figma `value` (TEXT). It is named `valueLabel` because `value` is the number Base UI uses to size the indicator. When omitted, the value formatted by Base UI (`format`, `locale`) is shown. |
| `showValue?` | `boolean` | `true` | Shows the value text below the track. Figma `showValue`. |
| `helperText?` | `string` |  | Supporting text below the value. Rendered only when set and `showHelperText` is `true`. Figma `helperText`. |
| `showHelperText?` | `boolean` | `false` | Shows the `helperText`. Figma `showHelperText`. |
| `showTrack?` | `boolean` | `true` | Shows the colored indicator inside the rail. Without it only the empty rail is drawn. Figma `showTrack`. |
| `className?` | `string` |  | Class name for the outermost element (the `part="root"` element). |
| `style?` | `CSSProperties` |  | Inline style for the outermost element; use it to override tokens for one instance. |
<!-- props:end -->

The fixed value set is the exported constant `MeterStatus`.

## Behavior and accessibility

- The `label` names the meter for assistive technology. With `showLabel` set to `false`, provide an `aria-label`.
- `value` is the number that sizes the indicator. `valueLabel` is the text below the track. Without it, the value formatted by Base UI (`format`, `locale`) is shown.
- For `noValue`, pass a `value` such as `0` and an `aria-valuetext` such as "Not available".
- Color does not carry the meaning alone for `critical` and `warning`: they add an icon (decorative, `aria-hidden`), so say the state in the text too.
- `helperText` shows only when it is set and `showHelperText` is `true`.
- Other props go to the Base UI `Meter.Root`.

## Design tokens

Generated from the compiled `Meter.shadow.scss`.

<!-- tokens:start -->
| Group | Tokens |
| --- | --- |
| color | `--color-actions-hover-opacity`, `--color-brand-default`, `--color-error-default`, `--color-success-default`, `--color-text-disabled`, `--color-text-primary`, `--color-text-secondary`, `--color-warning-default` |
| corner | `--corner-radius-circular` |
| gap | `--gap-xxs`, `--gap-xxxs` |
| padding | `--padding-none` |
| size | `--size-icon-sm` |
| type | `--type-body-md-font-size`, `--type-body-md-font-weight`, `--type-body-md-line-height`, `--type-caption-font-size`, `--type-caption-font-weight`, `--type-caption-line-height`, `--type-font-family`, `--type-label-sm-font-size`, `--type-label-sm-font-weight`, `--type-label-sm-line-height`, `--type-letter-spacing-default` |
<!-- tokens:end -->

## Related

- Stories: `Components/Feedback/Meter` in Storybook.
- Figma: [Meter](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=22227-19577).
- Components: [Progress](../Progress).
