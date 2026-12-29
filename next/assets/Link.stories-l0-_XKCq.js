import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./react-DlPsW1c0.js";import{c as n,l as r,o as i}from"./iframe-BqfjpJ2i.js";import{n as a,t as o}from"./withBothDirections-jmakN43U.js";import{i as s,n as c,r as l,t as u}from"./Link-B7fyF5-p.js";var d,f,p,m,h,g,_,v,y,b,x,S,C,w,T;function E(){return(E=e((()=>{d=t(),s(),n(),a(),f=r(),p=e=>Object.entries(e).filter(([e])=>e!==`displayName`&&e!==`__docgenInfo`).map(([,e])=>e),m={display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`calc(var(--padding-sm) * 3)`},h={parameters:{chromatic:{disableSnapshot:!0}},title:`Components/Navigation/Link`,component:u,tags:[`autodocs`],args:{href:`#`,children:`Link`},argTypes:{color:{control:`select`,options:p(c)},underline:{control:`select`,options:p(l)},render:{control:!1}},decorators:[e=>(0,f.jsx)(`div`,{style:{fontFamily:`var(--font-family)`},children:(0,f.jsx)(e,{})})]},g={},_={render:e=>(0,f.jsx)(`div`,{style:m,children:p(c).map(t=>(0,f.jsx)(u,{...e,color:t,children:t},t))})},v={render:e=>(0,f.jsx)(`div`,{style:m,children:p(l).map(t=>(0,f.jsx)(u,{...e,underline:t,children:t},t))})},y={args:{external:!0,href:`https://example.com`}},b={args:{disabled:!0}},x={args:{color:c.Neutral},render:e=>(0,f.jsxs)(`p`,{style:{maxInlineSize:`calc(var(--padding-md) * 30)`,margin:0},children:[`Read the `,(0,f.jsx)(u,{...e,children:`installation guide`}),` before you start, or jump to the`,` `,(0,f.jsx)(u,{...e,children:`release notes`}),` to see what changed.`]})},S=()=>(0,f.jsx)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`calc(var(--padding-sm) * 3)`},children:[!1,!0].map(e=>(0,f.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`max-content repeat(4, max-content)`,alignItems:`center`,gap:`calc(var(--padding-sm) * 2) calc(var(--padding-sm) * 4)`,padding:`calc(var(--padding-sm) * 2)`,background:e?`var(--color-background-primary-inverse)`:void 0,color:e?`var(--color-text-primary-inverse-persist)`:void 0},children:[(0,f.jsx)(`span`,{}),(0,f.jsx)(`strong`,{children:`Link`}),(0,f.jsx)(`strong`,{children:`External`}),(0,f.jsx)(`strong`,{children:`Disabled`}),(0,f.jsx)(`strong`,{children:`Underline on hover`}),p(c).map(t=>(0,f.jsxs)(d.Fragment,{children:[(0,f.jsx)(`span`,{children:t}),(0,f.jsx)(u,{href:`#`,color:t,inverse:e,children:`Link`}),(0,f.jsx)(u,{href:`https://example.com`,color:t,inverse:e,external:!0,children:`Link`}),(0,f.jsx)(u,{href:`#`,color:t,inverse:e,disabled:!0,children:`Link`}),(0,f.jsx)(u,{href:`#`,color:t,inverse:e,underline:l.Hover,children:`Link`})]},t))]},String(e)))}),C={parameters:{...o.parameters,chromatic:{disableSnapshot:!1}},name:`AllVariants-Light`,tags:[`visual`],decorators:o.decorators,globals:{theme:i.Light},render:()=>(0,f.jsx)(S,{})},w={parameters:{...o.parameters,chromatic:{disableSnapshot:!1}},name:`AllVariants-Dark`,tags:[`visual`],decorators:o.decorators,globals:{theme:i.Dark},render:()=>(0,f.jsx)(S,{})},T=[`Default`,`Colors`,`Underlines`,`External`,`Disabled`,`InText`,`AllVariantsLight`,`AllVariantsDark`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{}`,...g.parameters?.docs?.source},description:{story:`A brand-colored, underlined link. Start here: every other story changes one thing about it. Hover,
Tab to it, or press it to see the other looks.`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: args => <div style={row}>
      {values(LinkColor).map(color => <Link key={color} {...args} color={color}>
          {color}
        </Link>)}
    </div>
}`,..._.parameters?.docs?.source},description:{story:"`brand` for standalone links. `neutral` and `neutralSecondary` match the text around them at rest\n(body text, lists, metadata) and switch to the brand colors on hover, focus and active, so the link\nis still recognizable. Figma `color`.",..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: args => <div style={row}>
      {values(LinkUnderline).map(underline => <Link key={underline} {...args} underline={underline}>
          {underline}
        </Link>)}
    </div>
}`,...v.parameters?.docs?.source},description:{story:"`always` for any link inside running text, as color alone is not enough (WCAG 1.4.1). `hover` only\nwhere the context makes the link obvious, such as standalone links, navigation lists and table\ncells. Figma `underline`.",...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    external: true,
    href: 'https://example.com'
  }
}`,...y.parameters?.docs?.source},description:{story:'`external` opens the link in a new tab with `rel="noopener noreferrer"`, shows the launch icon, and\nadds visually hidden text that says so for screen readers. Figma `external`.',...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true
  }
}`,...b.parameters?.docs?.source},description:{story:"A link has no native disabled state, so `disabled` renders it without `href` and with\n`aria-disabled`. Prefer plain text where the user cannot follow the link. Figma `disabled`.",...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    color: LinkColor.Neutral
  },
  render: args => <p style={{
    maxInlineSize: 'calc(var(--padding-md) * 30)',
    margin: 0
  }}>
      Read the <Link {...args}>installation guide</Link> before you start, or jump to the{' '}
      <Link {...args}>release notes</Link> to see what changed.
    </p>
}`,...x.parameters?.docs?.source},description:{story:'Inside running text a link inherits the font of the text around it. Use `underline="always"` and,\nwhere the text is not brand colored, `neutral` so the link blends in at rest.',...x.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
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
}`,...C.parameters?.docs?.source},description:{story:`Every color, underline, external and disabled configuration, on the normal and the inverse surface,
in the light theme, for visual regression review. Not documentation: learn from the stories above.
Hover, focus, active and visited are checked by hand.
Shown in both text directions: left-to-right, then right-to-left.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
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
}`,...w.parameters?.docs?.source},description:{story:`Every color, underline, external and disabled configuration, on the normal and the inverse surface,
in the dark theme, for visual regression review. Not documentation: learn from the stories above.
Hover, focus, active and visited are checked by hand.
Shown in both text directions: left-to-right, then right-to-left.`,...w.parameters?.docs?.description}}}})))()}E();export{w as AllVariantsDark,C as AllVariantsLight,_ as Colors,g as Default,b as Disabled,y as External,x as InText,v as Underlines,T as __namedExportsOrder,h as default};