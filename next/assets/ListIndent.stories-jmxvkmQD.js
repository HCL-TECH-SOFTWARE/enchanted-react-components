import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{a as t,i as n,r}from"./iframe-CcCLA2gH.js";import{n as i,r as a,t as o}from"./ListIndent-CL3SieRS.js";var s,c,l,u,d,f,p,m,h,g,_;function v(){return(v=e((()=>{n(),a(),s=t(),c=e=>Object.entries(e).filter(([e])=>e!==`displayName`&&e!==`__docgenInfo`).map(([,e])=>e),l={parameters:{chromatic:{disableSnapshot:!0}},title:`Components/Navigation/ListIndent`,component:o,tags:[`autodocs`],argTypes:{level:{control:`select`,options:c(i)},render:{control:!1}}},u=({level:e,showLevelLines:t})=>(0,s.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,fontFamily:`var(--font-family)`},children:[(0,s.jsx)(o,{level:e,showLevelLines:t}),(0,s.jsxs)(`span`,{children:[`Level `,e]})]}),d={render:e=>(0,s.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,fontFamily:`var(--font-family)`},children:[(0,s.jsx)(o,{...e}),(0,s.jsx)(`span`,{children:`Row content`})]})},f={render:()=>(0,s.jsx)(`div`,{style:{display:`flex`,flexDirection:`column`},children:c(i).map(e=>(0,s.jsx)(u,{level:e},e))})},p={render:()=>(0,s.jsx)(`div`,{style:{display:`flex`,flexDirection:`column`},children:c(i).map(e=>(0,s.jsx)(u,{level:e,showLevelLines:!0},e))})},m=()=>(0,s.jsx)(`div`,{style:{display:`flex`,gap:`calc(var(--padding-xl) * 2)`},children:[!1,!0].map(e=>(0,s.jsx)(`div`,{style:{display:`flex`,flexDirection:`column`},children:c(i).map(t=>(0,s.jsx)(u,{level:t,showLevelLines:e},t))},String(e)))}),h={parameters:{chromatic:{disableSnapshot:!1}},name:`AllVariants-Light`,tags:[`visual`],globals:{theme:r.Light},render:()=>(0,s.jsx)(m,{})},g={parameters:{chromatic:{disableSnapshot:!1}},name:`AllVariants-Dark`,tags:[`visual`],globals:{theme:r.Dark},render:()=>(0,s.jsx)(m,{})},_=[`Default`,`Levels`,`WithLevelLines`,`AllVariantsLight`,`AllVariantsDark`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: args => <div style={{
    display: 'flex',
    alignItems: 'center',
    fontFamily: 'var(--font-family)'
  }}>
      <ListIndent {...args} />
      <span>Row content</span>
    </div>
}`,...d.parameters?.docs?.source},description:{story:`The indent of a top-level row. Level 1 takes no space, so the row content starts at the edge.`,...d.parameters?.docs?.description}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column'
  }}>
      {getEnumValues(ListIndentLevel).map(level => <Row key={level} level={level} />)}
    </div>
}`,...f.parameters?.docs?.source},description:{story:`Each level adds one 24px column and a 4px gap (28px). Sidebar rows use levels 1 to 3, tree rows
1 to 5.`,...f.parameters?.docs?.description}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column'
  }}>
      {getEnumValues(ListIndentLevel).map(level => <Row key={level} level={level} showLevelLines />)}
    </div>
}`,...p.parameters?.docs?.source},description:{story:"Turn on `showLevelLines` to draw a guide under each ancestor's chevron. The lines span the full\nrow height, so stacked rows form continuous guides.",...p.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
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
  render: () => <AllVariantsMatrix />
}`,...h.parameters?.docs?.source},description:{story:"Every level, with and without level lines, in the light theme, for visual regression review. Not documentation: learn from `Levels`.",...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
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
  render: () => <AllVariantsMatrix />
}`,...g.parameters?.docs?.source},description:{story:"Every level, with and without level lines, in the dark theme, for visual regression review. Not documentation: learn from `Levels`.",...g.parameters?.docs?.description}}}})))()}v();export{g as AllVariantsDark,h as AllVariantsLight,d as Default,f as Levels,p as WithLevelLines,_ as __namedExportsOrder,l as default};