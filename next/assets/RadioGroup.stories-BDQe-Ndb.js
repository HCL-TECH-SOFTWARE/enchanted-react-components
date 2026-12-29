import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{c as t,l as n,o as r}from"./iframe-BqfjpJ2i.js";import{n as i,t as a}from"./withBothDirections-jmakN43U.js";import{i as o,t as s}from"./Radio-v5mY1Dj0.js";import{i as c,n as l,r as u,t as d}from"./RadioGroup-C2-yBt75.js";var f,p,m,h,g,_,v,y,b,x,S,C,w,T,E;function D(){return(D=e((()=>{t(),i(),o(),c(),f=n(),p=e=>Object.entries(e).filter(([e])=>e!==`displayName`&&e!==`__docgenInfo`),m=e=>p(e).map(([,e])=>e),h=e=>(0,f.jsx)(`div`,{style:{display:`grid`,gap:`var(--gap-sm)`,fontFamily:`var(--font-family)`},children:m(u).flatMap(t=>m(l).flatMap(n=>[!1,!0].map(r=>(0,f.jsx)(d,{...e,orientation:t,invalid:n,disabled:r,defaultValue:`b`,showHelperText:!0,label:`${t}, invalid ${String(n)}, disabled ${String(r)}`},`${t}-${String(n)}-${String(r)}`))))}),g={parameters:{chromatic:{disableSnapshot:!0}},title:`Components/Inputs/RadioGroup`,component:d,tags:[`autodocs`],args:{label:`Label`,errorMessage:`Error message`,helperText:`This is a helper text.`,children:[(0,f.jsx)(s,{value:`a`,label:`Label`},`a`),(0,f.jsx)(s,{value:`b`,label:`Label`},`b`),(0,f.jsx)(s,{value:`c`,label:`Label`},`c`),(0,f.jsx)(s,{value:`d`,label:`Label`},`d`)]},argTypes:{orientation:{control:`select`,options:m(u)},invalid:{control:`select`,options:m(l)}}},_={},v={render:e=>(0,f.jsx)(f.Fragment,{children:m(u).map(t=>(0,f.jsx)(d,{...e,orientation:t,label:t},t))})},y={render:e=>(0,f.jsx)(f.Fragment,{children:p(l).map(([t,n])=>(0,f.jsx)(d,{...e,invalid:n,label:`invalid ${t}`},t))})},b={args:{showHelperText:!0}},x={args:{defaultValue:`b`}},S={args:{disabled:!0,defaultValue:`b`}},C={args:{showLabel:!1,"aria-label":`Options`}},w={parameters:{...a.parameters,chromatic:{disableSnapshot:!1}},name:`AllVariants-Light`,decorators:a.decorators,tags:[`visual`],globals:{theme:r.Light},render:h},T={parameters:{...a.parameters,chromatic:{disableSnapshot:!1}},name:`AllVariants-Dark`,decorators:a.decorators,tags:[`visual`],globals:{theme:r.Dark},render:h},E=[`Default`,`Orientation`,`Invalid`,`WithHelperText`,`Checked`,`Disabled`,`WithoutLabel`,`AllVariantsLight`,`AllVariantsDark`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{}`,..._.parameters?.docs?.source},description:{story:`A labelled group of radios where choosing one unchecks the others. Start here.`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: args => <>
      {getValues(RadioGroupOrientation).map(orientation => <RadioGroup key={orientation} {...args} orientation={orientation} label={orientation} />)}
    </>
}`,...v.parameters?.docs?.source},description:{story:"`vertical` stacks the radios, `horizontal` puts them in a row that wraps.",...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: args => <>
      {getEntries(RadioGroupInvalid).map(([name, invalid]) => <RadioGroup key={name} {...args} invalid={invalid} label={\`invalid \${name}\`} />)}
    </>
}`,...y.parameters?.docs?.source},description:{story:"`True` draws the group in the error colors with an error icon and its error message.",...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    showHelperText: true
  }
}`,...b.parameters?.docs?.source},description:{story:`Use helper text for a short hint that applies to the whole group.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    defaultValue: 'b'
  }
}`,...x.parameters?.docs?.source},description:{story:"The checked radio comes from the group's `value` or `defaultValue`.",...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true,
    defaultValue: 'b'
  }
}`,...S.parameters?.docs?.source},description:{story:`Disabling the group disables every radio in it.`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    showLabel: false,
    'aria-label': 'Options'
  }
}`,...C.parameters?.docs?.source},description:{story:"Without a visible label, name the group with `aria-label` instead.",...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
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
}`,...w.parameters?.docs?.source},description:{story:`Review the full RadioGroup state matrix against the light theme during visual regression checks. Shown in both text directions: left-to-right, then right-to-left.`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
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
}`,...T.parameters?.docs?.source},description:{story:`Review the full RadioGroup state matrix against the dark theme during visual regression checks. Shown in both text directions: left-to-right, then right-to-left.`,...T.parameters?.docs?.description}}}})))()}D();export{T as AllVariantsDark,w as AllVariantsLight,x as Checked,_ as Default,S as Disabled,y as Invalid,v as Orientation,b as WithHelperText,C as WithoutLabel,E as __namedExportsOrder,g as default};