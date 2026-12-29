import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{c as t,l as n,o as r}from"./iframe-BqfjpJ2i.js";import{n as i,t as a}from"./withBothDirections-jmakN43U.js";import{a as o,n as s,t as c}from"./Badge-Dr9Lcd9v.js";import{r as l,t as u}from"./Tabs-tWJ6QJQC.js";import{n as d,t as f}from"./Tab-BJc62iEE.js";import{n as p,t as m}from"./settings-Cp2ROUkC.js";var h,g,_,v,y,b,x,S,C,w,T,E;function D(){return(D=e((()=>{m(),t(),i(),o(),l(),d(),h=n(),g={parameters:{chromatic:{disableSnapshot:!0}},title:`Components/Navigation/Tab`,component:f,tags:[`autodocs`],args:{value:`tab`,children:`Tab`},argTypes:{startIcon:{control:!1},badge:{control:!1}},render:e=>(0,h.jsx)(u,{defaultValue:e.value,children:(0,h.jsx)(f,{...e})})},_={},v={args:{startIcon:(0,h.jsx)(p,{})}},y={args:{"aria-label":`Inbox, 3 new`,badge:(0,h.jsx)(c,{background:s.None,children:`3`}),children:`Inbox`}},b={args:{"aria-label":`Settings`,startIcon:(0,h.jsx)(p,{}),children:void 0}},x={args:{"aria-label":`Settings`,startIcon:(0,h.jsx)(p,{}),children:void 0,showTooltip:!0},render:e=>(0,h.jsx)(`div`,{style:{paddingInlineEnd:`calc(var(--padding-xl) * 4)`},children:(0,h.jsx)(u,{defaultValue:e.value,orientation:`vertical`,children:(0,h.jsx)(f,{...e})})})},S={args:{disabled:!0}},C=e=>{let t=[{key:`label`,props:{}},{key:`icon-label`,props:{startIcon:(0,h.jsx)(p,{})}},{key:`badge-label`,props:{badge:(0,h.jsx)(c,{background:s.None,children:`3`})}},{key:`icon-only`,props:{"aria-label":`Settings`,startIcon:(0,h.jsx)(p,{}),children:void 0}}];return(0,h.jsx)(`div`,{style:{display:`grid`,gap:`var(--padding-lg)`,justifyItems:`start`,fontFamily:`var(--font-family)`},children:[`horizontal`,`vertical`].flatMap(n=>t.flatMap(({key:t,props:r})=>[!1,!0].map(i=>(0,h.jsxs)(u,{defaultValue:`selected`,orientation:n,children:[(0,h.jsx)(f,{...e,...r,value:`selected`,disabled:i,children:`Selected`}),(0,h.jsx)(f,{...e,...r,value:`unselected`,disabled:i,children:`Unselected`})]},`${n}-${t}-${String(i)}`))))})},w={parameters:{...a.parameters,chromatic:{disableSnapshot:!1}},name:`AllVariants-Light`,decorators:a.decorators,tags:[`visual`],globals:{theme:r.Light},render:C},T={parameters:{...a.parameters,chromatic:{disableSnapshot:!1}},name:`AllVariants-Dark`,decorators:a.decorators,tags:[`visual`],globals:{theme:r.Dark},render:C},E=[`Default`,`WithStartIcon`,`WithBadge`,`IconOnly`,`IconOnlyWithTooltip`,`Disabled`,`AllVariantsLight`,`AllVariantsDark`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{}`,..._.parameters?.docs?.source},description:{story:`A selected tab with a label. Start here: every other story changes one thing about it.`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    startIcon: <SettingsIcon />
  }
}`,...v.parameters?.docs?.source},description:{story:"Use `startIcon` to back up the label with a symbol. Icons are 20px.",...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Inbox, 3 new',
    badge: <Badge background={BadgeBackground.None}>3</Badge>,
    children: 'Inbox'
  }
}`,...y.parameters?.docs?.source},description:{story:"Use `badge` for a short count or status of that view, such as unread items. Give the tab an\n`aria-label` that includes the count, because the badge is not part of the label.",...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Settings',
    startIcon: <SettingsIcon />,
    children: undefined
  }
}`,...b.parameters?.docs?.source},description:{story:"Omit the label for an icon-only tab, and give it an `aria-label` so it has a name.",...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Settings',
    startIcon: <SettingsIcon />,
    children: undefined,
    showTooltip: true
  },
  render: args => <div style={{
    paddingInlineEnd: 'calc(var(--padding-xl) * 4)'
  }}>
      <Tabs defaultValue={args.value} orientation="vertical">
        <Tab {...args} />
      </Tabs>
    </div>
}`,...x.parameters?.docs?.source},description:{story:"Turn on `showTooltip` for an icon-only tab in a vertical list, so the name shows beside the icon on\nhover and focus. The tab still needs its `aria-label`.",...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true
  }
}`,...S.parameters?.docs?.source},description:{story:`A disabled tab cannot be selected. It keeps its place in the list.`,...S.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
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
}`,...w.parameters?.docs?.source},description:{story:`Review every Tab variant (orientation, content, selected, disabled) against the light theme during visual regression checks. Shown in both text directions: left-to-right, then right-to-left.`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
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
}`,...T.parameters?.docs?.source},description:{story:`Review every Tab variant (orientation, content, selected, disabled) against the dark theme during visual regression checks. Shown in both text directions: left-to-right, then right-to-left.`,...T.parameters?.docs?.description}}}})))()}D();export{T as AllVariantsDark,w as AllVariantsLight,_ as Default,S as Disabled,b as IconOnly,x as IconOnlyWithTooltip,y as WithBadge,v as WithStartIcon,E as __namedExportsOrder,g as default};