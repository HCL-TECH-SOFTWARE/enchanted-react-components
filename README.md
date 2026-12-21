# @hcl-software/enchanted-react-components

Preview of the Enchanted React component library for HCL products, matching the Enchanted V3 design system and built on [Base UI](https://base-ui.com/react).

> **Preview.** Nightly builds of the next major version (4.0.0) are published to npm under the `next` tag. Components, props, tokens, and guides can change from one build to the next. These builds do not change the `latest` tag.

## Install

```sh
npm install @hcl-software/enchanted-react-components@next
```

Always include `@next`. Without it npm installs the `latest` release, which is a different release line. Every nightly build has its own version, for example `4.0.0-next.20261209.ga1b2c3d`; install that version instead of `@next` to pin a build.

`react`, `react-dom`, and `@base-ui/react` are peer dependencies. The supported ranges are in [package.json](https://github.com/HCL-TECH-SOFTWARE/enchanted-react-components/blob/next/package.json).

## Usage

Load the library stylesheet once in the page's document and render components inside a `ThemeProvider`. Without a provider, components have neither their tokens nor their styles.

```tsx
import '@hcl-software/enchanted-react-components/styles.css';
import { Button, ThemeMode, ThemeProvider } from '@hcl-software/enchanted-react-components';

export const App = () => (
  <ThemeProvider mode={ThemeMode.Light}>
    <Button>Save</Button>
  </ThemeProvider>
);
```

`ThemeProvider` also sets the text direction and chooses how component styles are isolated from the page's CSS (`shadowRootType`). The Storybook guides under **Guides / Theming** explain both and show how to customize components with tokens.

Icons come from the separate package `@hcl-software/enchanted-icons-react`, which this library does not depend on. The icons the components use themselves are bundled.

## Documentation

- [Storybook for the `next` builds](https://opensource.hcltechsw.com/enchanted-react-components/next/): component stories, theming and customization guides, and an overview of the design baseline and technical stack.
- [ENCHANTED.md](https://github.com/HCL-TECH-SOFTWARE/enchanted-react-components/blob/next/ENCHANTED.md): project scope and decisions, including the proposed first-release component set.
- Design baseline: the Enchanted V3 design system (Figma file *HCLED Components V3*). Each component page in Storybook links to the Figma frame it was built from.

## Development

The sections below are for contributors to this repository.

### Requirements

- Node.js 24 LTS (`.nvmrc`)
- npm 11.19.0 or compatible npm 11 release

### Getting Started

```sh
npm ci
npm run storybook
```

Storybook is available at `http://localhost:6006` and contains the component stories and the guides.

### Commands

| Command | Purpose |
|---|---|
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Check TypeScript types |
| `npm test` | Run Vitest tests |
| `npm run fonts:build` | Bundle Inter into `src/styles` (runs before build and Storybook) |
| `npm run build` | Emit declarations, compile Sass, build the library, and copy fonts to `dist/fonts/` |
| `npm run storybook` | Start Storybook locally |
| `npm run build-storybook` | Build Storybook for review |
| `npm run chromatic` | Publish Storybook for Chromatic visual review |

Set `CHROMATIC_ENCHANTED_PROJECT_TOKEN` in the environment before running Chromatic. Never commit this token. In GitHub Actions the token comes from the `CHROMATIC_ENCHANTED_PROJECT_TOKEN` repository secret; the Chromatic workflows abort with an error when it is not set (see [the repository setup guide](https://github.com/HCL-TECH-SOFTWARE/enchanted-react-components/blob/next/docs/REPO-SETUP-GUIDE.md)).

### Package Policy

The package is named `@hcl-software/enchanted-react-components` and is marked `Apache-2.0`. Its `version` in `package.json` is the major being prepared (4.0.0). Nightly preview builds of this branch are published to npm under the `next` tag with a version derived from it, such as `4.0.0-next.20261209.ga1b2c3d`; that version is computed during the build and never committed. Base UI and React are peer dependencies for library consumers and are included as development dependencies for local setup. The Inter typeface (`@fontsource/inter`) is a runtime dependency and is bundled into the library styles; see [Fonts](https://github.com/HCL-TECH-SOFTWARE/enchanted-react-components/blob/next/docs/REPO-SETUP-GUIDE.md#fonts). Do not add, install, or use third-party libraries or tools beyond those already recorded in the package manifests. Prefer platform APIs and existing project capabilities; any exception requires explicit approval and an update to [ENCHANTED.md](https://github.com/HCL-TECH-SOFTWARE/enchanted-react-components/blob/next/ENCHANTED.md).

Third-party licenses are listed in [THIRD-PARTY-NOTICES.md](https://github.com/HCL-TECH-SOFTWARE/enchanted-react-components/blob/next/THIRD-PARTY-NOTICES.md).

See [ENCHANTED.md](https://github.com/HCL-TECH-SOFTWARE/enchanted-react-components/blob/next/ENCHANTED.md) for project scope and [docs/](https://github.com/HCL-TECH-SOFTWARE/enchanted-react-components/tree/next/docs) for focused guides, including the required [DTCG token format](https://github.com/HCL-TECH-SOFTWARE/enchanted-react-components/blob/next/docs/DESIGN-TOKENS-GUIDE.md). The setup guide records selected tools and repository conventions.
