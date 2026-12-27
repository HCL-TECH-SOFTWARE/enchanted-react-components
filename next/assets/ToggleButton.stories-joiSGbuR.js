import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./react-DlPsW1c0.js";import{c as n,l as r,o as i}from"./iframe-DL16QmS5.js";import{n as a,t as o}from"./withBothDirections-CcFACDvk.js";import{i as s,n as c,r as l,t as u}from"./star--filled-C8DYXv_D.js";import{i as d,n as f,r as p,t as m}from"./ToggleButton-CqckoDdz.js";var h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j;function M(){return(M=e((()=>{h=t(),l(),u(),d(),n(),a(),g=r(),_=e=>Object.entries(e).filter(([e])=>e!==`displayName`&&e!==`__docgenInfo`).map(([,e])=>e),v={parameters:{chromatic:{disableSnapshot:!0}},title:`Components/Inputs/ToggleButton`,component:m,tags:[`autodocs`],args:{icon:(0,g.jsx)(s,{}),pressedIcon:(0,g.jsx)(c,{}),"aria-label":`Favorite`},argTypes:{variant:{control:`select`,options:_(p)},size:{control:`select`,options:_(f)},icon:{control:!1},pressedIcon:{control:!1}}},y={},b={render:e=>(0,g.jsx)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`calc(var(--padding-sm) * 2)`},children:_(p).map(t=>(0,g.jsx)(m,{...e,variant:t},t))})},x={args:{icon:void 0,pressedIcon:void 0,children:`Label`,"aria-label":void 0},render:e=>(0,g.jsx)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`calc(var(--padding-sm) * 2)`},children:_(f).map(t=>(0,g.jsx)(m,{...e,size:t,variant:p.Text},t))})},S={args:{children:`Bold`,"aria-label":void 0},render:e=>(0,g.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`calc(var(--padding-sm) * 2)`},children:[(0,g.jsx)(m,{...e,icon:void 0,pressedIcon:void 0}),(0,g.jsx)(m,{...e})]})},C={args:{defaultPressed:!0}},w={render:e=>(0,g.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`calc(var(--padding-sm) * 2)`},children:[(0,g.jsx)(m,{...e,disabled:!0}),(0,g.jsx)(m,{...e,disabled:!0,defaultPressed:!0})]})},T={render:e=>(0,g.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`calc(var(--padding-sm) * 2)`},children:[(0,g.jsx)(m,{...e,disablePadding:!0}),(0,g.jsx)(m,{...e,disablePadding:!0,size:f.Small})]})},E={decorators:[e=>(0,g.jsx)(`div`,{style:{padding:`calc(var(--padding-sm) * 2)`,background:`var(--color-background-primary-inverse)`},children:(0,g.jsx)(e,{})})],args:{inverse:!0}},D=[{name:`rest`,pressed:!1,disabled:!1},{name:`pressed`,pressed:!0,disabled:!1},{name:`disabled`,pressed:!1,disabled:!0},{name:`disabled pressed`,pressed:!0,disabled:!0}],O=({inverse:e})=>{let t=_(f);return(0,g.jsx)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`calc(var(--padding-sm) * 4)`},children:_(p).map(n=>(0,g.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`max-content repeat(${t.length+1}, max-content)`,alignItems:`center`,justifyItems:`start`,gap:`calc(var(--padding-sm) * 2) calc(var(--padding-sm) * 3)`},children:[(0,g.jsx)(`strong`,{children:n}),t.map(e=>(0,g.jsx)(`span`,{children:e},e)),(0,g.jsx)(`span`,{children:`compact`}),D.map(r=>(0,g.jsxs)(h.Fragment,{children:[(0,g.jsx)(`span`,{children:r.name}),t.map(t=>(0,g.jsx)(m,{variant:n,size:t,inverse:e,defaultPressed:r.pressed,disabled:r.disabled,icon:t===f.ExtraSmall?void 0:(0,g.jsx)(s,{}),pressedIcon:t===f.ExtraSmall?void 0:(0,g.jsx)(c,{}),"aria-label":t===f.ExtraSmall?void 0:`Favorite`,children:t===f.ExtraSmall?`Label`:void 0},t)),n===p.Outlined?(0,g.jsx)(m,{variant:n,disablePadding:!0,inverse:e,defaultPressed:r.pressed,disabled:r.disabled,icon:(0,g.jsx)(s,{}),"aria-label":`Favorite`}):(0,g.jsx)(`span`,{})]},r.name))]},n))})},k={parameters:{...o.parameters,chromatic:{disableSnapshot:!1}},name:`AllVariants-Light`,decorators:o.decorators,tags:[`visual`,`!autodocs`],globals:{theme:i.Light},render:()=>(0,g.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`calc(var(--padding-sm) * 4)`},children:[(0,g.jsx)(O,{inverse:!1}),(0,g.jsx)(`div`,{style:{padding:`calc(var(--padding-sm) * 2)`,background:`var(--color-background-primary-inverse)`},children:(0,g.jsx)(O,{inverse:!0})})]})},A={parameters:{...o.parameters,chromatic:{disableSnapshot:!1}},name:`AllVariants-Dark`,decorators:o.decorators,tags:[`visual`,`!autodocs`],globals:{theme:i.Dark},render:k.render},j=[`Default`,`Variants`,`Sizes`,`WithLabel`,`Pressed`,`Disabled`,`DisablePadding`,`Inverse`,`AllVariantsLight`,`AllVariantsDark`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{}`,...y.parameters?.docs?.source},description:{story:`An outlined toggle with an icon that fills in while it is pressed. Start here: click it to turn it on and off.`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: args => <div style={{
    display: 'flex',
    alignItems: 'center',
    gap: 'calc(var(--padding-sm) * 2)'
  }}>
      {getEnumValues(ToggleButtonVariant).map(variant => <ToggleButton key={variant} {...args} variant={variant} />)}
    </div>
}`,...b.parameters?.docs?.source},description:{story:"`outlined` draws a border, for toolbars and groups. `text` has none, for favorites, likes and other icon toggles.",...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    icon: undefined,
    pressedIcon: undefined,
    children: 'Label',
    'aria-label': undefined
  },
  render: args => <div style={{
    display: 'flex',
    alignItems: 'center',
    gap: 'calc(var(--padding-sm) * 2)'
  }}>
      {getEnumValues(ToggleButtonSize).map(size => <ToggleButton key={size} {...args} size={size} variant={ToggleButtonVariant.Text} />)}
    </div>
}`,...x.parameters?.docs?.source},description:{story:"`medium` is 36px, `small` is 24px, and `extraSmall` is 16px with no padding, for a label inside another component.",...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    children: 'Bold',
    'aria-label': undefined
  },
  render: args => <div style={{
    display: 'flex',
    alignItems: 'center',
    gap: 'calc(var(--padding-sm) * 2)'
  }}>
      <ToggleButton {...args} icon={undefined} pressedIcon={undefined} />
      <ToggleButton {...args} />
    </div>
}`,...S.parameters?.docs?.source},description:{story:"A label alone, or beside an icon. Keep the label the same in both states: `aria-pressed` announces on and off.",...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    defaultPressed: true
  }
}`,...C.parameters?.docs?.source},description:{story:"`defaultPressed` starts the button on. Use `pressed` and `onPressedChange` to control it.",...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: args => <div style={{
    display: 'flex',
    alignItems: 'center',
    gap: 'calc(var(--padding-sm) * 2)'
  }}>
      <ToggleButton {...args} disabled />
      <ToggleButton {...args} disabled defaultPressed />
    </div>
}`,...w.parameters?.docs?.source},description:{story:`A disabled toggle ignores clicks and dims, whether or not it is pressed.`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: args => <div style={{
    display: 'flex',
    alignItems: 'center',
    gap: 'calc(var(--padding-sm) * 2)'
  }}>
      <ToggleButton {...args} disablePadding />
      <ToggleButton {...args} disablePadding size={ToggleButtonSize.Small} />
    </div>
}`,...T.parameters?.docs?.source},description:{story:"`disablePadding` is the compact version of the outlined variant: 24px for `medium` and 16px for `small`.",...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  decorators: [Story => <div style={{
    padding: 'calc(var(--padding-sm) * 2)',
    background: 'var(--color-background-primary-inverse)'
  }}>
        <Story />
      </div>],
  args: {
    inverse: true
  }
}`,...E.parameters?.docs?.source},description:{story:"`inverse` is for dark or colored surfaces.",...E.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  parameters: {
    ...bothDirections.parameters,
    chromatic: {
      disableSnapshot: false
    }
  },
  name: 'AllVariants-Light',
  decorators: bothDirections.decorators,
  tags: ['visual', '!autodocs'],
  globals: {
    theme: ThemeMode.Light
  },
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: 'calc(var(--padding-sm) * 4)'
  }}>
      <AllVariantsTable inverse={false} />
      <div style={{
      padding: 'calc(var(--padding-sm) * 2)',
      background: 'var(--color-background-primary-inverse)'
    }}>
        <AllVariantsTable inverse />
      </div>
    </div>
}`,...k.parameters?.docs?.source},description:{story:`Every variant, size, state and the compact version, in the light theme, for visual regression review. Not
documentation: learn from the axis stories above. The inverse colors are in the table on a dark surface.
\`extraSmall\` shows a label, since Figma defines it as text only.
Shown in both text directions: left-to-right, then right-to-left.`,...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  parameters: {
    ...bothDirections.parameters,
    chromatic: {
      disableSnapshot: false
    }
  },
  name: 'AllVariants-Dark',
  decorators: bothDirections.decorators,
  tags: ['visual', '!autodocs'],
  globals: {
    theme: ThemeMode.Dark
  },
  render: AllVariantsLight.render
}`,...A.parameters?.docs?.source},description:{story:`The same table in the dark theme, for visual regression review. Shown in both text directions: left-to-right, then right-to-left.`,...A.parameters?.docs?.description}}}})))()}M();export{A as AllVariantsDark,k as AllVariantsLight,y as Default,T as DisablePadding,w as Disabled,E as Inverse,C as Pressed,x as Sizes,b as Variants,S as WithLabel,j as __namedExportsOrder,v as default};