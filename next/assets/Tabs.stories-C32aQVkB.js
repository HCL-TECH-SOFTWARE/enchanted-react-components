import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./react-DlPsW1c0.js";import{c as n,l as r,o as i}from"./iframe-DL16QmS5.js";import{n as a,t as o}from"./withBothDirections-CcFACDvk.js";import{a as s,n as c,t as l}from"./Badge-JNKWyCSI.js";import{n as u,r as d,t as f}from"./Tabs-zEi5ZZIo.js";import{n as p,t as m}from"./Tab-Bo0yS93Y.js";import{n as h,t as g}from"./settings-lz1ka0ae.js";var _,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F;function I(){return(I=e((()=>{_=t(),g(),n(),a(),s(),p(),d(),v=r(),{expect:y,userEvent:b,waitFor:x,within:S}=__STORYBOOK_MODULE_TEST__,C={parameters:{chromatic:{disableSnapshot:!0}},title:`Components/Navigation/Tabs`,component:f,tags:[`autodocs`],args:{defaultValue:`overview`},argTypes:{orientation:{control:`inline-radio`,options:[`horizontal`,`vertical`]},panels:{control:!1}},render:e=>(0,v.jsx)(`div`,{style:{fontFamily:`var(--font-family)`},children:(0,v.jsxs)(f,{...e,panels:(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(u,{value:`overview`,children:`Overview content`}),(0,v.jsx)(u,{value:`activity`,children:`Activity content`}),(0,v.jsx)(u,{value:`settings`,children:`Settings content`})]}),children:[(0,v.jsx)(m,{value:`overview`,children:`Overview`}),(0,v.jsx)(m,{value:`activity`,children:`Activity`}),(0,v.jsx)(m,{value:`settings`,children:`Settings`})]})})},w=async(e,t)=>{let n=e.firstElementChild;if(!n||(await x(()=>y(n.shadowRoot??n.firstElementChild).not.toBeNull(),{timeout:1e3}).catch(()=>void 0),!n.shadowRoot&&!n.firstElementChild))return null;let r=n.shadowRoot??n;return S(r).findByRole(`tab`,{name:t})},T={},E={render:e=>(0,v.jsx)(`div`,{style:{display:`grid`,gap:`calc(var(--padding-xl) * 2)`,fontFamily:`var(--font-family)`},children:[`horizontal`,`vertical`].map(t=>(0,v.jsxs)(f,{...e,orientation:t,children:[(0,v.jsx)(m,{value:`overview`,children:`Overview`}),(0,v.jsx)(m,{value:`activity`,children:`Activity`}),(0,v.jsx)(m,{value:`settings`,children:`Settings`})]},t))})},D={args:{showDivider:!1}},O={render:e=>(0,v.jsxs)(f,{...e,children:[(0,v.jsx)(m,{value:`overview`,startIcon:(0,v.jsx)(h,{}),children:`Overview`}),(0,v.jsx)(m,{value:`activity`,startIcon:(0,v.jsx)(h,{}),children:`Activity`})]})},k={render:e=>(0,v.jsxs)(f,{...e,children:[(0,v.jsx)(m,{value:`overview`,children:`Overview`}),(0,v.jsx)(m,{value:`activity`,"aria-label":`Activity, 3 new`,badge:(0,v.jsx)(l,{background:c.None,children:`3`}),children:`Activity`})]})},A={render:e=>(0,v.jsxs)(f,{...e,children:[(0,v.jsx)(m,{value:`overview`,children:`Overview`}),(0,v.jsx)(m,{value:`activity`,disabled:!0,children:`Activity`}),(0,v.jsx)(m,{value:`settings`,children:`Settings`})]})},j={render:e=>{let[t,n]=(0,_.useState)(`overview`);return(0,v.jsxs)(f,{...e,value:t,onValueChange:e=>n(String(e)),children:[(0,v.jsx)(m,{value:`overview`,children:`Overview`}),(0,v.jsx)(m,{value:`activity`,children:`Activity`})]})},play:async({canvasElement:e})=>{let t=await w(e,`Activity`);t&&(await b.click(t),await y(t).toHaveAttribute(`aria-selected`,`true`))}},M=e=>(0,v.jsx)(`div`,{style:{display:`grid`,gap:`calc(var(--padding-xl) * 2)`,fontFamily:`var(--font-family)`},children:[`horizontal`,`vertical`].flatMap(t=>[!0,!1].map(n=>(0,v.jsxs)(f,{...e,orientation:t,showDivider:n,children:[(0,v.jsx)(m,{value:`overview`,startIcon:(0,v.jsx)(h,{}),children:`Overview`}),(0,v.jsx)(m,{value:`activity`,"aria-label":`Activity, 3 new`,badge:(0,v.jsx)(l,{background:c.None,children:`3`}),children:`Activity`}),(0,v.jsx)(m,{value:`settings`,disabled:!0,children:`Settings`})]},`${t}-${String(n)}`)))}),N={parameters:{...o.parameters,chromatic:{disableSnapshot:!1}},name:`AllVariants-Light`,decorators:o.decorators,tags:[`visual`],globals:{theme:i.Light},render:M},P={parameters:{...o.parameters,chromatic:{disableSnapshot:!1}},name:`AllVariants-Dark`,decorators:o.decorators,tags:[`visual`],globals:{theme:i.Dark},render:M},F=[`Default`,`Orientations`,`WithoutDivider`,`WithIcons`,`WithBadges`,`DisabledTab`,`Controlled`,`AllVariantsLight`,`AllVariantsDark`],T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{}`,...T.parameters?.docs?.source},description:{story:`A horizontal list of three tabs with a panel for each. The first tab is selected by default.`,...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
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
}`,...E.parameters?.docs?.source},description:{story:"`horizontal` puts the tabs in a row above the content; `vertical` stacks them at the side, for\nexample in a side panel. Set it once on `Tabs`.",...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    showDivider: false
  }
}`,...D.parameters?.docs?.source},description:{story:"Turn the divider off with `showDivider={false}` when the tabs sit on a surface that already has a boundary.",...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: args => <Tabs {...args}>
      <Tab value="overview" startIcon={<SettingsIcon />}>
        Overview
      </Tab>
      <Tab value="activity" startIcon={<SettingsIcon />}>
        Activity
      </Tab>
    </Tabs>
}`,...O.parameters?.docs?.source},description:{story:`Start icons make tabs easier to scan. Use them on every tab of a list or on none.`,...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: args => <Tabs {...args}>
      <Tab value="overview">Overview</Tab>
      <Tab value="activity" aria-label="Activity, 3 new" badge={<Badge background={BadgeBackground.None}>3</Badge>}>
        Activity
      </Tab>
    </Tabs>
}`,...k.parameters?.docs?.source},description:{story:"A badge shows a count or status for a view. Put the count in the tab's `aria-label` too.",...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  render: args => <Tabs {...args}>
      <Tab value="overview">Overview</Tab>
      <Tab value="activity" disabled>
        Activity
      </Tab>
      <Tab value="settings">Settings</Tab>
    </Tabs>
}`,...A.parameters?.docs?.source},description:{story:`A disabled tab stays in the list but cannot be selected, and arrow keys skip it.`,...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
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
}`,...j.parameters?.docs?.source},description:{story:"Control the selected tab with `value` and `onValueChange`, for example to sync it with the URL.",...j.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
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
}`,...N.parameters?.docs?.source},description:{story:`Review every Tabs variant (orientation, divider, icon, badge, disabled) against the light theme during visual regression checks. Shown in both text directions: left-to-right, then right-to-left.`,...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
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
}`,...P.parameters?.docs?.source},description:{story:`Review every Tabs variant (orientation, divider, icon, badge, disabled) against the dark theme during visual regression checks. Shown in both text directions: left-to-right, then right-to-left.`,...P.parameters?.docs?.description}}}})))()}I();export{P as AllVariantsDark,N as AllVariantsLight,j as Controlled,T as Default,A as DisabledTab,E as Orientations,k as WithBadges,O as WithIcons,D as WithoutDivider,F as __namedExportsOrder,C as default};