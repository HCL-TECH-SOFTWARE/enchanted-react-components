import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./react-DlPsW1c0.js";import{c as n,l as r,o as i}from"./iframe-DL16QmS5.js";import{n as a,t as o}from"./withBothDirections-CcFACDvk.js";import{n as s,r as c}from"./Tabs-zEi5ZZIo.js";import{a as l,n as u,o as d,r as f,s as p,t as m}from"./TabsDynamic-DmflFnZ4.js";var h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N;function P(){return(P=e((()=>{h=t(),n(),a(),l(),p(),c(),u(),g=r(),{expect:_,userEvent:v,waitFor:y,within:b}=__STORYBOOK_MODULE_TEST__,x=e=>Object.entries(e).filter(([e])=>e!==`displayName`&&e!==`__docgenInfo`).map(([,e])=>e),S=[`Dashboard`,`Q3 report`,`Pricing rules`,`Customers`,`Orders`],C={parameters:{chromatic:{disableSnapshot:!0}},title:`Components/Navigation/TabsDynamic`,component:m,tags:[`autodocs`],args:{defaultValue:`Pricing rules`},argTypes:{surface:{control:`select`,options:x(d)},panels:{control:!1}},render:e=>(0,g.jsx)(`div`,{style:{fontFamily:`var(--font-family)`},children:(0,g.jsx)(m,{...e,children:S.map((e,t)=>(0,g.jsx)(f,{value:e,showDivider:t<S.length-1,children:e},e))})})},w=async e=>{let t=e.firstElementChild;return!t||(await y(()=>_(t.shadowRoot??t.firstElementChild).not.toBeNull(),{timeout:1e3}).catch(()=>void 0),!t.shadowRoot&&!t.firstElementChild)?null:t.shadowRoot??t},T={},E={render:e=>(0,g.jsx)(`div`,{style:{display:`grid`,gap:`var(--padding-lg)`,fontFamily:`var(--font-family)`},children:x(d).map(t=>(0,g.jsx)(`div`,{style:{padding:`var(--padding-sm)`,background:t===d.Canvas?`var(--color-background-canvas)`:`var(--color-background-primary)`},children:(0,g.jsx)(m,{...e,surface:t,children:S.slice(0,3).map(e=>(0,g.jsx)(f,{value:e,children:e},e))})},t))})},D={args:{showOverflowButton:!0}},O={args:{showAddButton:!1}},k={render:e=>{let[t,n]=(0,h.useState)(S.slice(0,3)),[r,i]=(0,h.useState)(S[0]),[a,o]=(0,h.useState)(1);return(0,g.jsx)(m,{...e,value:r,onValueChange:e=>i(String(e)),onAddClick:()=>{let e=`Untitled ${a}`;o(a+1),n([...t,e]),i(e)},panels:t.map(e=>(0,g.jsxs)(s,{value:e,children:[e,` content`]},e)),children:t.map(e=>(0,g.jsx)(f,{value:e,onClose:()=>{let a=t.filter(t=>t!==e);n(a),r===e&&i(a[0]??``)},children:e},e))})},play:async({canvasElement:e})=>{let t=await w(e);if(!t)return;let n=b(t);await v.click(await n.findByRole(`button`,{name:`New tab`})),await _(await n.findByRole(`tab`,{name:/Untitled 1/})).toHaveAttribute(`aria-selected`,`true`)}},A=e=>(0,g.jsx)(`div`,{style:{display:`grid`,gap:`var(--padding-lg)`,fontFamily:`var(--font-family)`},children:x(d).flatMap(t=>[!1,!0].flatMap(n=>[!0,!1].map(r=>(0,g.jsx)(`div`,{style:{padding:`var(--padding-sm)`,background:t===d.Canvas?`var(--color-background-canvas)`:`var(--color-background-primary)`},children:(0,g.jsx)(m,{...e,surface:t,showOverflowButton:n,showAddButton:r,children:S.slice(0,3).map(e=>(0,g.jsx)(f,{value:e,children:e},e))})},`${t}-${String(n)}-${String(r)}`))))}),j={parameters:{...o.parameters,chromatic:{disableSnapshot:!1}},name:`AllVariants-Light`,decorators:o.decorators,tags:[`visual`],globals:{theme:i.Light},render:A},M={parameters:{...o.parameters,chromatic:{disableSnapshot:!1}},name:`AllVariants-Dark`,decorators:o.decorators,tags:[`visual`],globals:{theme:i.Dark},render:A},N=[`Default`,`Surfaces`,`WithOverflowButton`,`WithoutAddButton`,`Controlled`,`AllVariantsLight`,`AllVariantsDark`],T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{}`,...T.parameters?.docs?.source},description:{story:`A strip of five tabs with an add button. Start here: it is the most common strip.`,...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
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
}`,...E.parameters?.docs?.source},description:{story:"`canvas` is for a header on the canvas background, where the selected tab is white. `primary` is\nfor a header on the primary background, where the selected tab is tinted and its close button is\nbrand.",...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    showOverflowButton: true
  }
}`,...D.parameters?.docs?.source},description:{story:"Turn on `showOverflowButton` only when the tabs need more space than they have. The button calls\n`onOverflowClick`; listing the hidden tabs in a menu is up to the app.",...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    showAddButton: false
  }
}`,...O.parameters?.docs?.source},description:{story:"Set `showAddButton={false}` when users cannot open new tabs.",...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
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
}`,...k.parameters?.docs?.source},description:{story:"The strip keeps no list of tabs. Keep them in state: add one in `onAddClick` and remove one in\neach tab's `onClose`, which runs for the close button and for Delete or Backspace on the focused tab.",...k.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  parameters: {
    ...bothDirections.parameters,
    chromatic: {
      disableSnapshot: false
    }
  },
  name: 'AllVariants-Light',
  decorators: bothDirections.decorators,
  tags: ['visual'],
  globals: {
    theme: ThemeMode.Light
  },
  render: renderAllVariants
}`,...j.parameters?.docs?.source},description:{story:`Review every TabsDynamic variant (surface, overflow button, add button) against the light theme during visual regression checks. Shown in both text directions: left-to-right, then right-to-left.`,...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  parameters: {
    ...bothDirections.parameters,
    chromatic: {
      disableSnapshot: false
    }
  },
  name: 'AllVariants-Dark',
  decorators: bothDirections.decorators,
  tags: ['visual'],
  globals: {
    theme: ThemeMode.Dark
  },
  render: renderAllVariants
}`,...M.parameters?.docs?.source},description:{story:`Review every TabsDynamic variant (surface, overflow button, add button) against the dark theme during visual regression checks. Shown in both text directions: left-to-right, then right-to-left.`,...M.parameters?.docs?.description}}}})))()}P();export{M as AllVariantsDark,j as AllVariantsLight,k as Controlled,T as Default,E as Surfaces,D as WithOverflowButton,O as WithoutAddButton,N as __namedExportsOrder,C as default};