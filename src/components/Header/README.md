# Header

Header of a page or section, with a title row and optional breadcrumbs, subheader, tabs and divider. It has no Base UI primitive; it renders a `header` element.

## Purpose

A header sits at the top of a page. It holds optional breadcrumbs above a title row (back button, icon or avatar, title, description, edit button, tag and actions), an optional full-width subheader, and optional tabs with a divider. It keeps no state: every control reports through a callback.

## When to use

- Use it at the top of a page. For a compact header of a panel or work area, use [SectionHeader](../SectionHeader).
- Pass a [Breadcrumbs](../Breadcrumbs) as `breadcrumbs`, a [Tabs](../Tabs) as `tabs`, an [Avatar](../Avatar) as `avatar` and a [Tag](../Tag) as `tag`.
- Use `description` or `subheader`, not both.

## Usage

```tsx
import { Header } from '@hcl-software/enchanted-react-components';

<Header
  label="Customers"
  icon={<UserIcon />}
  breadcrumbs={<Breadcrumbs>...</Breadcrumbs>}
  actions={<Button variant="contained">Add customer</Button>}
  onBackClick={goBack}
/>
```

## Props

Generated from `Header.tsx` by `npm run readme:components`. Edit the TSDoc there, not this table.

<!-- props:start -->
`HeaderProps` `extends Omit<ComponentProps<"header">, "title">`. Props of the base type pass through.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size?` | `HeaderSizeType` | `HeaderSize.Medium` | Title size and spacing. Figma `size`. |
| `surface?` | `HeaderSurfaceType` | `HeaderSurface.Primary` | Background of the header. Figma `surface`. Set the same `surface` on a `TabsDynamic` in the `tabs` slot, because the header does not pass it down. |
| `label?` | `string` |  | Title text, rendered as a heading. Figma `label`. |
| `labelLevel?` | `HeaderTitleLevel` | `1` | Heading level of the title. Not a Figma property; the title is the page heading, so the default is `1`. Pick the level that fits the page outline. |
| `showBreadcrumbs?` | `boolean` | `true` | Shows `breadcrumbs` above the title row. Figma `showBreadcrumbs`. The Figma default is on, but the trail is page content, so nothing shows until you pass `breadcrumbs`. |
| `breadcrumbs?` | `ReactNode` |  | The trail above the title row, usually a `Breadcrumbs`. Figma has no property for it: the trail is a nested instance. |
| `showBackButton?` | `boolean` | `true` | Shows a back button before the title. Not a Figma property: the Figma button has no visibility toggle and is always shown. Pass `onBackClick` to react to it. |
| `showIcon?` | `boolean` | `true` | Shows `icon` before the title. Figma `showIcon`. The icon and the avatar never show together: while `showAvatar` is on, the avatar replaces the icon. |
| `icon?` | `ReactNode` |  | Icon shown before the title while `showIcon` is on. Figma `icon`. |
| `showAvatar?` | `boolean` | `false` | Shows `avatar` in place of the icon. Figma `showAvatar`. |
| `avatar?` | `ReactNode` |  | Replaces the default 32px circular Avatar of Figma, which shows a person icon. Pass an `Avatar` with `size={AvatarSize.Size32}`. Figma has no property for it. |
| `showDescription?` | `boolean` | `false` | Shows `description` under the title. Use it or `showSubheader`, not both. Figma `showDescription`. |
| `description?` | `string` |  | Short line under the title, such as "16 participants". Figma `description`. |
| `showEditButton?` | `boolean` | `false` | Shows an edit button after the title. Pass `onEditClick` to react to it. Figma `showEditButton`. |
| `showTag?` | `boolean` | `false` | Shows `tag` after the title. Figma `showTag`. |
| `tag?` | `ReactNode` |  | A Tag shown after the title while `showTag` is on. Figma has no property for it. |
| `showActions?` | `boolean` | `true` | Shows `actions` at the end of the title row. Figma `showActions`. |
| `actions?` | `ReactNode` |  | Buttons at the end of the title row, such as an outlined and a contained Button. Figma `actions`. |
| `showSubheader?` | `boolean` | `false` | Shows `subheader` as a full-width row under the title row. Use it or `showDescription`, not both. Figma `showSubheader`. |
| `subheader?` | `string` |  | Intro text under the whole title row. Figma `subheader`. |
| `showTabs?` | `boolean` | `false` | Shows `tabs` and a divider under them. Figma `showTabs`. Pass a `Tabs` with `showDivider` off, because the header draws the line. |
| `tabs?` | `ReactNode` |  | Tab strip below the title row, usually a Tabs. Figma `tabs`. |
| `showDivider?` | `boolean` | `false` | Shows a line at the bottom edge. Figma `showDivider`. While it is off, the line still appears when `scrolled` is on; while it is on, `scrolled` adds nothing. With `showTabs`, the line under the tabs is the only line, so neither prop adds a second one. |
| `scrolled?` | `boolean` | `false` | Shows the bottom line because the content below has scrolled under the header. Has no effect while `showDivider` is on or the tabs show their own line. Not a Figma property; Figma describes this state, so it is set in code. Drive it from the scroll position of the content, as the Dialog does for its dividers. |
| `onBackClick?` | `() => void` |  | Called when the back button is clicked. |
| `onEditClick?` | `() => void` |  | Called when the edit button is clicked. |
| `backLabel?` | `string` | `'Back'` | Accessible name and tooltip of the back button. Not a Figma property; it exists so the label can be translated. |
| `editLabel?` | `string` | `'Edit'` | Accessible name and tooltip of the edit button. Not a Figma property; it exists so the label can be translated. |
<!-- props:end -->

The fixed value sets are the exported constants `HeaderSize` and `HeaderSurface`.

## Behavior and accessibility

- The title is a heading, level 1 unless `labelLevel` says otherwise. Pick the level that fits the page outline.
- `breadcrumbs` shows only when you pass it, even though `showBreadcrumbs` is on by default.
- The icon and the avatar never show together: while `showAvatar` is on, the avatar replaces the icon.
- The back and edit buttons are icon buttons with a tooltip. `backLabel` and `editLabel` set their accessible names so they can be translated.
- `surface` is not passed down. Set the same `surface` on a tabs component in the `tabs` slot.
- Pass `tabs` a `Tabs` with `showDivider` off, because the header draws the line.
- The bottom line shows with `showDivider`, or with `scrolled` while `showDivider` is off. With tabs, the line under the tabs is the only line.

## Design tokens

Generated from the compiled `Header.shadow.scss`.

<!-- tokens:start -->
| Group | Tokens |
| --- | --- |
| body | `--body-md-font-size`, `--body-md-font-weight`, `--body-md-line-height`, `--body-sm-font-size`, `--body-sm-font-weight`, `--body-sm-line-height` |
| color | `--color-background-canvas`, `--color-background-primary`, `--color-border-secondary`, `--color-text-primary`, `--color-text-secondary` |
| font | `--font-family` |
| gap | `--gap-md`, `--gap-none`, `--gap-sm`, `--gap-xl` |
| heading | `--heading-md-font-size`, `--heading-md-font-weight`, `--heading-md-line-height`, `--heading-sm-font-size`, `--heading-sm-font-weight`, `--heading-sm-line-height` |
| letter | `--letter-spacing-default` |
| padding | `--padding-lg`, `--padding-md`, `--padding-none`, `--padding-xl`, `--padding-xs` |
| size | `--size-control-md`, `--size-icon-md` |
| stroke | `--stroke-default` |
<!-- tokens:end -->

## Related

- Stories: `Components/Navigation/Header` in Storybook.
- Figma: [Header](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=30731-90084).
- Components: [SectionHeader](../SectionHeader), [Breadcrumbs](../Breadcrumbs), [Tabs](../Tabs), [Avatar](../Avatar), [Tag](../Tag).
