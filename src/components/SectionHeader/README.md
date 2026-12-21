# SectionHeader

Compact header of a work area, panel or document view. It has no Base UI primitive, so it renders a `header` element.

## Purpose

A section header holds a back button, icon, title and help button at the start, a `tabs` slot that fills the free space, an `actions` slot, a close button and an optional bottom divider. It adds no state: every control reports through a callback.

## When to use

- Place it above the content of a work area, panel or document view.
- Put a `TabsDynamic` in the `tabs` slot (see [TabsDynamic](../TabsDynamic)), and set the same `surface` on it, because the header does not pass it down.
- Its `medium` size matches the header of a [Panel](../Panel).

## Usage

```tsx
import { SectionHeader } from '@hcl-software/enchanted-react-components';

<SectionHeader
  title="Pricing"
  icon={<RocketIcon />}
  tabs={<TabsDynamic surface="canvas">...</TabsDynamic>}
  actions={<Button iconButton icon={<LaunchIcon />} aria-label="Maximize" variant="text" color="neutral" />}
  onClose={closeArea}
/>
```

## Props

Generated from `SectionHeader.tsx` by `npm run readme:components`. Edit the TSDoc there, not this table.

<!-- props:start -->
`SectionHeaderProps` `extends Omit<ComponentProps<'header'>, 'title'>`. Props of the base type pass through.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size?` | `SectionHeaderSizeType` | `SectionHeaderSize.Small` | Height and spacing of the header. Figma `size`. |
| `surface?` | `SectionHeaderSurfaceType` | `SectionHeaderSurface.Canvas` | Background of the header. Figma `surface`. Set the same `surface` on the `TabsDynamic` in the `tabs` slot, because the header does not pass it down. |
| `title?` | `string` |  | Title text, rendered as a heading. Figma `title`. |
| `titleLevel?` | `SectionHeaderTitleLevel` | `2` | Heading level of the title. Not a Figma property; pick the level that fits the page outline. |
| `showTitle?` | `boolean` | `true` | Shows the start group: back button, icon, title and help button. Turn it off when the tabs replace the title. Figma `showTitle`. |
| `showBackButton?` | `boolean` | `false` | Shows a back button before the title. Pass `onBackClick` to react to it. Figma `showBackButton`. |
| `showIcon?` | `boolean` | `true` | Shows `icon` before the title. Figma `showIcon`. |
| `icon?` | `ReactNode` |  | Icon shown before the title while `showIcon` is on. Figma `icon`. |
| `showHelp?` | `boolean` | `false` | Shows a help button after the title. Pass `onHelpClick` to react to it. Figma `showHelp`. |
| `tabs?` | `ReactNode` |  | Flexible content between the title and the actions, usually a `TabsDynamic`. It fills the free space, so leave it empty to push the actions to the end. Figma `tabs`. |
| `showActions?` | `boolean` | `true` | Shows `actions`. Figma `showActions`. |
| `actions?` | `ReactNode` |  | Icon-only Buttons for the area, such as maximize or dock. Give each an `aria-label` and a Tooltip. Figma `actions`. |
| `showClose?` | `boolean` | `true` | Shows the close button at the end. Pass `onClose` to react to it. Figma `showClose`. |
| `showDivider?` | `boolean` | `true` | Shows a line at the bottom edge. Figma `showDivider`. |
| `onBackClick?` | `() => void` |  | Called when the back button is clicked. |
| `onHelpClick?` | `() => void` |  | Called when the help button is clicked. |
| `onClose?` | `() => void` |  | Called when the close button is clicked. |
| `backLabel?` | `string` | `'Back'` | Accessible name and tooltip of the back button. Not a Figma property; it exists so the label can be translated. |
| `helpLabel?` | `string` | `'Help'` | Accessible name and tooltip of the help button. Not a Figma property; it exists so the label can be translated. |
| `closeLabel?` | `string` | `'Close'` | Accessible name and tooltip of the close button. Not a Figma property; it exists so the label can be translated. |
<!-- props:end -->

The fixed value sets are the exported constants `SectionHeaderSize` and `SectionHeaderSurface`.

## Behavior and accessibility

- The title is a heading. `titleLevel` (1 to 6, default 2) is not a Figma property: pick the level that fits the page outline.
- The back, help and close buttons are icon-only [Button](../Button)s with a [Tooltip](../Tooltip). Their accessible name and tooltip come from `backLabel`, `helpLabel` and `closeLabel`, so they can be translated.
- Give each button in `actions` an `aria-label` and a Tooltip.
- The `tabs` slot is always rendered. Left empty, it is the flexible space that pushes the actions to the end.
- `showTitle` turns off the whole start group (back button, icon, title and help button).

## Design tokens

Generated from the compiled `SectionHeader.shadow.scss`.

<!-- tokens:start -->
| Group | Tokens |
| --- | --- |
| color | `--color-background-canvas`, `--color-background-primary`, `--color-border-secondary`, `--color-text-primary` |
| font | `--font-family` |
| gap | `--gap-md`, `--gap-sm` |
| heading | `--heading-md-font-size`, `--heading-md-font-weight`, `--heading-md-line-height`, `--heading-sm-font-size`, `--heading-sm-font-weight`, `--heading-sm-line-height` |
| letter | `--letter-spacing-default` |
| padding | `--padding-lg`, `--padding-md`, `--padding-none`, `--padding-xl`, `--padding-xs`, `--padding-xxxs` |
| size | `--size-control-md`, `--size-icon-md` |
| stroke | `--stroke-default` |
<!-- tokens:end -->

## Related

- Stories: `Components/Navigation/SectionHeader` in Storybook.
- Figma: [SectionHeader](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=30692-6888).
- Components: [Panel](../Panel), [TabsDynamic](../TabsDynamic), [Button](../Button), [Tooltip](../Tooltip).
