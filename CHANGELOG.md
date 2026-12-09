# Changelog

## Unreleased

### Added
- `Link` component, a native `a` (no Base UI primitive; `render` swaps in a router link) with `color` (`brand`, `neutral`, `neutralSecondary`), `underline` (`always`, `hover`), `inverse`, `disabled` and `external`, hover, focus, active and visited looks, light/dark tokens and Figma Code Connect mapping.

- `Breadcrumb` and `Breadcrumbs` components for a navigation trail: `Breadcrumb` is one entry (a `Link` or the current page, with an optional start icon, separator and tooltip) and `Breadcrumbs` is the `nav` that collapses the middle levels into a `Menu` past `maxItems`. Adds the token `breadcrumb.labelMaxWidth`.

- `DragHandle` component, the grip on a panel divider, rendered as a focusable `div` with `role="separator"` (no Base UI primitive), with `disabled`, `min`, `max`, `value`, `defaultValue`, `step`, `panelSide` and `onValueChange`. It follows the WAI-ARIA window splitter pattern: drag, arrow keys, `Home`, `End`, `Enter` to collapse or restore and double-click to reset. It reports the size but does not resize the panel itself. Includes hover, active and focus looks, light/dark tokens, Storybook stories, unit tests and a Figma Code Connect mapping.
- `Toolbar` component built on the Base UI `Toolbar`, a horizontal bar of related controls that is one tab stop, in medium and small sizes, with `ToolbarButton`, `ToolbarGroup` and `ToolbarSeparator` parts, light/dark tokens, Storybook stories, unit tests and Figma Code Connect mapping.
- `Tooltip` component built on the Base UI `Tooltip`, a short label that opens on hover and focus, with `title`, `size` (`small`, `medium`), styled from the Tooltip component set in Figma. Light/dark tokens, Storybook stories, unit tests and a Figma Code Connect template (not published).
- `ToggleButton` component built on the Base UI `Toggle`, with `variant` (`outlined`, `text`), `size` (`medium`, `small`, `extraSmall`), `icon`, `pressedIcon`, a label, `disablePadding`, `inverse`, pressed and disabled states, light/dark tokens and Figma Code Connect mapping.
- `ToggleButtonGroup` component built on the Base UI `ToggleGroup`, joining `ToggleButton`s under one shared border with `size`, `disablePadding`, `inverse`, single or `multiple` selection and arrow-key focus.
- `PresenceBadge` component, a decorative availability indicator rendered as a `span` (no Base UI primitive) that extends the `Badge` props, with `status` (`available`, `inMeeting`, `doNotDisturb`, `appearOffline`, `away`) and `background` (ring color, same values as `Badge`), light/dark tokens, a Storybook story and Figma Code Connect mapping.
- `Popover` component built on Base UI Popover, pointing at its trigger with an arrow, with `side` (`bottom`, `top`, `left`, `right`), `align` (`start`, `center`, `end`), `inverse`, `showArrow`, `showClose`, `title`, `description` and a children slot, light/dark tokens, Storybook stories, unit tests and Figma Code Connect mapping. Adds tokens `padding.md`, `body.md.fontWeightStrong`, `body.sm` and `shadow.4`.
- `Alert` component, an inline message rendered as a `div` (no Base UI primitive), with `type` (`warning`, `success`, `error`, `info`, `neutral`), `variant` (`contained`, `outlined`), optional `title`, message and close button, light/dark tokens, unit tests, Storybook stories and Figma Code Connect mapping.
- `Progress` component built on the Base UI `Progress`, a circular indicator that is determinate (a ring that fills) or indeterminate (a turning arc), in four sizes with an optional percentage and an `inverse` variant.
- `Toast` component built on the Base UI `Toast`: a `ToastProvider` and a `useToast()` hook that show brief notifications at the bottom right, with `type` (`warning`, `info`, `error`, `success`), `add`, `update` and `close`, an optional action button and close button, up to 3 toasts at once and swipe to dismiss.
- Tokens for `padding.md`, `shadow.6` and `toast.width`.
- `Button` component built on the Base UI `Button`, with contained, outlined and text variants, brand, neutral and error colors, three sizes, `inverse`, a toggle `pressed` state and an icon-only mode.
- `Select` component built on the Base UI `Select`, with a label, helper text, error state and a `Menu` popup of `ListItem` rows.
- `ListSubheader` component for labelling a group of items in a list or menu, in medium and small sizes.
- `TextField` component built on the Base UI `Field`, with a label, helper text, error state and a clear button.
- `FormLabel` component for the label, helper text, help icon and action above a form control.
- `Menu` and `ListItem` components built on the Base UI `Menu`, with medium and small rows, icons, avatars, checkboxes, descriptions, shortcuts and dividers.
- Storybook guides under `Guides/Theming`: theming concept, isolation modes, tokens, customization, colors, and typography.
- `Dialog` component built on Base UI Dialog, with sizes, header, footer and scroll dividers.
- Tokens for `padding` (`lg`, `xl`), `gap` (`sm`, `md`), `cornerRadius.lg`, `heading.md`, `body.md` and `shadow.24`, and `shadow` type support in the token build script.
- `AlertDialog` component, composed from `Dialog` with `role="alertdialog"`, no close button and no outside-click dismissal, in `extraSmall` and `small` sizes.
- `Switch` component built on Base UI `Switch.Root`, with optional `label` and `helperText`, an `inverse` variant, light/dark tokens, Storybook stories and Figma Code Connect mapping.
- `Tag` component, a compact, non-interactive inline label rendered as a `span` (no Base UI primitive), with `type` (`warning`, `success`, `error`, `info`, `neutral`, `discovery`), `emphasis` (`subtle`, `bold`), optional `icon` and `count`, light/dark tokens, Storybook stories and Figma Code Connect mapping.
- `Badge` component, a small status indicator rendered as a `span` (no Base UI primitive), with `variant` (`standard` pill with a count or short text, `dot` decorative 8px dot), `color` (`error`, `errorInverse`, `errorPersist`, `brand`, `brandInverse`) and `background` (ring color matching the surface it sits on), light/dark tokens, Storybook stories and Figma Code Connect mapping.
- `Avatar` component built on Base UI `Avatar.Root`, representing a person, content or a location with an image, letters or an icon, with `variant` (`circular`, `rounded`), `size` (`16px` to `72px`, plus a `thumbnail` placeholder for assets), `color` (`default` plus ten colors), `emphasis` (`subtle`, `bold`), `border`, optional `src` with letters or icon fallback, and a `showBadge` presence badge, light/dark tokens, Storybook stories, unit tests and Figma Code Connect mapping.
- `CheckboxGroup` component built on Base UI `CheckboxGroup` inside `Field` and `Fieldset`, grouping `Checkbox` components under a shared label (the fieldset legend) with `orientation` (`vertical`, `horizontal`), optional `required`, `showLabel`, `helperText`/`showHelperText`, `errorMessage`/`showErrorMessage`, `invalid` and `disabled` (applied to every checkbox), controlled and uncontrolled `value`, light/dark tokens, Storybook stories, unit tests and Figma Code Connect mapping.
- `Button` component built on the Base UI `Button`, with contained, outlined and text variants, brand, neutral and error colors, three sizes, `inverse`, a toggle `pressed` state and an icon-only mode.
- `Fab` component built on the Base UI `Button`, with contained, outlined and AI variants, as an icon-only button or an extended one with a label.
- `Chip` component, a compact input, attribute or action, rendered as a `div` (Base UI has no standalone chip) with `variant` (`filled`, `outlined`), `inverse`, `disabled`, optional `label`, an optional `avatar` before the label, an optional toggle behavior on the label (`pressed`, `defaultPressed`, `onPressedChange`), and an actions group with a close button (`showClose`, `onClose`) and a like toggle with count (`showToggleButton`, `liked`, `likeCount`, `onLikedChange`, `onLikeCountClick`), light/dark tokens, Storybook stories and Figma Code Connect mapping.
- Tokens for `type.bodySm` (`fontSize`, `fontWeight`, `fontWeightStrong`, `lineHeight`), merged from a duplicated definition in the light and dark token files.
- `Radio` component built on Base UI `Radio.Root`, with optional `label`/`showLabel` and `helperText`/`showHelperText`, `invalid`, `disablePadding` and `disabled`, light/dark tokens, Storybook stories, unit tests and Figma Code Connect mapping.
- `RadioGroup` component built on Base UI `RadioGroup` inside `Field` and `Fieldset`, grouping `Radio` components under a shared label (the fieldset legend) with `orientation` (`vertical`, `horizontal`), optional `required`, `showLabel`, `helperText`/`showHelperText`, `errorMessage`/`showErrorMessage`, `invalid` and `disabled`, controlled and uncontrolled `value`, light/dark tokens, Storybook stories, unit tests and Figma Code Connect mapping.
- `Meter` component built on Base UI `Meter`, showing a value within a known range, with `status` (`default`, `critical`, `noValue`, `warning`, `success`), `label`/`showLabel`, `valueLabel`/`showValue`, `helperText`/`showHelperText` and `showTrack`, an error or warning icon for `critical` and `warning`, light/dark tokens, Storybook stories, unit tests and Figma Code Connect mapping.

### Fixed

### Changed
- `Checkbox` now uses vertical padding only, so the box stays flush with the label's left edge (with or without `disablePadding`), and its label is dimmed when the checkbox is disabled by a `CheckboxGroup`.

### Breaking changes
