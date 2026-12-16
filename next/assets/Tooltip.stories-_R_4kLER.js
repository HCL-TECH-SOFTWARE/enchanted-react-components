import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{a as t,i as n,r}from"./iframe-CcCLA2gH.js";import{a as i,i as a,n as o,t as s}from"./Button-DSOQDfDU.js";import{n as c,r as l,t as u}from"./Tooltip-BAWZubET.js";import{n as d,t as f}from"./add-BC3FC3zE.js";var p,m,h,g,_,v,y,b,x,S;function C(){return(C=e((()=>{d(),n(),i(),l(),p=t(),m=[c.Small,c.Medium],h={parameters:{chromatic:{disableSnapshot:!0}},title:`Components/Data Display/Tooltip`,component:u,tags:[`autodocs`],args:{title:`Add item`,defaultOpen:!0,children:(0,p.jsx)(s,{variant:a.Text,color:o.Neutral,iconButton:!0,icon:(0,p.jsx)(f,{}),"aria-label":`Add item`})},argTypes:{size:{control:`select`,options:m},children:{control:!1}},decorators:[e=>(0,p.jsx)(`div`,{style:{display:`flex`,justifyContent:`center`,padding:`calc(var(--padding-xl) * 3)`},children:(0,p.jsx)(e,{})})]},g={},_={render:e=>(0,p.jsx)(`div`,{style:{display:`flex`,gap:`calc(var(--padding-xl) * 5)`},children:m.map(t=>(0,p.jsx)(u,{...e,size:t,title:t,children:e.children},t))})},v={args:{title:`A longer explanation that wraps onto a second line because it is wider than three hundred pixels`}},y=e=>(0,p.jsxs)(`div`,{style:{display:`flex`,gap:`calc(var(--padding-xl) * 5)`,fontFamily:`var(--font-family)`},children:[m.map(t=>(0,p.jsx)(u,{...e,size:t,title:t,children:e.children},t)),(0,p.jsx)(u,{...e,title:`A longer explanation that wraps onto a second line because it is wider than three hundred pixels`,children:e.children})]}),b={parameters:{chromatic:{disableSnapshot:!1}},name:`AllVariants-Light`,tags:[`visual`],globals:{theme:r.Light},render:y},x={parameters:{chromatic:{disableSnapshot:!1}},name:`AllVariants-Dark`,tags:[`visual`],globals:{theme:r.Dark},render:y},S=[`Default`,`Sizes`,`LongText`,`AllVariantsLight`,`AllVariantsDark`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{}`,...g.parameters?.docs?.source},description:{story:"A tooltip on an icon-only button, shown open. Start here. The button still needs its own `aria-label`.",...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: args => <div style={{
    display: 'flex',
    gap: 'calc(var(--padding-xl) * 5)'
  }}>
      {SIZES.map(size => <Tooltip key={size} {...args} size={size} title={size}>
          {args.children}
        </Tooltip>)}
    </div>
}`,..._.parameters?.docs?.source},description:{story:"`small` and `medium` differ in vertical padding and corner radius. Figma `size`.",..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'A longer explanation that wraps onto a second line because it is wider than three hundred pixels'
  }
}`,...v.parameters?.docs?.source},description:{story:`A long text wraps at 300px. Keep tooltip text short: it is a label, not a description.`,...v.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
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
}`,...b.parameters?.docs?.source},description:{story:`Review every Tooltip variant (size, long text) against the light theme during visual regression checks.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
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
}`,...x.parameters?.docs?.source},description:{story:`Review every Tooltip variant (size, long text) against the dark theme during visual regression checks.`,...x.parameters?.docs?.description}}}})))()}C();export{x as AllVariantsDark,b as AllVariantsLight,g as Default,v as LongText,_ as Sizes,S as __namedExportsOrder,h as default};