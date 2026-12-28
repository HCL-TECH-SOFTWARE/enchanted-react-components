# Progress

Shows that an operation is running, as a ring. Built on the Base UI `Progress`.

## Purpose

A progress ring fills as a task advances (determinate), or shows a quarter arc that keeps turning when the duration is unknown (indeterminate, `value={null}`). It comes in four sizes and can show the percentage inside the ring.

## When to use

- Use it for a running operation, with a known value or an unknown duration.
- The `small` size (16px) has no value text, so it fits inside a button.
- For a value in a known range, such as storage used, use [Meter](../Meter).

## Usage

```tsx
import { Progress, ProgressSize } from '@hcl-software/enchanted-react-components';

<Progress aria-label="Uploading" value={40} showValue />

<Progress aria-label="Loading" size={ProgressSize.Small} />
```

## Props

Generated from `Progress.tsx` by `npm run readme:components`. Edit the TSDoc there, not this table.

<!-- props:start -->
`ProgressProps` `extends Omit<ComponentProps<typeof BaseProgress.Root>, 'children' \| 'value'>`. Props of the base type pass through.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value?` | `number \| null` | `null` | Current progress, between `min` (0) and `max` (100). Leave it out or pass `null` when the duration is unknown: the ring then shows a quarter arc that keeps turning. |
| `size?` | `ProgressSizeType` | `ProgressSize.Medium` | Diameter of the ring and the size of the value text. |
| `showValue?` | `boolean` | `false` | Shows the percentage inside the ring. Ignored for `small` and while the progress is indeterminate. Figma `showValue`. |
| `inverse?` | `boolean` | `false` | Uses light colors so the ring stays readable on a dark or colored background. Figma `inverse`. |
<!-- props:end -->

The fixed value set is the exported constant `ProgressSize`.

## Behavior and accessibility

- The root is a `progressbar` with `aria-valuenow` and `aria-valuetext`. Give it an accessible name with `aria-label`.
- Leave `value` out or pass `null` for an indeterminate ring.
- `showValue` is ignored for `small` and while the progress is indeterminate.
- `min` and `max` default to 0 and 100.
- Other props go to the Base UI `Progress.Root`.

## Design tokens

Generated from the compiled `Progress.shadow.scss`.

<!-- tokens:start -->
| Group | Tokens |
| --- | --- |
| color | `--color-actions-hover-opacity`, `--color-actions-hover-opacity-inverse`, `--color-brand-default`, `--color-brand-inverse`, `--color-text-secondary`, `--color-text-secondary-inverse` |
| progress | `--progress-size-extra-large`, `--progress-size-large`, `--progress-size-medium`, `--progress-size-small`, `--progress-stroke-extra-large`, `--progress-stroke-large`, `--progress-stroke-medium`, `--progress-stroke-small` |
| type | `--type-caption-font-size`, `--type-caption-font-weight`, `--type-caption-line-height`, `--type-font-family`, `--type-label-md-font-size`, `--type-label-md-font-weight`, `--type-label-md-line-height`, `--type-label-sm-font-size`, `--type-label-sm-font-weight`, `--type-label-sm-line-height`, `--type-letter-spacing-default` |
<!-- tokens:end -->

## Related

- Stories: `Components/Feedback/Progress` in Storybook.
- Figma: [Progress](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=14455-162382).
- Components: [Meter](../Meter).
