# Toolbar

Groups related controls into one bar that is a single tab stop. Built on the Base UI `Toolbar`. The folder exports `Toolbar` and three parts: `ToolbarButton`, `ToolbarGroup` and `ToolbarSeparator`.

## Purpose

A toolbar groups related controls, such as text formatting or the actions for a selection. The whole bar is one tab stop and the arrow keys move between the controls. It is horizontal only.

| Component | Role |
| --- | --- |
| `Toolbar` | The bar. Builds on the Base UI `Toolbar.Root`. The controls are its `children`. |
| `ToolbarButton` | Makes a control a roving-focus item. Render a [Button](../Button) through `render`. Builds on the Base UI `Toolbar.Button`. |
| `ToolbarGroup` | Keeps related controls together, for example a group of toggle buttons. Adds no styling. Builds on the Base UI `Toolbar.Group`. |
| `ToolbarSeparator` | A vertical line between groups of controls. Its height follows the toolbar `size`. Builds on the Base UI `Toolbar.Separator`. |

## When to use

- Use it for related controls that belong together, such as text formatting or the actions for a selection.
- Fill it with `ToolbarButton`, `ToolbarGroup` and `ToolbarSeparator`, and render [Button](../Button)s inside the `ToolbarButton`s.

## Usage

```tsx
import { Button, Toolbar, ToolbarButton, ToolbarSeparator } from '@hcl-software/enchanted-react-components';

<Toolbar aria-label="Text formatting">
  <ToolbarButton render={<Button variant="text" color="neutral" iconButton icon={<BoldIcon />} aria-label="Bold" />} />
  <ToolbarSeparator />
  <ToolbarButton render={<Button variant="text" color="neutral">Action</Button>} />
</Toolbar>
```

## Props

Generated from `Toolbar.tsx` by `npm run readme:components`. Edit the TSDoc there, not this table.

<!-- props:start -->
### ToolbarProps

`ToolbarProps` `extends ComponentProps<typeof BaseToolbar.Root>`. Props of the base type pass through.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size?` | `ToolbarSizeType` | `ToolbarSize.Medium` | Size of the toolbar. Figma `size`. It sets the corner radius and the divider height only: set the same `size` on the Buttons inside, because the toolbar does not pass it down. |

### ToolbarGroupProps

`ToolbarGroupProps` `extends ComponentProps<typeof BaseToolbar.Group>`. Props of the base type pass through.

`ToolbarGroupProps` adds no props of its own.

### ToolbarButtonProps

`ToolbarButtonProps` `extends ComponentProps<typeof BaseToolbar.Button>`. Props of the base type pass through.

`ToolbarButtonProps` adds no props of its own.

### ToolbarSeparatorProps

`ToolbarSeparatorProps` `extends ComponentProps<typeof BaseToolbar.Separator>`. Props of the base type pass through.

`ToolbarSeparatorProps` adds no props of its own.
<!-- props:end -->

The fixed value set is the exported constant `ToolbarSize`.

## Behavior and accessibility

- The toolbar is a single tab stop and the arrow keys move between its controls.
- Give it an accessible name with `aria-label`.
- `size` sets the corner radius and the divider height only. Set the same `size` on the Buttons inside: the toolbar does not pass it down. Use `medium` with `medium` Buttons and `small` with `small` Buttons.
- A disabled `ToolbarButton` stays focusable. Set `disabled` on the `ToolbarButton`, not on the nested button.
- Other props go to the Base UI part each component builds on.

## Design tokens

Generated from the compiled `Toolbar.shadow.scss`.

<!-- tokens:start -->
| Group | Tokens |
| --- | --- |
| color | `--color-background-primary`, `--color-border-secondary` |
| corner | `--corner-radius-lg`, `--corner-radius-md` |
| font | `--font-family` |
| gap | `--gap-xxs` |
| letter | `--letter-spacing-default` |
| padding | `--padding-xxs` |
| shadow | `--shadow-6` |
| stroke | `--stroke-default` |
<!-- tokens:end -->

## Related

- Stories: `Components/Navigation/Toolbar` in Storybook.
- Figma: [Toolbar](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=29682-52370).
- Components: [Button](../Button).
