import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{c as t,l as n,o as r}from"./iframe-DL16QmS5.js";import{n as i,t as a}from"./withBothDirections-CcFACDvk.js";import{a as o,i as s,n as c,o as l,r as u,t as d}from"./Radio-BeaawKQC.js";var f,p,m,h,g,_,v,y,b,x,S,C,w;function T(){return(T=e((()=>{l(),t(),i(),s(),f=n(),p=e=>Object.entries(e).filter(([e])=>e!==`displayName`&&e!==`__docgenInfo`),m=e=>p(e).map(([,e])=>e),h=e=>(0,f.jsx)(`div`,{style:{display:`grid`,gap:`var(--gap-sm)`,fontFamily:`var(--font-family)`},children:m(u).flatMap(t=>m(c).flatMap(n=>[!1,!0].map(r=>(0,f.jsxs)(o,{"aria-label":`All variants`,defaultValue:`checked`,children:[(0,f.jsx)(d,{...e,value:`unchecked`,label:`Unchecked`,invalid:t,disablePadding:n,disabled:r}),(0,f.jsx)(d,{...e,value:`checked`,label:`Checked`,invalid:t,disablePadding:n,disabled:r}),(0,f.jsx)(d,{...e,value:`helper`,label:`With helper text`,helperText:`Helper text`,showHelperText:!0,invalid:t,disablePadding:n,disabled:r})]},`${String(t)}-${String(n)}-${String(r)}`))))}),g={parameters:{chromatic:{disableSnapshot:!0}},title:`Components/Inputs/Radio`,component:d,tags:[`autodocs`],args:{value:`option`,label:`Label`},argTypes:{invalid:{control:`select`,options:m(u)},disablePadding:{control:`select`,options:m(c)}},decorators:[e=>(0,f.jsx)(o,{"aria-label":`Options`,children:(0,f.jsx)(e,{})})]},_={},v={render:e=>(0,f.jsx)(o,{"aria-label":`Invalid`,children:p(u).map(([t,n])=>(0,f.jsx)(d,{...e,value:t,label:`invalid ${t}`,invalid:n},t))})},y={render:e=>(0,f.jsx)(o,{"aria-label":`Padding`,children:p(c).map(([t,n])=>(0,f.jsx)(d,{...e,value:t,label:`disablePadding ${t}`,disablePadding:n},t))})},b={args:{helperText:`Helper text`,showHelperText:!0}},x={args:{disabled:!0}},S={parameters:{...a.parameters,chromatic:{disableSnapshot:!1}},name:`AllVariants-Light`,decorators:a.decorators,tags:[`visual`],globals:{theme:r.Light},render:h},C={parameters:{...a.parameters,chromatic:{disableSnapshot:!1}},name:`AllVariants-Dark`,decorators:a.decorators,tags:[`visual`],globals:{theme:r.Dark},render:h},w=[`Default`,`Invalid`,`DisablePadding`,`WithHelperText`,`Disabled`,`AllVariantsLight`,`AllVariantsDark`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{}`,..._.parameters?.docs?.source},description:{story:`One unchecked radio with a label. Start here: every other story changes one thing about it.`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: args => <RadioGroup aria-label="Invalid">
      {getEntries(RadioInvalid).map(([name, invalid]) => <Radio key={name} {...args} value={name} label={\`invalid \${name}\`} invalid={invalid} />)}
    </RadioGroup>
}`,...v.parameters?.docs?.source},description:{story:"`False` for a valid radio, `True` for an invalid one. Set it on every radio of an invalid group.",...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: args => <RadioGroup aria-label="Padding">
      {getEntries(RadioDisablePadding).map(([name, disablePadding]) => <Radio key={name} {...args} value={name} label={\`disablePadding \${name}\`} disablePadding={disablePadding} />)}
    </RadioGroup>
}`,...y.parameters?.docs?.source},description:{story:"`True` removes the vertical padding, for dense layouts such as tables and toolbars.",...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    helperText: 'Helper text',
    showHelperText: true
  }
}`,...b.parameters?.docs?.source},description:{story:`Use helper text for a short hint that the label alone does not carry.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true
  }
}`,...x.parameters?.docs?.source},description:{story:`A disabled radio cannot be selected and is skipped by the keyboard.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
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
}`,...S.parameters?.docs?.source},description:{story:`Review the full Radio state matrix against the light theme during visual regression checks. Shown in both text directions: left-to-right, then right-to-left.`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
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
}`,...C.parameters?.docs?.source},description:{story:`Review the full Radio state matrix against the dark theme during visual regression checks. Shown in both text directions: left-to-right, then right-to-left.`,...C.parameters?.docs?.description}}}})))()}T();export{C as AllVariantsDark,S as AllVariantsLight,_ as Default,y as DisablePadding,x as Disabled,v as Invalid,b as WithHelperText,w as __namedExportsOrder,g as default};