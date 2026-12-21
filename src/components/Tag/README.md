# Tag

A compact, inline label that categorizes or annotates content with short text. It has no Base UI primitive, so it renders a `span`.

## Purpose

A tag shows short text, such as a status next to a name. It has six types (`warning`, `success`, `error`, `info`, `neutral`, `discovery`) and two emphasis levels (`subtle`, `bold`). It can show an icon before the text and a count after it.

## When to use

- Use it to categorize or annotate content with short text, such as a status next to a name.
- It is not interactive. For dismissible or actionable elements, use [Chip](../Chip).
- Use `neutral` for plain categories.

## Usage

```tsx
import { Tag, TagEmphasis, TagType } from '@hcl-software/enchanted-react-components';

<Tag type={TagType.Success} icon={<CheckmarkIcon />}>Published</Tag>

<Tag type={TagType.Info} emphasis={TagEmphasis.Bold} count="2">Drafts</Tag>
```

## Props

Generated from `Tag.tsx` by `npm run readme:components`. Edit the TSDoc there, not this table.

<!-- props:start -->
`TagProps` `extends ComponentProps<'span'>`. Props of the base type pass through.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `type?` | `TagTypeType` | `TagType.Warning` | What the tag means: `warning`, `success`, `error`, `info`, `neutral` or `discovery`. It sets the color, so also say it in the text or the icon. |
| `emphasis?` | `TagEmphasisType` | `TagEmphasis.Subtle` | How strongly the tag stands out: `subtle` (light fill with a border) or `bold` (solid fill). |
| `icon?` | `ReactNode` |  | Icon shown before the text. Omit it to show none. Figma `icon` and `showIcon`: the icon is visible when this prop is set. The icon is decorative, so it is hidden from assistive technology. |
| `count?` | `string` |  | Count shown after the text, such as the number of items. Omit it to show none. Figma `count` and `showCount`: the count is visible when this prop is set. |
| `children?` | `ReactNode` |  | Text of the tag. Keep it short. Figma `text`. |
<!-- props:end -->

The fixed value sets are the exported constants `TagType` and `TagEmphasis`.

## Behavior and accessibility

- Color alone must not carry the meaning: the text, or the icon together with the text, has to say it.
- The icon is decorative and hidden from assistive technology.
- A tag is not interactive and has no hover, focus or active look.
- `icon` and `count` show only when set.
- Other props go to the `span`.

## Design tokens

Generated from the compiled `Tag.shadow.scss`.

<!-- tokens:start -->
| Group | Tokens |
| --- | --- |
| color | `--color-accent-amber-bold-background`, `--color-accent-amber-bold-foreground`, `--color-accent-amber-subtle-background`, `--color-accent-amber-subtle-border`, `--color-accent-amber-subtle-foreground`, `--color-accent-blue-bold-background`, `--color-accent-blue-bold-foreground`, `--color-accent-blue-subtle-background`, `--color-accent-blue-subtle-border`, `--color-accent-blue-subtle-foreground`, `--color-accent-green-bold-background`, `--color-accent-green-bold-foreground`, `--color-accent-green-subtle-background`, `--color-accent-green-subtle-border`, `--color-accent-green-subtle-foreground`, `--color-accent-grey-bold-background`, `--color-accent-grey-bold-foreground`, `--color-accent-grey-subtle-background`, `--color-accent-grey-subtle-border`, `--color-accent-grey-subtle-foreground`, `--color-accent-purple-bold-background`, `--color-accent-purple-bold-foreground`, `--color-accent-purple-subtle-background`, `--color-accent-purple-subtle-border`, `--color-accent-purple-subtle-foreground`, `--color-accent-red-bold-background`, `--color-accent-red-bold-foreground`, `--color-accent-red-subtle-background`, `--color-accent-red-subtle-border`, `--color-accent-red-subtle-foreground` |
| corner | `--corner-radius-sm` |
| gap | `--gap-none` |
| padding | `--padding-xxs`, `--padding-xxxs` |
| size | `--size-icon-sm` |
| stroke | `--stroke-default` |
| type | `--type-caption-font-size`, `--type-caption-font-weight`, `--type-caption-line-height`, `--type-font-family`, `--type-letter-spacing-default` |
<!-- tokens:end -->

## Related

- Stories: `Components/Data display/Tag` in Storybook.
- Figma: [Tag](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=23760-19030).
- Components: [Chip](../Chip).
