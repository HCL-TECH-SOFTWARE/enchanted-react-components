# Badge

Shows a small status dot or count. It has no Base UI primitive, so it renders a `span`.

## Purpose

A badge marks something on its anchor, for example unread notifications on an icon. It is a `standard` pill with a short count or text, or a small `dot` without text.

## When to use

- Use a `standard` badge for a count or short text and a `dot` for a plain indicator.
- It does not position itself: place it on its anchor with `position: absolute`.
- Set `background` to the surface the badge sits on, so the ring separates it from the anchor.

## Usage

```tsx
import { Badge, BadgeColor } from '@hcl-software/enchanted-react-components';

<Badge color={BadgeColor.Error}>3</Badge>
```

## Props

Generated from `Badge.tsx` by `npm run readme:components`. Edit the TSDoc there, not this table.

<!-- props:start -->
`BadgeProps` `extends ComponentProps<'span'>`. Props of the base type pass through.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant?` | `BadgeVariantType` | `BadgeVariant.Standard` | `standard` shows `children` in a pill, `dot` shows a small dot without text. |
| `color?` | `BadgeColorType` | `BadgeColor.Brand` | Fill color of the badge. |
| `background?` | `BadgeBackgroundType` | `BadgeBackground.Primary` | Color of the 2px ring around the badge. Set it to the surface the badge sits on so the ring separates it from the anchor. Use `none` for no ring. |
| `children?` | `ReactNode` |  | Count or short text of a `standard` badge. Ignored for `dot`. |
<!-- props:end -->

The fixed value sets are the exported constants `BadgeVariant`, `BadgeColor` and `BadgeBackground`.

## Behavior and accessibility

- A `dot` is decorative and hidden from assistive technology (`aria-hidden`).
- Give a count an accessible name on the anchor element, for example `aria-label="Notifications, 3 unread"`.
- `children` is ignored for a `dot`.
- `background: none` draws no ring.

## Design tokens

Generated from the compiled `Badge.shadow.scss`.

<!-- tokens:start -->
| Group | Tokens |
| --- | --- |
| color | `--color-background-canvas`, `--color-background-canvas-inverse`, `--color-background-primary`, `--color-background-primary-inverse`, `--color-background-secondary`, `--color-background-tertiary`, `--color-brand-default`, `--color-brand-inverse`, `--color-error-default`, `--color-error-default-persist`, `--color-error-inverse`, `--color-text-primary-inverse`, `--color-text-primary-inverse-persist`, `--color-text-primary-persist` |
| padding | `--padding-none`, `--padding-xxs` |
| size | `--size-control-xs` |
| type | `--type-font-family`, `--type-label-sm-font-size`, `--type-label-sm-line-height`, `--type-letter-spacing-default` |
<!-- tokens:end -->

## Related

- Stories: `Components/Data Display/Badge` in Storybook.
- Figma: [Badge](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=11517-142163).
