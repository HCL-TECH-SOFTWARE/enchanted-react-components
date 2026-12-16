import{a as e,n as t}from"./rolldown-runtime-sJBDdmOt.js";import{t as n}from"./react-DlPsW1c0.js";import{a as r,i,r as a}from"./iframe-DF1DqmO8.js";import{n as o,t as ee}from"./cn-CRapKfbA.js";import{g as s,m as c,r as l,t as u}from"./useRenderElement-CbT1BmIH.js";import{n as d,t as f}from"./useButton-AbD8NM0-.js";import{a as p,i as m,n as h,r as g,t as _}from"./Button-Cnr-TMcF.js";import{n as v,t as te}from"./useBaseUiId-ChhlIpp3.js";import{a as ne,c as re,d as y,f as ie,i as ae,l as oe,r as b,s as se,t as ce,u as le}from"./Menu-BjBcONGJ.js";import{n as ue,t as de}from"./useCompositeListItem-CgWhE6Z-.js";import{r as fe,t as pe}from"./ListItem-BJ0VCrFX.js";import{n as me,t as he}from"./overflow-menu--horizontal-Xu9ye1aC.js";import{i as ge,n as _e,r as x,t as S}from"./Breadcrumb-yj_ujRWQ.js";import{n as ve,t as ye}from"./chevron--right-BH07iLC5.js";var C,w,T,E;function D(){return(D=t((()=>{C=e(n(),1),oe(),y(),u(),te(),de(),se(),ne(),f(),c(),w=r(),T=C.forwardRef(function(e,t){let{render:n,className:r,id:i,label:a,closeOnClick:o=!1,style:ee,...c}=e,{store:u}=ie(),f=C.useRef(null),p=ue({guess:!0,label:a}),m=v(i),h=u.useState(`isActive`,p.index),g=u.useState(`floatingNodeId`),_=u.useState(`itemProps`),te=u.context.typingRef,{getButtonProps:ne,buttonRef:y}=d({native:!1,composite:!0}),oe=re({closeOnClick:o,highlighted:h,id:m,nodeId:g,store:u,typingRef:te,itemRef:f,itemMetadata:ae});function b(e){return s(oe,e,ne)}return l(`a`,e,{state:{highlighted:h},props:[_,c,b],ref:[f,y,t,p.ref]})}),E=C.forwardRef(function(e,t){let n=le(e,t);return n.visible?(0,w.jsx)(T,{...e,ref:n.ref}):null})})))()}var O,k,A,j;function M(){return(M=t((()=>{O=n(),D(),ve(),he(),o(),p(),fe(),b(),k=r(),A=e=>`Show ${e} more ${e===1?`level`:`levels`}`,j=({children:e,maxItems:t=5,itemsBeforeCollapse:n=1,itemsAfterCollapse:r=2,overflowLabel:i=A,"aria-label":a=`Breadcrumb`,className:o,...s})=>{let c=O.Children.toArray(e).filter(e=>(0,O.isValidElement)(e)),l=c.length-1,u=c.map((e,t)=>(0,O.cloneElement)(e,{current:e.props.current??t===l})),d=c.length>t&&n+r<c.length,f=d?u.slice(0,n):u,p=d?c.slice(n,c.length-r):[],v=d?u.slice(c.length-r):[];return(0,k.jsx)(`nav`,{...s,"aria-label":a,part:`root`,className:ee(`breadcrumbsRoot`,o),children:(0,k.jsxs)(`ol`,{className:`breadcrumbsList`,children:[f,d&&(0,k.jsxs)(`li`,{className:`breadcrumbsOverflow`,children:[(0,k.jsx)(ce,{trigger:(0,k.jsx)(_,{variant:m.Text,color:h.Neutral,size:g.Small,iconButton:!0,icon:(0,k.jsx)(me,{"aria-hidden":!0}),"aria-label":i(p.length)}),children:p.map(e=>(0,k.jsx)(pe,{className:`breadcrumbsMenuLink`,render:(0,k.jsx)(E,{href:e.props.href}),label:e.props.children},e.key))}),(0,k.jsx)(`span`,{className:`breadcrumbsSeparator`,"aria-hidden":`true`,children:(0,k.jsx)(ye,{})})]}),v]})})};try{j.displayName=`Breadcrumbs`,j.__docgenInfo={description:"Shows where the current page is in a hierarchy and lets users go back to a higher level. Build it\nfrom {@link Breadcrumb }s. Long trails collapse their middle levels into a menu, opened from a\nbutton, and the entries never wrap to a second line.\n\nIt renders a native `nav` with an `ol` and has no Base UI primitive; the overflow menu is the Base\nUI `Menu`. The levels in the menu come from the `href` and the label of each collapsed\n{@link Breadcrumb }, so a router link set with `render` is shown as a plain link there. The trail\ndoes not yet collapse when it does not fit its width; only the number of entries decides. Restyle it\nwith design tokens, the `style` prop, or `::part(root)` on the `ThemeProvider` host.",displayName:`Breadcrumbs`,filePath:`/home/runner/work/enchanted-react-components/enchanted-react-components/src/components/Breadcrumbs/Breadcrumbs.tsx`,methods:[],props:{children:{defaultValue:null,declarations:[{fileName:`enchanted-react-components/src/components/Breadcrumbs/Breadcrumbs.tsx`,name:`BreadcrumbsProps`}],description:"The entries of the trail, from the top level to the current page: {@link Breadcrumb }s. The last one\nis the current page, unless you set `current` on an entry yourself. Figma `items` slot.",name:`children`,parent:{fileName:`enchanted-react-components/src/components/Breadcrumbs/Breadcrumbs.tsx`,name:`BreadcrumbsProps`},required:!1,tags:{},type:{name:`ReactNode`}},maxItems:{defaultValue:{value:`5`},declarations:[{fileName:`enchanted-react-components/src/components/Breadcrumbs/Breadcrumbs.tsx`,name:`BreadcrumbsProps`}],description:`The most entries shown before the middle ones collapse into a menu. Figma: the overflow shows when
the trail has more than 5 entries.`,name:`maxItems`,parent:{fileName:`enchanted-react-components/src/components/Breadcrumbs/Breadcrumbs.tsx`,name:`BreadcrumbsProps`},required:!1,tags:{default:`5`},type:{name:`number`}},itemsBeforeCollapse:{defaultValue:{value:`1`},declarations:[{fileName:`enchanted-react-components/src/components/Breadcrumbs/Breadcrumbs.tsx`,name:`BreadcrumbsProps`}],description:"How many entries stay before the menu, from the top. Figma `itemsBeforeCollapse`.",name:`itemsBeforeCollapse`,parent:{fileName:`enchanted-react-components/src/components/Breadcrumbs/Breadcrumbs.tsx`,name:`BreadcrumbsProps`},required:!1,tags:{default:`1`},type:{name:`number`}},itemsAfterCollapse:{defaultValue:{value:`2`},declarations:[{fileName:`enchanted-react-components/src/components/Breadcrumbs/Breadcrumbs.tsx`,name:`BreadcrumbsProps`}],description:"How many entries stay after the menu, counted from the current page back. Figma `itemsAfterCollapse`.",name:`itemsAfterCollapse`,parent:{fileName:`enchanted-react-components/src/components/Breadcrumbs/Breadcrumbs.tsx`,name:`BreadcrumbsProps`},required:!1,tags:{default:`2`},type:{name:`number`}},overflowLabel:{defaultValue:{value:"(count: number) => `Show ${count} more ${count === 1 ? 'level' : 'levels'}`"},declarations:[{fileName:`enchanted-react-components/src/components/Breadcrumbs/Breadcrumbs.tsx`,name:`BreadcrumbsProps`}],description:`Accessible name of the button that opens the collapsed levels. It gets the number of levels.
Replace it to translate it.`,name:`overflowLabel`,parent:{fileName:`enchanted-react-components/src/components/Breadcrumbs/Breadcrumbs.tsx`,name:`BreadcrumbsProps`},required:!1,tags:{default:"(count) => `Show ${count} more levels`"},type:{name:`((count: number) => string)`}},"aria-label":{defaultValue:{value:`Breadcrumb`},declarations:[{fileName:`enchanted-react-components/src/components/Breadcrumbs/Breadcrumbs.tsx`,name:`BreadcrumbsProps`}],description:`Accessible name of the trail. Replace it to translate it.`,name:`aria-label`,parent:{fileName:`enchanted-react-components/src/components/Breadcrumbs/Breadcrumbs.tsx`,name:`BreadcrumbsProps`},required:!1,tags:{default:`'Breadcrumb'`},type:{name:`string`}}},tags:{example:`\`\`\`tsx
<Breadcrumbs>
  <Breadcrumb href="/">Home</Breadcrumb>
  <Breadcrumb href="/docs">Docs</Breadcrumb>
  <Breadcrumb>Getting started</Breadcrumb>
</Breadcrumbs>
\`\`\``}}}catch{}})))()}var N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,be;function $(){return($=t((()=>{N=n(),ge(),_e(),M(),i(),P=r(),{expect:F,userEvent:I,waitFor:L,within:R}=__STORYBOOK_MODULE_TEST__,z={parameters:{chromatic:{disableSnapshot:!0}},title:`Components/Navigation/Breadcrumbs`,component:j,tags:[`autodocs`],args:{children:[(0,P.jsx)(S,{href:`#`,children:`Home`},`home`),(0,P.jsx)(S,{href:`#`,children:`Category`},`category`),(0,P.jsx)(S,{children:`Subcategory`},`sub`)]},argTypes:{children:{control:!1},overflowLabel:{control:!1}},decorators:[e=>(0,P.jsx)(`div`,{style:{fontFamily:`var(--font-family)`},children:(0,P.jsx)(e,{})})]},B=[`Home`,`Products`,`Hardware`,`Laptops`,`Business`,`ThinkBook`],V=e=>B.slice(0,e).map(e=>(0,P.jsx)(S,{href:`#`,children:e},e)),H=async e=>{let t=e.firstElementChild;return!t||(await L(()=>F(t.shadowRoot??t.firstElementChild).not.toBeNull(),{timeout:1e3}).catch(()=>void 0),!t.shadowRoot&&!t.firstElementChild)?null:t.shadowRoot??t},U={},W={args:{children:[(0,P.jsx)(S,{href:`#`,showStartIcon:!0,startIcon:(0,P.jsx)(x,{"aria-hidden":!0}),children:`Home`},`home`),(0,P.jsx)(S,{href:`#`,children:`Category`},`category`),(0,P.jsx)(S,{children:`Subcategory`},`sub`)]}},G={args:{children:V(6)}},K={args:{children:V(6),maxItems:3,itemsBeforeCollapse:2,itemsAfterCollapse:1}},q={args:{children:[(0,P.jsx)(S,{href:`#`,children:`A very long name for the top level`},`home`),(0,P.jsx)(S,{href:`#`,children:`A very long name for the category`},`category`),(0,P.jsx)(S,{children:`A very long name for the current page`},`sub`)]},decorators:[e=>(0,P.jsx)(`div`,{style:{inlineSize:`calc(var(--padding-md) * 25)`},children:(0,P.jsx)(e,{})})]},J={args:{children:V(6)},play:async({canvasElement:e})=>{let t=await H(e);if(!t)return;let n=R(t);await I.click(await n.findByRole(`button`,{name:`Show 3 more levels`}));let r=await n.findAllByRole(`menuitem`);await F(r.map(e=>e.textContent)).toEqual([`Products`,`Hardware`,`Laptops`])}},Y=[{name:`Three levels`,props:{children:V(3)}},{name:`Start icon`,props:{children:[(0,P.jsx)(S,{href:`#`,showStartIcon:!0,startIcon:(0,P.jsx)(x,{"aria-hidden":!0}),children:`Home`},`home`),...V(3).slice(1)]}},{name:`Five levels, no collapse`,props:{children:V(5)}},{name:`Collapsed`,props:{children:V(6)}},{name:`Custom collapse`,props:{children:V(6),maxItems:3,itemsBeforeCollapse:2,itemsAfterCollapse:1}},{name:`Narrow`,width:`calc(var(--padding-md) * 25)`,props:{children:[(0,P.jsx)(S,{href:`#`,children:`A very long name for the top level`},`home`),(0,P.jsx)(S,{href:`#`,children:`A very long name for the category`},`category`),(0,P.jsx)(S,{children:`A very long name for the current page`},`sub`)]}}],X=()=>(0,P.jsx)(`div`,{style:{display:`grid`,gridTemplateColumns:`max-content max-content`,alignItems:`center`,gap:`calc(var(--padding-sm) * 3) calc(var(--padding-sm) * 4)`,fontFamily:`var(--font-family)`},children:Y.map(({name:e,props:t,width:n})=>(0,P.jsxs)(N.Fragment,{children:[(0,P.jsx)(`span`,{children:e}),(0,P.jsx)(`div`,{style:n?{inlineSize:n}:void 0,children:(0,P.jsx)(j,{...t})})]},e))}),Z={parameters:{chromatic:{disableSnapshot:!1}},name:`AllVariants-Light`,tags:[`visual`],globals:{theme:a.Light},render:()=>(0,P.jsx)(X,{})},Q={parameters:{chromatic:{disableSnapshot:!1}},name:`AllVariants-Dark`,tags:[`visual`],globals:{theme:a.Dark},render:()=>(0,P.jsx)(X,{})},be=[`Default`,`WithStartIcon`,`Collapsed`,`CustomCollapse`,`Narrow`,`OverflowMenu`,`AllVariantsLight`,`AllVariantsDark`],U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{}`,...U.parameters?.docs?.source},description:{story:`A trail of three levels. Start here: every other story changes one thing about it. The last entry is
the current page, without a link.`,...U.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  args: {
    children: [<Breadcrumb key="home" href="#" showStartIcon startIcon={<HomeIcon aria-hidden />}>
        Home
      </Breadcrumb>, <Breadcrumb key="category" href="#">
        Category
      </Breadcrumb>, <Breadcrumb key="sub">Subcategory</Breadcrumb>]
  }
}`,...W.parameters?.docs?.source},description:{story:`The first entry can carry an icon, such as a home icon for the top level.`,...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  args: {
    children: trail(6)
  }
}`,...G.parameters?.docs?.source},description:{story:"Past `maxItems` (5) entries the middle levels collapse into a menu: the first entry and the last two\nstay. Open the menu from the button to reach the hidden levels.",...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  args: {
    children: trail(6),
    maxItems: 3,
    itemsBeforeCollapse: 2,
    itemsAfterCollapse: 1
  }
}`,...K.parameters?.docs?.source},description:{story:"Change how many entries show with `maxItems`, `itemsBeforeCollapse` and `itemsAfterCollapse`.",...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  args: {
    children: [<Breadcrumb key="home" href="#">
        A very long name for the top level
      </Breadcrumb>, <Breadcrumb key="category" href="#">
        A very long name for the category
      </Breadcrumb>, <Breadcrumb key="sub">A very long name for the current page</Breadcrumb>]
  },
  decorators: [Story => <div style={{
    inlineSize: 'calc(var(--padding-md) * 25)'
  }}>
        <Story />
      </div>]
}`,...q.parameters?.docs?.source},description:{story:`In a narrow space the trail never wraps: the ancestor labels are cut first, the current page last.`,...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  args: {
    children: trail(6)
  },
  play: async ({
    canvasElement
  }) => {
    const root = await findRoot(canvasElement);
    if (!root) return;
    const canvas = within(root);
    await userEvent.click(await canvas.findByRole('button', {
      name: 'Show 3 more levels'
    }));
    const items = await canvas.findAllByRole('menuitem');
    await expect(items.map(item => item.textContent)).toEqual(['Products', 'Hardware', 'Laptops']);
  }
}`,...J.parameters?.docs?.source},description:{story:`Opens the menu of a collapsed trail and checks that it lists the hidden levels as links, top to
bottom. It documents the behavior for developers, and Chromatic captures the open menu.`,...J.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  parameters: {
    chromatic: {
      disableSnapshot: false
    }
  },
  name: 'AllVariants-Light',
  tags: ['visual'],
  globals: {
    theme: ThemeMode.Light
  },
  render: () => <AllVariantsGrid />
}`,...Z.parameters?.docs?.source},description:{story:`Every trail configuration in the light theme, for visual regression review. Not documentation: learn
from the stories above. The open overflow menu, hover and focus are checked by hand.`,...Z.parameters?.docs?.description}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  parameters: {
    chromatic: {
      disableSnapshot: false
    }
  },
  name: 'AllVariants-Dark',
  tags: ['visual'],
  globals: {
    theme: ThemeMode.Dark
  },
  render: () => <AllVariantsGrid />
}`,...Q.parameters?.docs?.source},description:{story:`Every trail configuration in the dark theme, for visual regression review. Not documentation: learn
from the stories above. The open overflow menu, hover and focus are checked by hand.`,...Q.parameters?.docs?.description}}}})))()}$();export{Q as AllVariantsDark,Z as AllVariantsLight,G as Collapsed,K as CustomCollapse,U as Default,q as Narrow,J as OverflowMenu,W as WithStartIcon,be as __namedExportsOrder,z as default};