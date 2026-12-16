import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{a as t,i as n,r}from"./iframe-DF1DqmO8.js";import{a as i,i as a,n as o,o as s,r as c,t as l}from"./Radio-HObNLNih.js";var u,d,f,p,m,h,g,_,v,y,b,x,S;function C(){return(C=e((()=>{s(),n(),a(),u=t(),d=e=>Object.entries(e).filter(([e])=>e!==`displayName`&&e!==`__docgenInfo`),f=e=>d(e).map(([,e])=>e),p=e=>(0,u.jsx)(`div`,{style:{display:`grid`,gap:`var(--gap-sm)`,fontFamily:`var(--font-family)`},children:f(c).flatMap(t=>f(o).flatMap(n=>[!1,!0].map(r=>(0,u.jsxs)(i,{"aria-label":`All variants`,defaultValue:`checked`,children:[(0,u.jsx)(l,{...e,value:`unchecked`,label:`Unchecked`,invalid:t,disablePadding:n,disabled:r}),(0,u.jsx)(l,{...e,value:`checked`,label:`Checked`,invalid:t,disablePadding:n,disabled:r}),(0,u.jsx)(l,{...e,value:`helper`,label:`With helper text`,helperText:`Helper text`,showHelperText:!0,invalid:t,disablePadding:n,disabled:r})]},`${String(t)}-${String(n)}-${String(r)}`))))}),m={parameters:{chromatic:{disableSnapshot:!0}},title:`Components/Inputs/Radio`,component:l,tags:[`autodocs`],args:{value:`option`,label:`Label`},argTypes:{invalid:{control:`select`,options:f(c)},disablePadding:{control:`select`,options:f(o)}},decorators:[e=>(0,u.jsx)(i,{"aria-label":`Options`,children:(0,u.jsx)(e,{})})]},h={},g={render:e=>(0,u.jsx)(i,{"aria-label":`Invalid`,children:d(c).map(([t,n])=>(0,u.jsx)(l,{...e,value:t,label:`invalid ${t}`,invalid:n},t))})},_={render:e=>(0,u.jsx)(i,{"aria-label":`Padding`,children:d(o).map(([t,n])=>(0,u.jsx)(l,{...e,value:t,label:`disablePadding ${t}`,disablePadding:n},t))})},v={args:{helperText:`Helper text`,showHelperText:!0}},y={args:{disabled:!0}},b={parameters:{chromatic:{disableSnapshot:!1}},name:`AllVariants-Light`,tags:[`visual`],globals:{theme:r.Light},render:p},x={parameters:{chromatic:{disableSnapshot:!1}},name:`AllVariants-Dark`,tags:[`visual`],globals:{theme:r.Dark},render:p},S=[`Default`,`Invalid`,`DisablePadding`,`WithHelperText`,`Disabled`,`AllVariantsLight`,`AllVariantsDark`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{}`,...h.parameters?.docs?.source},description:{story:`One unchecked radio with a label. Start here: every other story changes one thing about it.`,...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: args => <RadioGroup aria-label="Invalid">
      {getEntries(RadioInvalid).map(([name, invalid]) => <Radio key={name} {...args} value={name} label={\`invalid \${name}\`} invalid={invalid} />)}
    </RadioGroup>
}`,...g.parameters?.docs?.source},description:{story:"`False` for a valid radio, `True` for an invalid one. Set it on every radio of an invalid group.",...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: args => <RadioGroup aria-label="Padding">
      {getEntries(RadioDisablePadding).map(([name, disablePadding]) => <Radio key={name} {...args} value={name} label={\`disablePadding \${name}\`} disablePadding={disablePadding} />)}
    </RadioGroup>
}`,..._.parameters?.docs?.source},description:{story:"`True` removes the vertical padding, for dense layouts such as tables and toolbars.",..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    helperText: 'Helper text',
    showHelperText: true
  }
}`,...v.parameters?.docs?.source},description:{story:`Use helper text for a short hint that the label alone does not carry.`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true
  }
}`,...y.parameters?.docs?.source},description:{story:`A disabled radio cannot be selected and is skipped by the keyboard.`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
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
}`,...b.parameters?.docs?.source},description:{story:`Review the full Radio state matrix against the light theme during visual regression checks.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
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
}`,...x.parameters?.docs?.source},description:{story:`Review the full Radio state matrix against the dark theme during visual regression checks.`,...x.parameters?.docs?.description}}}})))()}C();export{x as AllVariantsDark,b as AllVariantsLight,h as Default,_ as DisablePadding,y as Disabled,g as Invalid,v as WithHelperText,S as __namedExportsOrder,m as default};