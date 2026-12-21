# TabsDynamic

A strip of tabs for documents or views that users open and close. Built on the Base UI `Tabs.Root` and `Tabs.List`.

## Purpose

`TabsDynamic` holds [TabDynamic](../TabDynamic) tabs, with an optional add button and overflow button, each with a [Tooltip](../Tooltip). The buttons sit beside the list, not in it, so the list only holds tabs. The panels go in `panels`, below the strip.

## When to use

- Use it for documents or views that users open and close.
- For a fixed set of views, use [Tabs](../Tabs).
- Put it in the tabs slot of a section header, which provides the height, background and padding.

## Usage

```tsx
import { TabsDynamic, TabDynamic } from '@hcl-software/enchanted-react-components';

<TabsDynamic value={active} onValueChange={setActive} onAddClick={openNew}>
  {tabs.map((tab) => (
    <TabDynamic key={tab.id} value={tab.id} onClose={() => close(tab.id)}>{tab.title}</TabDynamic>
  ))}
</TabsDynamic>
```

## Props

Generated from `TabsDynamic.tsx` by `npm run readme:components`. Edit the TSDoc there, not this table.

<!-- props:start -->
`TabsDynamicProps` `extends ComponentProps<typeof BaseTabs.Root>`. Props of the base type pass through.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `surface?` | `TabDynamicSurfaceType` | `TabDynamicSurface.Canvas` | The background the strip sits on, passed to every TabDynamic inside it: `canvas` (the selected tab is `background/primary`) or `primary` (the selected tab is tinted and its close button is brand). Figma `surface`. |
| `showOverflowButton?` | `boolean` | `false` | Shows the overflow button after the tabs. Turn it on only when the tabs need more space than they have. Figma `showOverflowButton`. The button only calls `onOverflowClick`: the component does not render a menu, so listing the hidden tabs, for example in a `Menu`, is up to the app. |
| `showAddButton?` | `boolean` | `true` | Shows the add button ("New tab") after the tabs. Figma `showAddButton`. The default is read from the Figma example, which shows it, not from the property's stored default. |
| `onAddClick?` | `() => void` |  | Called when the user clicks the add button. Create the new tab here. |
| `onOverflowClick?` | `() => void` |  | Called when the user clicks the overflow button. |
| `addLabel?` | `string` | `'New tab'` | Accessible name of the add button. Figma names it "New tab". |
| `overflowLabel?` | `string` | `'More tabs'` | Accessible name of the overflow button. Figma gives no text, so this is a default of the library. |
| `panels?` | `ReactNode` |  | The panels, one TabsPanel per tab, rendered below the strip. Not a Figma property; Figma places `Tabs.Panel` below the strip. |
<!-- props:end -->

## Behavior and accessibility

- Arrow keys move between tabs.
- The component keeps no list of tabs: add and remove `TabDynamic` children yourself, in `onAddClick` and each tab's `onClose`.
- `surface` is passed to every `TabDynamic` inside the strip: `canvas` (the selected tab is `background/primary`) or `primary` (the selected tab is tinted and its close button is brand). Its values are the exported `TabDynamicSurface` constant.
- The add button is named by `addLabel` (default `New tab`) and the overflow button by `overflowLabel` (default `More tabs`, a library default because Figma gives no text).
- The overflow button only calls `onOverflowClick`. It does not open a list of the open tabs.
- `showAddButton` defaults to `true`, read from the Figma example rather than the stored property default.

## Design tokens

Generated from the compiled `TabsDynamic.shadow.scss`.

<!-- tokens:start -->
| Group | Tokens |
| --- | --- |
| font | `--font-family` |
| gap | `--gap-none`, `--gap-xxs` |
| padding | `--padding-none` |
<!-- tokens:end -->

## Related

- Stories: `Components/Navigation/TabsDynamic` in Storybook.
- Components: [TabDynamic](../TabDynamic), [Tabs](../Tabs), [Tooltip](../Tooltip).
