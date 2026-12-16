import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./react-DlPsW1c0.js";import{a as n,i as r,r as i}from"./iframe-CcCLA2gH.js";import{n as a,t as o}from"./home-6tFazea-.js";import{n as s,t as c}from"./Breadcrumb-B3t7KoHs.js";var l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w;function T(){return(T=e((()=>{l=t(),a(),s(),r(),u=n(),d=(e,{tags:t})=>t.includes(`visual`)?(0,u.jsx)(e,{}):(0,u.jsx)(`ol`,{style:{display:`flex`,margin:0,padding:0,listStyle:`none`,fontFamily:`var(--font-family)`},children:(0,u.jsx)(e,{})}),f={parameters:{chromatic:{disableSnapshot:!0}},title:`Components/Navigation/Breadcrumb`,component:c,tags:[`autodocs`],decorators:[d],args:{href:`#`,children:`Breadcrumb`},argTypes:{startIcon:{control:!1},separator:{control:!1},render:{control:!1},linkProps:{control:!1}}},p={},m={args:{current:!0}},h={args:{showStartIcon:!0,startIcon:(0,u.jsx)(o,{"aria-hidden":!0}),children:`Home`}},g={args:{showSeparator:!1}},_={args:{separator:(0,u.jsx)(`span`,{children:`/`})}},v={args:{children:`A very long label that does not fit in the width an entry can take in a trail`}},y={parameters:{chromatic:{disableSnapshot:!0}},args:{showTooltip:!0,children:`A very long label that does not fit in the width an entry can take in a trail`}},b=[{name:`Link`,props:{}},{name:`Current`,props:{current:!0}},{name:`Start icon`,props:{showStartIcon:!0,startIcon:(0,u.jsx)(o,{"aria-hidden":!0})}},{name:`Start icon, current`,props:{current:!0,showStartIcon:!0,startIcon:(0,u.jsx)(o,{"aria-hidden":!0})}},{name:`Without separator`,props:{showSeparator:!1}},{name:`Custom separator`,props:{separator:(0,u.jsx)(`span`,{children:`/`})}},{name:`Long label`,props:{},label:`A very long label that does not fit in the width an entry can take in a trail`}],x=()=>(0,u.jsx)(`div`,{style:{display:`grid`,gridTemplateColumns:`max-content max-content`,alignItems:`center`,gap:`calc(var(--padding-sm) * 2) calc(var(--padding-sm) * 4)`,fontFamily:`var(--font-family)`},children:b.map(({name:e,props:t,label:n})=>(0,u.jsxs)(l.Fragment,{children:[(0,u.jsx)(`span`,{children:e}),(0,u.jsx)(`ol`,{style:{display:`flex`,margin:0,padding:0,listStyle:`none`},children:(0,u.jsx)(c,{href:`#`,...t,children:n??`Breadcrumb`})})]},e))}),S={parameters:{chromatic:{disableSnapshot:!1}},name:`AllVariants-Light`,tags:[`visual`],globals:{theme:i.Light},render:()=>(0,u.jsx)(x,{})},C={parameters:{chromatic:{disableSnapshot:!1}},name:`AllVariants-Dark`,tags:[`visual`],globals:{theme:i.Dark},render:()=>(0,u.jsx)(x,{})},w=[`Default`,`Current`,`WithStartIcon`,`WithoutSeparator`,`WithCustomSeparator`,`LongLabel`,`WithTooltip`,`AllVariantsLight`,`AllVariantsDark`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{}`,...p.parameters?.docs?.source},description:{story:`A link to a higher level, followed by a separator. Start here: every other story changes one thing
about it. Hover, Tab to it, or press it to see the other looks. Put entries in a {@link Breadcrumbs}.`,...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    current: true
  }
}`,...m.parameters?.docs?.source},description:{story:'`current` marks the page the user is on: plain text with `aria-current="page"`, not a link, and\nwithout a separator. Put it on the last entry of a trail. Figma `current`.',...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    showStartIcon: true,
    startIcon: <HomeIcon aria-hidden />,
    children: 'Home'
  }
}`,...h.parameters?.docs?.source},description:{story:"`showStartIcon` with `startIcon` puts an icon before the label, such as a home icon for the top level. Figma `showStartIcon`.",...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    showSeparator: false
  }
}`,...g.parameters?.docs?.source},description:{story:"`showSeparator` set to `false` removes the separator, for example to draw your own. Figma `showSeparator`.",...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    separator: <span>/</span>
  }
}`,..._.parameters?.docs?.source},description:{story:"`separator` swaps the chevron. Use a slash only for technical paths such as a file location. Figma `separator`.",..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    children: 'A very long label that does not fit in the width an entry can take in a trail'
  }
}`,...v.parameters?.docs?.source},description:{story:`A label longer than 240px is cut with an ellipsis, so the entry keeps its height.`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  parameters: {
    chromatic: {
      disableSnapshot: true
    }
  },
  args: {
    showTooltip: true,
    children: 'A very long label that does not fit in the width an entry can take in a trail'
  }
}`,...y.parameters?.docs?.source},description:{story:"`showTooltip` shows the full label in a tooltip, so a label that is cut stays readable. Hover or\nfocus the entry to see it. It needs hover, so Chromatic does not snapshot it.",...y.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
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
  render: () => <AllVariantsGrid />
}`,...S.parameters?.docs?.source},description:{story:`Every entry configuration in the light theme, for visual regression review. Not documentation: learn
from the stories above. Hover, focus and active are checked by hand.`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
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
  render: () => <AllVariantsGrid />
}`,...C.parameters?.docs?.source},description:{story:`Every entry configuration in the dark theme, for visual regression review. Not documentation: learn
from the stories above. Hover, focus and active are checked by hand.`,...C.parameters?.docs?.description}}}})))()}T();export{C as AllVariantsDark,S as AllVariantsLight,m as Current,p as Default,v as LongLabel,_ as WithCustomSeparator,h as WithStartIcon,y as WithTooltip,g as WithoutSeparator,w as __namedExportsOrder,f as default};