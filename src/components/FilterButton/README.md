# FilterButton

Opens a panel of filter options and shows how many filters are active. It is an outlined, neutral [Button](../Button), which is built on the Base UI `Button`.

## Purpose

A filter button stands for one filter category, such as Status or Owner, in a toolbar above a table or list. It has a label, an optional count of active filters and a caret that tells users it opens a panel. Pass it as the `trigger` of a `Menu` or a `Popover`.

## When to use

- Use one per filter category in a toolbar above a table or list.
- Pass it as the `trigger` of a [Menu](../Menu) (a list of checkbox items) or a [Popover](../Popover) (a form-like panel).
- For a single on/off filter, use [ToggleButton](../ToggleButton). For choosing one value, use [Select](../Select).

## Usage

```tsx
import { FilterButton, Menu, MenuItem } from '@hcl-software/enchanted-react-components';

<Menu
  trigger={<FilterButton count="2" aria-label="Status, 2 filters applied">Status</FilterButton>}
>
  <MenuItem>Open</MenuItem>
</Menu>
```

## Props

Generated from `FilterButton.tsx` by `npm run readme:components`. Edit the TSDoc there, not this table.

<!-- props:start -->
`FilterButtonProps` `extends Omit<ButtonProps, 'variant' \| 'color' \| 'size' \| 'iconButton' \| 'icon'>`. Props of the base type pass through.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size?` | `FilterButtonSizeType` | `FilterButtonSize.Medium` | Height of the button: `medium` (36px) or `small` (24px). |
| `pressed?` | `boolean` | `false` | Shows the Selected look (light-blue tint, blue outline and text) for an applied filter. While the panel of a `Menu` or `Popover` trigger is open, the button shows the active state of the look it has: the Selected active look (darker blue) when this is set, and the neutral active look (grey) when it is not. Like on `Button`, it sets `aria-pressed`. |
| `children?` | `ReactNode` |  | Label of the button, usually the filter category, such as Status or Owner. Figma `label`. |
| `count?` | `string` |  | Number of active filters, shown after the label. Omit it to show no count; show it only when at least one filter is active. Figma `count`, shown with `showCount`. The count is part of the accessible name only as bare text, so pass an `aria-label` such as "Status, 2 filters applied". |
| `endIcon?` | `ReactNode` | `<CaretDownIcon />` | Icon shown after the count, which tells users the button opens a panel. Figma `endIcon`. The default caret points up while the panel is open and down when it closes; a custom icon does not change. |
| `showEndIcon?` | `boolean` | `true` | Shows `endIcon`. Figma `showEndIcon`. |
<!-- props:end -->

The fixed value set is the exported constant `FilterButtonSize`.

## Behavior and accessibility

- `variant` and `color` are fixed to outlined and neutral, and the icon-only mode (`iconButton`, `icon`) is not available. All other `Button` props pass through.
- `pressed` shows the Selected look for an applied filter and sets `aria-pressed`. It is left unset while `false`, so the button is not announced as a toggle.
- While the panel of a `Menu` or `Popover` trigger is open, the button shows the active look: darker blue when `pressed`, grey when not.
- The default caret points up while the panel is open and down when it closes. A custom `endIcon` does not change.
- The count is part of the accessible name only as bare text. Pass an `aria-label` such as "Status, 2 filters applied".
- Show `count` only when at least one filter is active.

## Design tokens

Generated from the compiled `FilterButton.shadow.scss`.

<!-- tokens:start -->
| Group | Tokens |
| --- | --- |
| color | `--color-actions-background`, `--color-actions-background-inverse`, `--color-actions-disabled-background`, `--color-actions-disabled-background-inverse`, `--color-actions-disabled-inverse`, `--color-actions-selected-opacity`, `--color-actions-selected-opacity-inverse` |
| corner | `--corner-radius-sm` |
| gap | `--gap-none`, `--gap-xxs` |
| padding | `--padding-none`, `--padding-sm`, `--padding-xxs`, `--padding-xxxs` |
| size | `--size-control-sm` |
| stroke | `--stroke-default` |
| type | `--type-body-sm-font-size`, `--type-body-sm-font-weight`, `--type-body-sm-line-height` |
<!-- tokens:end -->

## Related

- Stories: `Components/Inputs/FilterButton` in Storybook.
- Figma: [FilterButton](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=31100-17897).
- Components: [Button](../Button), [Menu](../Menu), [Popover](../Popover), [ToggleButton](../ToggleButton), [Select](../Select).
