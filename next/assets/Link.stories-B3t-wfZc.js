import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./react-DlPsW1c0.js";import{a as n,i as r,r as i}from"./iframe-CcCLA2gH.js";import{i as a,n as o,r as s,t as c}from"./Link-NEx7CF15.js";var l,u,d,f,p,m,h,g,_,v,y,b,x,S,C;function w(){return(w=e((()=>{l=t(),a(),r(),u=n(),d=e=>Object.entries(e).filter(([e])=>e!==`displayName`&&e!==`__docgenInfo`).map(([,e])=>e),f={display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`calc(var(--padding-sm) * 3)`},p={parameters:{chromatic:{disableSnapshot:!0}},title:`Components/Navigation/Link`,component:c,tags:[`autodocs`],args:{href:`#`,children:`Link`},argTypes:{color:{control:`select`,options:d(o)},underline:{control:`select`,options:d(s)},render:{control:!1}},decorators:[e=>(0,u.jsx)(`div`,{style:{fontFamily:`var(--font-family)`},children:(0,u.jsx)(e,{})})]},m={},h={render:e=>(0,u.jsx)(`div`,{style:f,children:d(o).map(t=>(0,u.jsx)(c,{...e,color:t,children:t},t))})},g={render:e=>(0,u.jsx)(`div`,{style:f,children:d(s).map(t=>(0,u.jsx)(c,{...e,underline:t,children:t},t))})},_={args:{external:!0,href:`https://example.com`}},v={args:{disabled:!0}},y={args:{color:o.Neutral},render:e=>(0,u.jsxs)(`p`,{style:{maxInlineSize:`calc(var(--padding-md) * 30)`,margin:0},children:[`Read the `,(0,u.jsx)(c,{...e,children:`installation guide`}),` before you start, or jump to the`,` `,(0,u.jsx)(c,{...e,children:`release notes`}),` to see what changed.`]})},b=()=>(0,u.jsx)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`calc(var(--padding-sm) * 3)`},children:[!1,!0].map(e=>(0,u.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`max-content repeat(4, max-content)`,alignItems:`center`,gap:`calc(var(--padding-sm) * 2) calc(var(--padding-sm) * 4)`,padding:`calc(var(--padding-sm) * 2)`,background:e?`var(--color-background-primary-inverse)`:void 0,color:e?`var(--color-text-primary-inverse-persist)`:void 0},children:[(0,u.jsx)(`span`,{}),(0,u.jsx)(`strong`,{children:`Link`}),(0,u.jsx)(`strong`,{children:`External`}),(0,u.jsx)(`strong`,{children:`Disabled`}),(0,u.jsx)(`strong`,{children:`Underline on hover`}),d(o).map(t=>(0,u.jsxs)(l.Fragment,{children:[(0,u.jsx)(`span`,{children:t}),(0,u.jsx)(c,{href:`#`,color:t,inverse:e,children:`Link`}),(0,u.jsx)(c,{href:`https://example.com`,color:t,inverse:e,external:!0,children:`Link`}),(0,u.jsx)(c,{href:`#`,color:t,inverse:e,disabled:!0,children:`Link`}),(0,u.jsx)(c,{href:`#`,color:t,inverse:e,underline:s.Hover,children:`Link`})]},t))]},String(e)))}),x={parameters:{chromatic:{disableSnapshot:!1}},name:`AllVariants-Light`,tags:[`visual`],globals:{theme:i.Light},render:()=>(0,u.jsx)(b,{})},S={parameters:{chromatic:{disableSnapshot:!1}},name:`AllVariants-Dark`,tags:[`visual`],globals:{theme:i.Dark},render:()=>(0,u.jsx)(b,{})},C=[`Default`,`Colors`,`Underlines`,`External`,`Disabled`,`InText`,`AllVariantsLight`,`AllVariantsDark`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{}`,...m.parameters?.docs?.source},description:{story:`A brand-colored, underlined link. Start here: every other story changes one thing about it. Hover,
Tab to it, or press it to see the other looks.`,...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: args => <div style={row}>
      {values(LinkColor).map(color => <Link key={color} {...args} color={color}>
          {color}
        </Link>)}
    </div>
}`,...h.parameters?.docs?.source},description:{story:"`brand` for standalone links. `neutral` and `neutralSecondary` match the text around them at rest\n(body text, lists, metadata) and switch to the brand colors on hover, focus and active, so the link\nis still recognizable. Figma `color`.",...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: args => <div style={row}>
      {values(LinkUnderline).map(underline => <Link key={underline} {...args} underline={underline}>
          {underline}
        </Link>)}
    </div>
}`,...g.parameters?.docs?.source},description:{story:"`always` for any link inside running text, as color alone is not enough (WCAG 1.4.1). `hover` only\nwhere the context makes the link obvious, such as standalone links, navigation lists and table\ncells. Figma `underline`.",...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    external: true,
    href: 'https://example.com'
  }
}`,..._.parameters?.docs?.source},description:{story:'`external` opens the link in a new tab with `rel="noopener noreferrer"`, shows the launch icon, and\nadds visually hidden text that says so for screen readers. Figma `external`.',..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true
  }
}`,...v.parameters?.docs?.source},description:{story:"A link has no native disabled state, so `disabled` renders it without `href` and with\n`aria-disabled`. Prefer plain text where the user cannot follow the link. Figma `disabled`.",...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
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
}`,...y.parameters?.docs?.source},description:{story:'Inside running text a link inherits the font of the text around it. Use `underline="always"` and,\nwhere the text is not brand colored, `neutral` so the link blends in at rest.',...y.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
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
}`,...x.parameters?.docs?.source},description:{story:`Every color, underline, external and disabled configuration, on the normal and the inverse surface,
in the light theme, for visual regression review. Not documentation: learn from the stories above.
Hover, focus, active and visited are checked by hand.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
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
}`,...S.parameters?.docs?.source},description:{story:`Every color, underline, external and disabled configuration, on the normal and the inverse surface,
in the dark theme, for visual regression review. Not documentation: learn from the stories above.
Hover, focus, active and visited are checked by hand.`,...S.parameters?.docs?.description}}}})))()}w();export{S as AllVariantsDark,x as AllVariantsLight,h as Colors,m as Default,v as Disabled,_ as External,y as InText,g as Underlines,C as __namedExportsOrder,p as default};