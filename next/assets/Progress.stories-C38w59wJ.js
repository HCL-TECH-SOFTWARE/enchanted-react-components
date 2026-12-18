import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{a as t,i as n,r}from"./iframe-BYVa2_rL.js";import{n as i,r as a,t as o}from"./Progress-BQbd6ZGK.js";var s,c,l,u,d,f,p,m,h,g,_,v;function y(){return(y=e((()=>{n(),a(),s=t(),c=e=>Object.entries(e).filter(([e])=>e!==`displayName`&&e!==`__docgenInfo`).map(([,e])=>e),l={parameters:{chromatic:{disableSnapshot:!0}},title:`Components/Feedback/Progress`,component:o,tags:[`autodocs`],args:{"aria-label":`Progress`},argTypes:{size:{control:`select`,options:c(i)},value:{control:{type:`range`,min:0,max:100,step:1}}}},u={args:{value:25}},d={args:{value:25,showValue:!0}},f={display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`calc(var(--padding-sm) * 4)`},p={render:e=>(0,s.jsx)(`div`,{style:f,children:c(i).map(t=>(0,s.jsx)(o,{...e,size:t},t))})},m={args:{value:null},render:e=>(0,s.jsx)(`div`,{style:f,children:c(i).map(t=>(0,s.jsx)(o,{...e,size:t},t))})},h=e=>(0,s.jsx)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`calc(var(--padding-sm) * 4)`},children:[25,75,null].map(t=>(0,s.jsx)(`div`,{style:f,children:c(i).map(n=>(0,s.jsx)(o,{...e,size:n,value:t,showValue:!0},n))},String(t)))}),g={parameters:{chromatic:{disableSnapshot:!1}},name:`AllVariants-Light`,tags:[`visual`],globals:{theme:r.Light},render:h},_={parameters:{chromatic:{disableSnapshot:!1}},name:`AllVariants-Dark`,tags:[`visual`],globals:{theme:r.Dark},render:h},v=[`Default`,`WithValue`,`Sizes`,`Indeterminate`,`AllVariantsLight`,`AllVariantsDark`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    value: 25
  }
}`,...u.parameters?.docs?.source},description:{story:"A determinate ring at 25%. Start here: set `value` to `null` for the turning arc.",...u.parameters?.docs?.description}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    value: 25,
    showValue: true
  }
}`,...d.parameters?.docs?.source},description:{story:"`showValue` shows the percentage inside the ring. The text grows with the size, and `small` never shows it.",...d.parameters?.docs?.description}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: args => <div style={rowStyle}>
      {getEnumValues(ProgressSize).map(size => <Progress key={size} {...args} size={size} />)}
    </div>
}`,...p.parameters?.docs?.source},description:{story:"The four sizes. `small` (16px) has no value text, so it also fits inside a button.",...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    value: null
  },
  render: args => <div style={rowStyle}>
      {getEnumValues(ProgressSize).map(size => <Progress key={size} {...args} size={size} />)}
    </div>
}`,...m.parameters?.docs?.source},description:{story:"Without a `value` the duration is unknown: a quarter arc turns around the ring until the task ends.",...m.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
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
  render: renderMatrix
}`,...g.parameters?.docs?.source},description:{story:`Every size and value (25%, 75%, indeterminate), in the light theme, for visual regression review. Not documentation.`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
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
  render: renderMatrix
}`,..._.parameters?.docs?.source},description:{story:`Every size and value (25%, 75%, indeterminate), in the dark theme, for visual regression review. Not documentation.`,..._.parameters?.docs?.description}}}})))()}y();export{_ as AllVariantsDark,g as AllVariantsLight,u as Default,m as Indeterminate,p as Sizes,d as WithValue,v as __namedExportsOrder,l as default};