import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{c as t,l as n,o as r}from"./iframe-DL16QmS5.js";import{n as i,t as a}from"./withBothDirections-CcFACDvk.js";import{a as o,i as s,n as c,r as l,t as u}from"./Badge-JNKWyCSI.js";var d,f,p,m,h,g,_,v,y,b,x,S,C;function w(){return(w=e((()=>{t(),i(),o(),d=n(),f=e=>Object.entries(e).filter(([e])=>e!==`displayName`&&e!==`__docgenInfo`).map(([,e])=>e),p={parameters:{chromatic:{disableSnapshot:!0}},title:`Components/Data Display/Badge`,component:u,tags:[`autodocs`],args:{children:`1`},argTypes:{variant:{control:`select`,options:f(s)},color:{control:`select`,options:f(l)},background:{control:`select`,options:f(c)}}},m={display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`calc(var(--padding-sm) * 2)`},h={},g={render:e=>(0,d.jsx)(`div`,{style:m,children:f(s).map(t=>(0,d.jsx)(u,{...e,variant:t},t))})},_={render:e=>(0,d.jsx)(`div`,{style:m,children:f(l).map(t=>(0,d.jsx)(u,{...e,color:t},t))})},v={render:e=>(0,d.jsx)(`div`,{style:m,children:f(c).map(t=>(0,d.jsx)(u,{...e,background:t},t))})},y={args:{children:`99+`}},b=e=>(0,d.jsx)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`calc(var(--padding-sm) * 4)`},children:f(s).map(t=>(0,d.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`max-content repeat(${f(c).length}, max-content)`,alignItems:`center`,justifyItems:`start`,gap:`calc(var(--padding-sm) * 2) calc(var(--padding-sm) * 3)`},children:[(0,d.jsx)(`strong`,{children:t}),f(c).map(e=>(0,d.jsx)(`span`,{children:e},e)),f(l).flatMap(n=>[(0,d.jsx)(`span`,{children:n},n),...f(c).map(r=>(0,d.jsx)(u,{...e,variant:t,color:n,background:r},`${n}-${r}`))])]},t))}),x={parameters:{...a.parameters,chromatic:{disableSnapshot:!1}},name:`AllVariants-Light`,decorators:a.decorators,tags:[`visual`],globals:{theme:r.Light},render:b},S={parameters:{...a.parameters,chromatic:{disableSnapshot:!1}},name:`AllVariants-Dark`,decorators:a.decorators,tags:[`visual`],globals:{theme:r.Dark},render:b},C=[`Default`,`Variants`,`Colors`,`Backgrounds`,`WithLongText`,`AllVariantsLight`,`AllVariantsDark`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{}`,...h.parameters?.docs?.source},description:{story:`A brand count badge with a ring that matches the primary background. Start here.`,...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: args => <div style={rowStyle}>
      {getEnumValues(BadgeVariant).map(variant => <Badge key={variant} {...args} variant={variant} />)}
    </div>
}`,...g.parameters?.docs?.source},description:{story:"`standard` shows a count or short text in a pill, `dot` shows a small decorative dot without text.",...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: args => <div style={rowStyle}>
      {getEnumValues(BadgeColor).map(color => <Badge key={color} {...args} color={color} />)}
    </div>
}`,..._.parameters?.docs?.source},description:{story:"`brand` and `error` follow the theme, `errorPersist` keeps the same red in light and dark mode, and the\n`Inverse` colors are light, for dark surfaces.",..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: args => <div style={rowStyle}>
      {getEnumValues(BadgeBackground).map(background => <Badge key={background} {...args} background={background} />)}
    </div>
}`,...v.parameters?.docs?.source},description:{story:"`background` sets the ring color to the surface the badge sits on. `none` draws no ring.",...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    children: '99+'
  }
}`,...y.parameters?.docs?.source},description:{story:`Use longer text for a count that needs more room. The pill grows with its content.`,...y.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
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
}`,...x.parameters?.docs?.source},description:{story:`Every variant, color and background combination, in the light theme, for visual regression review. Not
documentation: learn from the axis stories above. One table per variant, with colors as rows and
backgrounds as columns.
Shown in both text directions: left-to-right, then right-to-left.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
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
}`,...S.parameters?.docs?.source},description:{story:`Every variant, color and background combination, in the dark theme, for visual regression review. Not
documentation: learn from the axis stories above. One table per variant, with colors as rows and
backgrounds as columns.
Shown in both text directions: left-to-right, then right-to-left.`,...S.parameters?.docs?.description}}}})))()}w();export{S as AllVariantsDark,x as AllVariantsLight,v as Backgrounds,_ as Colors,h as Default,g as Variants,y as WithLongText,C as __namedExportsOrder,p as default};