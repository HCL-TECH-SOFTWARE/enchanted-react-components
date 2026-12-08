import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{i as t}from"./iframe-CifS0uDu.js";import{i as n,r}from"./react-DITjJg24.js";import{a as i,o as a}from"./blocks-Blz5HW8z.js";function o(e){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...n(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(i,{title:`Guides/Theming/Customization`,summary:`The supported ways to restyle Enchanted components: tokens, inline style, ::part(root), and plain CSS with shadowRootType none; plus what is not available inside the boundary.`}),`
`,(0,c.jsx)(t.h1,{id:`customization`,children:`Customization`}),`
`,(0,c.jsx)(t.p,{children:`Components can be restyled without forking them, but only through the routes below. Anything else, such as global selectors from the page, is blocked by the style boundary on purpose.`}),`
`,(0,c.jsxs)(t.blockquote,{children:[`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.strong,{children:`Status: proof of concept.`}),` The routes follow from shadow DOM rules and have not been verified across browsers.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`choose-a-route`,children:`Choose a route`}),`
`,(0,c.jsxs)(t.p,{children:[`| Need | Use | Example |
| --- | --- | --- |
| Re-theme an app or a region | Set `,(0,c.jsx)(t.code,{children:`--color-*`}),` tokens on the `,(0,c.jsx)(t.code,{children:`ThemeProvider`}),` host or on a wrapper inside it | `,(0,c.jsx)(t.code,{children:`<ThemeProvider style={{ '--color-brand-default': '#b4237a', '--color-brand-hover': '#8d1a5f' } as CSSProperties}>`}),` |
| Change one instance | The component's `,(0,c.jsx)(t.code,{children:`style`}),` prop | `,(0,c.jsx)(t.code,{children:`<Button style={{ borderRadius: 999 }}>`}),` |
| Restyle every instance in one provider | `,(0,c.jsx)(t.code,{children:`::part(root)`}),` on the provider's host | `,(0,c.jsx)(t.code,{children:`.brand::part(root) { border-radius: 999px; }`}),` with `,(0,c.jsx)(t.code,{children:`<ThemeProvider className="brand">`}),` |
| Keep the page's CSS in charge | `,(0,c.jsx)(t.code,{children:`shadowRootType={ShadowRootType.None}`}),`, then plain unlayered CSS | `,(0,c.jsx)(t.code,{children:`.cta { border-radius: 999px; }`}),` on a `,(0,c.jsx)(t.code,{children:`className`}),` you pass |`]}),`
`,(0,c.jsx)(t.h2,{id:`route-1-tokens`,children:`Route 1: tokens`}),`
`,(0,c.jsx)(t.p,{children:`The most robust route. Tokens inherit through the boundary, so one change reaches every component below it.`}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-tsx`,children:`<ThemeProvider mode={ThemeMode.Light} style={{ '--color-brand-default': '#b4237a', '--color-brand-hover': '#8d1a5f' }}>
  <Button>Brand colored</Button>
</ThemeProvider>
`})}),`
`,(0,c.jsx)(t.p,{children:`Rules:`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Set tokens on the provider host or on an element `,(0,c.jsx)(t.strong,{children:`inside`}),` it. A token set on an `,(0,c.jsx)(t.strong,{children:`ancestor`}),` of the provider has no effect, because the host declares its own.`]}),`
`,(0,c.jsxs)(t.li,{children:[`An inline token on the host applies to `,(0,c.jsx)(t.strong,{children:`both`}),` modes. It beats the `,(0,c.jsx)(t.code,{children:`[data-theme]`}),` rule for the same element. If light and dark need different values, choose the object from `,(0,c.jsx)(t.code,{children:`mode`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Override the tokens a component reads (for example `,(0,c.jsx)(t.code,{children:`--color-brand-default`}),`), not the component's internal custom properties.`]}),`
`,(0,c.jsx)(t.li,{children:`Contrast is your responsibility. The library targets WCAG 2.2 AA with its own values; a replaced color is not checked.`}),`
`]}),`
`,(0,c.jsx)(t.p,{children:`The color values above are examples for the syntax, not approved Enchanted colors.`}),`
`,(0,c.jsxs)(t.h2,{id:`route-2-inline-style`,children:[`Route 2: inline `,(0,c.jsx)(t.code,{children:`style`})]}),`
`,(0,c.jsxs)(t.p,{children:[`The safest instance-level route. The `,(0,c.jsx)(t.code,{children:`style`}),` prop is applied to the component's root element.`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Avoid `,(0,c.jsx)(t.code,{children:`background`}),` and the component's own custom properties inline. An inline value also beats the hover and disabled paint, so the component would stop reacting to state.`]}),`
`]}),`
`,(0,c.jsxs)(t.h2,{id:`route-3-partroot`,children:[`Route 3: `,(0,c.jsx)(t.code,{children:`::part(root)`})]}),`
`,(0,c.jsxs)(t.p,{children:[`Each component puts `,(0,c.jsx)(t.code,{children:`part="root"`}),` on its root element. A page rule that targets the provider's host reaches it:`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-css`,children:`.brand::part(root) {
  border-radius: 999px;
}
`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`The selector must match the provider's `,(0,c.jsx)(t.strong,{children:`host`}),` element, so pass a `,(0,c.jsx)(t.code,{children:`className`}),` to `,(0,c.jsx)(t.code,{children:`ThemeProvider`}),`.`]}),`
`,(0,c.jsx)(t.li,{children:`It applies to every matching part inside that provider, not to a single instance.`}),`
`,(0,c.jsx)(t.li,{children:`Each exposed part is public API. Renaming or removing one is a breaking change.`}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`route-4-no-isolation`,children:`Route 4: no isolation`}),`
`,(0,c.jsxs)(t.p,{children:[`With `,(0,c.jsx)(t.code,{children:`shadowRootType={ShadowRootType.None}`}),` the component classes are ordinary document classes. Unlayered CSS wins over the library's `,(0,c.jsx)(t.code,{children:`@layer enchanted.components`}),` rules regardless of specificity or load order.`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-css`,children:`.cta { border-radius: 999px; }
`})}),`
`,(0,c.jsxs)(t.p,{children:[`Trade-off: an unlayered reset such as `,(0,c.jsx)(t.code,{children:`button { padding: 0 }`}),` also beats the library. Put resets in a layer declared first: `,(0,c.jsx)(t.code,{children:`@layer reset, enchanted.components;`}),`. The design tokens are not layered, so redeclaring them follows the normal cascade.`]}),`
`,(0,c.jsxs)(t.h2,{id:`not-available-inside-the-boundary-open-and-closed`,children:[`Not available inside the boundary (`,(0,c.jsx)(t.code,{children:`Open`}),` and `,(0,c.jsx)(t.code,{children:`Closed`}),`)`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Global selectors from the page, such as `,(0,c.jsx)(t.code,{children:`.page button { ... }`}),`, with or without `,(0,c.jsx)(t.code,{children:`!important`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`className`}),` rules in the page stylesheet. The `,(0,c.jsx)(t.code,{children:`className`}),` prop is merged onto the root element, but only styles inside the boundary can match it.`]}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[`Use `,(0,c.jsx)(t.code,{children:`ShadowRootType.None`}),` for a region that must follow the page's CSS.`]}),`
`,(0,c.jsx)(t.h2,{id:`trying-it-in-storybook`,children:`Trying it in Storybook`}),`
`,(0,c.jsxs)(t.p,{children:[`Switch the `,(0,c.jsx)(t.strong,{children:`Custom Overrides`}),` toolbar to `,(0,c.jsx)(t.code,{children:`Custom`}),`. The preview decorator then sets `,(0,c.jsx)(t.code,{children:`--color-brand-default`}),` and `,(0,c.jsx)(t.code,{children:`--color-brand-hover`}),` as inline `,(0,c.jsx)(t.code,{children:`style`}),` on the `,(0,c.jsx)(t.code,{children:`ThemeProvider`}),` host, which is route 1. Every component that follows the tokens changes color, in every shadow root mode.`]}),`
`,(0,c.jsx)(t.h2,{id:`for-component-authors`,children:`For component authors`}),`
`,(0,c.jsxs)(t.ol,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Write styles in `,(0,c.jsx)(t.code,{children:`<Component>.shadow.scss`}),` with component-prefixed class names and tokens for every design value.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Wrap `,(0,c.jsx)(t.strong,{children:`every`}),` rule in `,(0,c.jsx)(t.code,{children:`@layer enchanted.components { ... }`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`No `,(0,c.jsx)(t.code,{children:`!important`}),` and no raised specificity to beat consumer CSS.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Put `,(0,c.jsx)(t.code,{children:`part="root"`}),` on the root element and merge the consumer's `,(0,c.jsx)(t.code,{children:`className`}),` last.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Register the stylesheet in `,(0,c.jsx)(t.code,{children:`src/theme/boundaryStyles.ts`}),`.`]}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[`Full rules: `,(0,c.jsx)(t.code,{children:`docs/CUSTOMIZATION-GUIDE.md`}),`.`]})]})}function s(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),r(),a()})))()}l();export{s as default};