# Alert

Displays an important message that attracts attention without interrupting the current task. It has no Base UI primitive, so it renders a `div`.

## Purpose

An alert shows a message, with an optional title, in one of five types (`warning`, `success`, `error`, `info`, `neutral`) and two variants (`contained` or `outlined`). The type sets the color and the icon. It has a close button, but the component keeps no open state: you remove it yourself in `onClose`.

## When to use

- Use it for an important message that should not interrupt what the user is doing.
- For a brief confirmation that dismisses itself, use [Toast](../Toast).
- When the user has to make a decision, use [Dialog](../Dialog).

## Usage

```tsx
import { Alert, AlertType, AlertVariant } from '@hcl-software/enchanted-react-components';

<Alert type={AlertType.Success} onClose={() => setOpen(false)}>Changes saved.</Alert>

<Alert type={AlertType.Error} variant={AlertVariant.Outlined} showTitle title="Upload failed">
  The file is larger than 10 MB.
</Alert>
```

## Props

Generated from `Alert.tsx` by `npm run readme:components`. Edit the TSDoc there, not this table.

<!-- props:start -->
`AlertProps` `extends Omit<ComponentProps<'div'>, 'title'>`. Props of the base type pass through.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `type?` | `AlertTypeType` | `AlertType.Warning` | What the alert means: `warning`, `success`, `error`, `info` or `neutral`. It sets the color and the icon, so also say it in the text. |
| `variant?` | `AlertVariantType` | `AlertVariant.Contained` | `contained` (tinted fill) or `outlined` (border only). |
| `title?` | `string` |  | Title text, shown in bold before the message while `showTitle` is on. Figma `title`. |
| `children?` | `ReactNode` |  | Message of the alert, shown while `showMessage` is on. Figma `message`. |
| `showTitle?` | `boolean` | `false` | Shows `title`. |
| `showMessage?` | `boolean` | `true` | Shows the message (`children`). |
| `showClose?` | `boolean` | `true` | Shows the close button. Pass `onClose` to dismiss the alert; the component keeps no open state. |
| `onClose?` | `() => void` |  | Called when the close button is clicked. |
| `closeLabel?` | `string` | `'Close'` | Accessible name of the close button. Not a Figma property; it exists so the label can be translated. |
<!-- props:end -->

The fixed value sets are the exported constants `AlertType` and `AlertVariant`.

## Behavior and accessibility

- The role is `status` (a polite live region). An `error` alert defaults to `alert`, which interrupts assistive technology. Set `role` yourself if another type is urgent.
- Color alone must not carry the meaning: the text has to say it.
- The close button is shown by default (`showClose`). It needs `onClose` to do anything.
- `closeLabel` is the accessible name of the close button (default `Close`). Set it to translate the label.
- `title` shows only while `showTitle` is on, and the message (`children`) only while `showMessage` is on.
- All other props go to the root `div`.

## Design tokens

Generated from the compiled `Alert.shadow.scss`.

<!-- tokens:start -->
| Group | Tokens |
| --- | --- |
| color | `--color-actions-default`, `--color-background-canvas`, `--color-background-error`, `--color-background-info`, `--color-background-success`, `--color-background-warning`, `--color-border-secondary`, `--color-error-active`, `--color-error-default`, `--color-error-hover`, `--color-info-active`, `--color-info-default`, `--color-info-hover`, `--color-success-active`, `--color-success-default`, `--color-success-hover`, `--color-text-primary`, `--color-warning-active`, `--color-warning-default`, `--color-warning-hover` |
| corner | `--corner-radius-lg` |
| gap | `--gap-none`, `--gap-xxs` |
| padding | `--padding-xs`, `--padding-xxs`, `--padding-xxxxs` |
| size | `--size-control-sm`, `--size-icon-sm` |
| stroke | `--stroke-default` |
| type | `--type-body-md-font-size`, `--type-body-md-font-weight`, `--type-body-md-line-height`, `--type-font-family`, `--type-label-md-font-weight`, `--type-letter-spacing-default` |
<!-- tokens:end -->

## Related

- Stories: `Components/Feedback/Alert` in Storybook.
- Figma: [Alert](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=1326-452192).
- Components: [Toast](../Toast), [Dialog](../Dialog).
