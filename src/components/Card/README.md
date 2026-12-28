# Card

Groups content and actions about one subject on a single surface. It has no Base UI primitive, so it renders a `div`.

## Purpose

A card has a header (selection control, avatar, icon, title, description and header actions), a content area and a footer with actions. Each part shows only when you give it content. It comes in three sizes (`size`) that set padding, gaps, avatar and type scale together. It can be selected with a checkbox or a radio.

## When to use

- Use it to group content and actions about one subject.
- For an asset or folder in a grid, use [AssetCard](../AssetCard). For supplementary content next to the main view, use [Panel](../Panel).
- For several selectable cards, use `showCheckbox`. For exactly one selectable card out of several, use `showRadio` inside a [RadioGroup](../RadioGroup).

## Usage

```tsx
import { Button, Card } from '@hcl-software/enchanted-react-components';

<Card
  title="Weekly report"
  description="Updated 2 hours ago"
  headerActions={<Button variant="text" color="neutral" iconButton icon={<DownloadIcon />} aria-label="Download" />}
  footerActions={<Button>Open</Button>}
>
  Revenue grew 4% week over week.
</Card>
```

## Props

Generated from `Card.tsx` by `npm run readme:components`. Edit the TSDoc there, not this table.

<!-- props:start -->
`CardProps` `extends Omit<ComponentProps<'div'>, 'title'>`. Props of the base type pass through.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size?` | `CardSizeType` | `CardSize.Small` | Padding, gaps, avatar and type scale. Switching it updates all of them together. |
| `title?` | `string` |  | Title in the header. Figma `title`. It is also the accessible name of the selection checkbox or radio, so set it whenever `showCheckbox` or `showRadio` is on. |
| `description?` | `string` |  | Text under the title. Omit it to hide it. Figma `description` and `showDescription`. |
| `icon?` | `ReactNode` |  | Icon before the title, shown at 16×16px. Omit it to hide it. It is decorative, so pass it with `aria-hidden`. Figma `icon` and `showIcon`. |
| `avatar?` | `Omit<AvatarProps, 'size'>` |  | Props of the Avatar shown at the start of the header, such as `children` (initials), `src` or `color`. Omit it to hide the avatar. The card sets the avatar `size` from its own `size`, and the avatar is rounded unless `variant` says otherwise. Figma `showAvatar`. |
| `showHeader?` | `boolean` | `true` | Shows the header row (selection control, avatar, icon, title, description and header actions). Figma `showHeader`. |
| `showCheckbox?` | `boolean` | `false` | Shows a checkbox that selects the card. Use it when several cards can be selected. It is checked while the card is selected, and its hit area covers the card. Figma `showCheckbox`. |
| `showRadio?` | `boolean` | `false` | Shows a radio that selects the card. Use it when exactly one of several cards can be selected: render the cards inside a `RadioGroup`, give each a `value`, and the group's value decides which radio is checked and which card looks selected. Its hit area covers the card. Figma `showRadio`. |
| `value?` | `string` |  | Value of the radio inside its `RadioGroup`. Not a Figma property; the radio needs it to be selectable. Defaults to an id generated per card. |
| `headerActions?` | `ReactNode` |  | Actions at the end of the header, usually medium text icon buttons with an `aria-label`. Omit it to hide them. They stay above the card's selection hit area. Figma `headerActions` and `showHeaderActions`. |
| `children?` | `ReactNode` |  | Body of the card. Omit it to hide the content area. Interactive elements in it (links, buttons, inputs) stay above the card's selection hit area. Figma `content` and `showContent`. |
| `footerActions?` | `ReactNode` |  | Actions at the end of the footer, usually an outlined secondary and a contained primary Button. Omit it to hide the footer. They stay above the card's selection hit area. Figma `footerActions`, `showFooter` and `showFooterActions`. |
| `selected?` | `boolean` |  | Whether the card is selected. Makes the selection controlled. Figma `selected`. It sets `data-selected`, adds the 2px selected border and tint, and checks the checkbox; the outline alone is not enough, so show the checkbox or radio too. A radio card takes its checked state from its `RadioGroup` instead, and looks selected while its radio is checked. |
| `defaultSelected?` | `boolean` | `false` | Initial selection of an uncontrolled card. |
| `onSelectedChange?` | `(selected: boolean) => void` |  | Called with the new selection when the user toggles the checkbox. |
| `disabled?` | `boolean` | `false` | Whether the card is disabled. Figma `disabled`. It dims the card and disables the checkbox or radio. It does not disable the actions you pass in `headerActions`, `footerActions` or `children`: set `disabled` on them too. |
<!-- props:end -->

The fixed value set is the exported constant `CardSize`.

## Behavior and accessibility

- The card is interactive as a whole only while it shows a checkbox or radio and is not disabled: a click anywhere on it toggles the selection.
- `title` is the accessible name of the checkbox or radio, so set it whenever `showCheckbox` or `showRadio` is on.
- If both `showCheckbox` and `showRadio` are on, the checkbox wins. Both need `showHeader`.
- Selection is controlled with `selected` or uncontrolled with `defaultSelected`. `onSelectedChange` reports checkbox changes.
- A radio card takes its checked state from its `RadioGroup` and looks selected while its radio is checked. Give each card a `value`.
- The selected outline alone is not enough to show the state, so show the checkbox or radio too.
- `disabled` dims the card and disables the checkbox or radio. It does not disable the actions you pass in `headerActions`, `footerActions` or `children`: set `disabled` on them too.
- Interactive elements in the content and actions stay above the selection hit area.
- `icon` is decorative: pass it with `aria-hidden`.

## Design tokens

Generated from the compiled `Card.shadow.scss`.

<!-- tokens:start -->
| Group | Tokens |
| --- | --- |
| color | `--color-actions-active-opacity`, `--color-actions-focus`, `--color-actions-hover-opacity`, `--color-actions-selected`, `--color-actions-selected-opacity`, `--color-actions-selected-opacity-active`, `--color-actions-selected-opacity-hover`, `--color-background-primary`, `--color-border-disabled`, `--color-border-secondary`, `--color-text-primary`, `--color-text-secondary` |
| corner | `--corner-radius-lg` |
| gap | `--gap-lg`, `--gap-md`, `--gap-none`, `--gap-sm`, `--gap-xxs` |
| padding | `--padding-lg`, `--padding-md`, `--padding-none`, `--padding-xl` |
| size | `--size-control-md`, `--size-icon-sm` |
| stroke | `--stroke-default`, `--stroke-focus`, `--stroke-strong` |
| type | `--type-body-md-font-size`, `--type-body-md-font-weight`, `--type-body-md-line-height`, `--type-body-sm-font-size`, `--type-body-sm-font-weight`, `--type-body-sm-line-height`, `--type-font-family`, `--type-heading-md-font-size`, `--type-heading-md-font-weight`, `--type-heading-md-line-height`, `--type-heading-sm-font-size`, `--type-heading-sm-font-weight`, `--type-heading-sm-line-height`, `--type-letter-spacing-default` |
| z | `--z-index-raised` |
<!-- tokens:end -->

## Related

- Stories: `Components/Surfaces/Card` in Storybook.
- Figma: [Card](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=31176-3889).
- Components: [AssetCard](../AssetCard), [Panel](../Panel), [RadioGroup](../RadioGroup), [Checkbox](../Checkbox), [Radio](../Radio), [Avatar](../Avatar), [Button](../Button).
