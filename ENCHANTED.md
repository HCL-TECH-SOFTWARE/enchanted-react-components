# Enchanted

## Purpose and Scope

Enchanted is a reusable React component library for HCL products, initially focused on AXP. This repository is a private proof of concept; the final repository has not been selected.

## Confirmed Decisions

- **Technology:** React, TypeScript, Base UI, and Sass/SCSS.
- **Package:** Public preview package, marked `Apache-2.0`. Nightly builds of this branch are published to npm under the `next` tag. `package.json` holds the major being prepared (4.0.0); CI derives each build's version from it (for example `4.0.0-next.20261209.ga1b2c3d`) without committing it.
- **Documentation and visual review:** Storybook for component documentation and Chromatic for visual review. Storybook runs with the `@storybook/addon-docs`, `@storybook/addon-a11y`, and `@storybook/addon-mcp` addons; any further addon needs explicit approval. Story structure is defined in [STORYBOOK-GUIDE.md](docs/STORYBOOK-GUIDE.md). Supply the Chromatic project token through the environment; never commit it.
- **Theming direction:** Support light and dark themes using tokens that conform to the [DTCG Design Tokens Format Module 2025.10](https://www.designtokens.org/tr/2025.10/format/#abstract). This format is mandatory for every token source file; approved values and the token transformation workflow remain undecided. See [DESIGN-TOKENS-GUIDE.md](docs/DESIGN-TOKENS-GUIDE.md).
- **Style isolation:** Component styles are isolated from page CSS by the `ThemeProvider` shadow-root boundary (`shadowRootType`: `none`, `open`, or `closed`; default `open`). Styles are `<Component>.shadow.scss` files injected through `src/theme/boundaryStyles.ts`; every rule stays inside the `@layer enchanted.components` cascade layer; consumers override through tokens, inline `style`, or `::part(root)`, or with plain CSS when `shadowRootType={ShadowRootType.None}`. This is a proof of concept that has not yet been verified across browsers. See [COMPONENT-GUIDE.md](docs/COMPONENT-GUIDE.md#theme-provider-boundary).
- **Dependencies:** Do not add, install, or use third-party libraries or tools beyond those already recorded in the package manifests. Prefer platform APIs and existing project capabilities. Any exception requires explicit approval and an update to this decision before implementation. Approved exceptions: all icons come from `@hcl-software/enchanted-icons-react` (2.1.0), and the Inter typeface comes from `@fontsource/inter` (5.3.0), which is bundled into the library styles (see [REPO-SETUP-GUIDE.md](docs/REPO-SETUP-GUIDE.md#fonts)).
- **Figma:** Use the remote Figma MCP server (`https://mcp.figma.com/mcp`) to read confirmed designs and `@figma/code-connect` (development dependency) for Code Connect templates; see [REPO-SETUP-GUIDE.md](docs/REPO-SETUP-GUIDE.md#vs-code-and-figma) and [FIGMA-CODE-CONNECT-GUIDE.md](docs/FIGMA-CODE-CONNECT-GUIDE.md). Do not publish mappings until the matching component APIs are implemented and reviewed.
- **Accessibility target:** WCAG 2.2 Level AA, the industry standard for an open source component library. Automated checks (`vitest-axe`, `@storybook/addon-a11y`) find only part of the possible issues, so conformance also needs manual keyboard and screen reader checks. See [TESTING-GUIDE.md](docs/TESTING-GUIDE.md#11-browser-and-accessibility-checks).
- **Supported browsers:** The latest stable version of each of Chrome, Edge, Firefox, and Safari. Browser compatibility is checked with Chromatic, as [WORKLOAD.md](WORKLOAD.md) states, and with manual testing on local machines for what snapshots cannot show. Screen reader checks use VoiceOver with Safari on macOS and NVDA with Chrome on Windows.
- **Accessibility testing tools (current):** `vitest-axe` for unit-level axe checks, `@storybook/addon-a11y` for per-story checks, and manual keyboard and screen reader checks. The team knowingly accepts the maintenance risk of `vitest-axe` (latest release 0.1.0, last modified 2025-01-22; not confirmed against Vitest 5 by a recorded run). `@storybook/addon-vitest` with `a11y.test: 'error'` is the planned next step and is not approved or installed; it needs explicit approval and updates to the setup docs when adopted. If `vitest-axe` breaks first, the fallback is `axe-core` with a small custom matcher, which also needs approval.
- **Minimum test coverage:** 80% per file for statements, branches, functions, and lines, not for the repository as a whole. `npm test` enforces it with `coverage.thresholds` (`perFile`), so a file below it fails CI; new components have to ship with tests that meet it. See [TESTING-GUIDE.md](docs/TESTING-GUIDE.md).
- **FormLabel:** Approved for implementation as its own component, from [FormLabel Figma](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3--POC-?node-id=22891-21455&m=dev). It is built on the Base UI Field label and description, so it sits inside a `Field.Root`, and TextField renders it for its label.
- **Menu and ListItem:** Approved for implementation as their own components, from [Menu Figma](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3--POC-?node-id=1343-550541&m=dev) and [ListItem Figma](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3--POC-?node-id=1341-549439&m=dev). Menu is built on the [Base UI Menu](https://base-ui.com/react/components/menu); ListItem is the row, composed with the Base UI `Menu.Item` and `Select.Item` through `render`. Select uses the Menu surface and ListItem rows for its list.
- **Toolbar:** Implemented as its own component on this branch, from [Toolbar Figma](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=29682-52370&m=dev). It is built on the [Base UI Toolbar](https://base-ui.com/react/components/toolbar).
- **SectionHeader:** Implemented as its own component on this branch, from [SectionHeader Figma](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=30692-6888&m=dev). It has no Base UI primitive and renders a `header` element.
- **Header:** Implemented as its own component on this branch, from [Header Figma](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=30731-90084&m=dev). It has no Base UI primitive and renders a `header` element.
- **Module federation:** It's partially out of scope for this repository. See [MODULE-FEDERATION-GUIDE.md](docs/MODULE-FEDERATION-GUIDE.md).

## First-Release Scope

This table is the source of truth for the proposed first-release component set, not an approved release commitment. Agree and record the approved set here before functional implementation begins. Keep the table current; other documents must reference it instead of maintaining their own component list.

| Name | Base UI Link | Figma Link |
| --- | --- | --- |
| Button | [Base UI Button](https://base-ui.com/react/components/button) | [Button Figma](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3--POC-?node-id=1338-465763&m=dev) |
| Select | [Base UI Select](https://base-ui.com/react/components/select) | [Select Figma](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3--POC-?node-id=29412-27437&m=dev) |
| Autocomplete | [Base UI Autocomplete](https://base-ui.com/react/components/autocomplete) | [Autocomplete Figma](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=30227-15293&m=dev) |
| Menu | [Base UI Menu](https://base-ui.com/react/components/menu) | [Menu Figma](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3--POC-?node-id=1343-550541&m=dev) |
| ListItem | [Base UI Menu](https://base-ui.com/react/components/menu) | [ListItem Figma](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3--POC-?node-id=1341-549439&m=dev) |
| TextField | [Base UI Field](https://base-ui.com/react/components/field) | [TextField Figma](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3--POC-?node-id=1418-23335&m=dev) |
| Checkbox | [Base UI Checkbox](https://base-ui.com/react/components/checkbox) | [Checkbox Figma](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3--POC-?node-id=1338-466326&m=dev) |
| CheckboxGroup | [Base UI Checkbox Group](https://base-ui.com/react/components/checkbox-group) | [CheckboxGroup Figma](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3--POC-?node-id=3297-35178&m=dev) |
| FormLabel | [Base UI Field](https://base-ui.com/react/components/field) | [FormLabel Figma](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3--POC-?node-id=22891-21455&m=dev) |
| Dialog | [Base UI Dialog](https://base-ui.com/react/components/dialog) | [Dialog Figma](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3--POC-?node-id=29243-2756&m=dev) |
| AlertDialog | [Base UI Alert Dialog](https://base-ui.com/react/components/alert-dialog) | [AlertDialog Figma](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3--POC-?node-id=29412-1654&m=dev) |
| Drawer | [Base UI Drawer](https://base-ui.com/react/components/drawer) | [Drawer Figma](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=30926-2592&m=dev) |
| Avatar | [Base UI Avatar](https://base-ui.com/react/components/avatar) | [Avatar Figma](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=4278-43247&m=dev) |
| AvatarGroup | None (native `div`; composes Avatar and Button) | [AvatarGroup Figma](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=31190-13581&m=dev) |
| Badge | NONE | [Badge Figma](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=11517-142163&m=dev) |
| Tag | NONE | [Tag Figma](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=23760-19030&m=dev) |
| Switch | [Base UI Switch](https://base-ui.com/react/components/switch) | [Switch Figma](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=1339-468095&m=dev) |
| ToggleButton | [Base UI Toggle](https://base-ui.com/react/components/toggle) | [ToggleButton Figma](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=6009-64267&m=dev) |
| ToggleButtonGroup | [Base UI Toggle Group](https://base-ui.com/react/components/toggle-group) | [ToggleButtonGroup Figma](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=6009-65907&m=dev) |
| Fab | [Base UI Button](https://base-ui.com/react/components/button) | [Fab Figma](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=19860-177710&m=dev) |
| Popover | [Base UI Popover](https://base-ui.com/react/components/popover) | [Popover Figma](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=8909-103485&m=dev) |
| Alert | NONE | [Alert Figma](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=1326-452192&m=dev) |
| Progress | [Base UI Progress](https://base-ui.com/react/components/progress) | [Progress Figma](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=14455-162382&m=dev) |
| ProgressListItem | None (native `li`) | [ProgressListItem Figma](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=20360-174498&m=dev) |
| ProgressToast | None (native `div`; Figma specifies Base UI Toast) | [ProgressToast Figma](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=30308-2140&m=dev) |
| Toast | [Base UI Toast](https://base-ui.com/react/components/toast) | [Toast Figma](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=1519-114494&m=dev) |
| Meter | [Base UI Meter](https://base-ui.com/react/components/meter) | [Meter Figma](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=22227-19577&m=dev) |
| Chip | NONE | [Chip Figma](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=1443-48830&m=dev) |
| ListSubheader | [Base UI Menu](https://base-ui.com/react/components/menu) (`Menu.GroupLabel`) | [ListSubheader Figma](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=30159-160220&m=dev) |
| Toolbar | [Base UI Toolbar](https://base-ui.com/react/components/toolbar) | [Toolbar Figma](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=29682-52370&m=dev) |
| PresenceBadge | NONE | [PresenceBadge Figma](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=1578-151205&m=dev) |
| Table/Cell | NONE | [Table/Cell Figma](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=30475-26589&m=dev) |
| Table/HeaderCell | NONE | [Table/HeaderCell Figma](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=30475-23340&m=dev) |
| Table/Row | NONE | [Table/Row Figma](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=30477-24621&m=dev) |
| Table/HeaderRow | NONE | [Table/HeaderRow Figma](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=30477-24738&m=dev) |
| Table/Toolbar | NONE | [Table/Toolbar Figma](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=30498-26302&m=dev) |
| Table/Pagination | NONE | [Table/Pagination Figma](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=30477-24739&m=dev) |
| Table | NONE | [Table Figma](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=30478-25803&m=dev) |
| Combobox | [Base UI Combobox](https://base-ui.com/react/components/combobox) | [Combobox Figma](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=29413-15140&m=dev) |
| ListIndent | NONE | [ListIndent Figma](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=30613-6439&m=dev) |
| TreeItem | NONE | [TreeItem Figma](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=30614-7743&m=dev) |
| Panel | NONE | [Panel Figma](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=1509-110864&m=dev) |
| Tab | [Base UI Tabs](https://base-ui.com/react/components/tabs) (`Tabs.Tab`) | [Tab Figma](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=30111-45543&m=dev) |
| Tabs | [Base UI Tabs](https://base-ui.com/react/components/tabs) | [Tabs Figma](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=30626-5420&m=dev) |
| TabDynamic | [Base UI Tabs](https://base-ui.com/react/components/tabs) (`Tabs.Tab`) | [TabDynamic Figma](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=30111-45710&m=dev) |
| TabsDynamic | [Base UI Tabs](https://base-ui.com/react/components/tabs) | [TabsDynamic Figma](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=30656-6597&m=dev) |
| Header | NONE | [Header Figma](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=30731-90084&m=dev) |
| SectionHeader | NONE | [SectionHeader Figma](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=30692-6888&m=dev) |
| AssetCard | NONE | [AssetCard Figma](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=30259-20092&m=dev) |
| Card | NONE | [Card Figma](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=31176-3889&m=dev) |
| ListIndent | NONE | [ListIndent Figma](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=30613-6439&m=dev) |
| SidebarListItem | [Base UI Collapsible](https://base-ui.com/react/components/collapsible) | [SidebarListItem Figma](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=30605-7691&m=dev) |
| DragHandle | NONE | [DragHandle Figma](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=22344-21744&m=dev) |
| Tooltip | [Base UI Tooltip](https://base-ui.com/react/components/tooltip) | [Tooltip Figma](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=1482-50173&m=dev) |
| Link | None (native `a`; Base UI has no Link primitive) | [Link Figma](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=10812-145652&m=dev) |
| Breadcrumb | None (native `li`) | [Breadcrumb Figma](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=1388-21353&m=dev) |
| Breadcrumbs | None (native `nav`; overflow uses [Base UI Menu](https://base-ui.com/react/components/menu)) | [Breadcrumbs Figma](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=30809-6436&m=dev) |
| FilterButton | [Base UI Button](https://base-ui.com/react/components/button) (through the library `Button`; trigger of a [Menu](https://base-ui.com/react/components/menu) or [Popover](https://base-ui.com/react/components/popover)) | [FilterButton Figma](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=31100-17897&m=dev) |
| SplitButton | None (native `div` with `role="group"`; composes Button and [Base UI Menu](https://base-ui.com/react/components/menu)) | [SplitButton Figma](https://www.figma.com/design/hSgxFly4e92zns5LJXAsNB/HCLED-Components-V3?node-id=31099-17849&m=dev) |

Component specifications and APIs are still deferred.

## Documentation Ownership

- This file records project scope and decisions. Track task status, ownership, and sequence in [WORKLOAD.md](./WORKLOAD.md).
- Keep setup and consumer instructions in [README.md](./README.md), and contributor guidance in focused documents under `docs/`.
- Keep AI-specific conventions in [AGENTS.md](./AGENTS.md) and applicable instruction files. Update them when project conventions or required workflows change.
- Treat package manifests and configuration as the source of truth for versions, scripts, and enabled tooling. In documentation, distinguish current, planned, and undecided capabilities.

## References

- [React](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Base UI](https://base-ui.com/)
- [Sass](https://sass-lang.com/)
- [Fontsource Inter](https://fontsource.org/fonts/inter)
- [Storybook](https://storybook.js.org/)
- [Chromatic](https://www.chromatic.com/)
- [Design Tokens Format Module](https://www.designtokens.org/tr/2025.10/format/#abstract)
