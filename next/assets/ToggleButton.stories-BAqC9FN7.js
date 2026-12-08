import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./react-DlPsW1c0.js";import{i as n,n as r,r as i}from"./iframe-CifS0uDu.js";import{n as a,t as o}from"./utils-BJiwLGs4.js";import{i as s,n as c,r as l,t as u}from"./ToggleButton-DuCznYt0.js";var d,f;function p(){return(p=e((()=>{a(),d=[{elem:`path`,attrs:{d:`M16,6.52l2.76,5.58.46,1,1,.15,6.16.89L22,18.44l-.75.73.18,1,1.05,6.13-5.51-2.89L16,23l-.93.49L9.56,26.34l1-6.13.18-1L10,18.44,5.58,14.09l6.16-.89,1-.15.46-1L16,6.52M16,2l-4.55,9.22L1.28,12.69l7.36,7.18L6.9,30,16,25.22,25.1,30,23.36,19.87l7.36-7.17L20.55,11.22Z`}}],f=o(`star`,`0 0 32 32`,d)})))()}var m,h;function g(){return(g=e((()=>{a(),m=[{elem:`path`,attrs:{d:`M16,2l-4.55,9.22L1.28,12.69l7.36,7.18L6.9,30,16,25.22,25.1,30,23.36,19.87l7.36-7.17L20.55,11.22Z`}}],h=o(`star--filled`,`0 0 32 32`,m)})))()}var _,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N;function P(){return(P=e((()=>{_=t(),p(),g(),s(),i(),v=n(),y=e=>Object.entries(e).filter(([e])=>e!==`displayName`&&e!==`__docgenInfo`).map(([,e])=>e),b={title:`Components/Inputs/ToggleButton`,component:u,tags:[`autodocs`],args:{icon:(0,v.jsx)(f,{}),pressedIcon:(0,v.jsx)(h,{}),"aria-label":`Favorite`},argTypes:{variant:{control:`select`,options:y(l)},size:{control:`select`,options:y(c)},icon:{control:!1},pressedIcon:{control:!1}}},x={},S={render:e=>(0,v.jsx)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`calc(var(--padding-sm) * 2)`},children:y(l).map(t=>(0,v.jsx)(u,{...e,variant:t},t))})},C={args:{icon:void 0,pressedIcon:void 0,children:`Label`,"aria-label":void 0},render:e=>(0,v.jsx)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`calc(var(--padding-sm) * 2)`},children:y(c).map(t=>(0,v.jsx)(u,{...e,size:t,variant:l.Text},t))})},w={args:{children:`Bold`,"aria-label":void 0},render:e=>(0,v.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`calc(var(--padding-sm) * 2)`},children:[(0,v.jsx)(u,{...e,icon:void 0,pressedIcon:void 0}),(0,v.jsx)(u,{...e})]})},T={args:{defaultPressed:!0}},E={render:e=>(0,v.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`calc(var(--padding-sm) * 2)`},children:[(0,v.jsx)(u,{...e,disabled:!0}),(0,v.jsx)(u,{...e,disabled:!0,defaultPressed:!0})]})},D={render:e=>(0,v.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`calc(var(--padding-sm) * 2)`},children:[(0,v.jsx)(u,{...e,disablePadding:!0}),(0,v.jsx)(u,{...e,disablePadding:!0,size:c.Small})]})},O={decorators:[e=>(0,v.jsx)(`div`,{style:{padding:`calc(var(--padding-sm) * 2)`,background:`var(--color-background-primary-inverse)`},children:(0,v.jsx)(e,{})})],args:{inverse:!0}},k=[{name:`rest`,pressed:!1,disabled:!1},{name:`pressed`,pressed:!0,disabled:!1},{name:`disabled`,pressed:!1,disabled:!0},{name:`disabled pressed`,pressed:!0,disabled:!0}],A=({inverse:e})=>{let t=y(c);return(0,v.jsx)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`calc(var(--padding-sm) * 4)`},children:y(l).map(n=>(0,v.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`max-content repeat(${t.length+1}, max-content)`,alignItems:`center`,justifyItems:`start`,gap:`calc(var(--padding-sm) * 2) calc(var(--padding-sm) * 3)`},children:[(0,v.jsx)(`strong`,{children:n}),t.map(e=>(0,v.jsx)(`span`,{children:e},e)),(0,v.jsx)(`span`,{children:`compact`}),k.map(r=>(0,v.jsxs)(_.Fragment,{children:[(0,v.jsx)(`span`,{children:r.name}),t.map(t=>(0,v.jsx)(u,{variant:n,size:t,inverse:e,defaultPressed:r.pressed,disabled:r.disabled,icon:t===c.ExtraSmall?void 0:(0,v.jsx)(f,{}),pressedIcon:t===c.ExtraSmall?void 0:(0,v.jsx)(h,{}),"aria-label":t===c.ExtraSmall?void 0:`Favorite`,children:t===c.ExtraSmall?`Label`:void 0},t)),n===l.Outlined?(0,v.jsx)(u,{variant:n,disablePadding:!0,inverse:e,defaultPressed:r.pressed,disabled:r.disabled,icon:(0,v.jsx)(f,{}),"aria-label":`Favorite`}):(0,v.jsx)(`span`,{})]},r.name))]},n))})},j={name:`AllVariants-Light`,tags:[`visual`,`!autodocs`],globals:{theme:r.Light},render:()=>(0,v.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`calc(var(--padding-sm) * 4)`},children:[(0,v.jsx)(A,{inverse:!1}),(0,v.jsx)(`div`,{style:{padding:`calc(var(--padding-sm) * 2)`,background:`var(--color-background-primary-inverse)`},children:(0,v.jsx)(A,{inverse:!0})})]})},M={name:`AllVariants-Dark`,tags:[`visual`,`!autodocs`],globals:{theme:r.Dark},render:j.render},N=[`Default`,`Variants`,`Sizes`,`WithLabel`,`Pressed`,`Disabled`,`DisablePadding`,`Inverse`,`AllVariantsLight`,`AllVariantsDark`],x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{}`,...x.parameters?.docs?.source},description:{story:`An outlined toggle with an icon that fills in while it is pressed. Start here: click it to turn it on and off.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: args => <div style={{
    display: 'flex',
    alignItems: 'center',
    gap: 'calc(var(--padding-sm) * 2)'
  }}>
      {getEnumValues(ToggleButtonVariant).map(variant => <ToggleButton key={variant} {...args} variant={variant} />)}
    </div>
}`,...S.parameters?.docs?.source},description:{story:"`outlined` draws a border, for toolbars and groups. `text` has none, for favorites, likes and other icon toggles.",...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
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
}`,...C.parameters?.docs?.source},description:{story:"`medium` is 36px, `small` is 24px, and `extraSmall` is 16px with no padding, for a label inside another component.",...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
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
}`,...w.parameters?.docs?.source},description:{story:"A label alone, or beside an icon. Keep the label the same in both states: `aria-pressed` announces on and off.",...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    defaultPressed: true
  }
}`,...T.parameters?.docs?.source},description:{story:"`defaultPressed` starts the button on. Use `pressed` and `onPressedChange` to control it.",...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: args => <div style={{
    display: 'flex',
    alignItems: 'center',
    gap: 'calc(var(--padding-sm) * 2)'
  }}>
      <ToggleButton {...args} disabled />
      <ToggleButton {...args} disabled defaultPressed />
    </div>
}`,...E.parameters?.docs?.source},description:{story:`A disabled toggle ignores clicks and dims, whether or not it is pressed.`,...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: args => <div style={{
    display: 'flex',
    alignItems: 'center',
    gap: 'calc(var(--padding-sm) * 2)'
  }}>
      <ToggleButton {...args} disablePadding />
      <ToggleButton {...args} disablePadding size={ToggleButtonSize.Small} />
    </div>
}`,...D.parameters?.docs?.source},description:{story:"`disablePadding` is the compact version of the outlined variant: 24px for `medium` and 16px for `small`.",...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  decorators: [Story => <div style={{
    padding: 'calc(var(--padding-sm) * 2)',
    background: 'var(--color-background-primary-inverse)'
  }}>
        <Story />
      </div>],
  args: {
    inverse: true
  }
}`,...O.parameters?.docs?.source},description:{story:"`inverse` is for dark or colored surfaces.",...O.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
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
}`,...j.parameters?.docs?.source},description:{story:`Every variant, size, state and the compact version, in the light theme, for visual regression review. Not
documentation: learn from the axis stories above. The inverse colors are in the table on a dark surface.
\`extraSmall\` shows a label, since Figma defines it as text only.`,...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'AllVariants-Dark',
  tags: ['visual', '!autodocs'],
  globals: {
    theme: ThemeMode.Dark
  },
  render: AllVariantsLight.render
}`,...M.parameters?.docs?.source},description:{story:`The same table in the dark theme, for visual regression review.`,...M.parameters?.docs?.description}}}})))()}P();export{M as AllVariantsDark,j as AllVariantsLight,x as Default,D as DisablePadding,E as Disabled,O as Inverse,T as Pressed,C as Sizes,S as Variants,w as WithLabel,N as __namedExportsOrder,b as default};