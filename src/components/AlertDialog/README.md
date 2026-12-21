# AlertDialog

Interrupts the user with a decision they must answer before continuing. It is a [Dialog](../Dialog) with `role="alertdialog"`, so it builds on the Base UI `Dialog`.

## Purpose

An alert dialog asks for a decision, such as confirming a destructive or irreversible action. It has no close button and a click outside does not dismiss it. The user picks a footer action, and Esc acts as cancel.

## When to use

- Use it for a decision that must be answered before continuing. Keep the message short.
- For dismissible content or tasks, use [Dialog](../Dialog).

## Usage

```tsx
import { AlertDialog } from '@hcl-software/enchanted-react-components';

<AlertDialog open={open} onOpenChange={setOpen} title="Delete file?">
  This cannot be undone.
</AlertDialog>
```

## Props

Generated from `AlertDialog.tsx` by `npm run readme:components`. Edit the TSDoc there, not this table.

<!-- props:start -->
`AlertDialogProps` `extends Omit< DialogProps, \| 'size' \| 'showClose' \| 'closeLabel' \| 'showHeaderActions' \| 'headerActions' \| 'modal' \| 'disablePointerDismissal' \| 'popupProps' >`. Props of the base type pass through.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size?` | `AlertDialogSizeType` | `AlertDialogSize.ExtraSmall` | Width of the dialog. |
| `icon?` | `ReactNode` | `<WarningAltIcon />` | Icon shown before the title while `showIcon` is on. Figma `icon`. |
| `showIcon?` | `boolean` | `true` | Shows `icon` before the title. |
| `style?` | `CSSProperties` |  | Inline style for the dialog popup; use it to override tokens for one instance. |
<!-- props:end -->

The fixed value set is the exported constant `AlertDialogSize`.

## Behavior and accessibility

- It is a `Dialog` with `role="alertdialog"`, no close button, pointer dismissal off and the Figma alert defaults. Props, styling and customization are the same as for `Dialog`.
- The close button, header actions, `modal`, `disablePointerDismissal`, `popupProps` and the larger sizes are not available.
- Without a `footer`, it shows a Cancel button and a Submit button (error color). Custom `footer` buttons do not close the dialog: update `open` yourself from their handlers.
- The warning icon shows before the title by default. Change it with `icon` or hide it with `showIcon={false}`.

## Design tokens

Generated from the compiled `AlertDialog.shadow.scss`.

<!-- tokens:start -->
| Group | Tokens |
| --- | --- |
| color | `--color-error-default` |
| size | `--size-icon-md` |
<!-- tokens:end -->

## Related

- Stories: `Components/Feedback/AlertDialog` in Storybook.
- Figma: [AlertDialog](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3--POC-?node-id=29412-1654).
- Components: [Dialog](../Dialog), [Button](../Button).
