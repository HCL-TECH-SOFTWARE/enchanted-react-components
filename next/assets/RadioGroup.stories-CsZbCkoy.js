import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{a as t,i as n,r}from"./iframe-CcCLA2gH.js";import{i,t as a}from"./Radio-DdW04oZH.js";import{i as o,n as s,r as c,t as l}from"./RadioGroup-CqhCLked.js";var u,d,f,p,m,h,g,_,v,y,b,x,S,C,w;function T(){return(T=e((()=>{n(),i(),o(),u=t(),d=e=>Object.entries(e).filter(([e])=>e!==`displayName`&&e!==`__docgenInfo`),f=e=>d(e).map(([,e])=>e),p=e=>(0,u.jsx)(`div`,{style:{display:`grid`,gap:`var(--gap-sm)`,fontFamily:`var(--font-family)`},children:f(c).flatMap(t=>f(s).flatMap(n=>[!1,!0].map(r=>(0,u.jsx)(l,{...e,orientation:t,invalid:n,disabled:r,defaultValue:`b`,showHelperText:!0,label:`${t}, invalid ${String(n)}, disabled ${String(r)}`},`${t}-${String(n)}-${String(r)}`))))}),m={parameters:{chromatic:{disableSnapshot:!0}},title:`Components/Inputs/RadioGroup`,component:l,tags:[`autodocs`],args:{label:`Label`,errorMessage:`Error message`,helperText:`This is a helper text.`,children:[(0,u.jsx)(a,{value:`a`,label:`Label`},`a`),(0,u.jsx)(a,{value:`b`,label:`Label`},`b`),(0,u.jsx)(a,{value:`c`,label:`Label`},`c`),(0,u.jsx)(a,{value:`d`,label:`Label`},`d`)]},argTypes:{orientation:{control:`select`,options:f(c)},invalid:{control:`select`,options:f(s)}}},h={},g={render:e=>(0,u.jsx)(u.Fragment,{children:f(c).map(t=>(0,u.jsx)(l,{...e,orientation:t,label:t},t))})},_={render:e=>(0,u.jsx)(u.Fragment,{children:d(s).map(([t,n])=>(0,u.jsx)(l,{...e,invalid:n,label:`invalid ${t}`},t))})},v={args:{showHelperText:!0}},y={args:{defaultValue:`b`}},b={args:{disabled:!0,defaultValue:`b`}},x={args:{showLabel:!1,"aria-label":`Options`}},S={parameters:{chromatic:{disableSnapshot:!1}},name:`AllVariants-Light`,tags:[`visual`],globals:{theme:r.Light},render:p},C={parameters:{chromatic:{disableSnapshot:!1}},name:`AllVariants-Dark`,tags:[`visual`],globals:{theme:r.Dark},render:p},w=[`Default`,`Orientation`,`Invalid`,`WithHelperText`,`Checked`,`Disabled`,`WithoutLabel`,`AllVariantsLight`,`AllVariantsDark`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{}`,...h.parameters?.docs?.source},description:{story:`A labelled group of radios where choosing one unchecks the others. Start here.`,...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: args => <>
      {getValues(RadioGroupOrientation).map(orientation => <RadioGroup key={orientation} {...args} orientation={orientation} label={orientation} />)}
    </>
}`,...g.parameters?.docs?.source},description:{story:"`vertical` stacks the radios, `horizontal` puts them in a row that wraps.",...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: args => <>
      {getEntries(RadioGroupInvalid).map(([name, invalid]) => <RadioGroup key={name} {...args} invalid={invalid} label={\`invalid \${name}\`} />)}
    </>
}`,..._.parameters?.docs?.source},description:{story:"`True` draws the group in the error colors with an error icon and its error message.",..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    showHelperText: true
  }
}`,...v.parameters?.docs?.source},description:{story:`Use helper text for a short hint that applies to the whole group.`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    defaultValue: 'b'
  }
}`,...y.parameters?.docs?.source},description:{story:"The checked radio comes from the group's `value` or `defaultValue`.",...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true,
    defaultValue: 'b'
  }
}`,...b.parameters?.docs?.source},description:{story:`Disabling the group disables every radio in it.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    showLabel: false,
    'aria-label': 'Options'
  }
}`,...x.parameters?.docs?.source},description:{story:"Without a visible label, name the group with `aria-label` instead.",...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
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
}`,...S.parameters?.docs?.source},description:{story:`Review the full RadioGroup state matrix against the light theme during visual regression checks.`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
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
}`,...C.parameters?.docs?.source},description:{story:`Review the full RadioGroup state matrix against the dark theme during visual regression checks.`,...C.parameters?.docs?.description}}}})))()}T();export{C as AllVariantsDark,S as AllVariantsLight,y as Checked,h as Default,b as Disabled,_ as Invalid,g as Orientation,v as WithHelperText,x as WithoutLabel,w as __namedExportsOrder,m as default};