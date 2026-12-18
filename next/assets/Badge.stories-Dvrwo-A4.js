import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{a as t,i as n,r}from"./iframe-BYVa2_rL.js";import{a as i,i as a,n as o,r as s,t as c}from"./Badge-DSJ__K4j.js";var l,u,d,f,p,m,h,g,_,v,y,b,x;function S(){return(S=e((()=>{n(),i(),l=t(),u=e=>Object.entries(e).filter(([e])=>e!==`displayName`&&e!==`__docgenInfo`).map(([,e])=>e),d={parameters:{chromatic:{disableSnapshot:!0}},title:`Components/Data Display/Badge`,component:c,tags:[`autodocs`],args:{children:`1`},argTypes:{variant:{control:`select`,options:u(a)},color:{control:`select`,options:u(s)},background:{control:`select`,options:u(o)}}},f={display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`calc(var(--padding-sm) * 2)`},p={},m={render:e=>(0,l.jsx)(`div`,{style:f,children:u(a).map(t=>(0,l.jsx)(c,{...e,variant:t},t))})},h={render:e=>(0,l.jsx)(`div`,{style:f,children:u(s).map(t=>(0,l.jsx)(c,{...e,color:t},t))})},g={render:e=>(0,l.jsx)(`div`,{style:f,children:u(o).map(t=>(0,l.jsx)(c,{...e,background:t},t))})},_={args:{children:`99+`}},v=e=>(0,l.jsx)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`calc(var(--padding-sm) * 4)`},children:u(a).map(t=>(0,l.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`max-content repeat(${u(o).length}, max-content)`,alignItems:`center`,justifyItems:`start`,gap:`calc(var(--padding-sm) * 2) calc(var(--padding-sm) * 3)`},children:[(0,l.jsx)(`strong`,{children:t}),u(o).map(e=>(0,l.jsx)(`span`,{children:e},e)),u(s).flatMap(n=>[(0,l.jsx)(`span`,{children:n},n),...u(o).map(r=>(0,l.jsx)(c,{...e,variant:t,color:n,background:r},`${n}-${r}`))])]},t))}),y={parameters:{chromatic:{disableSnapshot:!1}},name:`AllVariants-Light`,tags:[`visual`],globals:{theme:r.Light},render:v},b={parameters:{chromatic:{disableSnapshot:!1}},name:`AllVariants-Dark`,tags:[`visual`],globals:{theme:r.Dark},render:v},x=[`Default`,`Variants`,`Colors`,`Backgrounds`,`WithLongText`,`AllVariantsLight`,`AllVariantsDark`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{}`,...p.parameters?.docs?.source},description:{story:`A brand count badge with a ring that matches the primary background. Start here.`,...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: args => <div style={rowStyle}>
      {getEnumValues(BadgeVariant).map(variant => <Badge key={variant} {...args} variant={variant} />)}
    </div>
}`,...m.parameters?.docs?.source},description:{story:"`standard` shows a count or short text in a pill, `dot` shows a small decorative dot without text.",...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: args => <div style={rowStyle}>
      {getEnumValues(BadgeColor).map(color => <Badge key={color} {...args} color={color} />)}
    </div>
}`,...h.parameters?.docs?.source},description:{story:"`brand` and `error` follow the theme, `errorPersist` keeps the same red in light and dark mode, and the\n`Inverse` colors are light, for dark surfaces.",...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: args => <div style={rowStyle}>
      {getEnumValues(BadgeBackground).map(background => <Badge key={background} {...args} background={background} />)}
    </div>
}`,...g.parameters?.docs?.source},description:{story:"`background` sets the ring color to the surface the badge sits on. `none` draws no ring.",...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    children: '99+'
  }
}`,..._.parameters?.docs?.source},description:{story:`Use longer text for a count that needs more room. The pill grows with its content.`,..._.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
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
}`,...y.parameters?.docs?.source},description:{story:`Every variant, color and background combination, in the light theme, for visual regression review. Not
documentation: learn from the axis stories above. One table per variant, with colors as rows and
backgrounds as columns.`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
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
}`,...b.parameters?.docs?.source},description:{story:`Every variant, color and background combination, in the dark theme, for visual regression review. Not
documentation: learn from the axis stories above. One table per variant, with colors as rows and
backgrounds as columns.`,...b.parameters?.docs?.description}}}})))()}S();export{b as AllVariantsDark,y as AllVariantsLight,g as Backgrounds,h as Colors,p as Default,m as Variants,_ as WithLongText,x as __namedExportsOrder,d as default};