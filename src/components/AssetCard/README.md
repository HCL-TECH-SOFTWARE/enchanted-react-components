# AssetCard

A card that shows an asset or folder in a grid: preview, title, description and actions. It has no Base UI primitive; it renders a `div`.

## Purpose

An asset card shows one asset with an optional preview, a title, a description, a selection checkbox, a favorite toggle and an actions menu. The title is the one element that opens the asset, and its hit area covers the whole card.

## When to use

- Use it for the grid view of assets or folders. For the list view of the same items, use a table: [Table](../Table).
- Pass an [Avatar](../Avatar) with `size="thumbnail"` as the `preview` to show an image or the content-type icon.
- Open the asset through `href` (a link) or `onOpen` (a button).

## Usage

```tsx
import { AssetCard } from '@hcl-software/enchanted-react-components';

<AssetCard title="Product photo.jpg" description="JPEG, 2.1 MB" onOpen={openAsset} />
```

## Props

Generated from `AssetCard.tsx` by `npm run readme:components`. Edit the TSDoc there, not this table.

<!-- props:start -->
`AssetCardProps` `extends Omit<ComponentProps<'div'>, 'title'>`. Props of the base type pass through.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant?` | `AssetCardVariantType` | `AssetCardVariant.Filled` | Surface of the card: `filled`, `outlined` or `quiet`. |
| `titlePosition?` | `AssetCardTitlePositionType` | `AssetCardTitlePosition.Top` | Whether the title row sits above (`top`) or below (`bottom`) the preview. The DOM order stays the same, so keyboard and screen reader order do not change. |
| `title` | `string` |  | Name of the asset, shown as the title. Figma `title`. It is also used in the accessible names of the controls. |
| `description?` | `string` |  | Description under the title, such as the file type and date. Omit it to hide it. Figma `description` and `showDescription`: show it on all cards of a grid or on none. |
| `href?` | `string` |  | Link target of the title. When set, the title is a link whose hit area covers the whole card. Use it, or `onOpen`, to let users open the asset. Ignored while the card is disabled. |
| `onOpen?` | `() => void` |  | Called when the title is activated and `href` is not set. The title is then a button whose hit area covers the whole card. Ignored while the card is disabled. |
| `preview?` | `ReactNode` |  | Preview of the asset, usually an `Avatar` with `size="thumbnail"` that shows an image or the content-type icon. Omit it for a compact card, for example for folders. Figma `preview` and `showPreview`. It stretches to fill the preview area. |
| `selected?` | `boolean` |  | Whether the card is selected. Makes the card controlled. Figma `selected`. Maps to `data-selected` and checks the checkbox; the tint alone is not enough, so keep the checkbox visible. |
| `defaultSelected?` | `boolean` | `false` | Initial selection of an uncontrolled card. |
| `onSelectedChange?` | `(selected: boolean) => void` |  | Called with the new selection when the user toggles the checkbox. |
| `disabled?` | `boolean` | `false` | Whether the card is disabled. Figma `disabled`. It dims the card and disables the checkbox, favorite toggle, menu button and title. |
| `showCheckbox?` | `boolean` | `true` | Shows the selection checkbox. Figma `showCheckbox`. |
| `showFavoriteToggle?` | `boolean` | `true` | Shows the favorite toggle. Figma `showFavoriteToggle`. |
| `favorite?` | `boolean` |  | Whether the asset is a favorite. Makes the toggle controlled. |
| `defaultFavorite?` | `boolean` | `false` | Initial favorite state of an uncontrolled toggle. |
| `onFavoriteChange?` | `(favorite: boolean) => void` |  | Called with the new favorite state when the user presses the toggle. |
| `menuItems?` | `ReactNode` |  | Items of the actions menu, for example `ListItem` rows. When set, a menu button shows in the header. Figma `menuButton` and `showMenuButton`. |
| `menuProps?` | `Omit<MenuProps, 'trigger' \| 'children'>` |  | Props passed to the actions Menu, such as `onOpenChange` or `align`. |
| `lockedBy?` | `string` |  | Name of the person who locked the asset. When set, a lock notice shows on the preview. Figma `username` and `showLockNotice`. |
| `time?` | `string` |  | Time shown in a notice on the preview, such as a video duration. Figma `time` and `showTime`. |
| `timeIcon?` | `ReactNode` |  | Icon before the time. Defaults to a clock. Figma `timeIcon`. It is decorative. |
<!-- props:end -->

The fixed value sets are the exported constants `AssetCardVariant` and `AssetCardTitlePosition`.

## Behavior and accessibility

- The root is a `div`. Pass `role="gridcell"` (or render the card inside an `li`) as the surrounding list or grid needs. `aria-selected` is set only on roles where it is valid, and `aria-disabled` on those roles while disabled.
- The title is a link with `href`, a button with `onOpen`, and plain text otherwise or while `disabled`. Its hit area covers the card while the checkbox, favorite toggle and menu button stay above it.
- `selected` makes the card controlled and `defaultSelected` starts an uncontrolled one. The tint alone does not show the selection, so keep the checkbox visible.
- The checkbox, favorite toggle and menu button get accessible names from the title: `Select <title>`, `Favorite <title>` and `More actions for <title>`.
- `disabled` dims the card and disables the checkbox, favorite toggle, menu button and title.
- `titlePosition` changes only the visual order. The DOM order stays the same.
- The lock notice (`lockedBy`) and the time notice (`time`) show only when there is a `preview`. The notice icons are decorative.

## Design tokens

Generated from the compiled `AssetCard.shadow.scss`.

<!-- tokens:start -->
| Group | Tokens |
| --- | --- |
| color | `--color-actions-active-opacity`, `--color-actions-background`, `--color-actions-disabled-background`, `--color-actions-focus`, `--color-actions-hover-opacity`, `--color-actions-selected-opacity`, `--color-actions-selected-opacity-active`, `--color-actions-selected-opacity-hover`, `--color-background-overlay`, `--color-background-primary`, `--color-background-secondary`, `--color-border-disabled`, `--color-border-secondary`, `--color-text-disabled`, `--color-text-primary`, `--color-text-secondary`, `--color-text-secondary-inverse` |
| corner | `--corner-radius-lg`, `--corner-radius-md`, `--corner-radius-sm` |
| gap | `--gap-none`, `--gap-sm`, `--gap-xxs`, `--gap-xxxs` |
| padding | `--padding-md`, `--padding-none`, `--padding-sm`, `--padding-xs`, `--padding-xxs` |
| size | `--size-icon-sm` |
| stroke | `--stroke-default`, `--stroke-focus` |
| type | `--type-body-md-font-size`, `--type-body-md-font-weight`, `--type-body-md-line-height`, `--type-body-sm-font-size`, `--type-body-sm-font-weight`, `--type-body-sm-line-height`, `--type-caption-font-size`, `--type-caption-font-weight`, `--type-caption-line-height`, `--type-font-family`, `--type-letter-spacing-default` |
| z | `--z-index-raised` |
<!-- tokens:end -->

## Related

- Stories: `Components/Data display/AssetCard` in Storybook.
- Figma: [AssetCard](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=30259-20092).
- Components: [Avatar](../Avatar), [Checkbox](../Checkbox), [ToggleButton](../ToggleButton), [Menu](../Menu), [Table](../Table).
