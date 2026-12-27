import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./react-DlPsW1c0.js";import{c as n,l as r,o as i}from"./iframe-DL16QmS5.js";import{n as a,t as o}from"./withBothDirections-CcFACDvk.js";import{n as s,t as c}from"./Breadcrumbs-CqGWjVq8.js";import{n as l,t as u}from"./home-BembVCtl.js";import{n as d,t as f}from"./Breadcrumb-B7WhSTie.js";var p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N;function P(){return(P=e((()=>{p=t(),l(),d(),s(),n(),a(),m=r(),{expect:h,userEvent:g,waitFor:_,within:v}=__STORYBOOK_MODULE_TEST__,y={parameters:{chromatic:{disableSnapshot:!0}},title:`Components/Navigation/Breadcrumbs`,component:c,tags:[`autodocs`],args:{children:[(0,m.jsx)(f,{href:`#`,children:`Home`},`home`),(0,m.jsx)(f,{href:`#`,children:`Category`},`category`),(0,m.jsx)(f,{children:`Subcategory`},`sub`)]},argTypes:{children:{control:!1},overflowLabel:{control:!1}},decorators:[e=>(0,m.jsx)(`div`,{style:{fontFamily:`var(--font-family)`},children:(0,m.jsx)(e,{})})]},b=[`Home`,`Products`,`Hardware`,`Laptops`,`Business`,`ThinkBook`],x=e=>b.slice(0,e).map(e=>(0,m.jsx)(f,{href:`#`,children:e},e)),S=async e=>{let t=e.firstElementChild;return!t||(await _(()=>h(t.shadowRoot??t.firstElementChild).not.toBeNull(),{timeout:1e3}).catch(()=>void 0),!t.shadowRoot&&!t.firstElementChild)?null:t.shadowRoot??t},C={},w={args:{children:[(0,m.jsx)(f,{href:`#`,showStartIcon:!0,startIcon:(0,m.jsx)(u,{"aria-hidden":!0}),children:`Home`},`home`),(0,m.jsx)(f,{href:`#`,children:`Category`},`category`),(0,m.jsx)(f,{children:`Subcategory`},`sub`)]}},T={args:{children:x(6)}},E={args:{children:x(6),maxItems:3,itemsBeforeCollapse:2,itemsAfterCollapse:1}},D={args:{children:[(0,m.jsx)(f,{href:`#`,children:`A very long name for the top level`},`home`),(0,m.jsx)(f,{href:`#`,children:`A very long name for the category`},`category`),(0,m.jsx)(f,{children:`A very long name for the current page`},`sub`)]},decorators:[e=>(0,m.jsx)(`div`,{style:{inlineSize:`calc(var(--padding-md) * 25)`},children:(0,m.jsx)(e,{})})]},O={args:{children:x(6)},play:async({canvasElement:e})=>{let t=await S(e);if(!t)return;let n=v(t);await g.click(await n.findByRole(`button`,{name:`Show 3 more levels`}));let r=await n.findAllByRole(`menuitem`);await h(r.map(e=>e.textContent)).toEqual([`Products`,`Hardware`,`Laptops`])}},k=[{name:`Three levels`,props:{children:x(3)}},{name:`Start icon`,props:{children:[(0,m.jsx)(f,{href:`#`,showStartIcon:!0,startIcon:(0,m.jsx)(u,{"aria-hidden":!0}),children:`Home`},`home`),...x(3).slice(1)]}},{name:`Five levels, no collapse`,props:{children:x(5)}},{name:`Collapsed`,props:{children:x(6)}},{name:`Custom collapse`,props:{children:x(6),maxItems:3,itemsBeforeCollapse:2,itemsAfterCollapse:1}},{name:`Narrow`,width:`calc(var(--padding-md) * 25)`,props:{children:[(0,m.jsx)(f,{href:`#`,children:`A very long name for the top level`},`home`),(0,m.jsx)(f,{href:`#`,children:`A very long name for the category`},`category`),(0,m.jsx)(f,{children:`A very long name for the current page`},`sub`)]}}],A=()=>(0,m.jsx)(`div`,{style:{display:`grid`,gridTemplateColumns:`max-content max-content`,alignItems:`center`,gap:`calc(var(--padding-sm) * 3) calc(var(--padding-sm) * 4)`,fontFamily:`var(--font-family)`},children:k.map(({name:e,props:t,width:n})=>(0,m.jsxs)(p.Fragment,{children:[(0,m.jsx)(`span`,{children:e}),(0,m.jsx)(`div`,{style:n?{inlineSize:n}:void 0,children:(0,m.jsx)(c,{...t})})]},e))}),j={parameters:{...o.parameters,chromatic:{disableSnapshot:!1}},name:`AllVariants-Light`,tags:[`visual`],decorators:o.decorators,globals:{theme:i.Light},render:()=>(0,m.jsx)(A,{})},M={parameters:{...o.parameters,chromatic:{disableSnapshot:!1}},name:`AllVariants-Dark`,tags:[`visual`],decorators:o.decorators,globals:{theme:i.Dark},render:()=>(0,m.jsx)(A,{})},N=[`Default`,`WithStartIcon`,`Collapsed`,`CustomCollapse`,`Narrow`,`OverflowMenu`,`AllVariantsLight`,`AllVariantsDark`],C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{}`,...C.parameters?.docs?.source},description:{story:`A trail of three levels. Start here: every other story changes one thing about it. The last entry is
the current page, without a link.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    children: [<Breadcrumb key="home" href="#" showStartIcon startIcon={<HomeIcon aria-hidden />}>
        Home
      </Breadcrumb>, <Breadcrumb key="category" href="#">
        Category
      </Breadcrumb>, <Breadcrumb key="sub">Subcategory</Breadcrumb>]
  }
}`,...w.parameters?.docs?.source},description:{story:`The first entry can carry an icon, such as a home icon for the top level.`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    children: trail(6)
  }
}`,...T.parameters?.docs?.source},description:{story:"Past `maxItems` (5) entries the middle levels collapse into a menu: the first entry and the last two\nstay. Open the menu from the button to reach the hidden levels.",...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    children: trail(6),
    maxItems: 3,
    itemsBeforeCollapse: 2,
    itemsAfterCollapse: 1
  }
}`,...E.parameters?.docs?.source},description:{story:"Change how many entries show with `maxItems`, `itemsBeforeCollapse` and `itemsAfterCollapse`.",...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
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
}`,...D.parameters?.docs?.source},description:{story:`In a narrow space the trail never wraps: the ancestor labels are cut first, the current page last.`,...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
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
}`,...O.parameters?.docs?.source},description:{story:`Opens the menu of a collapsed trail and checks that it lists the hidden levels as links, top to
bottom. It documents the behavior for developers, and Chromatic captures the open menu.`,...O.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  parameters: {
    ...bothDirections.parameters,
    chromatic: {
      disableSnapshot: false
    }
  },
  name: 'AllVariants-Light',
  tags: ['visual'],
  decorators: bothDirections.decorators,
  globals: {
    theme: ThemeMode.Light
  },
  render: () => <AllVariantsGrid />
}`,...j.parameters?.docs?.source},description:{story:`Every trail configuration in the light theme, for visual regression review. Not documentation: learn
from the stories above. The open overflow menu, hover and focus are checked by hand.
Shown in both text directions: left-to-right, then right-to-left.`,...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  parameters: {
    ...bothDirections.parameters,
    chromatic: {
      disableSnapshot: false
    }
  },
  name: 'AllVariants-Dark',
  tags: ['visual'],
  decorators: bothDirections.decorators,
  globals: {
    theme: ThemeMode.Dark
  },
  render: () => <AllVariantsGrid />
}`,...M.parameters?.docs?.source},description:{story:`Every trail configuration in the dark theme, for visual regression review. Not documentation: learn
from the stories above. The open overflow menu, hover and focus are checked by hand.
Shown in both text directions: left-to-right, then right-to-left.`,...M.parameters?.docs?.description}}}})))()}P();export{M as AllVariantsDark,j as AllVariantsLight,T as Collapsed,E as CustomCollapse,C as Default,D as Narrow,O as OverflowMenu,w as WithStartIcon,N as __namedExportsOrder,y as default};