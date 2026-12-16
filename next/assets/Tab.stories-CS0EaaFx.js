import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{a as t,i as n,r}from"./iframe-CcCLA2gH.js";import{a as i,n as a,t as o}from"./Badge-buTY4t6E.js";import{r as s,t as c}from"./Tabs-DRcc3US3.js";import{n as l,t as u}from"./Tab-CUbFBHeQ.js";import{n as d,t as f}from"./settings-DEOjyAG4.js";var p,m,h,g,_,v,y,b,x,S,C,w;function T(){return(T=e((()=>{f(),n(),i(),s(),l(),p=t(),m={parameters:{chromatic:{disableSnapshot:!0}},title:`Components/Navigation/Tab`,component:u,tags:[`autodocs`],args:{value:`tab`,children:`Tab`},argTypes:{startIcon:{control:!1},badge:{control:!1}},render:e=>(0,p.jsx)(c,{defaultValue:e.value,children:(0,p.jsx)(u,{...e})})},h={},g={args:{startIcon:(0,p.jsx)(d,{})}},_={args:{"aria-label":`Inbox, 3 new`,badge:(0,p.jsx)(o,{background:a.None,children:`3`}),children:`Inbox`}},v={args:{"aria-label":`Settings`,startIcon:(0,p.jsx)(d,{}),children:void 0}},y={args:{"aria-label":`Settings`,startIcon:(0,p.jsx)(d,{}),children:void 0,showTooltip:!0},render:e=>(0,p.jsx)(`div`,{style:{paddingInlineEnd:`calc(var(--padding-xl) * 4)`},children:(0,p.jsx)(c,{defaultValue:e.value,orientation:`vertical`,children:(0,p.jsx)(u,{...e})})})},b={args:{disabled:!0}},x=e=>{let t=[{key:`label`,props:{}},{key:`icon-label`,props:{startIcon:(0,p.jsx)(d,{})}},{key:`badge-label`,props:{badge:(0,p.jsx)(o,{background:a.None,children:`3`})}},{key:`icon-only`,props:{"aria-label":`Settings`,startIcon:(0,p.jsx)(d,{}),children:void 0}}];return(0,p.jsx)(`div`,{style:{display:`grid`,gap:`var(--padding-lg)`,justifyItems:`start`,fontFamily:`var(--font-family)`},children:[`horizontal`,`vertical`].flatMap(n=>t.flatMap(({key:t,props:r})=>[!1,!0].map(i=>(0,p.jsxs)(c,{defaultValue:`selected`,orientation:n,children:[(0,p.jsx)(u,{...e,...r,value:`selected`,disabled:i,children:`Selected`}),(0,p.jsx)(u,{...e,...r,value:`unselected`,disabled:i,children:`Unselected`})]},`${n}-${t}-${String(i)}`))))})},S={parameters:{chromatic:{disableSnapshot:!1}},name:`AllVariants-Light`,tags:[`visual`],globals:{theme:r.Light},render:x},C={parameters:{chromatic:{disableSnapshot:!1}},name:`AllVariants-Dark`,tags:[`visual`],globals:{theme:r.Dark},render:x},w=[`Default`,`WithStartIcon`,`WithBadge`,`IconOnly`,`IconOnlyWithTooltip`,`Disabled`,`AllVariantsLight`,`AllVariantsDark`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{}`,...h.parameters?.docs?.source},description:{story:`A selected tab with a label. Start here: every other story changes one thing about it.`,...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    startIcon: <SettingsIcon />
  }
}`,...g.parameters?.docs?.source},description:{story:"Use `startIcon` to back up the label with a symbol. Icons are 20px.",...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Inbox, 3 new',
    badge: <Badge background={BadgeBackground.None}>3</Badge>,
    children: 'Inbox'
  }
}`,..._.parameters?.docs?.source},description:{story:"Use `badge` for a short count or status of that view, such as unread items. Give the tab an\n`aria-label` that includes the count, because the badge is not part of the label.",..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Settings',
    startIcon: <SettingsIcon />,
    children: undefined
  }
}`,...v.parameters?.docs?.source},description:{story:"Omit the label for an icon-only tab, and give it an `aria-label` so it has a name.",...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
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
}`,...y.parameters?.docs?.source},description:{story:"Turn on `showTooltip` for an icon-only tab in a vertical list, so the name shows beside the icon on\nhover and focus. The tab still needs its `aria-label`.",...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true
  }
}`,...b.parameters?.docs?.source},description:{story:`A disabled tab cannot be selected. It keeps its place in the list.`,...b.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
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
}`,...S.parameters?.docs?.source},description:{story:`Review every Tab variant (orientation, content, selected, disabled) against the light theme during visual regression checks.`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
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
}`,...C.parameters?.docs?.source},description:{story:`Review every Tab variant (orientation, content, selected, disabled) against the dark theme during visual regression checks.`,...C.parameters?.docs?.description}}}})))()}T();export{C as AllVariantsDark,S as AllVariantsLight,h as Default,b as Disabled,v as IconOnly,y as IconOnlyWithTooltip,_ as WithBadge,g as WithStartIcon,w as __namedExportsOrder,m as default};