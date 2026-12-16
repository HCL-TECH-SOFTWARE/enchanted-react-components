import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{a as t}from"./iframe-DF1DqmO8.js";import{i as n,r}from"./react-DITjJg24.js";import{a as i,o as a}from"./blocks-DuMCVqfw.js";import{a as o,o as s}from"./TokenTables-CGuEggYX.js";function c(e){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...n(),...e.components};return(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)(i,{title:`Guides/Theming/Typography`,summary:`Typography and font family: the Inter family token, how the font is bundled and loaded, and the body, caption, label, and heading type styles.`}),`
`,(0,u.jsx)(t.h1,{id:`typography`,children:`Typography`}),`
`,(0,u.jsxs)(t.p,{children:[`Enchanted uses `,(0,u.jsx)(t.strong,{children:`Inter`}),`. The family and the type styles are tokens, so they are identical in light and dark and are consumed as custom properties.`]}),`
`,(0,u.jsx)(t.h2,{id:`font-family`,children:`Font family`}),`
`,(0,u.jsxs)(t.p,{children:[`| Item | Value |
| --- | --- |
| Family | `,(0,u.jsx)(t.code,{children:`Inter`}),` |
| Tokens | `,(0,u.jsx)(t.code,{children:`font.family`}),` and `,(0,u.jsx)(t.code,{children:`fontFamily`}),` both generate `,(0,u.jsx)(t.code,{children:`--font-family`}),`; `,(0,u.jsx)(t.code,{children:`type.fontFamily`}),` is `,(0,u.jsx)(t.code,{children:`--type-font-family`}),`. All are `,(0,u.jsx)(t.code,{children:`Inter`}),`. |
| Source | `,(0,u.jsx)(t.code,{children:`@fontsource/inter`}),` 5.3.0, an approved exception to the dependency policy |
| Bundled | Weights 400, 500, 600, and 700, subsets `,(0,u.jsx)(t.code,{children:`latin`}),` and `,(0,u.jsx)(t.code,{children:`latin-ext`}),`, as woff2 |
| License | OFL-1.1. The license text ships with the font files in `,(0,u.jsx)(t.code,{children:`dist/fonts`}),`. |`]}),`
`,(0,u.jsxs)(t.p,{children:[`The token holds only the family name, `,(0,u.jsx)(t.code,{children:`Inter`}),`. It has no fallback stack. Until the font has loaded, or if it fails to load, the browser uses its own default font. If a fallback is needed, add it in your own CSS after the token, for example `,(0,u.jsx)(t.code,{children:`font-family: var(--font-family), sans-serif`}),`.`]}),`
`,(0,u.jsx)(t.h3,{id:`using-the-font-in-your-app`,children:`Using the font in your app`}),`
`,(0,u.jsxs)(t.p,{children:[(0,u.jsx)(t.code,{children:`@font-face`}),` is `,(0,u.jsx)(t.strong,{children:`document-scoped`}),` and does not work inside a shadow root. Load the library stylesheet in the page's document, not only inside a provider:`]}),`
`,(0,u.jsx)(t.pre,{children:(0,u.jsx)(t.code,{className:`language-ts`,children:`import '@hcl-software/enchanted-react-components/styles.css';
`})}),`
`,(0,u.jsxs)(t.p,{children:[`It includes the `,(0,u.jsx)(t.code,{children:`@font-face`}),` rules and the tokens. Keep `,(0,u.jsx)(t.code,{children:`dist/fonts/`}),` next to `,(0,u.jsx)(t.code,{children:`enchanted.css`}),`, because the rules use relative URLs. Components then use `,(0,u.jsx)(t.code,{children:`var(--font-family)`}),` and inherit the loaded font through the boundary.`]}),`
`,(0,u.jsx)(t.p,{children:`For text you write yourself, use the token, never the name:`}),`
`,(0,u.jsx)(t.pre,{children:(0,u.jsx)(t.code,{className:`language-css`,children:`.my-text {
  font-family: var(--font-family);
}
`})}),`
`,(0,u.jsxs)(t.p,{children:[`Do not hard-code `,(0,u.jsx)(t.code,{children:`Inter`}),`, add another font package, or declare `,(0,u.jsx)(t.code,{children:`@font-face`}),` in a component stylesheet.`]}),`
`,(0,u.jsx)(t.h2,{id:`type-styles`,children:`Type styles`}),`
`,(0,u.jsxs)(t.p,{children:[`All values are read live from the token files. A style is a set of tokens: `,(0,u.jsx)(t.code,{children:`--type-<style>-font-size`}),`, `,(0,u.jsx)(t.code,{children:`--type-<style>-font-weight`}),`, and `,(0,u.jsx)(t.code,{children:`--type-<style>-line-height`}),`.`]}),`
`,(0,u.jsx)(o,{}),`
`,(0,u.jsxs)(t.p,{children:[`| Style | Use |
| --- | --- |
| `,(0,u.jsx)(t.code,{children:`body-md`}),` | Running text |
| `,(0,u.jsx)(t.code,{children:`body-sm`}),` | Smaller running text. Also has `,(0,u.jsx)(t.code,{children:`fontWeightStrong`}),` for emphasis. |
| `,(0,u.jsx)(t.code,{children:`caption`}),` | Secondary and helper text |
| `,(0,u.jsx)(t.code,{children:`label-md`}),` | Form labels and button text at the default size |
| `,(0,u.jsx)(t.code,{children:`label-sm`}),` | Labels and button text at the compact size |
| `,(0,u.jsx)(t.code,{children:`heading-md`}),`, `,(0,u.jsx)(t.code,{children:`heading-sm`}),` | Headings |
| `,(0,u.jsx)(t.code,{children:`avatar-initials16`}),` | Initials in the 16px avatar. Initials for the other avatar sizes are the `,(0,u.jsx)(t.code,{children:`avatar.initials.<size>.*`}),` tokens, which this table does not list. |`]}),`
`,(0,u.jsx)(t.p,{children:`The use column reflects the Figma style names, not a rule enforced in code.`}),`
`,(0,u.jsxs)(t.p,{children:[(0,u.jsx)(t.code,{children:`body-sm`}),` also defines `,(0,u.jsx)(t.code,{children:`--type-body-sm-font-weight-strong`}),`. The same values exist in a second family, for example `,(0,u.jsx)(t.code,{children:`--body-md-font-size`}),` and `,(0,u.jsx)(t.code,{children:`--heading-md-line-height`}),`; see `,(0,u.jsx)(t.strong,{children:`Token families`}),` on the `,(0,u.jsx)(t.strong,{children:`Tokens`}),` page. Prefer the `,(0,u.jsx)(t.code,{children:`--type-*`}),` names.`]}),`
`,(0,u.jsx)(t.h2,{id:`letter-spacing`,children:`Letter spacing`}),`
`,(0,u.jsxs)(t.p,{children:[(0,u.jsx)(t.code,{children:`--type-letter-spacing-default`}),` is `,(0,u.jsx)(t.code,{children:`0px`}),`.`]}),`
`,(0,u.jsx)(t.h2,{id:`rules`,children:`Rules`}),`
`,(0,u.jsxs)(t.ul,{children:[`
`,(0,u.jsxs)(t.li,{children:[`A component sets the three properties of a style from its tokens (plus `,(0,u.jsx)(t.code,{children:`font-weight-strong`}),` where the style defines it). It never mixes values from different styles.`]}),`
`,(0,u.jsx)(t.li,{children:`Weights 500 and 700 are bundled, but no type style uses them yet. The styles use 400 and 600. Do not use them without a token.`}),`
`,(0,u.jsxs)(t.li,{children:[`Sizes are in `,(0,u.jsx)(t.code,{children:`px`}),`, as in the token files. Browser zoom works; a user font-size setting does not scale `,(0,u.jsx)(t.code,{children:`px`}),` values. Keep this in mind for WCAG 1.4.4 and 1.4.12 checks.`]}),`
`,(0,u.jsx)(t.li,{children:`Line height is fixed per style and is part of the style. Do not set it separately.`}),`
`,(0,u.jsxs)(t.li,{children:[`Text direction comes from `,(0,u.jsx)(t.code,{children:`ThemeProvider direction`}),` and the native `,(0,u.jsx)(t.code,{children:`dir`}),` attribute.`]}),`
`]})]})}function l(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,u.jsx)(t,{...e,children:(0,u.jsx)(c,{...e})}):c(e)}var u;function d(){return(d=e((()=>{u=t(),r(),a(),s()})))()}d();export{l as default};