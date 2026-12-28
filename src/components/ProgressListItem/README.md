# ProgressListItem

Shows one file or operation of a list of uploads with its name, size and status. It has no Base UI primitive, so it renders a native `li`.

## Purpose

A progress list item shows where one upload or operation is: `processing`, `pending`, `success` or `error`. It shows a thumbnail, the name, an optional size, a status text and an optional action button.

## When to use

- Use it inside a [ProgressToast](../ProgressToast), or on its own below a drop zone.
- Render the items in a list: a `ul` or any element with `role="list"`.

## Usage

```tsx
import { ProgressListItem, ProgressListItemStatus } from '@hcl-software/enchanted-react-components';

<ul>
  <ProgressListItem status={ProgressListItemStatus.Success} fileName="Report.pdf" fileSize="1.2 MB" />
</ul>
```

## Props

Generated from `ProgressListItem.tsx` by `npm run readme:components`. Edit the TSDoc there, not this table.

<!-- props:start -->
`ProgressListItemProps` `extends Omit<ComponentProps<'li'>, 'children'>`. Props of the base type pass through.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `status?` | `ProgressListItemStatusType` | `ProgressListItemStatus.Processing` | Where the item is in its process. |
| `fileName?` | `string` |  | Name of the file or operation. It is cut with an ellipsis when it does not fit. Figma `fileName`. |
| `fileSize?` | `string` |  | Size of the file, such as "12.4 KB". Figma `size`; renamed to avoid a clash with sizes in the library. |
| `showSize?` | `boolean` | `true` | Shows the file size. Figma `showSize`. |
| `statusText?` | `string` |  | Text that describes the status, such as "Uploading...". Replace it to translate it or to word it for another kind of operation. Each status has a default. |
| `link?` | `ReactNode` |  | Content shown after the status text of an item, such as a "Learn more" link for a failure. Figma `link`, which only the `error` status shows. |
| `thumbnailSrc?` | `string` |  | URL of the thumbnail. The `error` status shows an image icon instead. Without a URL the avatar shows the image icon. |
| `progress?` | `number` |  | How far the process is, from 0 to 100, for `processing` and `pending` items. Leave it out when the duration is unknown: the ring then turns without an end. |
| `onAction?` | `() => void` |  | Called when the action button is clicked. The button shows only when this is set, and only while the item is hovered, focused or pressed. Figma `actionButton`. What it does depends on the status: stop, view the location, or retry. |
| `actionLabel?` | `string` |  | Accessible name of the action button. Each status has a default: "Stop uploading", "View location" or "Retry upload". |
| `showDivider?` | `boolean` | `true` | Draws a line under the item. Figma `showDivider`. |
<!-- props:end -->

The fixed value set is the exported constant `ProgressListItemStatus`.

## Behavior and accessibility

- Each status has a default status text ("Uploading...", "Waiting...", "Uploaded.", "Upload failed."). Set `statusText` to translate it or word it for another operation.
- The action button shows only when `onAction` is set, and only while the item is hovered, focused or pressed. What it does depends on the status: stop, view the location, or retry.
- The action button is icon-only. Its `actionLabel` is its accessible name (defaults: "Stop uploading", "View location", "Retry upload") and also shows as a [Tooltip](../Tooltip). Keyboard focus lands on this button.
- `progress` (0 to 100) applies to `processing` and `pending` items. Leave it out when the duration is unknown and the ring turns without an end.
- The `error` status shows an image icon in place of the thumbnail, and `link` shows only for `error`.
- The file name is cut with an ellipsis when it does not fit.
- Hover, focus and active looks are applied automatically and have no prop.

## Design tokens

Generated from the compiled `ProgressListItem.shadow.scss`.

<!-- tokens:start -->
| Group | Tokens |
| --- | --- |
| color | `--color-actions-active-opacity`, `--color-actions-focus`, `--color-actions-hover-opacity`, `--color-border-secondary`, `--color-brand-default`, `--color-error-default`, `--color-success-default`, `--color-text-disabled`, `--color-text-primary`, `--color-text-secondary` |
| corner | `--corner-radius-md` |
| gap | `--gap-md`, `--gap-sm`, `--gap-xxs` |
| padding | `--padding-md`, `--padding-none`, `--padding-sm`, `--padding-xxs`, `--padding-xxxs`, `--padding-xxxxs` |
| size | `--size-icon-sm` |
| stroke | `--stroke-default`, `--stroke-focus` |
| type | `--type-body-md-font-size`, `--type-body-md-font-weight`, `--type-body-md-line-height`, `--type-caption-font-size`, `--type-caption-font-weight`, `--type-caption-line-height`, `--type-font-family`, `--type-letter-spacing-default` |
<!-- tokens:end -->

## Related

- Stories: `Components/Feedback/ProgressListItem` in Storybook.
- Figma: [ProgressListItem](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=3325-36787).
- Components: [ProgressToast](../ProgressToast), [Tooltip](../Tooltip), [Avatar](../Avatar), [Progress](../Progress).
