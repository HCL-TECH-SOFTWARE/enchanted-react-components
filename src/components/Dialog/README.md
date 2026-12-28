# Dialog

Shows focused content or a task in front of the page. Built on the Base UI `Dialog`.

## Purpose

A dialog shows a form, settings or details in front of the page. It has a title, a scrollable body and a footer, with optional icon, help button and header actions. Users dismiss it with the close button, Esc or a click outside.

## When to use

- Use it for focused content or a task, such as a form, settings or details.
- For a decision that must be answered before continuing, use [AlertDialog](../AlertDialog).

## Usage

```tsx
import { Dialog } from '@hcl-software/enchanted-react-components';

<Dialog open={open} onOpenChange={setOpen} title="Rename file">
  <input aria-label="Name" />
</Dialog>
```

## Props

Generated from `Dialog.tsx` by `npm run readme:components`. Edit the TSDoc there, not this table.

<!-- props:start -->
`DialogProps` `extends Omit<ComponentProps<typeof BaseDialog.Root>, 'children'>`. Props of the base type pass through.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size?` | `DialogSizeType` | `DialogSize.Small` | Width of the dialog. |
| `title?` | `string` |  | Title text, rendered as the dialog heading. Figma `title`. |
| `children?` | `ReactNode` |  | Body of the dialog. It is the accessible description. Figma `content`. |
| `footer?` | `ReactNode` |  | Footer content, usually buttons. Omit it for the default Cancel and OK buttons. Figma `footer`. |
| `headerActions?` | `ReactNode` |  | Actions shown at the end of the header, before the close button. Figma `headerActions`. |
| `icon?` | `ReactNode` |  | Icon shown before the title while `showIcon` is on. Figma `icon`. |
| `showClose?` | `boolean` | `true` | Shows the close button in the header. It sets no accessible name by itself, see `closeLabel`. |
| `showFooter?` | `boolean` | `true` | Shows the footer. |
| `showHeaderActions?` | `boolean` | `false` | Shows `headerActions`. |
| `showHelpButton?` | `boolean` | `false` | Shows a help button next to the title. Pass `onHelpClick` to react to it. |
| `showIcon?` | `boolean` | `false` | Shows `icon` before the title. |
| `onHelpClick?` | `() => void` |  | Called when the help button is clicked. |
| `closeLabel?` | `string` | `'Close'` | Accessible name of the close button. Not a Figma property; it exists so the label can be translated. |
| `helpLabel?` | `string` | `'Help'` | Accessible name of the help button. Not a Figma property; it exists so the label can be translated. |
| `className?` | `string` |  | Class name for the dialog popup. |
| `popupProps?` | `Omit<ComponentProps<typeof BaseDialog.Popup>, 'children' \| 'className'>` |  | Extra props for the dialog popup element, for example `role: 'alertdialog'`. The component's own `className` and `data-size` take precedence. |
<!-- props:end -->

The fixed value set is the exported constant `DialogSize`.

## Behavior and accessibility

- Props of the Base UI `Dialog.Root` (`open`, `defaultOpen`, `onOpenChange`, `modal`, ...) pass through.
- The title is the dialog heading and the body is its accessible description.
- It renders into the `ThemeProvider` boundary so it keeps its tokens and styles.
- The close button is named by `closeLabel` (default `Close`) and the help button by `helpLabel` (default `Help`), so they can be translated.
- Without a `footer`, it shows a Cancel and an OK button that close the dialog.
- The body scrolls and is focusable only while it overflows, so keyboard users can scroll it.
- The Figma `scrollPosition` property has no prop: it follows the scroll state of the content.
- Extra props for the popup element, for example `role: 'alertdialog'`, go through `popupProps`.

## Design tokens

Generated from the compiled `Dialog.shadow.scss`.

<!-- tokens:start -->
| Group | Tokens |
| --- | --- |
| body | `--body-md-font-size`, `--body-md-font-weight`, `--body-md-line-height` |
| color | `--color-background-overlay`, `--color-background-primary`, `--color-border-secondary`, `--color-text-primary` |
| corner | `--corner-radius-lg` |
| font | `--font-family` |
| gap | `--gap-md`, `--gap-none`, `--gap-sm` |
| heading | `--heading-md-font-size`, `--heading-md-font-weight`, `--heading-md-line-height` |
| letter | `--letter-spacing-default` |
| padding | `--padding-lg`, `--padding-none`, `--padding-xl`, `--padding-xs`, `--padding-xxxs`, `--padding-xxxxs` |
| shadow | `--shadow-24` |
| size | `--size-icon-md` |
| stroke | `--stroke-default` |
| z | `--z-index-modal`, `--z-index-overlay`, `--z-index-raised` |
<!-- tokens:end -->

## Related

- Stories: `Components/Feedback/Dialog` in Storybook.
- Figma: [Dialog](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3--POC-?node-id=29243-2756).
- Components: [AlertDialog](../AlertDialog), [Panel](../Panel), [Button](../Button).
