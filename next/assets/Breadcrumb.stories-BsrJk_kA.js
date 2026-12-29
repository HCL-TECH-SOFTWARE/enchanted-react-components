import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./react-DlPsW1c0.js";import{c as n,l as r,o as i}from"./iframe-BqfjpJ2i.js";import{n as a,t as o}from"./withBothDirections-jmakN43U.js";import{n as s,t as c}from"./home-CLY6pCC8.js";import{n as l,t as u}from"./Breadcrumb-I6d0D3ZI.js";var d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E;function D(){return(D=e((()=>{d=t(),s(),l(),n(),a(),f=r(),p=(e,{tags:t})=>t.includes(`visual`)?(0,f.jsx)(e,{}):(0,f.jsx)(`ol`,{style:{display:`flex`,margin:0,padding:0,listStyle:`none`,fontFamily:`var(--font-family)`},children:(0,f.jsx)(e,{})}),m={parameters:{chromatic:{disableSnapshot:!0}},title:`Components/Navigation/Breadcrumb`,component:u,tags:[`autodocs`],decorators:[p],args:{href:`#`,children:`Breadcrumb`},argTypes:{startIcon:{control:!1},separator:{control:!1},render:{control:!1},linkProps:{control:!1}}},h={},g={args:{current:!0}},_={args:{showStartIcon:!0,startIcon:(0,f.jsx)(c,{"aria-hidden":!0}),children:`Home`}},v={args:{showSeparator:!1}},y={args:{separator:(0,f.jsx)(`span`,{children:`/`})}},b={args:{children:`A very long label that does not fit in the width an entry can take in a trail`}},x={parameters:{chromatic:{disableSnapshot:!0}},args:{showTooltip:!0,children:`A very long label that does not fit in the width an entry can take in a trail`}},S=[{name:`Link`,props:{}},{name:`Current`,props:{current:!0}},{name:`Start icon`,props:{showStartIcon:!0,startIcon:(0,f.jsx)(c,{"aria-hidden":!0})}},{name:`Start icon, current`,props:{current:!0,showStartIcon:!0,startIcon:(0,f.jsx)(c,{"aria-hidden":!0})}},{name:`Without separator`,props:{showSeparator:!1}},{name:`Custom separator`,props:{separator:(0,f.jsx)(`span`,{children:`/`})}},{name:`Long label`,props:{},label:`A very long label that does not fit in the width an entry can take in a trail`}],C=()=>(0,f.jsx)(`div`,{style:{display:`grid`,gridTemplateColumns:`max-content max-content`,alignItems:`center`,gap:`calc(var(--padding-sm) * 2) calc(var(--padding-sm) * 4)`,fontFamily:`var(--font-family)`},children:S.map(({name:e,props:t,label:n})=>(0,f.jsxs)(d.Fragment,{children:[(0,f.jsx)(`span`,{children:e}),(0,f.jsx)(`ol`,{style:{display:`flex`,margin:0,padding:0,listStyle:`none`},children:(0,f.jsx)(u,{href:`#`,...t,children:n??`Breadcrumb`})})]},e))}),w={parameters:{...o.parameters,chromatic:{disableSnapshot:!1}},name:`AllVariants-Light`,tags:[`visual`],decorators:o.decorators,globals:{theme:i.Light},render:()=>(0,f.jsx)(C,{})},T={parameters:{...o.parameters,chromatic:{disableSnapshot:!1}},name:`AllVariants-Dark`,tags:[`visual`],decorators:o.decorators,globals:{theme:i.Dark},render:()=>(0,f.jsx)(C,{})},E=[`Default`,`Current`,`WithStartIcon`,`WithoutSeparator`,`WithCustomSeparator`,`LongLabel`,`WithTooltip`,`AllVariantsLight`,`AllVariantsDark`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{}`,...h.parameters?.docs?.source},description:{story:`A link to a higher level, followed by a separator. Start here: every other story changes one thing
about it. Hover, Tab to it, or press it to see the other looks. Put entries in a {@link Breadcrumbs}.`,...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    current: true
  }
}`,...g.parameters?.docs?.source},description:{story:'`current` marks the page the user is on: plain text with `aria-current="page"`, not a link, and\nwithout a separator. Put it on the last entry of a trail. Figma `current`.',...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    showStartIcon: true,
    startIcon: <HomeIcon aria-hidden />,
    children: 'Home'
  }
}`,..._.parameters?.docs?.source},description:{story:"`showStartIcon` with `startIcon` puts an icon before the label, such as a home icon for the top level. Figma `showStartIcon`.",..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    showSeparator: false
  }
}`,...v.parameters?.docs?.source},description:{story:"`showSeparator` set to `false` removes the separator, for example to draw your own. Figma `showSeparator`.",...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    separator: <span>/</span>
  }
}`,...y.parameters?.docs?.source},description:{story:"`separator` swaps the chevron. Use a slash only for technical paths such as a file location. Figma `separator`.",...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    children: 'A very long label that does not fit in the width an entry can take in a trail'
  }
}`,...b.parameters?.docs?.source},description:{story:`A label longer than 240px is cut with an ellipsis, so the entry keeps its height.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  parameters: {
    chromatic: {
      disableSnapshot: true
    }
  },
  args: {
    showTooltip: true,
    children: 'A very long label that does not fit in the width an entry can take in a trail'
  }
}`,...x.parameters?.docs?.source},description:{story:"`showTooltip` shows the full label in a tooltip, so a label that is cut stays readable. Hover or\nfocus the entry to see it. It needs hover, so Chromatic does not snapshot it.",...x.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  parameters: {
    ...bothDirections.parameters,
    chromatic: {
      disableSnapshot: false
    }
  },
  name: 'AllVariants-Light',
  tags: ['visual'],
  decorators: bothDirections.decorators,
  globals: {
    theme: ThemeMode.Light
  },
  render: () => <AllVariantsGrid />
}`,...w.parameters?.docs?.source},description:{story:`Every entry configuration in the light theme, for visual regression review. Not documentation: learn
from the stories above. Hover, focus and active are checked by hand.
Shown in both text directions: left-to-right, then right-to-left.`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  parameters: {
    ...bothDirections.parameters,
    chromatic: {
      disableSnapshot: false
    }
  },
  name: 'AllVariants-Dark',
  tags: ['visual'],
  decorators: bothDirections.decorators,
  globals: {
    theme: ThemeMode.Dark
  },
  render: () => <AllVariantsGrid />
}`,...T.parameters?.docs?.source},description:{story:`Every entry configuration in the dark theme, for visual regression review. Not documentation: learn
from the stories above. Hover, focus and active are checked by hand.
Shown in both text directions: left-to-right, then right-to-left.`,...T.parameters?.docs?.description}}}})))()}D();export{T as AllVariantsDark,w as AllVariantsLight,g as Current,h as Default,b as LongLabel,y as WithCustomSeparator,_ as WithStartIcon,x as WithTooltip,v as WithoutSeparator,E as __namedExportsOrder,m as default};