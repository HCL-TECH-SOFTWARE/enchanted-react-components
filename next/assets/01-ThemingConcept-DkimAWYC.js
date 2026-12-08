import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{i as t}from"./iframe-CifS0uDu.js";import{i as n,r}from"./react-DITjJg24.js";import{a as i,o as a}from"./blocks-Blz5HW8z.js";function o(e){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...n(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(i,{title:`Guides/Theming/Concept`,summary:`How Enchanted themes work: ThemeProvider, light and dark tokens, the style boundary, and the order in which styles win.`}),`
`,(0,c.jsx)(t.h1,{id:`theming-concept`,children:`Theming concept`}),`
`,(0,c.jsxs)(t.p,{children:[`Enchanted themes are built from `,(0,c.jsx)(t.strong,{children:`design tokens`}),`, applied by one `,(0,c.jsx)(t.strong,{children:(0,c.jsx)(t.code,{children:`ThemeProvider`})}),`, and protected by a `,(0,c.jsx)(t.strong,{children:`style boundary`}),`. Every component reads its colors, spacing, and typography from CSS custom properties. Nothing in a component's stylesheet is a literal design value.`]}),`
`,(0,c.jsxs)(t.blockquote,{children:[`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Status: proof of concept.`}),` The behavior below follows from the shadow DOM and React 19 rules. It has not yet been verified across browsers. The token values are the ones in `,(0,c.jsx)(t.code,{children:`tokens/*.tokens.json`}),`; no further values are approved.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`the-building-blocks`,children:`The building blocks`}),`
`,(0,c.jsxs)(t.p,{children:[`| Block | What it does | Where it lives |
| --- | --- | --- |
| Token sources | The source of truth. One DTCG 2025.10 file per theme, with matching token paths and types. | `,(0,c.jsx)(t.code,{children:`tokens/light.tokens.json`}),`, `,(0,c.jsx)(t.code,{children:`tokens/dark.tokens.json`}),` |
| Generated custom properties | `,(0,c.jsx)(t.code,{children:`npm run tokens:build`}),` turns each token into a CSS custom property, scoped to `,(0,c.jsx)(t.code,{children:`[data-theme='light']`}),` or `,(0,c.jsx)(t.code,{children:`[data-theme='dark']`}),`. | `,(0,c.jsx)(t.code,{children:`src/styles/_tokens.generated.scss`}),` (generated, git-ignored) |
| `,(0,c.jsx)(t.code,{children:`ThemeProvider`}),` | Sets `,(0,c.jsx)(t.code,{children:`data-theme`}),` and `,(0,c.jsx)(t.code,{children:`dir`}),` on a host element and renders its children inside the style boundary. | `,(0,c.jsx)(t.code,{children:`src/theme/ThemeProvider.tsx`}),` |
| Component styles | One `,(0,c.jsx)(t.code,{children:`<Component>.shadow.scss`}),` per component. Every rule is inside `,(0,c.jsx)(t.code,{children:`@layer enchanted.components`}),` and consumes tokens only. | `,(0,c.jsx)(t.code,{children:`src/components/<Component>/`}),` |
| Library stylesheet | Tokens and the bundled Inter font. Load it once in the page's document. | `,(0,c.jsx)(t.code,{children:`@hcl-software/enchanted-react-components/styles.css`}),` |`]}),`
`,(0,c.jsx)(t.h2,{id:`how-a-theme-is-applied`,children:`How a theme is applied`}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-tsx`,children:`import { ThemeProvider, ThemeMode, Direction, ShadowRootType } from '@hcl-software/enchanted-react-components';
import '@hcl-software/enchanted-react-components/styles.css';

<ThemeProvider mode={ThemeMode.Dark} direction={Direction.Ltr} shadowRootType={ShadowRootType.Open}>
  <App />
</ThemeProvider>
`})}),`
`,(0,c.jsxs)(t.p,{children:[`| Prop | Values | Default | Effect |
| --- | --- | --- | --- |
| `,(0,c.jsx)(t.code,{children:`mode`}),` | `,(0,c.jsx)(t.code,{children:`ThemeMode.Light`}),`, `,(0,c.jsx)(t.code,{children:`ThemeMode.Dark`}),` | required | Written to `,(0,c.jsx)(t.code,{children:`data-theme`}),` on the host. Selects which token set is active. |
| `,(0,c.jsx)(t.code,{children:`direction`}),` | `,(0,c.jsx)(t.code,{children:`Direction.Ltr`}),`, `,(0,c.jsx)(t.code,{children:`Direction.Rtl`}),` | `,(0,c.jsx)(t.code,{children:`ltr`}),` | Written to the native `,(0,c.jsx)(t.code,{children:`dir`}),` attribute. |
| `,(0,c.jsx)(t.code,{children:`shadowRootType`}),` | `,(0,c.jsx)(t.code,{children:`ShadowRootType.None`}),`, `,(0,c.jsx)(t.code,{children:`Open`}),`, `,(0,c.jsx)(t.code,{children:`Closed`}),` | `,(0,c.jsx)(t.code,{children:`open`}),` | Chooses how component styles are isolated. See `,(0,c.jsx)(t.strong,{children:`Isolation modes`}),`. |
| `,(0,c.jsx)(t.code,{children:`className`}),`, `,(0,c.jsx)(t.code,{children:`style`}),` | any | none | Applied to the host element. `,(0,c.jsx)(t.code,{children:`style`}),` is the route for token overrides. See `,(0,c.jsx)(t.strong,{children:`Customization`}),`. |`]}),`
`,(0,c.jsxs)(t.p,{children:[`Without a `,(0,c.jsx)(t.code,{children:`ThemeProvider`}),`, a component has neither its tokens nor its styles.`]}),`
`,(0,c.jsx)(t.h2,{id:`why-the-tokens-reach-the-components`,children:`Why the tokens reach the components`}),`
`,(0,c.jsxs)(t.p,{children:[`Tokens are declared on the provider's host element (`,(0,c.jsx)(t.code,{children:`[data-theme]`}),`). Custom properties are inherited, and inheritance crosses a shadow root boundary. So components inside the boundary resolve `,(0,c.jsx)(t.code,{children:`var(--color-brand-default)`}),` against the host, and a consumer can change a token for a whole region by setting it on the host or on a wrapper inside the provider.`]}),`
`,(0,c.jsx)(t.h2,{id:`which-style-wins`,children:`Which style wins`}),`
`,(0,c.jsx)(t.p,{children:`From weakest to strongest:`}),`
`,(0,c.jsxs)(t.ol,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Token defaults`}),` from `,(0,c.jsx)(t.code,{children:`[data-theme]`}),` (not in a cascade layer).`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Component rules`}),` in `,(0,c.jsx)(t.code,{children:`@layer enchanted.components`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Consumer overrides`}),`: token values set on the host or a wrapper, the component's inline `,(0,c.jsx)(t.code,{children:`style`}),`, `,(0,c.jsx)(t.code,{children:`::part(root)`}),` rules, or, with `,(0,c.jsx)(t.code,{children:`shadowRootType={ShadowRootType.None}`}),`, plain unlayered CSS.`]}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[`Page CSS cannot reach components inside an open or closed boundary at all, unless it uses `,(0,c.jsx)(t.code,{children:`::part()`}),`. That is the point of the boundary.`]}),`
`,(0,c.jsx)(t.h2,{id:`read-next`,children:`Read next`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Isolation modes`}),` for the three `,(0,c.jsx)(t.code,{children:`shadowRootType`}),` values and when to use each.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Tokens`}),` for the light and dark token structure and naming.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Customization`}),` for the supported override routes.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Colors`}),` and `,(0,c.jsx)(t.strong,{children:`Typography`}),` for the actual values.`]}),`
`]})]})}function s(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),r(),a()})))()}l();export{s as default};