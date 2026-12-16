import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./react-DlPsW1c0.js";import{a as n,i as r,r as i}from"./iframe-CcCLA2gH.js";import{n as a,t as o}from"./Breadcrumbs-cLSQxGAw.js";import{n as s,t as c}from"./home-6tFazea-.js";import{n as l,t as u}from"./Breadcrumb-B3t7KoHs.js";var d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j;function M(){return(M=e((()=>{d=t(),s(),l(),a(),r(),f=n(),{expect:p,userEvent:m,waitFor:h,within:g}=__STORYBOOK_MODULE_TEST__,_={parameters:{chromatic:{disableSnapshot:!0}},title:`Components/Navigation/Breadcrumbs`,component:o,tags:[`autodocs`],args:{children:[(0,f.jsx)(u,{href:`#`,children:`Home`},`home`),(0,f.jsx)(u,{href:`#`,children:`Category`},`category`),(0,f.jsx)(u,{children:`Subcategory`},`sub`)]},argTypes:{children:{control:!1},overflowLabel:{control:!1}},decorators:[e=>(0,f.jsx)(`div`,{style:{fontFamily:`var(--font-family)`},children:(0,f.jsx)(e,{})})]},v=[`Home`,`Products`,`Hardware`,`Laptops`,`Business`,`ThinkBook`],y=e=>v.slice(0,e).map(e=>(0,f.jsx)(u,{href:`#`,children:e},e)),b=async e=>{let t=e.firstElementChild;return!t||(await h(()=>p(t.shadowRoot??t.firstElementChild).not.toBeNull(),{timeout:1e3}).catch(()=>void 0),!t.shadowRoot&&!t.firstElementChild)?null:t.shadowRoot??t},x={},S={args:{children:[(0,f.jsx)(u,{href:`#`,showStartIcon:!0,startIcon:(0,f.jsx)(c,{"aria-hidden":!0}),children:`Home`},`home`),(0,f.jsx)(u,{href:`#`,children:`Category`},`category`),(0,f.jsx)(u,{children:`Subcategory`},`sub`)]}},C={args:{children:y(6)}},w={args:{children:y(6),maxItems:3,itemsBeforeCollapse:2,itemsAfterCollapse:1}},T={args:{children:[(0,f.jsx)(u,{href:`#`,children:`A very long name for the top level`},`home`),(0,f.jsx)(u,{href:`#`,children:`A very long name for the category`},`category`),(0,f.jsx)(u,{children:`A very long name for the current page`},`sub`)]},decorators:[e=>(0,f.jsx)(`div`,{style:{inlineSize:`calc(var(--padding-md) * 25)`},children:(0,f.jsx)(e,{})})]},E={args:{children:y(6)},play:async({canvasElement:e})=>{let t=await b(e);if(!t)return;let n=g(t);await m.click(await n.findByRole(`button`,{name:`Show 3 more levels`}));let r=await n.findAllByRole(`menuitem`);await p(r.map(e=>e.textContent)).toEqual([`Products`,`Hardware`,`Laptops`])}},D=[{name:`Three levels`,props:{children:y(3)}},{name:`Start icon`,props:{children:[(0,f.jsx)(u,{href:`#`,showStartIcon:!0,startIcon:(0,f.jsx)(c,{"aria-hidden":!0}),children:`Home`},`home`),...y(3).slice(1)]}},{name:`Five levels, no collapse`,props:{children:y(5)}},{name:`Collapsed`,props:{children:y(6)}},{name:`Custom collapse`,props:{children:y(6),maxItems:3,itemsBeforeCollapse:2,itemsAfterCollapse:1}},{name:`Narrow`,width:`calc(var(--padding-md) * 25)`,props:{children:[(0,f.jsx)(u,{href:`#`,children:`A very long name for the top level`},`home`),(0,f.jsx)(u,{href:`#`,children:`A very long name for the category`},`category`),(0,f.jsx)(u,{children:`A very long name for the current page`},`sub`)]}}],O=()=>(0,f.jsx)(`div`,{style:{display:`grid`,gridTemplateColumns:`max-content max-content`,alignItems:`center`,gap:`calc(var(--padding-sm) * 3) calc(var(--padding-sm) * 4)`,fontFamily:`var(--font-family)`},children:D.map(({name:e,props:t,width:n})=>(0,f.jsxs)(d.Fragment,{children:[(0,f.jsx)(`span`,{children:e}),(0,f.jsx)(`div`,{style:n?{inlineSize:n}:void 0,children:(0,f.jsx)(o,{...t})})]},e))}),k={parameters:{chromatic:{disableSnapshot:!1}},name:`AllVariants-Light`,tags:[`visual`],globals:{theme:i.Light},render:()=>(0,f.jsx)(O,{})},A={parameters:{chromatic:{disableSnapshot:!1}},name:`AllVariants-Dark`,tags:[`visual`],globals:{theme:i.Dark},render:()=>(0,f.jsx)(O,{})},j=[`Default`,`WithStartIcon`,`Collapsed`,`CustomCollapse`,`Narrow`,`OverflowMenu`,`AllVariantsLight`,`AllVariantsDark`],x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{}`,...x.parameters?.docs?.source},description:{story:`A trail of three levels. Start here: every other story changes one thing about it. The last entry is
the current page, without a link.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    children: [<Breadcrumb key="home" href="#" showStartIcon startIcon={<HomeIcon aria-hidden />}>
        Home
      </Breadcrumb>, <Breadcrumb key="category" href="#">
        Category
      </Breadcrumb>, <Breadcrumb key="sub">Subcategory</Breadcrumb>]
  }
}`,...S.parameters?.docs?.source},description:{story:`The first entry can carry an icon, such as a home icon for the top level.`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    children: trail(6)
  }
}`,...C.parameters?.docs?.source},description:{story:"Past `maxItems` (5) entries the middle levels collapse into a menu: the first entry and the last two\nstay. Open the menu from the button to reach the hidden levels.",...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    children: trail(6),
    maxItems: 3,
    itemsBeforeCollapse: 2,
    itemsAfterCollapse: 1
  }
}`,...w.parameters?.docs?.source},description:{story:"Change how many entries show with `maxItems`, `itemsBeforeCollapse` and `itemsAfterCollapse`.",...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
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
}`,...T.parameters?.docs?.source},description:{story:`In a narrow space the trail never wraps: the ancestor labels are cut first, the current page last.`,...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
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
}`,...E.parameters?.docs?.source},description:{story:`Opens the menu of a collapsed trail and checks that it lists the hidden levels as links, top to
bottom. It documents the behavior for developers, and Chromatic captures the open menu.`,...E.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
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
}`,...k.parameters?.docs?.source},description:{story:`Every trail configuration in the light theme, for visual regression review. Not documentation: learn
from the stories above. The open overflow menu, hover and focus are checked by hand.`,...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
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
}`,...A.parameters?.docs?.source},description:{story:`Every trail configuration in the dark theme, for visual regression review. Not documentation: learn
from the stories above. The open overflow menu, hover and focus are checked by hand.`,...A.parameters?.docs?.description}}}})))()}M();export{A as AllVariantsDark,k as AllVariantsLight,C as Collapsed,w as CustomCollapse,x as Default,T as Narrow,E as OverflowMenu,S as WithStartIcon,j as __namedExportsOrder,_ as default};