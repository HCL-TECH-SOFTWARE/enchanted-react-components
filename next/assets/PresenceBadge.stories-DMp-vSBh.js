import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{c as t,l as n,o as r}from"./iframe-BqfjpJ2i.js";import{n as i,t as a}from"./withBothDirections-jmakN43U.js";import{i as o,n as s,r as c,t as l}from"./PresenceBadge-CVKdupCw.js";var u,d,f,p,m,h,g,_,v,y,b,x;function S(){return(S=e((()=>{t(),i(),o(),u=n(),d=e=>Object.entries(e).filter(([e])=>e!==`displayName`&&e!==`__docgenInfo`).map(([,e])=>e),f={parameters:{chromatic:{disableSnapshot:!0}},title:`Components/Data display/PresenceBadge`,component:l,tags:[`autodocs`],argTypes:{status:{control:`select`,options:d(c)},background:{control:`select`,options:d(s)}}},p={},m={display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`calc(var(--padding-sm) * 2)`},h={render:e=>(0,u.jsx)(`div`,{style:m,children:d(c).map(t=>(0,u.jsx)(l,{...e,status:t},t))})},g={render:e=>(0,u.jsx)(`div`,{style:m,children:d(s).map(t=>(0,u.jsx)(l,{...e,background:t},t))})},_={render:e=>(0,u.jsx)(`div`,{style:m,children:[`px24`,`px32`,`px72`].map(t=>(0,u.jsx)(l,{...e,style:{"--presence-badge-size":`var(--avatar-badge-${t}-size)`}},t))})},v=e=>(0,u.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`max-content repeat(${d(s).length}, max-content)`,alignItems:`center`,justifyItems:`start`,gap:`calc(var(--padding-sm) * 2) calc(var(--padding-sm) * 3)`},children:[(0,u.jsx)(`span`,{}),d(s).map(e=>(0,u.jsx)(`span`,{children:e},e)),d(c).flatMap(t=>[(0,u.jsx)(`span`,{children:t},t),...d(s).map(n=>(0,u.jsx)(l,{...e,status:t,background:n},`${t}-${n}`))])]}),y={parameters:{...a.parameters,chromatic:{disableSnapshot:!1}},name:`AllVariants-Light`,decorators:a.decorators,tags:[`visual`],globals:{theme:r.Light},render:v},b={parameters:{...a.parameters,chromatic:{disableSnapshot:!1}},name:`AllVariants-Dark`,decorators:a.decorators,tags:[`visual`],globals:{theme:r.Dark},render:v},x=[`Default`,`Statuses`,`Backgrounds`,`Sizes`,`AllVariantsLight`,`AllVariantsDark`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{}`,...p.parameters?.docs?.source},description:{story:`An available status with a ring that matches the canvas background. Start here.`,...p.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: args => <div style={rowStyle}>
      {getEnumValues(PresenceBadgeStatus).map(status => <PresenceBadge key={status} {...args} status={status} />)}
    </div>
}`,...h.parameters?.docs?.source},description:{story:"Each status has its own color and symbol, so color is never the only cue. `inMeeting` has no symbol\nyet (under review in Figma).",...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: args => <div style={rowStyle}>
      {getEnumValues(PresenceBadgeBackground).map(background => <PresenceBadge key={background} {...args} background={background} />)}
    </div>
}`,...g.parameters?.docs?.source},description:{story:"`background` sets the ring color to the surface the avatar sits on. `none` draws no ring.",...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: args => <div style={rowStyle}>
      {['px24', 'px32', 'px72'].map(avatarSize => <PresenceBadge key={avatarSize} {...args} style={{
      '--presence-badge-size': \`var(--avatar-badge-\${avatarSize}-size)\`
    } as object} />)}
    </div>
}`,..._.parameters?.docs?.source},description:{story:"Set `--presence-badge-size` to match the avatar, with the avatar badge size token for its size. There are\nthree badge sizes: `px24` (8px) on a 24px avatar, `px32` (12px) on 32px to 56px, and `px72` (16px) on a\n72px avatar.",..._.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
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
}`,...y.parameters?.docs?.source},description:{story:`Every status and background combination, in the light theme, for visual regression review. Not
documentation: learn from the axis stories above. Statuses are rows, backgrounds are columns.
Shown in both text directions: left-to-right, then right-to-left.`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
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
}`,...b.parameters?.docs?.source},description:{story:`Every status and background combination, in the dark theme, for visual regression review. Not
documentation: learn from the axis stories above. Statuses are rows, backgrounds are columns.
Shown in both text directions: left-to-right, then right-to-left.`,...b.parameters?.docs?.description}}}})))()}S();export{b as AllVariantsDark,y as AllVariantsLight,g as Backgrounds,p as Default,_ as Sizes,h as Statuses,x as __namedExportsOrder,f as default};