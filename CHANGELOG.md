# Changelog

## Unreleased

### Added
- Storybook guides under `Guides/Theming`: theming concept, isolation modes, tokens, customization, colors, and typography.

- `Dialog` component built on Base UI Dialog, with sizes, header, footer and scroll dividers.

- Tokens for `padding` (`lg`, `xl`), `gap` (`sm`, `md`), `cornerRadius.lg`, `heading.md`, `body.md` and `shadow.24`, and `shadow` type support in the token build script.

- `AlertDialog` component, composed from `Dialog` with `role="alertdialog"`, no close button and no outside-click dismissal, in `extraSmall` and `small` sizes.

- `Switch` component built on Base UI `Switch.Root`, with optional `label` and `helperText`, an `inverse` variant, light/dark tokens, Storybook stories and Figma Code Connect mapping.

- `Tag` component, a compact, non-interactive inline label rendered as a `span` (no Base UI primitive), with `type` (`warning`, `success`, `error`, `info`, `neutral`, `discovery`), `emphasis` (`subtle`, `bold`), optional `icon` and `count`, light/dark tokens, Storybook stories and Figma Code Connect mapping.

- `Badge` component, a small status indicator rendered as a `span` (no Base UI primitive), with `variant` (`standard` pill with a count or short text, `dot` decorative 8px dot), `color` (`error`, `errorInverse`, `errorPersist`, `brand`, `brandInverse`) and `background` (ring color matching the surface it sits on), light/dark tokens, Storybook stories and Figma Code Connect mapping.

- `Avatar` component built on Base UI `Avatar.Root`, representing a person, content or a location with an image, letters or an icon, with `variant` (`circular`, `rounded`), `size` (`16px` to `72px`, plus a `thumbnail` placeholder for assets), `color` (`default` plus ten colors), `emphasis` (`subtle`, `bold`), `border`, optional `src` with letters or icon fallback, and a `showBadge` presence badge, light/dark tokens, Storybook stories, unit tests and Figma Code Connect mapping.

- `CheckboxGroup` component built on Base UI `CheckboxGroup` inside `Field` and `Fieldset`, grouping `Checkbox` components under a shared label (the fieldset legend) with `orientation` (`vertical`, `horizontal`), optional `required`, `showLabel`, `helperText`/`showHelperText`, `errorMessage`/`showErrorMessage`, `invalid` and `disabled` (applied to every checkbox), controlled and uncontrolled `value`, light/dark tokens, Storybook stories, unit tests and Figma Code Connect mapping.

- `Chip` component, a compact input, attribute or action, rendered as a `div` (Base UI has no standalone chip) with `variant` (`filled`, `outlined`), `inverse`, `disabled`, optional `label`, an optional `avatar` before the label, an optional toggle behavior on the label (`pressed`, `defaultPressed`, `onPressedChange`), and an actions group with a close button (`showClose`, `onClose`) and a like toggle with count (`showToggleButton`, `liked`, `likeCount`, `onLikedChange`, `onLikeCountClick`), light/dark tokens, Storybook stories and Figma Code Connect mapping.

- Tokens for `type.bodySm` (`fontSize`, `fontWeight`, `fontWeightStrong`, `lineHeight`), merged from a duplicated definition in the light and dark token files.
- `Radio` component built on Base UI `Radio.Root`, with optional `label`/`showLabel` and `helperText`/`showHelperText`, `invalid`, `disablePadding` and `disabled`, light/dark tokens, Storybook stories, unit tests and Figma Code Connect mapping.

- `RadioGroup` component built on Base UI `RadioGroup` inside `Field` and `Fieldset`, grouping `Radio` components under a shared label (the fieldset legend) with `orientation` (`vertical`, `horizontal`), optional `required`, `showLabel`, `helperText`/`showHelperText`, `errorMessage`/`showErrorMessage`, `invalid` and `disabled`, controlled and uncontrolled `value`, light/dark tokens, Storybook stories, unit tests and Figma Code Connect mapping.

### Fixed

### Changed
- `Checkbox` now uses vertical padding only, so the box stays flush with the label's left edge (with or without `disablePadding`), and its label is dimmed when the checkbox is disabled by a `CheckboxGroup`.

### Breaking changes
