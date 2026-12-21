# Link

Takes the user to another page or view, or opens an in-context dialog, with a single click. It has no Base UI primitive, so it renders a native `a`.

## Purpose

A link is for navigation. It comes in three colors, two underline modes, an inverse form for dark surfaces, and an `external` form that opens a new tab. Pass `render` to render it as another element, such as a router link.

## When to use

- Use it to go to another page or view. For actions that change data, use a text [Button](../Button).
- Inside a Toolbar use `Toolbar.Link`, and inside a NavigationMenu use `NavigationMenu.Link`.
- Underline links inside running text (`always`), as color alone is not enough (WCAG 1.4.1). Use `hover` only where the context makes the link obvious.

## Usage

```tsx
import { Link } from '@hcl-software/enchanted-react-components';

<Link href="/docs">Read the docs</Link>

// A router link
<Link render={<RouterLink to="/docs" />}>Read the docs</Link>
```

## Props

Generated from `Link.tsx` by `npm run readme:components`. Edit the TSDoc there, not this table.

<!-- props:start -->
| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `color?` | `LinkColorType` | `LinkColor.Brand` | Color of the link. |
| `underline?` | `LinkUnderlineType` | `LinkUnderline.Always` | When the link is underlined. |
| `inverse?` | `boolean` | `false` | Uses light colors so the link stays readable on a dark surface. Figma `inverse`. |
| `disabled?` | `boolean` | `false` | Dims the link and takes it out of interaction. A link has no native disabled state, so the component renders it without `href` and with `aria-disabled="true"`. Prefer plain text. Figma `disabled`. |
| `external?` | `boolean` | `false` | Opens the link in a new tab, with `rel="noopener noreferrer"`, and shows the launch icon followed by visually hidden text that says so. Figma `external`. |
| `externalLabel?` | `string` | `'(opens in new tab)'` | Visually hidden text read after the label of an `external` link. Replace it to translate it. |
<!-- props:end -->

The fixed value sets are the exported constants `LinkColor` and `LinkUnderline`.

`LinkProps` combines `LinkOwnProps` (`color`, `underline`, `inverse`, `disabled`, `external` and `externalLabel`) with the props of a native `a` and `render`. See `LinkOwnProps` in `Link.tsx`.

## Behavior and accessibility

- A link has no native disabled state. With `disabled` it renders without `href`, with `aria-disabled="true"` and `role="link"`. Prefer plain text.
- With `external` the link opens in a new tab with `rel="noopener noreferrer"`, and shows the launch icon followed by visually hidden text from `externalLabel` (default `(opens in new tab)`). A disabled link ignores `external`.
- Hover, focus, active and visited looks are CSS and have no prop.
- A link inherits the font of the text around it. The Figma `textStyle` property is a design-time preview only.

## Design tokens

Generated from the compiled `Link.shadow.scss`.

<!-- tokens:start -->
| Group | Tokens |
| --- | --- |
| color | `--color-actions-focus`, `--color-actions-focus-inverse`, `--color-brand-active`, `--color-brand-active-inverse`, `--color-brand-default`, `--color-brand-hover`, `--color-brand-hover-inverse`, `--color-brand-inverse`, `--color-text-disabled`, `--color-text-disabled-inverse`, `--color-text-primary`, `--color-text-primary-inverse-persist`, `--color-text-secondary`, `--color-text-secondary-inverse-persist` |
| corner | `--corner-radius-sm` |
| focus | `--focus-offset` |
| gap | `--gap-xxxs` |
| size | `--size-icon-sm` |
| stroke | `--stroke-focus` |
<!-- tokens:end -->

## Related

- Stories: `Components/Navigation/Link` in Storybook.
- Figma: [Link](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=10812-145652).
- Components: [Button](../Button).
