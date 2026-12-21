# Avatar

Represents a person, content or a location with an image, letters or an icon. Built on the Base UI `Avatar`.

## Purpose

An avatar is a small visual identity. It shows an image when one loads, and letters (usually initials) or an icon when there is none or while it loads. It can carry a presence badge for people.

## When to use

- Use `circular` for people and `rounded` for assets, files and content types.
- Use size `thumbnail` as the placeholder of an asset card when no preview image exists. It is `rounded` only and has no badge.
- To show several people at once, use [AvatarGroup](../AvatarGroup).
- For a status dot on its own, use [PresenceBadge](../PresenceBadge).

## Usage

```tsx
import { Avatar, AvatarColor } from '@hcl-software/enchanted-react-components';

<Avatar color={AvatarColor.Blue}>AB</Avatar>
<Avatar src="/photo.jpg" alt="Ada Lovelace" showBadge>AL</Avatar>
```

## Props

Generated from `Avatar.tsx` by `npm run readme:components`. Edit the TSDoc there, not this table.

<!-- props:start -->
`AvatarProps` `extends Omit<ComponentProps<typeof BaseAvatar.Root>, 'children'>`. Props of the base type pass through.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant?` | `AvatarVariantType` | `AvatarVariant.Circular` | Shape of the avatar: `circular` for people, `rounded` for assets. |
| `size?` | `AvatarSizeType` | `AvatarSize.Size40` | Size of the avatar in pixels, or `thumbnail` for the 240 × 188px asset placeholder, which is rounded only. |
| `color?` | `AvatarColorType` | `AvatarColor.Default` | Color of the avatar. |
| `emphasis?` | `AvatarEmphasisType` | `AvatarEmphasis.Subtle` | `subtle` uses a light background, `bold` a solid one. |
| `border?` | `boolean` | `true` | Draws a 1px border around a `subtle` avatar. A `bold` avatar has no border. |
| `src?` | `string` |  | URL of the image. While it loads, or when it fails, the letters or the icon show instead. Omit it to show the letters or the icon only. |
| `alt?` | `string` | `''` | Text alternative of the image. Leave it empty when the avatar sits next to the name of the person or asset, so a screen reader does not read it twice. |
| `children?` | `ReactNode` |  | Letters shown in place of the icon, usually the initials of a name. Keep to one or two letters. |
| `icon?` | `ReactNode` |  | Icon shown when there are no letters. Replaces the default user icon. Pass an icon from `@hcl-software/enchanted-icons-react`; it fills the icon area of the avatar size. |
| `showBadge?` | `boolean` | `false` | Shows a PresenceBadge (set its status with `badgeStatus` and its ring with `badgeBackground`) at the bottom end of the avatar. It applies to `circular` avatars of 24px to 72px and is ignored for the others. The badge is decorative, so state the status in the text around the avatar too. |
| `badgeStatus?` | `PresenceBadgeStatusType` | `PresenceBadgeStatus.Available` | Presence status the badge shows. It has no effect unless `showBadge` is set. It is a code-only prop: the Figma avatar only toggles the badge. |
| `badgeBackground?` | `PresenceBadgeBackgroundType` | `PresenceBadgeBackground.Canvas` | Ring color of the badge. Set it to the surface the avatar sits on. It has no effect unless `showBadge` is set. It is a code-only prop: the Figma avatar only toggles the badge. |
<!-- props:end -->

The fixed value sets are the exported constants `AvatarVariant`, `AvatarSize`, `AvatarColor` and `AvatarEmphasis`.

## Behavior and accessibility

- Without `src`, the letters or the icon show at once. With `src`, they show while the image loads and if it fails, after a 600 ms delay so the fallback does not flash.
- The default icon is the user icon. It is hidden from assistive technology.
- Leave `alt` empty when the avatar sits next to the person's or asset's name, so a screen reader does not read it twice.
- The badge appears only on `circular` avatars from 24px to 72px. It is decorative, so state the status in the text around the avatar too.
- `badgeStatus` and `badgeBackground` exist in code only. The Figma avatar just toggles the badge.
- The badge sits at the bottom end of the avatar.

## Design tokens

Generated from the compiled `Avatar.shadow.scss`. The list holds the tokens the stylesheet references, including those it builds from the size and color maps.

<!-- tokens:start -->
| Group | Tokens |
| --- | --- |
| avatar | `--avatar-badge-px24-offset`, `--avatar-badge-px24-size`, `--avatar-badge-px32-offset`, `--avatar-badge-px32-size`, `--avatar-badge-px40-offset`, `--avatar-badge-px40-size`, `--avatar-badge-px56-offset`, `--avatar-badge-px56-size`, `--avatar-badge-px72-offset`, `--avatar-badge-px72-size`, `--avatar-initials-px16-font-size`, `--avatar-initials-px16-font-weight`, `--avatar-initials-px16-line-height`, `--avatar-initials-px24-font-size`, `--avatar-initials-px24-font-weight`, `--avatar-initials-px24-line-height`, `--avatar-initials-px32-font-size`, `--avatar-initials-px32-font-weight`, `--avatar-initials-px32-line-height`, `--avatar-initials-px40-font-size`, `--avatar-initials-px40-font-weight`, `--avatar-initials-px40-line-height`, `--avatar-initials-px56-font-size`, `--avatar-initials-px56-font-weight`, `--avatar-initials-px56-line-height`, `--avatar-initials-px72-font-size`, `--avatar-initials-px72-font-weight`, `--avatar-initials-px72-line-height`, `--avatar-size-px16`, `--avatar-size-px24`, `--avatar-size-px32`, `--avatar-size-px40`, `--avatar-size-px56`, `--avatar-size-px72`, `--avatar-thumbnail-height`, `--avatar-thumbnail-width` |
| color | `--color-accent-blue-bold-background`, `--color-accent-blue-bold-foreground`, `--color-accent-blue-subtle-background`, `--color-accent-blue-subtle-border`, `--color-accent-blue-subtle-foreground`, `--color-accent-green-bold-background`, `--color-accent-green-bold-foreground`, `--color-accent-green-subtle-background`, `--color-accent-green-subtle-border`, `--color-accent-green-subtle-foreground`, `--color-accent-grey-bold-background`, `--color-accent-grey-bold-foreground`, `--color-accent-grey-subtle-background`, `--color-accent-grey-subtle-border`, `--color-accent-grey-subtle-foreground`, `--color-accent-indigo-bold-background`, `--color-accent-indigo-bold-foreground`, `--color-accent-indigo-subtle-background`, `--color-accent-indigo-subtle-border`, `--color-accent-indigo-subtle-foreground`, `--color-accent-lime-bold-background`, `--color-accent-lime-bold-foreground`, `--color-accent-lime-subtle-background`, `--color-accent-lime-subtle-border`, `--color-accent-lime-subtle-foreground`, `--color-accent-magenta-bold-background`, `--color-accent-magenta-bold-foreground`, `--color-accent-magenta-subtle-background`, `--color-accent-magenta-subtle-border`, `--color-accent-magenta-subtle-foreground`, `--color-accent-orange-bold-background`, `--color-accent-orange-bold-foreground`, `--color-accent-orange-subtle-background`, `--color-accent-orange-subtle-border`, `--color-accent-orange-subtle-foreground`, `--color-accent-purple-bold-background`, `--color-accent-purple-bold-foreground`, `--color-accent-purple-subtle-background`, `--color-accent-purple-subtle-border`, `--color-accent-purple-subtle-foreground`, `--color-accent-red-bold-background`, `--color-accent-red-bold-foreground`, `--color-accent-red-subtle-background`, `--color-accent-red-subtle-border`, `--color-accent-red-subtle-foreground`, `--color-accent-teal-bold-background`, `--color-accent-teal-bold-foreground`, `--color-accent-teal-subtle-background`, `--color-accent-teal-subtle-border`, `--color-accent-teal-subtle-foreground`, `--color-accent-yellow-bold-background`, `--color-accent-yellow-bold-foreground`, `--color-accent-yellow-subtle-background`, `--color-accent-yellow-subtle-border`, `--color-accent-yellow-subtle-foreground` |
| corner | `--corner-radius-circular`, `--corner-radius-lg`, `--corner-radius-md`, `--corner-radius-sm` |
| gap | `--gap-none` |
| padding | `--padding-none` |
| size | `--size-icon-lg`, `--size-icon-md`, `--size-icon-sm`, `--size-icon-xl`, `--size-icon-xs` |
| stroke | `--stroke-default` |
| type | `--type-font-family`, `--type-letter-spacing-default` |
<!-- tokens:end -->

## Related

- Stories: `Components/Data display/Avatar` in Storybook.
- Figma: [Avatar](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=4278-43247).
- Components: [AvatarGroup](../AvatarGroup), [PresenceBadge](../PresenceBadge).
