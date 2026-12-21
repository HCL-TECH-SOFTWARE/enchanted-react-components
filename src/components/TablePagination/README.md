# TablePagination

The pagination bar of a table. It has no Base UI primitive, so it renders a `nav`.

## Purpose

`TablePagination` shows texts (selection count, range), a rows-per-page select, page buttons and a page input. Each part shows when you pass its prop. It renders its own [Select](../Select), [Button](../Button)s and [Combobox](../Combobox); you pass the labels, the options and the paging state.

## When to use

- Use it under a [Table](../Table), passed as the `pagination` prop.
- Pass `page` and `onPageChange` to control the page, or `defaultPage` to let the bar keep it.

## Usage

```tsx
import { TablePagination } from '@hcl-software/enchanted-react-components';

<TablePagination
  aria-label="Table pagination"
  rangeLabel="1-10 of 100"
  totalPages={10}
  onPageChange={setPage}
/>
```

## Props

Generated from `TablePagination.tsx` by `npm run readme:components`. Edit the TSDoc there, not this table.

<!-- props:start -->
`TablePaginationProps` `extends ComponentProps<'nav'>`. Props of the base type pass through.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `selectionCount?` | `string` |  | Selection text, for example `2 selected`. Shown when set. Maps to `selectionCount` and `showSelectionCount`. |
| `rowsPerPageLabel?` | `string` |  | Text before the rows-per-page select, for example `Rows per page`. Also names the select for assistive technology. |
| `rowsPerPageOptions?` | `ReadonlyArray<SelectOption>` |  | Choices of the rows-per-page select, for example 10, 25 and 50. The select is shown when set. Maps to `showRowsPerPage`. |
| `rowsPerPageValue?` | `string` |  | The chosen rows-per-page option, for a controlled select. |
| `defaultRowsPerPageValue?` | `string` |  | The rows-per-page option chosen at the start, for an uncontrolled select. |
| `onRowsPerPageChange?` | `(value: string) => void` |  | Called with the new option value when the user picks a rows-per-page option. |
| `rangeLabel?` | `string` |  | Range text, for example `1-10 of 100`. |
| `page?` | `number` |  | Current page, starting at 1, for a controlled bar. |
| `defaultPage?` | `number` |  | Page shown at the start, for an uncontrolled bar. Defaults to 1. |
| `totalPages?` | `number` |  | Number of pages. The buttons that cannot go further are disabled, and the page choices run from 1 to it. Without it the combobox lists only the current page. |
| `onPageChange?` | `(page: number) => void` |  | Called with the new page, starting at 1, when the user uses a button or enters a page. |
| `showFirstLastButtons?` | `boolean` |  | Shows the buttons that go to the first and the last page. Maps to `showFirstLastButtons`. |
| `showPageInput?` | `boolean` |  | Shows the page combobox, for jumping to a page by choosing or typing it. Maps to `showPageInput`. |
| `firstPageLabel?` | `string` |  | Accessible name of the first page button. |
| `previousPageLabel?` | `string` |  | Accessible name of the previous page button. |
| `nextPageLabel?` | `string` |  | Accessible name of the next page button. |
| `lastPageLabel?` | `string` |  | Accessible name of the last page button. |
| `pageInputLabel?` | `string` |  | Text before the page combobox, for example `Page`. Also names the combobox for assistive technology. |
| `pageCountLabel?` | `string` | `'of'` | Word before the total number of pages, which is shown as `of 10` and follows `totalPages`. Pass a translated string in non-English UIs. The total is not shown without `totalPages`. |
<!-- props:end -->

## Behavior and accessibility

- Give the bar an `aria-label`.
- The Figma `show*` booleans are the presence of the matching prop, except `showFirstLastButtons` and `showPageInput`, which are booleans.
- With `totalPages`, the buttons that cannot go further are disabled and the page choices run from 1 to it. Without it, the page combobox lists only the current page, the last page button is disabled, and the total is not shown.
- `rowsPerPageLabel` and `pageInputLabel` also name the select and the combobox for assistive technology.
- The page buttons are named by `firstPageLabel`, `previousPageLabel`, `nextPageLabel` and `lastPageLabel`. `pageCountLabel` (default `of`) is the word before the total, so pass a translated string in non-English UIs.
- A new page is clamped to the range from 1 to `totalPages`, and `onPageChange` is called only when the page changes.

## Design tokens

Generated from the compiled `TablePagination.shadow.scss`.

<!-- tokens:start -->
| Group | Tokens |
| --- | --- |
| color | `--color-text-primary` |
| gap | `--gap-sm`, `--gap-xxs` |
| padding | `--padding-lg`, `--padding-md`, `--padding-none`, `--padding-xl`, `--padding-xxs` |
| type | `--type-body-md-font-size`, `--type-body-md-font-weight`, `--type-body-md-line-height`, `--type-font-family`, `--type-letter-spacing-default` |
<!-- tokens:end -->

## Related

- Stories: `Components/Data display/TablePagination` in Storybook.
- Figma: [TablePagination](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=30477-24739).
- Components: [Table](../Table), [Select](../Select), [Combobox](../Combobox), [Button](../Button).
