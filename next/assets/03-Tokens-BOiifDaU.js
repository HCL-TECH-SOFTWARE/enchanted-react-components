import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{i as t}from"./iframe-CifS0uDu.js";import{i as n,r}from"./react-DITjJg24.js";import{a as i,o as a}from"./blocks-Blz5HW8z.js";import{a as o,r as s,t as c}from"./TokenTables-CBg0-q6v.js";function l(e){let t={a:`a`,code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,strong:`strong`,ul:`ul`,...n(),...e.components};return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(i,{title:`Guides/Theming/Tokens`,summary:`Light and dark design tokens: DTCG sources, the generated CSS custom properties, naming, and the Inverse and Persist variants.`}),`
`,(0,d.jsx)(t.h1,{id:`tokens`,children:`Tokens`}),`
`,(0,d.jsxs)(t.p,{children:[`Tokens are the only place design values live. The same token paths exist in a `,(0,d.jsx)(t.strong,{children:`light`}),` and a `,(0,d.jsx)(t.strong,{children:`dark`}),` set; only the values differ, so a component never needs to know which theme is active.`]}),`
`,(0,d.jsx)(t.h2,{id:`sources-and-output`,children:`Sources and output`}),`
`,(0,d.jsxs)(t.p,{children:[`| Step | Detail |
| --- | --- |
| Source | `,(0,d.jsx)(t.code,{children:`tokens/light.tokens.json`}),` and `,(0,d.jsx)(t.code,{children:`tokens/dark.tokens.json`}),`, in the `,(0,d.jsx)(t.a,{href:`https://www.designtokens.org/tr/2025.10/format/#abstract`,rel:`nofollow`,children:`DTCG Design Tokens Format Module 2025.10`}),`. Every token has an explicit `,(0,d.jsx)(t.code,{children:`$type`}),`. Token paths and types match between the two files. |
| Transformation | `,(0,d.jsx)(t.code,{children:`npm run tokens:build`}),` runs `,(0,d.jsx)(t.code,{children:`scripts/build-tokens.mjs`}),`. It runs automatically before `,(0,d.jsx)(t.code,{children:`build`}),` and `,(0,d.jsx)(t.code,{children:`storybook`}),`. |
| Output | CSS custom properties in `,(0,d.jsx)(t.code,{children:`src/styles/_tokens.generated.scss`}),`, scoped to `,(0,d.jsx)(t.code,{children:`[data-theme='light']`}),` and `,(0,d.jsx)(t.code,{children:`[data-theme='dark']`}),`. The file is generated and git-ignored. |
| Supported types | `,(0,d.jsx)(t.code,{children:`color`}),`, `,(0,d.jsx)(t.code,{children:`dimension`}),`, `,(0,d.jsx)(t.code,{children:`fontFamily`}),`, `,(0,d.jsx)(t.code,{children:`fontWeight`}),`, `,(0,d.jsx)(t.code,{children:`number`}),` |`]}),`
`,(0,d.jsx)(t.p,{children:`Never edit the generated file or copy token values into SCSS. A value is changed in the DTCG source, from an approved design, and regenerated.`}),`
`,(0,d.jsx)(t.h2,{id:`naming`,children:`Naming`}),`
`,(0,d.jsx)(t.p,{children:`The custom property name is the token path with every segment turned into kebab-case and joined by hyphens.`}),`
`,(0,d.jsxs)(t.p,{children:[`| Token path | CSS custom property |
| --- | --- |
| `,(0,d.jsx)(t.code,{children:`color.brand.default`}),` | `,(0,d.jsx)(t.code,{children:`--color-brand-default`}),` |
| `,(0,d.jsx)(t.code,{children:`color.text.primaryInverse`}),` | `,(0,d.jsx)(t.code,{children:`--color-text-primary-inverse`}),` |
| `,(0,d.jsx)(t.code,{children:`cornerRadius.smFocus`}),` | `,(0,d.jsx)(t.code,{children:`--corner-radius-sm-focus`}),` |
| `,(0,d.jsx)(t.code,{children:`type.bodyMd.lineHeight`}),` | `,(0,d.jsx)(t.code,{children:`--type-body-md-line-height`}),` |`]}),`
`,(0,d.jsx)(t.h2,{id:`light-and-dark`,children:`Light and dark`}),`
`,(0,d.jsxs)(t.p,{children:[(0,d.jsx)(t.code,{children:`ThemeProvider mode`}),` writes `,(0,d.jsx)(t.code,{children:`data-theme="light"`}),` or `,(0,d.jsx)(t.code,{children:`data-theme="dark"`}),` on its host. The matching block of custom properties applies to the host and everything inside it, including content inside the shadow root.`]}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Switching the mode`}),` changes every token at once. Components do not change.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Components use tokens only.`}),` A component that needs a color the tokens do not offer waits for an approved token; it does not hard-code the value.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Alpha is part of the token.`}),` Many text, border, and action tokens are black or white with an alpha value, and are emitted as `,(0,d.jsx)(t.code,{children:`rgb(r g b / alpha)`}),`. The two themes use different alpha values for the same role, so do not assume an alpha from the color.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Same paths, different values.`}),` For example, `,(0,d.jsx)(t.code,{children:`--color-brand-default`}),` is a dark blue in light mode and a light blue in dark mode, so it keeps its contrast on the page background.`]}),`
`]}),`
`,(0,d.jsxs)(t.h3,{id:`inverse-and-persist-suffixes`,children:[(0,d.jsx)(t.code,{children:`Inverse`}),` and `,(0,d.jsx)(t.code,{children:`Persist`}),` suffixes`]}),`
`,(0,d.jsx)(t.p,{children:`Some tokens come in variants named after the Figma design:`}),`
`,(0,d.jsxs)(t.p,{children:[`| Suffix | Intended use | What the token files show |
| --- | --- | --- |
| `,(0,d.jsx)(t.em,{children:`(none)`}),` | Content on the theme's normal surfaces (`,(0,d.jsx)(t.code,{children:`background.primary`}),`, `,(0,d.jsx)(t.code,{children:`background.canvas`}),`). | Differs between light and dark. |
| `,(0,d.jsx)(t.code,{children:`Inverse`}),` | Content on an inverse surface, for example text on a filled brand button. | Most Inverse tokens have the same value in both themes (for example color.brand.inverse). Check the table for the token you use. |
| `,(0,d.jsx)(t.code,{children:`Persist`}),` | A value that must not change with the theme. | The same value in light and dark. |`]}),`
`,(0,d.jsxs)(t.p,{children:[`The token files carry no `,(0,d.jsx)(t.code,{children:`$description`}),`, so this table records the naming intent from the Figma design and what the values show. It is not a specification. Confirm intent with the design source before relying on a variant that looks unexpected.`]}),`
`,(0,d.jsx)(t.h2,{id:`groups`,children:`Groups`}),`
`,(0,d.jsxs)(t.p,{children:[`Every token under `,(0,d.jsx)(t.code,{children:`color`}),` belongs to one semantic group. The pages `,(0,d.jsx)(t.strong,{children:`Colors`}),` and `,(0,d.jsx)(t.strong,{children:`Typography`}),` list the values.`]}),`
`,(0,d.jsx)(c,{}),`
`,(0,d.jsx)(t.h2,{id:`non-color-tokens`,children:`Non-color tokens`}),`
`,(0,d.jsx)(t.p,{children:`These do not change between light and dark.`}),`
`,(0,d.jsx)(s,{}),`
`,(0,d.jsxs)(t.p,{children:[`Typography tokens are on the `,(0,d.jsx)(t.strong,{children:`Typography`}),` page.`]}),`
`,(0,d.jsx)(t.h2,{id:`adding-or-changing-a-token`,children:`Adding or changing a token`}),`
`,(0,d.jsxs)(t.ol,{children:[`
`,(0,d.jsx)(t.li,{children:`Get the value from an approved design source. Do not invent values.`}),`
`,(0,d.jsxs)(t.li,{children:[`Change both `,(0,d.jsx)(t.code,{children:`light.tokens.json`}),` and `,(0,d.jsx)(t.code,{children:`dark.tokens.json`}),`, keeping path and `,(0,d.jsx)(t.code,{children:`$type`}),` identical, with an explicit `,(0,d.jsx)(t.code,{children:`$type`}),` on the token.`]}),`
`,(0,d.jsxs)(t.li,{children:[`Run `,(0,d.jsx)(t.code,{children:`npm run tokens:build`}),`.`]}),`
`,(0,d.jsxs)(t.li,{children:[`Consume it in SCSS as `,(0,d.jsx)(t.code,{children:`var(--...)`}),`.`]}),`
`]})]})}function u(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,d.jsx)(t,{...e,children:(0,d.jsx)(l,{...e})}):l(e)}var d;function f(){return(f=e((()=>{d=t(),r(),a(),o()})))()}f();export{u as default};