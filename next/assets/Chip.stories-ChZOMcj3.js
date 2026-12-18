import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./react-DlPsW1c0.js";import{a as n,i as r,r as i}from"./iframe-BYVa2_rL.js";import{n as a,t as o}from"./utils-CCf8FG6h.js";import{i as s,o as c,t as l}from"./Avatar-DtNxPdNO.js";import{n as u,r as d,t as f}from"./Chip-Dh2YkCDc.js";var p,m;function h(){return(h=e((()=>{a(),p=[{elem:`path`,attrs:{d:`M16,8a5,5,0,1,0,5,5A5,5,0,0,0,16,8Zm0,8a3,3,0,1,1,3-3A3.0034,3.0034,0,0,1,16,16Z`}},{elem:`path`,attrs:{d:`M16,2A14,14,0,1,0,30,16,14.0158,14.0158,0,0,0,16,2ZM10,26.3765V25a3.0033,3.0033,0,0,1,3-3h6a3.0033,3.0033,0,0,1,3,3v1.3765a11.8989,11.8989,0,0,1-12,0Zm13.9925-1.4507A5.0016,5.0016,0,0,0,19,20H13a5.0016,5.0016,0,0,0-4.9925,4.9258,12,12,0,1,1,15.985,0Z`}}],m=o(`user--avatar`,`0 0 32 32`,p)})))()}var g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R;function z(){return(z=e((()=>{g=t(),h(),r(),c(),d(),_=n(),{expect:v,fn:y,userEvent:b,waitFor:x,within:S}=__STORYBOOK_MODULE_TEST__,C=e=>Object.entries(e).filter(([e])=>e!==`displayName`&&e!==`__docgenInfo`).map(([,e])=>e),w={parameters:{chromatic:{disableSnapshot:!0}},title:`Components/Data display/Chip`,component:f,tags:[`autodocs`],args:{label:`Chip`},argTypes:{variant:{control:`select`,options:C(u)},avatar:{control:!1}}},T=async e=>{let t=e.firstElementChild;return!t||(await x(()=>v(t.shadowRoot??t.firstElementChild).not.toBeNull(),{timeout:1e3}).catch(()=>void 0),!t.shadowRoot&&!t.firstElementChild)?null:t.shadowRoot??t},E=({children:e})=>(0,_.jsx)(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:`var(--gap-sm)`,alignItems:`center`},children:e}),D={},O={render:e=>(0,_.jsx)(E,{children:C(u).map(t=>(0,_.jsx)(f,{...e,variant:t,label:t},t))})},k={args:{pressed:!1,onPressedChange:y(),showClose:!1},render:e=>(0,_.jsxs)(E,{children:[(0,_.jsx)(f,{...e,label:`Not pressed`,pressed:!1}),(0,_.jsx)(f,{...e,label:`Pressed`,pressed:!0})]}),play:async({canvasElement:e,args:t})=>{let n=await T(e);if(!n)return;let r=await S(n).findByRole(`button`,{name:`Not pressed`});await b.click(r),await v(t.onPressedChange).toHaveBeenCalledWith(!0)}},A={render:e=>(0,_.jsxs)(E,{children:[(0,_.jsx)(f,{...e,label:`Enabled`,disabled:!1}),(0,_.jsx)(f,{...e,label:`Disabled`,disabled:!0}),(0,_.jsx)(f,{...e,label:`Disabled pressed`,disabled:!0,pressed:!0})]})},j={args:{showAvatar:!0},render:e=>(0,_.jsxs)(E,{children:[(0,_.jsx)(f,{...e,label:`Placeholder`}),(0,_.jsx)(f,{...e,label:`Icon avatar`,avatar:(0,_.jsx)(l,{size:s.Size16,border:!1,icon:(0,_.jsx)(m,{"aria-hidden":!0}),"aria-hidden":`true`})})]})},M={args:{onClose:y()},play:async({canvasElement:e,args:t})=>{let n=await T(e);n&&(await b.click(await S(n).findByRole(`button`,{name:`Remove Chip`})),await v(t.onClose).toHaveBeenCalledTimes(1))}},N={render:e=>(0,_.jsxs)(E,{children:[(0,_.jsx)(f,{...e,label:`Close only`}),(0,_.jsx)(f,{...e,label:`No close`,showClose:!1,showToggleButton:!0}),(0,_.jsx)(f,{...e,label:`No actions`,showActions:!1})]})},P={args:{showToggleButton:!0,likeCount:3,onLikedChange:y(),onLikeCountClick:y()},play:async({canvasElement:e,args:t})=>{let n=await T(e);if(!n)return;let r=await S(n).findByRole(`button`,{name:`Like`});await v(r).toHaveAttribute(`aria-pressed`,`false`),await b.click(r),await v(t.onLikedChange).toHaveBeenCalledWith(!0),await v(r).toHaveAttribute(`aria-pressed`,`true`),await b.click(await S(n).findByRole(`button`,{name:`3 likes, show who liked this`})),await v(t.onLikeCountClick).toHaveBeenCalledTimes(1)}},F=e=>(0,_.jsx)(`div`,{style:{display:`grid`,gap:`var(--gap-sm)`,fontFamily:`var(--font-family)`},children:C(u).map(t=>(0,_.jsx)(g.Fragment,{children:[!1,!0].map(n=>(0,_.jsx)(E,{children:[!1,!0].map(r=>(0,_.jsxs)(g.Fragment,{children:[(0,_.jsx)(f,{...e,variant:t,disabled:n,pressed:r,label:`Chip`}),(0,_.jsx)(f,{...e,variant:t,disabled:n,pressed:r,label:`Avatar`,showAvatar:!0,avatar:(0,_.jsx)(l,{size:s.Size16,border:!1,icon:(0,_.jsx)(m,{"aria-hidden":!0}),"aria-hidden":`true`})}),(0,_.jsx)(f,{...e,variant:t,disabled:n,pressed:r,label:`Like`,showToggleButton:!0,likeCount:3})]},String(r)))},`${t}-${n}`))},t))}),I={parameters:{chromatic:{disableSnapshot:!1}},name:`AllVariants-Light`,tags:[`visual`],globals:{theme:i.Light},render:F},L={parameters:{chromatic:{disableSnapshot:!1}},name:`AllVariants-Dark`,tags:[`visual`],globals:{theme:i.Dark},render:F},R=[`Default`,`Variants`,`Pressed`,`Disabled`,`WithAvatar`,`Removable`,`WithoutActions`,`WithLikeAction`,`AllVariantsLight`,`AllVariantsDark`],D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{}`,...D.parameters?.docs?.source},description:{story:`A removable filled chip with a label and a close button. Start here: every other story changes one thing about it.`,...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: args => <Row>
      {getEnumValues(ChipVariant).map(variant => <Chip key={variant} {...args} variant={variant} label={variant} />)}
    </Row>
}`,...O.parameters?.docs?.source},description:{story:"`filled` has a subtle background; `outlined` is transparent with a border. Figma `variant`.",...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    pressed: false,
    onPressedChange: fn(),
    showClose: false
  },
  render: args => <Row>
      <Chip {...args} label="Not pressed" pressed={false} />
      <Chip {...args} label="Pressed" pressed />
    </Row>,
  play: async ({
    canvasElement,
    args
  }) => {
    const root = await findRoot(canvasElement);
    if (!root) return;
    const toggle = await within(root).findByRole('button', {
      name: 'Not pressed'
    });
    await userEvent.click(toggle);
    await expect(args.onPressedChange).toHaveBeenCalledWith(true);
  }
}`,...k.parameters?.docs?.source},description:{story:"Use a pressed chip as a filter the user can switch on and off. Setting `pressed` turns the label into a\ntoggle button. Figma `pressed`.",...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  render: args => <Row>
      <Chip {...args} label="Enabled" disabled={false} />
      <Chip {...args} label="Disabled" disabled />
      <Chip {...args} label="Disabled pressed" disabled pressed />
    </Row>
}`,...A.parameters?.docs?.source},description:{story:"Use `disabled` when the chip is unavailable. Its toggle, like, and close buttons cannot be used. Figma `disabled`.",...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    showAvatar: true
  },
  render: args => <Row>
      <Chip {...args} label="Placeholder" />
      <Chip {...args} label="Icon avatar" avatar={<Avatar size={AvatarSize.Size16} border={false} icon={<UserAvatarIcon aria-hidden />} aria-hidden="true" />} />
    </Row>
}`,...j.parameters?.docs?.source},description:{story:"Use `showAvatar` to identify a person or an owner, such as an assignee. Without an `avatar` it shows the grey\nplaceholder from Figma; pass your own 16px `Avatar` for real content, with letters or an icon. Figma `showAvatar`\nand `avatar`.",...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  args: {
    onClose: fn()
  },
  play: async ({
    canvasElement,
    args
  }) => {
    const root = await findRoot(canvasElement);
    if (!root) return;
    await userEvent.click(await within(root).findByRole('button', {
      name: 'Remove Chip'
    }));
    await expect(args.onClose).toHaveBeenCalledTimes(1);
  }
}`,...M.parameters?.docs?.source},description:{story:"Use `showClose` and `onClose` for values the user can remove, such as selected items in a field. Figma `showClose`.",...M.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  render: args => <Row>
      <Chip {...args} label="Close only" />
      <Chip {...args} label="No close" showClose={false} showToggleButton />
      <Chip {...args} label="No actions" showActions={false} />
    </Row>
}`,...N.parameters?.docs?.source},description:{story:"Hide the actions with `showActions={false}`, or only the close button with `showClose={false}`, for a read-only chip. Figma `showActions` and `showClose`.",...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  args: {
    showToggleButton: true,
    likeCount: 3,
    onLikedChange: fn(),
    onLikeCountClick: fn()
  },
  play: async ({
    canvasElement,
    args
  }) => {
    const root = await findRoot(canvasElement);
    if (!root) return;
    const like = await within(root).findByRole('button', {
      name: 'Like'
    });
    await expect(like).toHaveAttribute('aria-pressed', 'false');
    await userEvent.click(like);
    await expect(args.onLikedChange).toHaveBeenCalledWith(true);
    await expect(like).toHaveAttribute('aria-pressed', 'true');
    await userEvent.click(await within(root).findByRole('button', {
      name: '3 likes, show who liked this'
    }));
    await expect(args.onLikeCountClick).toHaveBeenCalledTimes(1);
  }
}`,...P.parameters?.docs?.source},description:{story:"Use the like action when people can endorse a value: a toggle button (`aria-pressed`) likes it and a count button opens the list of\npeople who liked it. Figma `showToggleButton`.",...P.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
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
  render: renderAllVariants
}`,...I.parameters?.docs?.source},description:{story:`Every variant, pressed and disabled combination, in the light theme, for visual regression review. Not documentation.`,...I.parameters?.docs?.description}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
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
  render: renderAllVariants
}`,...L.parameters?.docs?.source},description:{story:`Every variant, pressed and disabled combination, in the dark theme, for visual regression review. Not documentation.`,...L.parameters?.docs?.description}}}})))()}z();export{L as AllVariantsDark,I as AllVariantsLight,D as Default,A as Disabled,k as Pressed,M as Removable,O as Variants,j as WithAvatar,P as WithLikeAction,N as WithoutActions,R as __namedExportsOrder,w as default};