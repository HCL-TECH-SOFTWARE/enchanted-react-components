import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./react-DlPsW1c0.js";import{a as n,i as r,r as i}from"./iframe-DF1DqmO8.js";import{i as a,n as o,r as s,t as c}from"./star--filled-BYVwL8qy.js";import{i as l,n as u,r as d,t as f}from"./ToggleButton-BaWPkGuM.js";var p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k;function A(){return(A=e((()=>{p=t(),s(),c(),l(),r(),m=n(),h=e=>Object.entries(e).filter(([e])=>e!==`displayName`&&e!==`__docgenInfo`).map(([,e])=>e),g={parameters:{chromatic:{disableSnapshot:!0}},title:`Components/Inputs/ToggleButton`,component:f,tags:[`autodocs`],args:{icon:(0,m.jsx)(a,{}),pressedIcon:(0,m.jsx)(o,{}),"aria-label":`Favorite`},argTypes:{variant:{control:`select`,options:h(d)},size:{control:`select`,options:h(u)},icon:{control:!1},pressedIcon:{control:!1}}},_={},v={render:e=>(0,m.jsx)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`calc(var(--padding-sm) * 2)`},children:h(d).map(t=>(0,m.jsx)(f,{...e,variant:t},t))})},y={args:{icon:void 0,pressedIcon:void 0,children:`Label`,"aria-label":void 0},render:e=>(0,m.jsx)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`calc(var(--padding-sm) * 2)`},children:h(u).map(t=>(0,m.jsx)(f,{...e,size:t,variant:d.Text},t))})},b={args:{children:`Bold`,"aria-label":void 0},render:e=>(0,m.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`calc(var(--padding-sm) * 2)`},children:[(0,m.jsx)(f,{...e,icon:void 0,pressedIcon:void 0}),(0,m.jsx)(f,{...e})]})},x={args:{defaultPressed:!0}},S={render:e=>(0,m.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`calc(var(--padding-sm) * 2)`},children:[(0,m.jsx)(f,{...e,disabled:!0}),(0,m.jsx)(f,{...e,disabled:!0,defaultPressed:!0})]})},C={render:e=>(0,m.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`calc(var(--padding-sm) * 2)`},children:[(0,m.jsx)(f,{...e,disablePadding:!0}),(0,m.jsx)(f,{...e,disablePadding:!0,size:u.Small})]})},w={decorators:[e=>(0,m.jsx)(`div`,{style:{padding:`calc(var(--padding-sm) * 2)`,background:`var(--color-background-primary-inverse)`},children:(0,m.jsx)(e,{})})],args:{inverse:!0}},T=[{name:`rest`,pressed:!1,disabled:!1},{name:`pressed`,pressed:!0,disabled:!1},{name:`disabled`,pressed:!1,disabled:!0},{name:`disabled pressed`,pressed:!0,disabled:!0}],E=({inverse:e})=>{let t=h(u);return(0,m.jsx)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`calc(var(--padding-sm) * 4)`},children:h(d).map(n=>(0,m.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`max-content repeat(${t.length+1}, max-content)`,alignItems:`center`,justifyItems:`start`,gap:`calc(var(--padding-sm) * 2) calc(var(--padding-sm) * 3)`},children:[(0,m.jsx)(`strong`,{children:n}),t.map(e=>(0,m.jsx)(`span`,{children:e},e)),(0,m.jsx)(`span`,{children:`compact`}),T.map(r=>(0,m.jsxs)(p.Fragment,{children:[(0,m.jsx)(`span`,{children:r.name}),t.map(t=>(0,m.jsx)(f,{variant:n,size:t,inverse:e,defaultPressed:r.pressed,disabled:r.disabled,icon:t===u.ExtraSmall?void 0:(0,m.jsx)(a,{}),pressedIcon:t===u.ExtraSmall?void 0:(0,m.jsx)(o,{}),"aria-label":t===u.ExtraSmall?void 0:`Favorite`,children:t===u.ExtraSmall?`Label`:void 0},t)),n===d.Outlined?(0,m.jsx)(f,{variant:n,disablePadding:!0,inverse:e,defaultPressed:r.pressed,disabled:r.disabled,icon:(0,m.jsx)(a,{}),"aria-label":`Favorite`}):(0,m.jsx)(`span`,{})]},r.name))]},n))})},D={parameters:{chromatic:{disableSnapshot:!1}},name:`AllVariants-Light`,tags:[`visual`,`!autodocs`],globals:{theme:i.Light},render:()=>(0,m.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`calc(var(--padding-sm) * 4)`},children:[(0,m.jsx)(E,{inverse:!1}),(0,m.jsx)(`div`,{style:{padding:`calc(var(--padding-sm) * 2)`,background:`var(--color-background-primary-inverse)`},children:(0,m.jsx)(E,{inverse:!0})})]})},O={parameters:{chromatic:{disableSnapshot:!1}},name:`AllVariants-Dark`,tags:[`visual`,`!autodocs`],globals:{theme:i.Dark},render:D.render},k=[`Default`,`Variants`,`Sizes`,`WithLabel`,`Pressed`,`Disabled`,`DisablePadding`,`Inverse`,`AllVariantsLight`,`AllVariantsDark`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{}`,..._.parameters?.docs?.source},description:{story:`An outlined toggle with an icon that fills in while it is pressed. Start here: click it to turn it on and off.`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: args => <div style={{
    display: 'flex',
    alignItems: 'center',
    gap: 'calc(var(--padding-sm) * 2)'
  }}>
      {getEnumValues(ToggleButtonVariant).map(variant => <ToggleButton key={variant} {...args} variant={variant} />)}
    </div>
}`,...v.parameters?.docs?.source},description:{story:"`outlined` draws a border, for toolbars and groups. `text` has none, for favorites, likes and other icon toggles.",...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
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
}`,...y.parameters?.docs?.source},description:{story:"`medium` is 36px, `small` is 24px, and `extraSmall` is 16px with no padding, for a label inside another component.",...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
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
}`,...b.parameters?.docs?.source},description:{story:"A label alone, or beside an icon. Keep the label the same in both states: `aria-pressed` announces on and off.",...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    defaultPressed: true
  }
}`,...x.parameters?.docs?.source},description:{story:"`defaultPressed` starts the button on. Use `pressed` and `onPressedChange` to control it.",...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: args => <div style={{
    display: 'flex',
    alignItems: 'center',
    gap: 'calc(var(--padding-sm) * 2)'
  }}>
      <ToggleButton {...args} disabled />
      <ToggleButton {...args} disabled defaultPressed />
    </div>
}`,...S.parameters?.docs?.source},description:{story:`A disabled toggle ignores clicks and dims, whether or not it is pressed.`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: args => <div style={{
    display: 'flex',
    alignItems: 'center',
    gap: 'calc(var(--padding-sm) * 2)'
  }}>
      <ToggleButton {...args} disablePadding />
      <ToggleButton {...args} disablePadding size={ToggleButtonSize.Small} />
    </div>
}`,...C.parameters?.docs?.source},description:{story:"`disablePadding` is the compact version of the outlined variant: 24px for `medium` and 16px for `small`.",...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  decorators: [Story => <div style={{
    padding: 'calc(var(--padding-sm) * 2)',
    background: 'var(--color-background-primary-inverse)'
  }}>
        <Story />
      </div>],
  args: {
    inverse: true
  }
}`,...w.parameters?.docs?.source},description:{story:"`inverse` is for dark or colored surfaces.",...w.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  parameters: {
    chromatic: {
      disableSnapshot: false
    }
  },
  name: 'AllVariants-Light',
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
}`,...D.parameters?.docs?.source},description:{story:`Every variant, size, state and the compact version, in the light theme, for visual regression review. Not
documentation: learn from the axis stories above. The inverse colors are in the table on a dark surface.
\`extraSmall\` shows a label, since Figma defines it as text only.`,...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  parameters: {
    chromatic: {
      disableSnapshot: false
    }
  },
  name: 'AllVariants-Dark',
  tags: ['visual', '!autodocs'],
  globals: {
    theme: ThemeMode.Dark
  },
  render: AllVariantsLight.render
}`,...O.parameters?.docs?.source},description:{story:`The same table in the dark theme, for visual regression review.`,...O.parameters?.docs?.description}}}})))()}A();export{O as AllVariantsDark,D as AllVariantsLight,_ as Default,C as DisablePadding,S as Disabled,w as Inverse,x as Pressed,y as Sizes,v as Variants,b as WithLabel,k as __namedExportsOrder,g as default};