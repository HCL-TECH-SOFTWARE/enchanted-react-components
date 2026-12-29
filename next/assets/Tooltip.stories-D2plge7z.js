import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{c as t,l as n,o as r}from"./iframe-BqfjpJ2i.js";import{a as i,i as a,n as o,t as s}from"./Button-Dea_iprx.js";import{n as c,t as l}from"./withBothDirections-jmakN43U.js";import{n as u,r as d,t as f}from"./Tooltip-Dq4SvMpr.js";import{n as p,t as m}from"./add-BwC7IKRm.js";var h,g,_,v,y,b,x,S,C,w;function T(){return(T=e((()=>{p(),t(),c(),i(),d(),h=n(),g=[u.Small,u.Medium],_={parameters:{chromatic:{disableSnapshot:!0}},title:`Components/Data display/Tooltip`,component:f,tags:[`autodocs`],args:{title:`Add item`,defaultOpen:!0,children:(0,h.jsx)(s,{variant:a.Text,color:o.Neutral,iconButton:!0,icon:(0,h.jsx)(m,{}),"aria-label":`Add item`})},argTypes:{size:{control:`select`,options:g},children:{control:!1}},decorators:[e=>(0,h.jsx)(`div`,{style:{display:`flex`,justifyContent:`center`,padding:`calc(var(--padding-xl) * 3)`},children:(0,h.jsx)(e,{})})]},v={},y={render:e=>(0,h.jsx)(`div`,{style:{display:`flex`,gap:`calc(var(--padding-xl) * 5)`},children:g.map(t=>(0,h.jsx)(f,{...e,size:t,title:t,children:e.children},t))})},b={args:{title:`A longer explanation that wraps onto a second line because it is wider than three hundred pixels`}},x=e=>(0,h.jsxs)(`div`,{style:{display:`flex`,gap:`calc(var(--padding-xl) * 5)`,fontFamily:`var(--font-family)`},children:[g.map(t=>(0,h.jsx)(f,{...e,size:t,title:t,children:e.children},t)),(0,h.jsx)(f,{...e,title:`A longer explanation that wraps onto a second line because it is wider than three hundred pixels`,children:e.children})]}),S={parameters:{...l.parameters,chromatic:{disableSnapshot:!1}},name:`AllVariants-Light`,decorators:l.decorators,tags:[`visual`],globals:{theme:r.Light},render:x},C={parameters:{...l.parameters,chromatic:{disableSnapshot:!1}},name:`AllVariants-Dark`,decorators:l.decorators,tags:[`visual`],globals:{theme:r.Dark},render:x},w=[`Default`,`Sizes`,`LongText`,`AllVariantsLight`,`AllVariantsDark`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{}`,...v.parameters?.docs?.source},description:{story:"A tooltip on an icon-only button, shown open. Start here. The button still needs its own `aria-label`.",...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: args => <div style={{
    display: 'flex',
    gap: 'calc(var(--padding-xl) * 5)'
  }}>
      {SIZES.map(size => <Tooltip key={size} {...args} size={size} title={size}>
          {args.children}
        </Tooltip>)}
    </div>
}`,...y.parameters?.docs?.source},description:{story:"`small` and `medium` differ in vertical padding and corner radius. Figma `size`.",...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'A longer explanation that wraps onto a second line because it is wider than three hundred pixels'
  }
}`,...b.parameters?.docs?.source},description:{story:`A long text wraps at 300px. Keep tooltip text short: it is a label, not a description.`,...b.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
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
}`,...S.parameters?.docs?.source},description:{story:`Review every Tooltip variant (size, long text) against the light theme during visual regression checks. Shown in both text directions: left-to-right, then right-to-left.`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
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
}`,...C.parameters?.docs?.source},description:{story:`Review every Tooltip variant (size, long text) against the dark theme during visual regression checks. Shown in both text directions: left-to-right, then right-to-left.`,...C.parameters?.docs?.description}}}})))()}T();export{C as AllVariantsDark,S as AllVariantsLight,v as Default,b as LongText,y as Sizes,w as __namedExportsOrder,_ as default};