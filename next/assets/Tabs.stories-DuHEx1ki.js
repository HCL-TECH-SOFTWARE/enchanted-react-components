import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./react-DlPsW1c0.js";import{a as n,i as r,r as i}from"./iframe-CcCLA2gH.js";import{a,n as o,t as s}from"./Badge-buTY4t6E.js";import{n as c,r as l,t as u}from"./Tabs-DRcc3US3.js";import{n as d,t as f}from"./Tab-CUbFBHeQ.js";import{n as p,t as m}from"./settings-DEOjyAG4.js";var h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N;function P(){return(P=e((()=>{h=t(),m(),r(),a(),d(),l(),g=n(),{expect:_,userEvent:v,waitFor:y,within:b}=__STORYBOOK_MODULE_TEST__,x={parameters:{chromatic:{disableSnapshot:!0}},title:`Components/Navigation/Tabs`,component:u,tags:[`autodocs`],args:{defaultValue:`overview`},argTypes:{orientation:{control:`inline-radio`,options:[`horizontal`,`vertical`]},panels:{control:!1}},render:e=>(0,g.jsx)(`div`,{style:{fontFamily:`var(--font-family)`},children:(0,g.jsxs)(u,{...e,panels:(0,g.jsxs)(g.Fragment,{children:[(0,g.jsx)(c,{value:`overview`,children:`Overview content`}),(0,g.jsx)(c,{value:`activity`,children:`Activity content`}),(0,g.jsx)(c,{value:`settings`,children:`Settings content`})]}),children:[(0,g.jsx)(f,{value:`overview`,children:`Overview`}),(0,g.jsx)(f,{value:`activity`,children:`Activity`}),(0,g.jsx)(f,{value:`settings`,children:`Settings`})]})})},S=async(e,t)=>{let n=e.firstElementChild;if(!n||(await y(()=>_(n.shadowRoot??n.firstElementChild).not.toBeNull(),{timeout:1e3}).catch(()=>void 0),!n.shadowRoot&&!n.firstElementChild))return null;let r=n.shadowRoot??n;return b(r).findByRole(`tab`,{name:t})},C={},w={render:e=>(0,g.jsx)(`div`,{style:{display:`grid`,gap:`calc(var(--padding-xl) * 2)`,fontFamily:`var(--font-family)`},children:[`horizontal`,`vertical`].map(t=>(0,g.jsxs)(u,{...e,orientation:t,children:[(0,g.jsx)(f,{value:`overview`,children:`Overview`}),(0,g.jsx)(f,{value:`activity`,children:`Activity`}),(0,g.jsx)(f,{value:`settings`,children:`Settings`})]},t))})},T={args:{showDivider:!1}},E={render:e=>(0,g.jsxs)(u,{...e,children:[(0,g.jsx)(f,{value:`overview`,startIcon:(0,g.jsx)(p,{}),children:`Overview`}),(0,g.jsx)(f,{value:`activity`,startIcon:(0,g.jsx)(p,{}),children:`Activity`})]})},D={render:e=>(0,g.jsxs)(u,{...e,children:[(0,g.jsx)(f,{value:`overview`,children:`Overview`}),(0,g.jsx)(f,{value:`activity`,"aria-label":`Activity, 3 new`,badge:(0,g.jsx)(s,{background:o.None,children:`3`}),children:`Activity`})]})},O={render:e=>(0,g.jsxs)(u,{...e,children:[(0,g.jsx)(f,{value:`overview`,children:`Overview`}),(0,g.jsx)(f,{value:`activity`,disabled:!0,children:`Activity`}),(0,g.jsx)(f,{value:`settings`,children:`Settings`})]})},k={render:e=>{let[t,n]=(0,h.useState)(`overview`);return(0,g.jsxs)(u,{...e,value:t,onValueChange:e=>n(String(e)),children:[(0,g.jsx)(f,{value:`overview`,children:`Overview`}),(0,g.jsx)(f,{value:`activity`,children:`Activity`})]})},play:async({canvasElement:e})=>{let t=await S(e,`Activity`);t&&(await v.click(t),await _(t).toHaveAttribute(`aria-selected`,`true`))}},A=e=>(0,g.jsx)(`div`,{style:{display:`grid`,gap:`calc(var(--padding-xl) * 2)`,fontFamily:`var(--font-family)`},children:[`horizontal`,`vertical`].flatMap(t=>[!0,!1].map(n=>(0,g.jsxs)(u,{...e,orientation:t,showDivider:n,children:[(0,g.jsx)(f,{value:`overview`,startIcon:(0,g.jsx)(p,{}),children:`Overview`}),(0,g.jsx)(f,{value:`activity`,"aria-label":`Activity, 3 new`,badge:(0,g.jsx)(s,{background:o.None,children:`3`}),children:`Activity`}),(0,g.jsx)(f,{value:`settings`,disabled:!0,children:`Settings`})]},`${t}-${String(n)}`)))}),j={parameters:{chromatic:{disableSnapshot:!1}},name:`AllVariants-Light`,tags:[`visual`],globals:{theme:i.Light},render:A},M={parameters:{chromatic:{disableSnapshot:!1}},name:`AllVariants-Dark`,tags:[`visual`],globals:{theme:i.Dark},render:A},N=[`Default`,`Orientations`,`WithoutDivider`,`WithIcons`,`WithBadges`,`DisabledTab`,`Controlled`,`AllVariantsLight`,`AllVariantsDark`],C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{}`,...C.parameters?.docs?.source},description:{story:`A horizontal list of three tabs with a panel for each. The first tab is selected by default.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: args => <div style={{
    display: 'grid',
    gap: 'calc(var(--padding-xl) * 2)',
    fontFamily: 'var(--font-family)'
  }}>
      {(['horizontal', 'vertical'] as const).map(orientation => <Tabs key={orientation} {...args} orientation={orientation}>
          <Tab value="overview">Overview</Tab>
          <Tab value="activity">Activity</Tab>
          <Tab value="settings">Settings</Tab>
        </Tabs>)}
    </div>
}`,...w.parameters?.docs?.source},description:{story:"`horizontal` puts the tabs in a row above the content; `vertical` stacks them at the side, for\nexample in a side panel. Set it once on `Tabs`.",...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    showDivider: false
  }
}`,...T.parameters?.docs?.source},description:{story:"Turn the divider off with `showDivider={false}` when the tabs sit on a surface that already has a boundary.",...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: args => <Tabs {...args}>
      <Tab value="overview" startIcon={<SettingsIcon />}>
        Overview
      </Tab>
      <Tab value="activity" startIcon={<SettingsIcon />}>
        Activity
      </Tab>
    </Tabs>
}`,...E.parameters?.docs?.source},description:{story:`Start icons make tabs easier to scan. Use them on every tab of a list or on none.`,...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: args => <Tabs {...args}>
      <Tab value="overview">Overview</Tab>
      <Tab value="activity" aria-label="Activity, 3 new" badge={<Badge background={BadgeBackground.None}>3</Badge>}>
        Activity
      </Tab>
    </Tabs>
}`,...D.parameters?.docs?.source},description:{story:"A badge shows a count or status for a view. Put the count in the tab's `aria-label` too.",...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: args => <Tabs {...args}>
      <Tab value="overview">Overview</Tab>
      <Tab value="activity" disabled>
        Activity
      </Tab>
      <Tab value="settings">Settings</Tab>
    </Tabs>
}`,...O.parameters?.docs?.source},description:{story:`A disabled tab stays in the list but cannot be selected, and arrow keys skip it.`,...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: args => {
    const [value, setValue] = useState('overview');
    return <Tabs {...args} value={value} onValueChange={next => setValue(String(next))}>
        <Tab value="overview">Overview</Tab>
        <Tab value="activity">Activity</Tab>
      </Tabs>;
  },
  play: async ({
    canvasElement
  }) => {
    const activity = await findTab(canvasElement, 'Activity');
    if (!activity) return;
    await userEvent.click(activity);
    await expect(activity).toHaveAttribute('aria-selected', 'true');
  }
}`,...k.parameters?.docs?.source},description:{story:"Control the selected tab with `value` and `onValueChange`, for example to sync it with the URL.",...k.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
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
}`,...j.parameters?.docs?.source},description:{story:`Review every Tabs variant (orientation, divider, icon, badge, disabled) against the light theme during visual regression checks.`,...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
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
}`,...M.parameters?.docs?.source},description:{story:`Review every Tabs variant (orientation, divider, icon, badge, disabled) against the dark theme during visual regression checks.`,...M.parameters?.docs?.description}}}})))()}P();export{M as AllVariantsDark,j as AllVariantsLight,k as Controlled,C as Default,O as DisabledTab,w as Orientations,D as WithBadges,E as WithIcons,T as WithoutDivider,N as __namedExportsOrder,x as default};