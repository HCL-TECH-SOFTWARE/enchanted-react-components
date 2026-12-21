# PresenceBadge

Shows a person's availability on a circular avatar. It has no Base UI primitive, so it renders a decorative `span`. It builds on the props of [Badge](../Badge).

## Purpose

A presence badge is a small colored dot with a symbol that tells whether someone is available, in a meeting, away and so on. The `status` sets the color and the symbol, and `background` sets the ring around it.

## When to use

- Use it on a circular avatar to show availability.
- It does not position itself: place it at the bottom end of the avatar with `position: absolute`.
- Its size follows the avatar and is set with the `--presence-badge-size` custom property (12px by default).

## Usage

```tsx
import { PresenceBadge, PresenceBadgeStatus } from '@hcl-software/enchanted-react-components';

<PresenceBadge status={PresenceBadgeStatus.Away} />
```

## Props

Generated from `PresenceBadge.tsx` by `npm run readme:components`. Edit the TSDoc there, not this table.

<!-- props:start -->
`PresenceBadgeProps` `extends Omit<BadgeProps, 'variant' \| 'color' \| 'children' \| 'background'>`. Props of the base type pass through.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `status?` | `PresenceBadgeStatusType` | `PresenceBadgeStatus.Available` | Availability to show. Each status has its own color and symbol. |
| `background?` | `PresenceBadgeBackgroundType` | `PresenceBadgeBackground.Canvas` | Color of the 2px ring around the badge. Set it to the surface the avatar sits on. Use `none` for no ring. |
<!-- props:end -->

The fixed value sets are the exported constants `PresenceBadgeStatus` and `PresenceBadgeBackground`.

## Behavior and accessibility

- The badge is hidden from assistive technology (`aria-hidden`). Put the status in the accessible name of the avatar, for example `aria-label="Jane Doe, Do not disturb"`, or in visible text next to it.
- Each status has its own color and symbol. `inMeeting` has no symbol yet (under review in Figma).
- `background` is the color of the 2px ring. Set it to the surface the avatar sits on, or `none` for no ring.
- `variant`, `color` and `children` of `Badge` are not available: the status sets the fill and the symbol.

## Design tokens

Generated from the compiled `PresenceBadge.shadow.scss`.

<!-- tokens:start -->
| Group | Tokens |
| --- | --- |
| avatar | `--avatar-badge-px32-size` |
| color | `--color-accent-green-bold-background-inverse`, `--color-accent-green-bold-foreground-inverse`, `--color-accent-grey-subtle-background`, `--color-accent-orange-bold-background-inverse`, `--color-accent-orange-bold-foreground-inverse`, `--color-accent-red-bold-background-inverse`, `--color-accent-red-bold-foreground-inverse`, `--color-actions-disabled`, `--color-background-canvas`, `--color-background-canvas-inverse`, `--color-background-primary`, `--color-background-primary-inverse`, `--color-background-secondary`, `--color-background-tertiary` |
| corner | `--corner-radius-circular` |
| stroke | `--stroke-strong` |
<!-- tokens:end -->

## Related

- Stories: `Components/Data display/PresenceBadge` in Storybook.
- Figma: [PresenceBadge](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=1578-151205).
- Components: [Badge](../Badge), [Avatar](../Avatar).
