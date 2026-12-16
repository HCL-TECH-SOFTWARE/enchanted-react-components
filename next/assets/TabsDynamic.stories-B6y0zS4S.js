import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./react-DlPsW1c0.js";import{a as n,i as r,r as i}from"./iframe-DF1DqmO8.js";import{n as a,r as o}from"./Tabs-Cx8ItzjB.js";import{a as s,n as c,o as l,r as u,s as d,t as f}from"./TabsDynamic-C8OQjkAz.js";var p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j;function M(){return(M=e((()=>{p=t(),r(),s(),d(),o(),c(),m=n(),{expect:h,userEvent:g,waitFor:_,within:v}=__STORYBOOK_MODULE_TEST__,y=e=>Object.entries(e).filter(([e])=>e!==`displayName`&&e!==`__docgenInfo`).map(([,e])=>e),b=[`Dashboard`,`Q3 report`,`Pricing rules`,`Customers`,`Orders`],x={parameters:{chromatic:{disableSnapshot:!0}},title:`Components/Navigation/TabsDynamic`,component:f,tags:[`autodocs`],args:{defaultValue:`Pricing rules`},argTypes:{surface:{control:`select`,options:y(l)},panels:{control:!1}},render:e=>(0,m.jsx)(`div`,{style:{fontFamily:`var(--font-family)`},children:(0,m.jsx)(f,{...e,children:b.map((e,t)=>(0,m.jsx)(u,{value:e,showDivider:t<b.length-1,children:e},e))})})},S=async e=>{let t=e.firstElementChild;return!t||(await _(()=>h(t.shadowRoot??t.firstElementChild).not.toBeNull(),{timeout:1e3}).catch(()=>void 0),!t.shadowRoot&&!t.firstElementChild)?null:t.shadowRoot??t},C={},w={render:e=>(0,m.jsx)(`div`,{style:{display:`grid`,gap:`var(--padding-lg)`,fontFamily:`var(--font-family)`},children:y(l).map(t=>(0,m.jsx)(`div`,{style:{padding:`var(--padding-sm)`,background:t===l.Canvas?`var(--color-background-canvas)`:`var(--color-background-primary)`},children:(0,m.jsx)(f,{...e,surface:t,children:b.slice(0,3).map(e=>(0,m.jsx)(u,{value:e,children:e},e))})},t))})},T={args:{showOverflowButton:!0}},E={args:{showAddButton:!1}},D={render:e=>{let[t,n]=(0,p.useState)(b.slice(0,3)),[r,i]=(0,p.useState)(b[0]),[o,s]=(0,p.useState)(1);return(0,m.jsx)(f,{...e,value:r,onValueChange:e=>i(String(e)),onAddClick:()=>{let e=`Untitled ${o}`;s(o+1),n([...t,e]),i(e)},panels:t.map(e=>(0,m.jsxs)(a,{value:e,children:[e,` content`]},e)),children:t.map(e=>(0,m.jsx)(u,{value:e,onClose:()=>{let a=t.filter(t=>t!==e);n(a),r===e&&i(a[0]??``)},children:e},e))})},play:async({canvasElement:e})=>{let t=await S(e);if(!t)return;let n=v(t);await g.click(await n.findByRole(`button`,{name:`New tab`})),await h(await n.findByRole(`tab`,{name:/Untitled 1/})).toHaveAttribute(`aria-selected`,`true`)}},O=e=>(0,m.jsx)(`div`,{style:{display:`grid`,gap:`var(--padding-lg)`,fontFamily:`var(--font-family)`},children:y(l).flatMap(t=>[!1,!0].flatMap(n=>[!0,!1].map(r=>(0,m.jsx)(`div`,{style:{padding:`var(--padding-sm)`,background:t===l.Canvas?`var(--color-background-canvas)`:`var(--color-background-primary)`},children:(0,m.jsx)(f,{...e,surface:t,showOverflowButton:n,showAddButton:r,children:b.slice(0,3).map(e=>(0,m.jsx)(u,{value:e,children:e},e))})},`${t}-${String(n)}-${String(r)}`))))}),k={parameters:{chromatic:{disableSnapshot:!1}},name:`AllVariants-Light`,tags:[`visual`],globals:{theme:i.Light},render:O},A={parameters:{chromatic:{disableSnapshot:!1}},name:`AllVariants-Dark`,tags:[`visual`],globals:{theme:i.Dark},render:O},j=[`Default`,`Surfaces`,`WithOverflowButton`,`WithoutAddButton`,`Controlled`,`AllVariantsLight`,`AllVariantsDark`],C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{}`,...C.parameters?.docs?.source},description:{story:`A strip of five tabs with an add button. Start here: it is the most common strip.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: args => <div style={{
    display: 'grid',
    gap: 'var(--padding-lg)',
    fontFamily: 'var(--font-family)'
  }}>
      {values(TabDynamicSurface).map(surface => <div key={surface} style={{
      padding: 'var(--padding-sm)',
      background: surface === TabDynamicSurface.Canvas ? 'var(--color-background-canvas)' : 'var(--color-background-primary)'
    }}>
          <TabsDynamic {...args} surface={surface}>
            {titles.slice(0, 3).map(title => <TabDynamic key={title} value={title}>
                {title}
              </TabDynamic>)}
          </TabsDynamic>
        </div>)}
    </div>
}`,...w.parameters?.docs?.source},description:{story:"`canvas` is for a header on the canvas background, where the selected tab is white. `primary` is\nfor a header on the primary background, where the selected tab is tinted and its close button is\nbrand.",...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    showOverflowButton: true
  }
}`,...T.parameters?.docs?.source},description:{story:"Turn on `showOverflowButton` only when the tabs need more space than they have. The button calls\n`onOverflowClick`; listing the hidden tabs in a menu is up to the app.",...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    showAddButton: false
  }
}`,...E.parameters?.docs?.source},description:{story:"Set `showAddButton={false}` when users cannot open new tabs.",...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: args => {
    const [open, setOpen] = useState(titles.slice(0, 3));
    const [value, setValue] = useState(titles[0]);
    const [count, setCount] = useState(1);
    return <TabsDynamic {...args} value={value} onValueChange={next => setValue(String(next))} onAddClick={() => {
      const title = \`Untitled \${count}\`;
      setCount(count + 1);
      setOpen([...open, title]);
      setValue(title);
    }} panels={open.map(title => <TabsPanel key={title} value={title}>
            {title} content
          </TabsPanel>)}>
        {open.map(title => <TabDynamic key={title} value={title} onClose={() => {
        const next = open.filter(item => item !== title);
        setOpen(next);
        if (value === title) setValue(next[0] ?? '');
      }}>
            {title}
          </TabDynamic>)}
      </TabsDynamic>;
  },
  play: async ({
    canvasElement
  }) => {
    const root = await findRoot(canvasElement);
    if (!root) return;
    const canvas = within(root);
    await userEvent.click(await canvas.findByRole('button', {
      name: 'New tab'
    }));
    await expect(await canvas.findByRole('tab', {
      name: /Untitled 1/
    })).toHaveAttribute('aria-selected', 'true');
  }
}`,...D.parameters?.docs?.source},description:{story:"The strip keeps no list of tabs. Keep them in state: add one in `onAddClick` and remove one in\neach tab's `onClose`, which runs for the close button and for Delete or Backspace on the focused tab.",...D.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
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
  render: renderAllVariants
}`,...k.parameters?.docs?.source},description:{story:`Review every TabsDynamic variant (surface, overflow button, add button) against the light theme during visual regression checks.`,...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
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
  render: renderAllVariants
}`,...A.parameters?.docs?.source},description:{story:`Review every TabsDynamic variant (surface, overflow button, add button) against the dark theme during visual regression checks.`,...A.parameters?.docs?.description}}}})))()}M();export{A as AllVariantsDark,k as AllVariantsLight,D as Controlled,C as Default,w as Surfaces,T as WithOverflowButton,E as WithoutAddButton,j as __namedExportsOrder,x as default};