import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{i as t}from"./iframe-CifS0uDu.js";import{i as n,r}from"./react-DITjJg24.js";import{a as i,o as a}from"./blocks-Blz5HW8z.js";function o(e){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...n(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(i,{title:`Guides/Theming/Isolation modes`,summary:`The three ThemeProvider shadowRootType values (none, open, closed): how each isolates component styles, what each allows, and how to choose.`}),`
`,(0,c.jsx)(t.h1,{id:`isolation-modes`,children:`Isolation modes`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`ThemeProvider`}),` decides how component styles are isolated from the page through its `,(0,c.jsx)(t.strong,{children:(0,c.jsx)(t.code,{children:`shadowRootType`})}),` prop. The values come from the `,(0,c.jsx)(t.code,{children:`ShadowRootType`}),` constant.`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-tsx`,children:`export const ShadowRootType = { None: 'none', Open: 'open', Closed: 'closed' } as const;
`})}),`
`,(0,c.jsxs)(t.p,{children:[`The default is `,(0,c.jsx)(t.code,{children:`ShadowRootType.Open`}),`.`]}),`
`,(0,c.jsx)(t.h2,{id:`at-a-glance`,children:`At a glance`}),`
`,(0,c.jsxs)(t.p,{children:[`| | `,(0,c.jsx)(t.code,{children:`None`}),` | `,(0,c.jsx)(t.code,{children:`Open`}),` (default) | `,(0,c.jsx)(t.code,{children:`Closed`}),` |
| --- | --- | --- | --- |
| Where children render | In the document, inside the host `,(0,c.jsx)(t.code,{children:`div`}),` | Inside an open shadow root on the host | Inside a closed shadow root on the host |
| Where component styles go | Hoisted once into the document `,(0,c.jsx)(t.code,{children:`head`}),` | Into the shadow root | Into the shadow root |
| Page CSS reaches components | `,(0,c.jsx)(t.strong,{children:`Yes`}),`, with ordinary selectors | No | No |
| Tokens (`,(0,c.jsx)(t.code,{children:`--color-*`}),`, `,(0,c.jsx)(t.code,{children:`--type-*`}),`) | Inherited from the host | Inherited through the boundary | Inherited through the boundary |
| `,(0,c.jsx)(t.code,{children:`::part(root)`}),` on the host | Not needed, classes are plain | Works | Works |
| Inline `,(0,c.jsx)(t.code,{children:`style`}),` prop on a component | Works | Works | Works |
| `,(0,c.jsx)(t.code,{children:`host.shadowRoot`}),` | `,(0,c.jsx)(t.code,{children:`null`}),` (no shadow root) | The root | `,(0,c.jsx)(t.code,{children:`null`}),` |
| Query into it from tests or scripts | Normal DOM queries | Through `,(0,c.jsx)(t.code,{children:`host.shadowRoot`}),` | Not possible |`]}),`
`,(0,c.jsx)(t.h2,{id:`shadowroottypenone`,children:(0,c.jsx)(t.code,{children:`ShadowRootType.None`})}),`
`,(0,c.jsxs)(t.p,{children:[`No shadow root. The provider renders its host `,(0,c.jsx)(t.code,{children:`div`}),` with `,(0,c.jsx)(t.code,{children:`data-theme`}),` and `,(0,c.jsx)(t.code,{children:`dir`}),`, and React 19 hoists one `,(0,c.jsx)(t.code,{children:`style`}),` tag with all component styles into the document head, however many providers exist.`]}),`
`,(0,c.jsx)(t.p,{children:`Use it when:`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`a region must follow the page's own CSS, for example a host application that restyles components with its design system;`}),`
`,(0,c.jsx)(t.li,{children:`unit tests need plain DOM queries;`}),`
`,(0,c.jsx)(t.li,{children:`you need the simplest possible debugging setup.`}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[`Because the styles live in the document, the rules in `,(0,c.jsx)(t.code,{children:`@layer enchanted.components`}),` are what let a consumer win: unlayered CSS beats layered CSS regardless of specificity or load order. The reverse also holds, an unlayered consumer reset such as `,(0,c.jsx)(t.code,{children:`button { padding: 0 }`}),` beats the library. Declare resets in an earlier layer to avoid that: `,(0,c.jsx)(t.code,{children:`@layer reset, enchanted.components;`}),`.`]}),`
`,(0,c.jsx)(t.h2,{id:`shadowroottypeopen`,children:(0,c.jsx)(t.code,{children:`ShadowRootType.Open`})}),`
`,(0,c.jsxs)(t.p,{children:[`The default. Children and the component styles are rendered into an open shadow root on the host. Page selectors such as `,(0,c.jsx)(t.code,{children:`.page button`}),` do not match, so the page cannot change a component by accident. Code with a reference to the host can still reach the root through `,(0,c.jsx)(t.code,{children:`host.shadowRoot`}),`, which makes tests and browser tooling straightforward.`]}),`
`,(0,c.jsx)(t.p,{children:`Use it for production apps that embed Enchanted next to other CSS you do not control, such as portal pages, and where tests or tooling should still reach the DOM.`}),`
`,(0,c.jsx)(t.h2,{id:`shadowroottypeclosed`,children:(0,c.jsx)(t.code,{children:`ShadowRootType.Closed`})}),`
`,(0,c.jsxs)(t.p,{children:[`Same isolation as `,(0,c.jsx)(t.code,{children:`open`}),`, but `,(0,c.jsx)(t.code,{children:`host.shadowRoot`}),` is `,(0,c.jsx)(t.code,{children:`null`}),`. Consumers and tests cannot query into the root, and Playwright's shadow piercing does not work on it. Tokens, inline `,(0,c.jsx)(t.code,{children:`style`}),`, and `,(0,c.jsx)(t.code,{children:`::part(root)`}),` still work. Closed mode discourages access; it is `,(0,c.jsx)(t.strong,{children:`not a security boundary`}),`, because the provider and browser DevTools can still reach the root.`]}),`
`,(0,c.jsx)(t.p,{children:`Use it only when you deliberately want to stop other scripts from reaching component internals.`}),`
`,(0,c.jsxs)(t.h2,{id:`behavior-that-applies-to-open-and-closed`,children:[`Behavior that applies to `,(0,c.jsx)(t.code,{children:`Open`}),` and `,(0,c.jsx)(t.code,{children:`Closed`})]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Forms and labels:`}),` a `,(0,c.jsx)(t.code,{children:`form`}),`, `,(0,c.jsx)(t.code,{children:`label htmlFor`}),`, `,(0,c.jsx)(t.code,{children:`aria-labelledby`}),`, or `,(0,c.jsx)(t.code,{children:`aria-describedby`}),` and the control it refers to must be inside the same boundary. A control inside the boundary is not associated with a form or label outside it.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Portals:`}),` popups such as Dialog, Select, Popover, and Menu must render into the provider's portal container, or they escape the boundary and lose their styles. The provider supplies it through `,(0,c.jsx)(t.code,{children:`PortalContainerContext`}),` (the shadow root, or the host element for `,(0,c.jsx)(t.code,{children:`none`}),`). Components pass it to the Base UI portal `,(0,c.jsx)(t.code,{children:`container`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Your own elements inside the provider`}),` are not styled by your page stylesheets. Only inline styles and tokens reach them.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Events and focus:`}),` code outside the boundary sees the host as `,(0,c.jsx)(t.code,{children:`event.target`}),` and `,(0,c.jsx)(t.code,{children:`document.activeElement`}),`. Events that are not `,(0,c.jsx)(t.code,{children:`composed`}),`, such as `,(0,c.jsx)(t.code,{children:`change`}),`, do not leave the boundary.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Fonts:`}),` `,(0,c.jsx)(t.code,{children:`@font-face`}),` is document-scoped and does not work inside a shadow root. Load the library stylesheet in the page document so the font is available to components inside the boundary. See `,(0,c.jsx)(t.strong,{children:`Typography`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`changing-the-type-at-runtime`,children:`Changing the type at runtime`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`attachShadow`}),` cannot change the mode of an element that already has a root, so the provider remounts its children when `,(0,c.jsx)(t.code,{children:`shadowRootType`}),` changes. Component state inside the provider is lost. Treat the type as a startup decision, not as a toggle.`]}),`
`,(0,c.jsx)(t.h2,{id:`trying-it-in-storybook`,children:`Trying it in Storybook`}),`
`,(0,c.jsxs)(t.p,{children:[`Use the `,(0,c.jsx)(t.strong,{children:`Shadow root`}),` toolbar (None, Open, Closed) to switch the mode on any story. The story remounts when you switch. The `,(0,c.jsx)(t.strong,{children:`Custom Overrides`}),` toolbar works in every mode, because tokens are inherited into the boundary.`]}),`
`,(0,c.jsx)(t.h2,{id:`choosing-a-mode`,children:`Choosing a mode`}),`
`,(0,c.jsxs)(t.p,{children:[`| Situation | Mode |
| --- | --- |
| Default for apps and portals | `,(0,c.jsx)(t.code,{children:`Open`}),` |
| The host app must restyle components with its own CSS | `,(0,c.jsx)(t.code,{children:`None`}),` |
| Unit tests with plain DOM queries | `,(0,c.jsx)(t.code,{children:`None`}),` |
| Component internals must not be reachable by other scripts | `,(0,c.jsx)(t.code,{children:`Closed`}),` |`]})]})}function s(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),r(),a()})))()}l();export{s as default};