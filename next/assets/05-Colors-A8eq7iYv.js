import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{a as t}from"./iframe-DF1DqmO8.js";import{i as n,r}from"./react-DITjJg24.js";import{a as i,o as a}from"./blocks-DuMCVqfw.js";import{n as o,o as s}from"./TokenTables-CGuEggYX.js";function c(e){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...n(),...e.components};return(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)(i,{title:`Guides/Theming/Colors`,summary:`Color definition: the semantic color groups (brand, text, background, border, actions, status, accent), how to pick one, and every light and dark value.`}),`
`,(0,u.jsx)(t.h1,{id:`colors`,children:`Colors`}),`
`,(0,u.jsxs)(t.p,{children:[`Colors are defined `,(0,u.jsx)(t.strong,{children:`by role`}),`, not by hue. A component asks for `,(0,u.jsx)(t.code,{children:`--color-text-primary`}),` or `,(0,u.jsx)(t.code,{children:`--color-brand-default`}),`; the theme decides which color that is. All values below are read live from `,(0,u.jsx)(t.code,{children:`tokens/light.tokens.json`}),` and `,(0,u.jsx)(t.code,{children:`tokens/dark.tokens.json`}),`.`]}),`
`,(0,u.jsxs)(t.p,{children:[`Each swatch is drawn on the `,(0,u.jsx)(t.code,{children:`color.background.primary`}),` value of its own theme. Tokens with alpha show as `,(0,u.jsx)(t.code,{children:`rgb(r g b / alpha)`}),`.`]}),`
`,(0,u.jsx)(t.h2,{id:`how-to-choose-a-color`,children:`How to choose a color`}),`
`,(0,u.jsxs)(t.p,{children:[`| You are coloring | Use group | Example |
| --- | --- | --- |
| Page and surface backgrounds | `,(0,u.jsx)(t.code,{children:`background`}),` | `,(0,u.jsx)(t.code,{children:`--color-background-canvas`}),` (page), `,(0,u.jsx)(t.code,{children:`--color-background-primary`}),` (card) |
| Text and icons | `,(0,u.jsx)(t.code,{children:`text`}),` | `,(0,u.jsx)(t.code,{children:`--color-text-primary`}),`, `,(0,u.jsx)(t.code,{children:`--color-text-secondary`}),`, `,(0,u.jsx)(t.code,{children:`--color-text-disabled`}),` |
| Lines and outlines | `,(0,u.jsx)(t.code,{children:`border`}),` | `,(0,u.jsx)(t.code,{children:`--color-border-primary`}),`, `,(0,u.jsx)(t.code,{children:`--color-border-secondary`}),` |
| The main interactive color | `,(0,u.jsx)(t.code,{children:`brand`}),` | `,(0,u.jsx)(t.code,{children:`--color-brand-default`}),`, `,(0,u.jsx)(t.code,{children:`-hover`}),`, `,(0,u.jsx)(t.code,{children:`-active`}),` |
| Neutral controls and their states | `,(0,u.jsx)(t.code,{children:`actions`}),` | `,(0,u.jsx)(t.code,{children:`--color-actions-background-hover`}),`, `,(0,u.jsx)(t.code,{children:`--color-actions-focus`}),` |
| Status feedback | `,(0,u.jsx)(t.code,{children:`error`}),`, `,(0,u.jsx)(t.code,{children:`warning`}),`, `,(0,u.jsx)(t.code,{children:`success`}),`, `,(0,u.jsx)(t.code,{children:`info`}),` | `,(0,u.jsx)(t.code,{children:`--color-error-default`}),` |
| AI features | `,(0,u.jsx)(t.code,{children:`ai`}),` | `,(0,u.jsx)(t.code,{children:`--color-ai-background`}),` |
| Tags, charts, categories | `,(0,u.jsx)(t.code,{children:`accent.<hue>`}),` | `,(0,u.jsx)(t.code,{children:`--color-accent-blue-subtle-background`}),` |`]}),`
`,(0,u.jsx)(t.p,{children:`Rules of thumb:`}),`
`,(0,u.jsxs)(t.ul,{children:[`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Use a state token for a state.`}),` Hover and active are separate tokens (`,(0,u.jsx)(t.code,{children:`-hover`}),`, `,(0,u.jsx)(t.code,{children:`-active`}),`), not a darker version computed in SCSS.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Do not use a color for meaning alone.`}),` Pair status colors with text or an icon (WCAG 2.2 AA, 1.4.1).`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Do not hard-code a hex value`}),`, in components or stories. If a role is missing, ask for a token.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Do not pick by hue.`}),` `,(0,u.jsx)(t.code,{children:`--color-accent-*`}),` is for categorization. Do not use it for brand or status.`]}),`
`]}),`
`,(0,u.jsx)(t.h2,{id:`brand`,children:`Brand`}),`
`,(0,u.jsxs)(t.p,{children:[`The primary interactive color. `,(0,u.jsx)(t.code,{children:`default`}),`, `,(0,u.jsx)(t.code,{children:`hover`}),`, and `,(0,u.jsx)(t.code,{children:`active`}),` are the three states; the `,(0,u.jsx)(t.code,{children:`Inverse`}),` variants are for use on inverse surfaces.`]}),`
`,(0,u.jsx)(o,{group:`brand`}),`
`,(0,u.jsx)(t.h2,{id:`text`,children:`Text`}),`
`,(0,u.jsx)(o,{group:`text`}),`
`,(0,u.jsx)(t.h2,{id:`background`,children:`Background`}),`
`,(0,u.jsx)(o,{group:`background`}),`
`,(0,u.jsx)(t.h2,{id:`border`,children:`Border`}),`
`,(0,u.jsx)(o,{group:`border`}),`
`,(0,u.jsx)(t.h2,{id:`actions`,children:`Actions`}),`
`,(0,u.jsx)(t.p,{children:`State colors for neutral controls: rest, hover, active, selected, disabled, and focus.`}),`
`,(0,u.jsx)(o,{group:`actions`}),`
`,(0,u.jsx)(t.h2,{id:`status`,children:`Status`}),`
`,(0,u.jsx)(t.h3,{id:`error`,children:`Error`}),`
`,(0,u.jsx)(o,{group:`error`}),`
`,(0,u.jsx)(t.h3,{id:`warning`,children:`Warning`}),`
`,(0,u.jsx)(o,{group:`warning`}),`
`,(0,u.jsx)(t.h3,{id:`success`,children:`Success`}),`
`,(0,u.jsx)(o,{group:`success`}),`
`,(0,u.jsx)(t.h3,{id:`info`,children:`Info`}),`
`,(0,u.jsx)(o,{group:`info`}),`
`,(0,u.jsx)(t.h2,{id:`ai`,children:`AI`}),`
`,(0,u.jsx)(o,{group:`ai`}),`
`,(0,u.jsx)(t.h2,{id:`accent-colors`,children:`Accent colors`}),`
`,(0,u.jsxs)(t.p,{children:[`Each hue has a `,(0,u.jsx)(t.code,{children:`bold`}),` pair (background plus foreground for strong emphasis) and a `,(0,u.jsx)(t.code,{children:`subtle`}),` triple (background, border, foreground for tinted tags and badges). A foreground token is the color to use on its own background token. `,(0,u.jsx)(t.code,{children:`green`}),`, `,(0,u.jsx)(t.code,{children:`orange`}),`, and `,(0,u.jsx)(t.code,{children:`red`}),` also have `,(0,u.jsx)(t.code,{children:`boldBackgroundInverse`}),` and `,(0,u.jsx)(t.code,{children:`boldForegroundInverse`}),`, for use on inverse surfaces; unlike most Inverse tokens, these differ between light and dark.`]}),`
`,(0,u.jsx)(o,{group:`accent`}),`
`,(0,u.jsx)(t.p,{children:`The table lists every accent hue: amber, blue, green, grey, indigo, lime, magenta, orange, purple, red, teal, and yellow.`}),`
`,(0,u.jsx)(t.h2,{id:`focus`,children:`Focus`}),`
`,(0,u.jsxs)(t.p,{children:[`Keyboard focus uses `,(0,u.jsx)(t.code,{children:`--color-actions-focus`}),` (and `,(0,u.jsx)(t.code,{children:`--color-actions-focus-error`}),` for invalid fields), with `,(0,u.jsx)(t.code,{children:`--stroke-focus`}),` and `,(0,u.jsx)(t.code,{children:`--focus-offset`}),` from the `,(0,u.jsx)(t.strong,{children:`Tokens`}),` page.`]})]})}function l(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,u.jsx)(t,{...e,children:(0,u.jsx)(c,{...e})}):c(e)}var u;function d(){return(d=e((()=>{u=t(),r(),a(),s()})))()}d();export{l as default};