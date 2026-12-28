# Toast

Short messages that appear over the page and close by themselves. Built on the Base UI `Toast`.

## Purpose

A toast reports the result of an action or a background event, such as a save that finished or a request that failed. You do not render a toast by hand: wrap the app in `ToastProvider` once, then call `useToast()` anywhere under it to show one.

## When to use

- Use it for brief feedback that does not need an answer. Keep the message to one short sentence.
- Pick `type` for the icon and color: `warning` (the default), `info`, `error` or `success`.

## Usage

```tsx
import { ToastProvider, ToastType, useToast } from '@hcl-software/enchanted-react-components';

// Once, inside the ThemeProvider
<ToastProvider>
  <App />
</ToastProvider>;

// Anywhere under it
const toast = useToast();
toast.add({ type: ToastType.Success, message: 'Saved.' });
```

`useToast()` returns `add(options)`, which returns the toast id, `update(toastId, options)` and `close(toastId?)`. `close` without an id closes every toast.

## Props

Toast has no `ToastProps`. Its public API is `ToastProvider` (props below) and `useToast` (options of `add` below). Generated from `Toast.tsx` by `npm run readme:components`. Edit the TSDoc there, not these tables.

<!-- props:start -->
### ToastProviderProps

`ToastProviderProps` `extends Omit<ComponentProps<typeof BaseToast.Provider>, 'toastManager'>`. Props of the base type pass through.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `closeLabel?` | `string` |  | Accessible name of the close button on a toast that shows one. |
| `className?` | `string` |  | Extra class name for the viewport that holds the toasts. |

### ToastOptions

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `message` | `string` |  | Text of the toast. Keep it to one short sentence. Figma `message`. |
| `type?` | `ToastTypeType` | `ToastType.Warning` | Type of the toast: the icon and the color of the toast. |
| `actionLabel?` | `string` |  | Label of the action button. The button shows only when this is set. Figma `showButton`, whose label is the text of this option. |
| `onAction?` | `() => void` |  | Called when the action button is clicked. The toast does not close by itself. |
| `showClose?` | `boolean` | `false` | Shows a close button. |
| `timeout?` | `number` |  | Time in ms before the toast closes. `0` keeps it open until it is closed. Falls back to the `timeout` of the ToastProvider. |
| `priority?` | `'low' \| 'high'` | `'low'` | How assistive technology announces the toast: `low` is polite, `high` interrupts. Use `high` only for urgent messages. |
| `onClose?` | `() => void` |  | Called when the toast closes, by its timeout, a close button or a swipe. |
<!-- props:end -->

The fixed value set is the exported constant `ToastType`.

## Behavior and accessibility

- Place `ToastProvider` once, inside the `ThemeProvider`. The toasts show in one viewport at the bottom right of the screen.
- A toast closes after 5 seconds unless you set `timeout`. `timeout: 0` keeps it open until it is closed.
- The viewport shows up to 3 toasts. Older ones are hidden.
- A toast can be swiped down or to the right to dismiss it. Press `F6` to move focus to the toasts.
- `priority` sets how a screen reader announces it: `low` is polite and `high` interrupts. Use `high` only for urgent messages.
- The action button shows only when `actionLabel` is set. Clicking it calls `onAction` and does not close the toast.
- `closeLabel` is the accessible name of the close button, which shows when `showClose` is set.

## Design tokens

Generated from the compiled `Toast.shadow.scss`.

<!-- tokens:start -->
| Group | Tokens |
| --- | --- |
| color | `--color-background-error-inverse`, `--color-background-info-inverse`, `--color-background-success-inverse`, `--color-background-warning-inverse`, `--color-error-inverse`, `--color-info-inverse`, `--color-success-inverse`, `--color-text-primary-inverse-persist`, `--color-warning-inverse` |
| corner | `--corner-radius-lg` |
| gap | `--gap-md`, `--gap-sm` |
| padding | `--padding-md`, `--padding-xs`, `--padding-xxxs`, `--padding-xxxxs` |
| shadow | `--shadow-6` |
| size | `--size-control-md`, `--size-icon-md` |
| toast | `--toast-width` |
| type | `--type-body-md-font-size`, `--type-body-md-font-weight`, `--type-body-md-line-height`, `--type-font-family`, `--type-letter-spacing-default` |
| z | `--z-index-toast` |
<!-- tokens:end -->

## Related

- Stories: `Components/Feedback/Toast` in Storybook.
- Figma: [Toast](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=1519-114494).
- Components: [ProgressToast](../ProgressToast) for the progress of a background operation.
