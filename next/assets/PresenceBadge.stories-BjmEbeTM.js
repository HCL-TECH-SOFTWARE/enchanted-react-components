import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{a as t,i as n,r}from"./iframe-CcCLA2gH.js";import{i,n as a,r as o,t as s}from"./PresenceBadge-DJwhT8wA.js";var c,l,u,d,f,p,m,h,g,_,v,y;function b(){return(b=e((()=>{n(),i(),c=t(),l=e=>Object.entries(e).filter(([e])=>e!==`displayName`&&e!==`__docgenInfo`).map(([,e])=>e),u={parameters:{chromatic:{disableSnapshot:!0}},title:`Components/Data Display/PresenceBadge`,component:s,tags:[`autodocs`],argTypes:{status:{control:`select`,options:l(o)},background:{control:`select`,options:l(a)}}},d={},f={display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`calc(var(--padding-sm) * 2)`},p={render:e=>(0,c.jsx)(`div`,{style:f,children:l(o).map(t=>(0,c.jsx)(s,{...e,status:t},t))})},m={render:e=>(0,c.jsx)(`div`,{style:f,children:l(a).map(t=>(0,c.jsx)(s,{...e,background:t},t))})},h={render:e=>(0,c.jsx)(`div`,{style:f,children:[`px24`,`px32`,`px72`].map(t=>(0,c.jsx)(s,{...e,style:{"--presence-badge-size":`var(--avatar-badge-${t}-size)`}},t))})},g=e=>(0,c.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`max-content repeat(${l(a).length}, max-content)`,alignItems:`center`,justifyItems:`start`,gap:`calc(var(--padding-sm) * 2) calc(var(--padding-sm) * 3)`},children:[(0,c.jsx)(`span`,{}),l(a).map(e=>(0,c.jsx)(`span`,{children:e},e)),l(o).flatMap(t=>[(0,c.jsx)(`span`,{children:t},t),...l(a).map(n=>(0,c.jsx)(s,{...e,status:t,background:n},`${t}-${n}`))])]}),_={parameters:{chromatic:{disableSnapshot:!1}},name:`AllVariants-Light`,tags:[`visual`],globals:{theme:r.Light},render:g},v={parameters:{chromatic:{disableSnapshot:!1}},name:`AllVariants-Dark`,tags:[`visual`],globals:{theme:r.Dark},render:g},y=[`Default`,`Statuses`,`Backgrounds`,`Sizes`,`AllVariantsLight`,`AllVariantsDark`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{}`,...d.parameters?.docs?.source},description:{story:`An available status with a ring that matches the canvas background. Start here.`,...d.parameters?.docs?.description}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: args => <div style={rowStyle}>
      {getEnumValues(PresenceBadgeStatus).map(status => <PresenceBadge key={status} {...args} status={status} />)}
    </div>
}`,...p.parameters?.docs?.source},description:{story:"Each status has its own color and symbol, so color is never the only cue. `inMeeting` has no symbol\nyet (under review in Figma).",...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: args => <div style={rowStyle}>
      {getEnumValues(PresenceBadgeBackground).map(background => <PresenceBadge key={background} {...args} background={background} />)}
    </div>
}`,...m.parameters?.docs?.source},description:{story:"`background` sets the ring color to the surface the avatar sits on. `none` draws no ring.",...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: args => <div style={rowStyle}>
      {['px24', 'px32', 'px72'].map(avatarSize => <PresenceBadge key={avatarSize} {...args} style={{
      '--presence-badge-size': \`var(--avatar-badge-\${avatarSize}-size)\`
    } as object} />)}
    </div>
}`,...h.parameters?.docs?.source},description:{story:"Set `--presence-badge-size` to match the avatar, with the avatar badge size token for its size. There are\nthree badge sizes: `px24` (8px) on a 24px avatar, `px32` (12px) on 32px to 56px, and `px72` (16px) on a\n72px avatar.",...h.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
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
}`,..._.parameters?.docs?.source},description:{story:`Every status and background combination, in the light theme, for visual regression review. Not
documentation: learn from the axis stories above. Statuses are rows, backgrounds are columns.`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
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
}`,...v.parameters?.docs?.source},description:{story:`Every status and background combination, in the dark theme, for visual regression review. Not
documentation: learn from the axis stories above. Statuses are rows, backgrounds are columns.`,...v.parameters?.docs?.description}}}})))()}b();export{v as AllVariantsDark,_ as AllVariantsLight,m as Backgrounds,d as Default,h as Sizes,p as Statuses,y as __namedExportsOrder,u as default};