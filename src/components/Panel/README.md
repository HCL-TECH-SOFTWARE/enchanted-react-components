# Panel

Shows supplementary content next to the main view, inline and non-modal. It has no Base UI primitive, so it renders an `aside`.

## Purpose

A panel holds content such as a form, item details, navigation or a page tree beside the main view. It has an optional header, a scrolling body, an optional footer and an optional resize handle. It fills the height of its container.

## When to use

- Use it for supplementary content that sits inline next to the main view.
- For content that blocks the page, use [Dialog](../Dialog).

## Usage

```tsx
import { Panel } from '@hcl-software/enchanted-react-components';

<Panel title="Details" resizable onClose={() => setOpen(false)}>
  Panel content
</Panel>
```

## Props

Generated from `Panel.tsx` by `npm run readme:components`. Edit the TSDoc there, not this table.

<!-- props:start -->
`PanelProps` `extends ComponentProps<'aside'>`. Props of the base type pass through.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size?` | `PanelSizeType` | `PanelSize.Medium` | Header and spacing scale. |
| `placement?` | `PanelPlacementType` | `PanelPlacement.Start` | Side of the main view the panel sits on. The divider and resize handle face the main view, and `start` and `end` flip in right-to-left layouts. |
| `resizable?` | `boolean` | `false` | Shows a DragHandle on the divider so users can change the width (240 to 640px, 320px by default). The handle is a keyboard-operable `separator`: arrow keys resize in 16px steps, Home and End jump to the limits, Enter collapses to the minimum or restores the earlier width, and a double click resets the width. |
| `disablePadding?` | `boolean` | `false` | Removes the content padding, for full-bleed content such as lists, trees or media. |
| `title?` | `string` |  | Title text, rendered as the panel heading and its accessible name. Figma `title`. |
| `children?` | `ReactNode` |  | Body of the panel. It scrolls while the header and footer stay in place. Figma `content`. |
| `footer?` | `ReactNode` |  | Footer content, usually buttons. Shown while `showFooter` is on. Figma `footer`. |
| `headerActions?` | `ReactNode` |  | Actions shown at the end of the header, before the close button. Omit it for the default launch (open in new window) icon button; pass `onLaunchClick` to react to it. Figma `headerActions`. |
| `icon?` | `ReactNode` |  | Icon shown before the title while `showIcon` is on, at 20×20px in both sizes. Figma `icon`. |
| `showHeader?` | `boolean` | `true` | Shows the header. |
| `showBackButton?` | `boolean` | `false` | Shows a back button before the title, for drill-in views. Pass `onBackClick` to react to it. |
| `showIcon?` | `boolean` | `false` | Shows `icon` before the title. |
| `showHelp?` | `boolean` | `false` | Shows a help button after the title. Pass `onHelpClick` to react to it. |
| `showHeaderActions?` | `boolean` | `true` | Shows `headerActions`, or the default launch button when none is given. |
| `showClose?` | `boolean` | `true` | Shows the close button in the header. Pass `onClose` to react to it. Not a Figma property (the design always shows the close button); it exists for panels that cannot be closed. |
| `showFooter?` | `boolean` | `false` | Shows `footer`, for actions when changes need explicit saving. |
| `showDivider?` | `boolean` | `true` | Shows the divider on the side facing the main view. |
| `onBackClick?` | `() => void` |  | Called when the back button is clicked. |
| `onHelpClick?` | `() => void` |  | Called when the help button is clicked. |
| `onLaunchClick?` | `() => void` |  | Called when the default launch button is clicked. Ignored when `headerActions` is passed. |
| `onClose?` | `() => void` |  | Called when the close button is clicked. The panel does not hide itself. |
| `onWidthChange?` | `(width: number) => void` |  | Called with the new width in pixels while a resizable panel is resized. |
| `backLabel?` | `string` | `'Back'` | Accessible name of the back button. Not a Figma property; it exists so the label can be translated. |
| `helpLabel?` | `string` | `'Help'` | Accessible name of the help button. Not a Figma property; it exists so the label can be translated. |
| `launchLabel?` | `string` | `'Open in new window'` | Accessible name of the default launch button. Not a Figma property; it exists so the label can be translated. |
| `closeLabel?` | `string` | `'Close'` | Accessible name of the close button. Not a Figma property; it exists so the label can be translated. |
| `resizeLabel?` | `string` |  | Accessible name of the resize handle. Not a Figma property; it exists so the label can be translated. Defaults to `Resize` followed by the title. |
<!-- props:end -->

The fixed value sets are the exported constants `PanelSize` and `PanelPlacement`.

## Behavior and accessibility

- It renders an `aside` labelled by its title when the header is shown. Other props pass to the `aside`.
- The body scrolls while the header and footer stay in place.
- `onClose` reports the click on the close button. The panel does not hide itself.
- `onLaunchClick` applies to the default launch button and is ignored when `headerActions` is passed.
- With `resizable`, a [DragHandle](../DragHandle) on the divider changes the width (240 to 640px, 320px by default). It is a keyboard-operable `separator`: arrow keys resize in 16px steps, Home and End jump to the limits, Enter collapses to the minimum or restores the earlier width, and a double click resets the width.
- `start` and `end` placement flip in right-to-left layouts.
- The button and handle labels (`backLabel`, `helpLabel`, `launchLabel`, `closeLabel`, `resizeLabel`) exist so they can be translated. They are not Figma properties.
- Hover, focus and active looks are applied automatically and have no prop.

## Design tokens

Generated from the compiled `Panel.shadow.scss`.

<!-- tokens:start -->
| Group | Tokens |
| --- | --- |
| color | `--color-background-canvas`, `--color-border-secondary`, `--color-text-primary` |
| font | `--font-family` |
| gap | `--gap-md`, `--gap-none`, `--gap-sm` |
| heading | `--heading-md-font-size`, `--heading-md-font-weight`, `--heading-md-line-height` |
| letter | `--letter-spacing-default` |
| padding | `--padding-lg`, `--padding-md`, `--padding-none`, `--padding-xl`, `--padding-xs`, `--padding-xxxs`, `--padding-xxxxs` |
| size | `--size-icon-md` |
| stroke | `--stroke-default` |
| type | `--type-heading-sm-font-size`, `--type-heading-sm-font-weight`, `--type-heading-sm-line-height` |
| z | `--z-index-raised` |
<!-- tokens:end -->

## Related

- Stories: `Components/Data Display/Panel` in Storybook.
- Figma: [Panel](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=1509-110864).
- Components: [Dialog](../Dialog), [DragHandle](../DragHandle), [SectionHeader](../SectionHeader).
