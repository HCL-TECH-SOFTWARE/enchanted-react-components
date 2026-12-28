# ToggleButtonGroup

Groups related toggle buttons that share one border. Built on the Base UI `ToggleGroup`.

## Purpose

A group holds [ToggleButton](../ToggleButton)s, each with its own `value`. It sets the size, padding and inverse look of every button in it. One button is pressed at a time by default, such as text alignment; with `multiple`, several can be pressed, such as text formatting.

## When to use

- Use it for related toggle options, such as text alignment or text formatting.
- For one option on its own, use a single [ToggleButton](../ToggleButton).
- For related actions that have no on state, use a button group.

## Usage

```tsx
import { ToggleButtonGroup, ToggleButton } from '@hcl-software/enchanted-react-components';

<ToggleButtonGroup aria-label="Text alignment" defaultValue={['left']}>
  <ToggleButton value="left" icon={<AlignLeftIcon />} aria-label="Align left" />
  <ToggleButton value="center" icon={<AlignCenterIcon />} aria-label="Align center" />
</ToggleButtonGroup>
```

## Props

Generated from `ToggleButtonGroup.tsx` by `npm run readme:components`. Edit the TSDoc there, not this table.

<!-- props:start -->
`ToggleButtonGroupProps` `extends ComponentProps<typeof BaseToggleGroup>`. Props of the base type pass through.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size?` | `ToggleButtonGroupSizeType` | `ToggleButtonGroupSize.Medium` | Size of every button in the group. It wins over the `size` set on a single button. |
| `disablePadding?` | `boolean` | `false` | Compact version of every button in the group: 24px for `medium` and 16px for `small`. |
| `inverse?` | `boolean` | `false` | Uses light colors for every button so the group stays readable on a dark or colored background. |
| `children?` | `ReactNode` |  | The `ToggleButton` components of the group, each with its own `value`. Give the group an `aria-label`, and every icon-only button its own `aria-label`. |
<!-- props:end -->

The fixed value set is the exported constant `ToggleButtonGroupSize`.

## Behavior and accessibility

- All other props go to the Base UI `ToggleGroup`, so `value`, `defaultValue`, `onValueChange`, `multiple`, `disabled`, `orientation`, `loopFocus` and `aria-*` work as documented there.
- The value is always an array of the pressed buttons' `value`s, and the arrow keys move focus between the buttons.
- Give the group an `aria-label`, and every icon-only button its own `aria-label`.
- `size` wins over the `size` set on a single button.
- `disablePadding` makes every button compact: 24px for `medium` and 16px for `small`.

## Design tokens

Generated from the compiled `ToggleButtonGroup.shadow.scss`.

<!-- tokens:start -->
| Group | Tokens |
| --- | --- |
| gap | `--gap-none` |
| padding | `--padding-none` |
| stroke | `--stroke-default` |
| z | `--z-index-raised` |
<!-- tokens:end -->

## Related

- Stories: `Components/Inputs/ToggleButtonGroup` in Storybook.
- Figma: [ToggleButtonGroup](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=6009-65907).
- Components: [ToggleButton](../ToggleButton).
