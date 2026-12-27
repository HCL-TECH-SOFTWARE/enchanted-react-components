import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{c as t,l as n,o as r}from"./iframe-DL16QmS5.js";import{n as i,t as a}from"./withBothDirections-CcFACDvk.js";import{n as o,r as s,t as c}from"./Progress-DliNV-PR.js";var l,u,d,f,p,m,h,g,_,v,y,b;function x(){return(x=e((()=>{t(),i(),s(),l=n(),u=e=>Object.entries(e).filter(([e])=>e!==`displayName`&&e!==`__docgenInfo`).map(([,e])=>e),d={parameters:{chromatic:{disableSnapshot:!0}},title:`Components/Feedback/Progress`,component:c,tags:[`autodocs`],args:{"aria-label":`Progress`},argTypes:{size:{control:`select`,options:u(o)},value:{control:{type:`range`,min:0,max:100,step:1}}}},f={args:{value:25}},p={args:{value:25,showValue:!0}},m={display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`calc(var(--padding-sm) * 4)`},h={render:e=>(0,l.jsx)(`div`,{style:m,children:u(o).map(t=>(0,l.jsx)(c,{...e,size:t},t))})},g={args:{value:null},render:e=>(0,l.jsx)(`div`,{style:m,children:u(o).map(t=>(0,l.jsx)(c,{...e,size:t},t))})},_=e=>(0,l.jsx)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`calc(var(--padding-sm) * 4)`},children:[25,75,null].map(t=>(0,l.jsx)(`div`,{style:m,children:u(o).map(n=>(0,l.jsx)(c,{...e,size:n,value:t,showValue:!0},n))},String(t)))}),v={parameters:{...a.parameters,chromatic:{disableSnapshot:!1}},name:`AllVariants-Light`,decorators:a.decorators,tags:[`visual`],globals:{theme:r.Light},render:_},y={parameters:{...a.parameters,chromatic:{disableSnapshot:!1}},name:`AllVariants-Dark`,decorators:a.decorators,tags:[`visual`],globals:{theme:r.Dark},render:_},b=[`Default`,`WithValue`,`Sizes`,`Indeterminate`,`AllVariantsLight`,`AllVariantsDark`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    value: 25
  }
}`,...f.parameters?.docs?.source},description:{story:"A determinate ring at 25%. Start here: set `value` to `null` for the turning arc.",...f.parameters?.docs?.description}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    value: 25,
    showValue: true
  }
}`,...p.parameters?.docs?.source},description:{story:"`showValue` shows the percentage inside the ring. The text grows with the size, and `small` never shows it.",...p.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: args => <div style={rowStyle}>
      {getEnumValues(ProgressSize).map(size => <Progress key={size} {...args} size={size} />)}
    </div>
}`,...h.parameters?.docs?.source},description:{story:"The four sizes. `small` (16px) has no value text, so it also fits inside a button.",...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    value: null
  },
  render: args => <div style={rowStyle}>
      {getEnumValues(ProgressSize).map(size => <Progress key={size} {...args} size={size} />)}
    </div>
}`,...g.parameters?.docs?.source},description:{story:"Without a `value` the duration is unknown: a quarter arc turns around the ring until the task ends.",...g.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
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
  render: renderMatrix
}`,...v.parameters?.docs?.source},description:{story:`Every size and value (25%, 75%, indeterminate), in the light theme, for visual regression review. Not documentation. Shown in both text directions: left-to-right, then right-to-left.`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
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
  render: renderMatrix
}`,...y.parameters?.docs?.source},description:{story:`Every size and value (25%, 75%, indeterminate), in the dark theme, for visual regression review. Not documentation. Shown in both text directions: left-to-right, then right-to-left.`,...y.parameters?.docs?.description}}}})))()}x();export{y as AllVariantsDark,v as AllVariantsLight,f as Default,g as Indeterminate,h as Sizes,p as WithValue,b as __namedExportsOrder,d as default};