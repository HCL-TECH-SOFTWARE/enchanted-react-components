# AvatarGroup

Shows a stack of overlapping avatars with an optional overflow count. It has no Base UI primitive, so it renders a `div`.

## Purpose

An avatar group shows the people who work on something, such as a document. The first avatar is drawn on top. After the avatars it can show an overflow count for the people the group does not show. The count is a button, and it is the only interactive part. With `overflowPeople` it opens a menu of the remaining people.

## When to use

- Use it to show several people at once. For one person, use a single [Avatar](../Avatar).
- Pass [Avatar](../Avatar) elements as children. Each takes the group `size` and has no border unless it sets `border` itself.
- To list the remaining people, pass `overflowPeople` for a ready-made [Menu](../Menu), or `renderOverflow` to wrap the button in your own [Menu](../Menu) or [Popover](../Popover).

## Usage

```tsx
import { Avatar, AvatarColor, AvatarGroup, AvatarGroupSize } from '@hcl-software/enchanted-react-components';

<AvatarGroup size={AvatarGroupSize.Size32} overflowLabel="+3" overflowAriaLabel="Show 3 more people">
  <Avatar>AB</Avatar>
  <Avatar color={AvatarColor.Blue}>CD</Avatar>
</AvatarGroup>

<AvatarGroup
  overflowLabel="+2"
  overflowAriaLabel="Show 2 more people"
  overflowPeople={[{ name: 'Dennis Ritchie' }, { name: 'Barbara Liskov' }]}
>
  {avatars}
</AvatarGroup>
```

## Props

Generated from `AvatarGroup.tsx` by `npm run readme:components`. Edit the TSDoc there, not this table.

<!-- props:start -->
`AvatarGroupProps` `extends Omit<ComponentProps<'div'>, 'children'>`. Props of the base type pass through.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size?` | `AvatarGroupSizeType` | `AvatarGroupSize.Size32` | Size of every avatar in the group and of the overflow count. It overrides the `size` of each Avatar child. |
| `surface?` | `AvatarGroupSurfaceType` | `AvatarGroupSurface.Canvas` | Surface the group sits on. Set it to the background behind the group so the ring around each avatar matches it; use `none` for no ring. |
| `children?` | `ReactNode` |  | The avatars, in order: the first one is drawn on top. Pass Avatar elements; each one takes the group `size` and has no border unless it sets `border` itself, as in Figma. Maps to the Figma `avatars` slot. |
| `showOverflow?` | `boolean` | `true` | Shows the overflow count after the avatars, a button for the people the group does not show. |
| `overflowLabel?` | `string` | `'+99'` | Text of the overflow count, such as `+5`. Keep it short. |
| `overflowAriaLabel?` | `string` |  | Accessible name of the overflow button, such as `Show 5 more people`. Set it whenever the overflow count is shown: without it, a screen reader reads only the count. It is a code-only prop with no Figma property. |
| `overflowPeople?` | `AvatarGroupPerson[]` |  | The people the group does not show. When it has items, the overflow button opens a Menu with one row per person, showing their avatar and name. It is a code-only prop with no Figma property, and `renderOverflow` takes precedence over it. |
| `onOverflowClick?` | `ButtonProps['onClick']` |  | Called when the overflow button is clicked. It is a code-only prop with no Figma property. To open a Menu or Popover, use `overflowPeople` or `renderOverflow` instead. |
| `renderOverflow?` | `(overflowButton: ReactElement<ButtonProps>) => ReactNode` |  | Wraps the overflow button, for example to make it the `trigger` of a Menu or Popover that lists the remaining people. It receives the button element and returns what to render in its place. It is a code-only prop with no Figma property. |
<!-- props:end -->

The fixed value sets are the exported constants `AvatarGroupSize` and `AvatarGroupSurface`.

## Behavior and accessibility

- The overflow count is a neutral contained [Button](../Button). Set `overflowAriaLabel` whenever it is shown: without it, a screen reader reads only the count.
- `renderOverflow` takes precedence over `overflowPeople`. `onOverflowClick` only handles the click; to open a menu or popover use one of the other two.
- Set `surface` to the background behind the group so the ring around each avatar matches it. `primaryInverse` and `canvasInverse` also switch the count to inverse colors.
- `size` overrides the `size` of each `Avatar` child.
- Without an avatar in `overflowPeople`, a row shows an `Avatar` with the initials of `name`.
- All other props go to the root `div`.

## Design tokens

Generated from the compiled `AvatarGroup.shadow.scss`.

<!-- tokens:start -->
| Group | Tokens |
| --- | --- |
| avatar | `--avatar-group-overflow-overlap-px24`, `--avatar-group-overflow-overlap-px32`, `--avatar-group-overflow-overlap-px40`, `--avatar-group-overlap-px24`, `--avatar-group-overlap-px32`, `--avatar-group-overlap-px40`, `--avatar-size-px24`, `--avatar-size-px32`, `--avatar-size-px40` |
| color | `--color-actions-default-inverse`, `--color-background-canvas`, `--color-background-canvas-inverse`, `--color-background-primary`, `--color-background-primary-inverse`, `--color-background-secondary`, `--color-background-tertiary` |
| corner | `--corner-radius-circular` |
| focus | `--focus-offset` |
| padding | `--padding-none`, `--padding-xxs` |
| stroke | `--stroke-focus`, `--stroke-strong` |
| type | `--type-body-sm-font-size`, `--type-body-sm-font-weight`, `--type-body-sm-line-height` |
<!-- tokens:end -->

## Related

- Stories: `Components/Data display/AvatarGroup` in Storybook.
- Figma: [AvatarGroup](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=31190-13581).
- Components: [Avatar](../Avatar), [Button](../Button), [Menu](../Menu), [Popover](../Popover).
