# DragHandle

The grip on the divider between a panel and the main view. It has no Base UI primitive; it renders a focusable `div` with `role="separator"`.

## Purpose

A drag handle lets users resize a panel by dragging or with the keyboard. It reports a panel size in px between `min` and `max`, but it does not resize anything itself: apply `value` to your panel from `onValueChange`.

## When to use

- Use it on a splitter so a panel can be resized. Only a vertical divider (resizing the width) is supported.
- For an action, use [Button](../Button).

## Usage

```tsx
import { DragHandle } from '@hcl-software/enchanted-react-components';

const [width, setWidth] = useState(320);
<aside id="details" style={{ width }} />
<DragHandle
  aria-label="Resize details panel"
  aria-controls="details"
  min={200}
  max={600}
  value={width}
  onValueChange={setWidth}
/>
```

## Props

Generated from `DragHandle.tsx` by `npm run readme:components`. Edit the TSDoc there, not this table.

<!-- props:start -->
`DragHandleProps` `extends Omit<ComponentProps<'div'>, 'defaultValue' \| 'children'>`. Props of the base type pass through.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `disabled?` | `boolean` | `false` | Dims the grip and its dots, takes the handle out of the tab order and turns off dragging and keys. Sets `aria-disabled`. Figma `disabled`. |
| `min` | `number` |  | Smallest panel size in px. Sets `aria-valuemin`, and is where `Home` and collapsing go. |
| `max` | `number` |  | Largest panel size in px. Sets `aria-valuemax`, and is where `End` goes. |
| `value?` | `number` |  | Current panel size in px, which makes the handle controlled. Sets `aria-valuenow`. Update it from `onValueChange`. |
| `defaultValue?` | `number` | `min` | Initial panel size in px when uncontrolled. Double-click returns to it. |
| `step?` | `number` | `16` | Size in px that one arrow key press adds or removes. |
| `panelSide?` | `DragHandlePanelSideType` | `DragHandlePanelSide.Start` | Side on which the panel sits. Reverses the direction of a drag and of the arrow keys. |
| `onValueChange?` | `(value: number) => void` |  | Called with the new panel size in px when a drag, a key, a double-click or collapsing changes it. The size is already clamped between `min` and `max`. |
<!-- props:end -->

The fixed value set is the exported constant `DragHandlePanelSide`.

## Behavior and accessibility

- It follows the WAI-ARIA window splitter pattern: `role="separator"`, `aria-orientation="vertical"`, and `aria-valuemin`, `aria-valuemax` and `aria-valuenow` from `min`, `max` and the current size.
- Give it an `aria-label` such as "Resize details panel" and, when it controls a panel, `aria-controls`.
- Keys: `ArrowLeft` and `ArrowRight` change the size by `step`, `Home` and `End` go to `min` and `max`, and `Enter` collapses to `min` or restores the earlier size.
- Double-click returns to `defaultValue`. Drag moves the size with the pointer.
- `panelSide` reverses the direction of a drag and of the arrow keys. Right-to-left text is taken into account.
- `disabled` takes the handle out of the tab order, turns off dragging and keys, and sets `aria-disabled`.
- Dragging has a single-pointer alternative only if you also offer one, such as a close button on the panel.
- The Figma `state` property (default, hover, focus, active) has no prop: it is CSS.

## Design tokens

Generated from the compiled `DragHandle.shadow.scss`.

<!-- tokens:start -->
| Group | Tokens |
| --- | --- |
| color | `--color-actions-active-opacity`, `--color-actions-default`, `--color-actions-disabled`, `--color-actions-focus`, `--color-actions-hover-opacity`, `--color-background-secondary`, `--color-background-tertiary` |
| corner | `--corner-radius-circular`, `--corner-radius-md`, `--corner-radius-md-focus` |
| gap | `--gap-none` |
| padding | `--padding-xs` |
| size | `--size-control-sm`, `--size-icon-sm` |
| stroke | `--stroke-focus` |
<!-- tokens:end -->

## Related

- Stories: `Components/Inputs/DragHandle` in Storybook.
- Figma: [DragHandle](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=22344-21744).
- Components: [Button](../Button).
