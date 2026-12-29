import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{c as t,l as n,o as r}from"./iframe-BqfjpJ2i.js";import{n as i,t as a}from"./withBothDirections-jmakN43U.js";import{n as o,r as s,t as c}from"./ListIndent-CJtgc51E.js";var l,u,d,f,p,m,h,g,_,v,y;function b(){return(b=e((()=>{t(),i(),s(),l=n(),u=e=>Object.entries(e).filter(([e])=>e!==`displayName`&&e!==`__docgenInfo`).map(([,e])=>e),d={parameters:{chromatic:{disableSnapshot:!0}},title:`Components/Navigation/ListIndent`,component:c,tags:[`autodocs`],argTypes:{level:{control:`select`,options:u(o)},render:{control:!1}}},f=({level:e,showLevelLines:t})=>(0,l.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,fontFamily:`var(--font-family)`},children:[(0,l.jsx)(c,{level:e,showLevelLines:t}),(0,l.jsxs)(`span`,{children:[`Level `,e]})]}),p={render:e=>(0,l.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,fontFamily:`var(--font-family)`},children:[(0,l.jsx)(c,{...e}),(0,l.jsx)(`span`,{children:`Row content`})]})},m={render:()=>(0,l.jsx)(`div`,{style:{display:`flex`,flexDirection:`column`},children:u(o).map(e=>(0,l.jsx)(f,{level:e},e))})},h={render:()=>(0,l.jsx)(`div`,{style:{display:`flex`,flexDirection:`column`},children:u(o).map(e=>(0,l.jsx)(f,{level:e,showLevelLines:!0},e))})},g=()=>(0,l.jsx)(`div`,{style:{display:`flex`,gap:`calc(var(--padding-xl) * 2)`},children:[!1,!0].map(e=>(0,l.jsx)(`div`,{style:{display:`flex`,flexDirection:`column`},children:u(o).map(t=>(0,l.jsx)(f,{level:t,showLevelLines:e},t))},String(e)))}),_={parameters:{...a.parameters,chromatic:{disableSnapshot:!1}},name:`AllVariants-Light`,decorators:a.decorators,tags:[`visual`],globals:{theme:r.Light},render:()=>(0,l.jsx)(g,{})},v={parameters:{...a.parameters,chromatic:{disableSnapshot:!1}},name:`AllVariants-Dark`,decorators:a.decorators,tags:[`visual`],globals:{theme:r.Dark},render:()=>(0,l.jsx)(g,{})},y=[`Default`,`Levels`,`WithLevelLines`,`AllVariantsLight`,`AllVariantsDark`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: args => <div style={{
    display: 'flex',
    alignItems: 'center',
    fontFamily: 'var(--font-family)'
  }}>
      <ListIndent {...args} />
      <span>Row content</span>
    </div>
}`,...p.parameters?.docs?.source},description:{story:`The indent of a top-level row. Level 1 takes no space, so the row content starts at the edge.`,...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column'
  }}>
      {getEnumValues(ListIndentLevel).map(level => <Row key={level} level={level} />)}
    </div>
}`,...m.parameters?.docs?.source},description:{story:`Each level adds one 24px column and a 4px gap (28px). Sidebar rows use levels 1 to 3, tree rows
1 to 5.`,...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column'
  }}>
      {getEnumValues(ListIndentLevel).map(level => <Row key={level} level={level} showLevelLines />)}
    </div>
}`,...h.parameters?.docs?.source},description:{story:"Turn on `showLevelLines` to draw a guide under each ancestor's chevron. The lines span the full\nrow height, so stacked rows form continuous guides.",...h.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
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
  render: () => <AllVariantsMatrix />
}`,..._.parameters?.docs?.source},description:{story:"Every level, with and without level lines, in the light theme, for visual regression review. Not documentation: learn from `Levels`. Shown in both text directions: left-to-right, then right-to-left.",..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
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
  render: () => <AllVariantsMatrix />
}`,...v.parameters?.docs?.source},description:{story:"Every level, with and without level lines, in the dark theme, for visual regression review. Not documentation: learn from `Levels`. Shown in both text directions: left-to-right, then right-to-left.",...v.parameters?.docs?.description}}}})))()}b();export{v as AllVariantsDark,_ as AllVariantsLight,p as Default,m as Levels,h as WithLevelLines,y as __namedExportsOrder,d as default};