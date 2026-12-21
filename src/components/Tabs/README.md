# Tabs

Groups [Tab](../Tab)s in a list, with an indicator under or beside the selected one. Built on the Base UI `Tabs.Root`, `Tabs.List` and `Tabs.Indicator`. The folder exports two components: `Tabs` (the list) and `TabsPanel` (the content of one tab).

## Purpose

`Tabs` switches between views of the same object or dialog. The first tab is selected by default. `TabsPanel` is the content shown when the `Tab` with the same `value` is selected; it builds on the Base UI `Tabs.Panel` and has no styles of its own.

## When to use

- Use it for 2 to 5 views of the same object or dialog.
- For browser-like tabs that users can open and close, use [TabsDynamic](../TabsDynamic).
- Pass the `Tab`s as `children` and the `TabsPanel`s in `panels`.

## Usage

```tsx
import { Tab, Tabs, TabsPanel } from '@hcl-software/enchanted-react-components';

<Tabs
  defaultValue="overview"
  panels={
    <>
      <TabsPanel value="overview">Overview content</TabsPanel>
      <TabsPanel value="activity">Activity content</TabsPanel>
    </>
  }
>
  <Tab value="overview">Overview</Tab>
  <Tab value="activity">Activity</Tab>
</Tabs>
```

## Props

Generated from `Tabs.tsx` by `npm run readme:components`. Edit the TSDoc there, not this table.

<!-- props:start -->
### TabsProps

`TabsProps` `extends ComponentProps<typeof BaseTabs.Root>`. Props of the base type pass through.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `showDivider?` | `boolean` | `true` | Draws a 1px line along the list: at the bottom of a horizontal list, where the selected tab's underline sits, and at the end of a vertical list, between the tabs and the panel. Figma `showDivider`. |
| `panels?` | `ReactNode` |  | The panels, one TabsPanel per tab, rendered after the list: below it for `orientation="horizontal"` and beside it for `orientation="vertical"`. Not a Figma property; Figma places `Tabs.Panel` next to the list. |

### TabsPanelProps

`TabsPanelProps` `extends ComponentProps<typeof BaseTabs.Panel>`. Props of the base type pass through.

`TabsPanelProps` adds no props of its own.
<!-- props:end -->

`TabsPanelProps` extends the Base UI `Tabs.Panel` props and adds none of its own.

## Behavior and accessibility

- Arrow keys move focus between tabs, and `Enter` or `Space` selects the focused one.
- `value`, `defaultValue`, `onValueChange` and `orientation` pass through to the Base UI `Tabs.Root`.
- `panels` render after the list: below it for a horizontal list and beside it for a vertical one.
- `showDivider` draws a 1px line along the list: at the bottom of a horizontal list and at the end of a vertical one.

## Design tokens

Generated from the compiled `Tabs.shadow.scss`.

<!-- tokens:start -->
| Group | Tokens |
| --- | --- |
| color | `--color-actions-disabled`, `--color-actions-selected`, `--color-actions-selected-active`, `--color-actions-selected-hover`, `--color-border-secondary` |
| font | `--font-family` |
| gap | `--gap-none`, `--gap-xxs` |
| padding | `--padding-none`, `--padding-sm`, `--padding-xs`, `--padding-xxs` |
| stroke | `--stroke-default`, `--stroke-strong` |
| z | `--z-index-raised` |
<!-- tokens:end -->

## Related

- Stories: `Components/Navigation/Tabs` in Storybook.
- Components: [Tab](../Tab), [TabsDynamic](../TabsDynamic).
