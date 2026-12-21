# ProgressToast

Shows the progress of an operation that runs in the background, such as a bulk upload. It does not use the Base UI `Toast`; it renders a plain `div`.

## Purpose

A progress toast shows an overall status in the header and one item per file in a list below. Update `status`, `title` and the items in place as the operation advances.

## When to use

- Use it for an operation that takes a while. For actions that finish at once, use [Toast](../Toast).
- Fill the list with [ProgressListItem](../ProgressListItem)s inside a `ul`. A list taller than the area scrolls.
- Place and dismiss it from your own code: the library toast provider shows message toasts only.

## Usage

```tsx
import { ProgressListItem, ProgressToast, ProgressToastStatus } from '@hcl-software/enchanted-react-components';

<ProgressToast status={ProgressToastStatus.Processing} totalFileSize="4.2 MB" durationLeft="2 min">
  <ul>
    <ProgressListItem fileName="Report.pdf" fileSize="1.2 MB" />
  </ul>
</ProgressToast>
```

## Props

Generated from `ProgressToast.tsx` by `npm run readme:components`. Edit the TSDoc there, not this table.

<!-- props:start -->
`ProgressToastProps` `extends Omit<ComponentProps<'div'>, 'title'>`. Props of the base type pass through.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `status?` | `ProgressToastStatusType` | `ProgressToastStatus.Processing` | Where the operation is. It sets the icon and the default title. |
| `expanded?` | `boolean` | `true` | Shows the subheader and the list. When `false` only the header shows. Figma `expanded`. It is controlled: change it from `onExpandedChange`. |
| `onExpandedChange?` | `(expanded: boolean) => void` |  | Called with the next value when the expand button is clicked. |
| `title?` | `string` |  | Summary of the operation. Each status has a default. Figma `title`. |
| `totalFileSize?` | `string` |  | Total size of the items, such as "12.4 MB". Figma `totalFileSize`. |
| `durationLeft?` | `string` |  | Time left, such as "27 min 45 sec". Figma `durationLeft`. |
| `showSubheader?` | `boolean` | `true` | Shows the subheader with the total size, the time left and the "Cancel all" button. Figma `showSubheader`. |
| `showPauseButton?` | `boolean` | `true` | Shows the pause button while the status is `processing` or `paused`. The other statuses have none. Figma `showPauseButton`. |
| `showExpandButton?` | `boolean` | `true` | Shows the button that expands and collapses the toast. Figma `showExpandButton`. |
| `onPause?` | `() => void` |  | Called when the pause button is clicked. It pauses, or resumes when the status is `paused`. |
| `onCancelAll?` | `() => void` |  | Called when "Cancel all" is clicked. |
| `onClose?` | `() => void` |  | Called when the close button is clicked. The close button shows only when this is set. What closing means, such as dismissing the toast or cancelling the pending items, depends on the product. |
| `pauseLabel?` | `string` |  | Label of the pause button. Replace it to translate it. Defaults to "Pause", or "Resume" when paused. |
| `cancelAllLabel?` | `string` | `'Cancel all'` | Label of the "Cancel all" button. |
| `expandLabel?` | `string` | `'View upload details'` | Accessible name of the expand button while the toast is collapsed. |
| `collapseLabel?` | `string` | `'Hide upload details'` | Accessible name of the expand button while the toast is expanded. |
| `closeLabel?` | `string` | `'Close'` | Accessible name of the close button. |
| `children?` | `ReactNode` |  | The items of the list: ProgressListItems inside a `ul`. A list taller than the area scrolls. |
<!-- props:end -->

The fixed value set is the exported constant `ProgressToastStatus`.

## Behavior and accessibility

- The root has `role="group"` and is named by the title.
- Each status has a default title, used when `title` is not set. `processing` shows a progress ring and the other statuses show an icon.
- `expanded` is controlled: change it from `onExpandedChange`. The expand button sets `aria-expanded` and `aria-controls`.
- The pause button shows only while the status is `processing` or `paused`, and reads "Resume" when paused.
- The close button shows only when `onClose` is set.
- The expand and close buttons show their labels as a [Tooltip](../Tooltip). The labels (`pauseLabel`, `cancelAllLabel`, `expandLabel`, `collapseLabel`, `closeLabel`) can be replaced to translate them.

## Design tokens

Generated from the compiled `ProgressToast.shadow.scss`.

<!-- tokens:start -->
| Group | Tokens |
| --- | --- |
| color | `--color-actions-default-inverse`, `--color-background-primary`, `--color-background-primary-inverse`, `--color-background-secondary`, `--color-border-secondary`, `--color-error-inverse`, `--color-success-inverse`, `--color-text-primary`, `--color-text-secondary` |
| corner | `--corner-radius-lg` |
| gap | `--gap-md`, `--gap-sm`, `--gap-xxs` |
| padding | `--padding-md`, `--padding-xs`, `--padding-xxs`, `--padding-xxxs`, `--padding-xxxxs` |
| shadow | `--shadow-6` |
| size | `--size-control-md`, `--size-icon-md` |
| stroke | `--stroke-default` |
| toast | `--toast-progress-list-height`, `--toast-width` |
| type | `--type-body-md-font-size`, `--type-body-md-font-weight`, `--type-body-md-line-height`, `--type-caption-font-size`, `--type-caption-font-weight`, `--type-caption-line-height`, `--type-font-family`, `--type-letter-spacing-default` |
<!-- tokens:end -->

## Related

- Stories: `Components/Feedback/ProgressToast` in Storybook.
- Figma: [ProgressToast](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=3325-42432).
- Components: [ProgressListItem](../ProgressListItem), [Toast](../Toast), [Tooltip](../Tooltip).
