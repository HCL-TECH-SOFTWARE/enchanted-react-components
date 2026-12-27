import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./react-DlPsW1c0.js";import{c as n,l as r,o as i}from"./iframe-DL16QmS5.js";import{n as a,t as o}from"./utils-C7eZ1W04.js";import{n as s,t as c}from"./withBothDirections-CcFACDvk.js";import{i as l,o as u,t as d}from"./Avatar-CALTclyo.js";import{n as f,r as p,t as m}from"./Chip-C_-c9WQu.js";var h,g;function _(){return(_=e((()=>{a(),h=[{elem:`path`,attrs:{d:`M16,8a5,5,0,1,0,5,5A5,5,0,0,0,16,8Zm0,8a3,3,0,1,1,3-3A3.0034,3.0034,0,0,1,16,16Z`}},{elem:`path`,attrs:{d:`M16,2A14,14,0,1,0,30,16,14.0158,14.0158,0,0,0,16,2ZM10,26.3765V25a3.0033,3.0033,0,0,1,3-3h6a3.0033,3.0033,0,0,1,3,3v1.3765a11.8989,11.8989,0,0,1-12,0Zm13.9925-1.4507A5.0016,5.0016,0,0,0,19,20H13a5.0016,5.0016,0,0,0-4.9925,4.9258,12,12,0,1,1,15.985,0Z`}}],g=o(`user--avatar`,`0 0 32 32`,h)})))()}var v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B;function V(){return(V=e((()=>{v=t(),_(),n(),s(),u(),p(),y=r(),{expect:b,fn:x,userEvent:S,waitFor:C,within:w}=__STORYBOOK_MODULE_TEST__,T=e=>Object.entries(e).filter(([e])=>e!==`displayName`&&e!==`__docgenInfo`).map(([,e])=>e),E={parameters:{chromatic:{disableSnapshot:!0}},title:`Components/Data display/Chip`,component:m,tags:[`autodocs`],args:{label:`Chip`},argTypes:{variant:{control:`select`,options:T(f)},avatar:{control:!1}}},D=async e=>{let t=e.firstElementChild;return!t||(await C(()=>b(t.shadowRoot??t.firstElementChild).not.toBeNull(),{timeout:1e3}).catch(()=>void 0),!t.shadowRoot&&!t.firstElementChild)?null:t.shadowRoot??t},O=({children:e})=>(0,y.jsx)(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:`var(--gap-sm)`,alignItems:`center`},children:e}),k={},A={render:e=>(0,y.jsx)(O,{children:T(f).map(t=>(0,y.jsx)(m,{...e,variant:t,label:t},t))})},j={args:{pressed:!1,onPressedChange:x(),showClose:!1},render:e=>(0,y.jsxs)(O,{children:[(0,y.jsx)(m,{...e,label:`Not pressed`,pressed:!1}),(0,y.jsx)(m,{...e,label:`Pressed`,pressed:!0})]}),play:async({canvasElement:e,args:t})=>{let n=await D(e);if(!n)return;let r=await w(n).findByRole(`button`,{name:`Not pressed`});await S.click(r),await b(t.onPressedChange).toHaveBeenCalledWith(!0)}},M={render:e=>(0,y.jsxs)(O,{children:[(0,y.jsx)(m,{...e,label:`Enabled`,disabled:!1}),(0,y.jsx)(m,{...e,label:`Disabled`,disabled:!0}),(0,y.jsx)(m,{...e,label:`Disabled pressed`,disabled:!0,pressed:!0})]})},N={args:{showAvatar:!0},render:e=>(0,y.jsxs)(O,{children:[(0,y.jsx)(m,{...e,label:`Placeholder`}),(0,y.jsx)(m,{...e,label:`Icon avatar`,avatar:(0,y.jsx)(d,{size:l.Size16,border:!1,icon:(0,y.jsx)(g,{"aria-hidden":!0}),"aria-hidden":`true`})})]})},P={args:{onClose:x()},play:async({canvasElement:e,args:t})=>{let n=await D(e);n&&(await S.click(await w(n).findByRole(`button`,{name:`Remove Chip`})),await b(t.onClose).toHaveBeenCalledTimes(1))}},F={render:e=>(0,y.jsxs)(O,{children:[(0,y.jsx)(m,{...e,label:`Close only`}),(0,y.jsx)(m,{...e,label:`No close`,showClose:!1,showToggleButton:!0}),(0,y.jsx)(m,{...e,label:`No actions`,showActions:!1})]})},I={args:{showToggleButton:!0,likeCount:3,onLikedChange:x(),onLikeCountClick:x()},play:async({canvasElement:e,args:t})=>{let n=await D(e);if(!n)return;let r=await w(n).findByRole(`button`,{name:`Like`});await b(r).toHaveAttribute(`aria-pressed`,`false`),await S.click(r),await b(t.onLikedChange).toHaveBeenCalledWith(!0),await b(r).toHaveAttribute(`aria-pressed`,`true`),await S.click(await w(n).findByRole(`button`,{name:`3 likes, show who liked this`})),await b(t.onLikeCountClick).toHaveBeenCalledTimes(1)}},L=e=>(0,y.jsx)(`div`,{style:{display:`grid`,gap:`var(--gap-sm)`,fontFamily:`var(--font-family)`},children:T(f).map(t=>(0,y.jsx)(v.Fragment,{children:[!1,!0].map(n=>(0,y.jsx)(O,{children:[!1,!0].map(r=>(0,y.jsxs)(v.Fragment,{children:[(0,y.jsx)(m,{...e,variant:t,disabled:n,pressed:r,label:`Chip`}),(0,y.jsx)(m,{...e,variant:t,disabled:n,pressed:r,label:`Avatar`,showAvatar:!0,avatar:(0,y.jsx)(d,{size:l.Size16,border:!1,icon:(0,y.jsx)(g,{"aria-hidden":!0}),"aria-hidden":`true`})}),(0,y.jsx)(m,{...e,variant:t,disabled:n,pressed:r,label:`Like`,showToggleButton:!0,likeCount:3})]},String(r)))},`${t}-${n}`))},t))}),R={parameters:{...c.parameters,chromatic:{disableSnapshot:!1}},name:`AllVariants-Light`,decorators:c.decorators,tags:[`visual`],globals:{theme:i.Light},render:L},z={parameters:{...c.parameters,chromatic:{disableSnapshot:!1}},name:`AllVariants-Dark`,decorators:c.decorators,tags:[`visual`],globals:{theme:i.Dark},render:L},B=[`Default`,`Variants`,`Pressed`,`Disabled`,`WithAvatar`,`Removable`,`WithoutActions`,`WithLikeAction`,`AllVariantsLight`,`AllVariantsDark`],k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{}`,...k.parameters?.docs?.source},description:{story:`A removable filled chip with a label and a close button. Start here: every other story changes one thing about it.`,...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  render: args => <Row>
      {getEnumValues(ChipVariant).map(variant => <Chip key={variant} {...args} variant={variant} label={variant} />)}
    </Row>
}`,...A.parameters?.docs?.source},description:{story:"`filled` has a subtle background; `outlined` is transparent with a border. Figma `variant`.",...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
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
}`,...j.parameters?.docs?.source},description:{story:"Use a pressed chip as a filter the user can switch on and off. Setting `pressed` turns the label into a\ntoggle button. Figma `pressed`.",...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  render: args => <Row>
      <Chip {...args} label="Enabled" disabled={false} />
      <Chip {...args} label="Disabled" disabled />
      <Chip {...args} label="Disabled pressed" disabled pressed />
    </Row>
}`,...M.parameters?.docs?.source},description:{story:"Use `disabled` when the chip is unavailable. Its toggle, like, and close buttons cannot be used. Figma `disabled`.",...M.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  args: {
    showAvatar: true
  },
  render: args => <Row>
      <Chip {...args} label="Placeholder" />
      <Chip {...args} label="Icon avatar" avatar={<Avatar size={AvatarSize.Size16} border={false} icon={<UserAvatarIcon aria-hidden />} aria-hidden="true" />} />
    </Row>
}`,...N.parameters?.docs?.source},description:{story:"Use `showAvatar` to identify a person or an owner, such as an assignee. Without an `avatar` it shows the grey\nplaceholder from Figma; pass your own 16px `Avatar` for real content, with letters or an icon. Figma `showAvatar`\nand `avatar`.",...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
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
}`,...P.parameters?.docs?.source},description:{story:"Use `showClose` and `onClose` for values the user can remove, such as selected items in a field. Figma `showClose`.",...P.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  render: args => <Row>
      <Chip {...args} label="Close only" />
      <Chip {...args} label="No close" showClose={false} showToggleButton />
      <Chip {...args} label="No actions" showActions={false} />
    </Row>
}`,...F.parameters?.docs?.source},description:{story:"Hide the actions with `showActions={false}`, or only the close button with `showClose={false}`, for a read-only chip. Figma `showActions` and `showClose`.",...F.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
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
}`,...I.parameters?.docs?.source},description:{story:"Use the like action when people can endorse a value: a toggle button (`aria-pressed`) likes it and a count button opens the list of\npeople who liked it. Figma `showToggleButton`.",...I.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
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
  render: renderAllVariants
}`,...R.parameters?.docs?.source},description:{story:`Every variant, pressed and disabled combination, in the light theme, for visual regression review. Not documentation. Shown in both text directions: left-to-right, then right-to-left.`,...R.parameters?.docs?.description}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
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
  render: renderAllVariants
}`,...z.parameters?.docs?.source},description:{story:`Every variant, pressed and disabled combination, in the dark theme, for visual regression review. Not documentation. Shown in both text directions: left-to-right, then right-to-left.`,...z.parameters?.docs?.description}}}})))()}V();export{z as AllVariantsDark,R as AllVariantsLight,k as Default,M as Disabled,j as Pressed,P as Removable,A as Variants,N as WithAvatar,I as WithLikeAction,F as WithoutActions,B as __namedExportsOrder,E as default};