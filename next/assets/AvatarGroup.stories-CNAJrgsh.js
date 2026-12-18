import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./react-DlPsW1c0.js";import{a as n,i as r,r as i}from"./iframe-BYVa2_rL.js";import{n as a,t as o}from"./cn-CRapKfbA.js";import{a as s,i as c,n as l,t as u}from"./Button-DOlhoFY2.js";import{a as d,i as f,n as p,o as m,t as h}from"./Avatar-DtNxPdNO.js";import{r as g,t as _}from"./Menu-D1K6Z37D.js";import{n as v,t as y}from"./MenuItem-CYeHtIRT.js";var b,x,S,C,w,T,E,D;function O(){return(O=e((()=>{b=t(),a(),m(),s(),g(),v(),x=n(),S={Size24:`24px`,Size32:`32px`,Size40:`40px`},C={Primary:`primary`,Canvas:`canvas`,Secondary:`secondary`,Tertiary:`tertiary`,PrimaryInverse:`primaryInverse`,CanvasInverse:`canvasInverse`,None:`none`},w=e=>{let t=e.trim().split(/\s+/).filter(Boolean);return((t[0]?.charAt(0)??``)+(t.length>1?t[t.length-1]?.charAt(0)??``:``)).toUpperCase()},T=e=>{let{avatar:t}=e;return(0,b.isValidElement)(t)&&t.type===h?(0,b.cloneElement)(t,{size:f.Size24,variant:t.props.variant??d.Circular,border:t.props.border??!1}):t??(0,x.jsx)(h,{size:f.Size24,variant:d.Circular,border:!1,children:w(e.name)})},E=[C.PrimaryInverse,C.CanvasInverse],D=({size:e=S.Size32,surface:t=C.Canvas,children:n,showOverflow:r=!0,overflowLabel:i=`+99`,overflowAriaLabel:a,overflowPeople:s,onOverflowClick:d,renderOverflow:f,className:p,...m})=>{let g=b.Children.toArray(n),v=(0,x.jsx)(u,{className:`avatarGroupOverflow`,variant:c.Contained,color:l.Neutral,inverse:E.includes(t),"aria-label":a,onClick:d,children:i});return(0,x.jsxs)(`div`,{...m,part:`root`,className:o(`avatarGroupRoot`,p),"data-size":e,"data-surface":t,children:[g.length>0&&(0,x.jsx)(`div`,{className:`avatarGroupAvatars`,children:g.map((t,n)=>(0,x.jsx)(`span`,{className:`avatarGroupItem`,style:{zIndex:g.length-n},children:(0,b.isValidElement)(t)&&t.type===h?(0,b.cloneElement)(t,{size:e,border:t.props.border??!1}):t},(0,b.isValidElement)(t)?t.key:n))}),r&&(f?f(v):s&&s.length>0?(0,x.jsx)(_,{trigger:v,children:s.map(e=>(0,x.jsx)(y,{showAvatar:!0,avatar:T(e),onClick:e.onSelect,children:e.name},e.name))}):v)]})};try{S.displayName=`AvatarGroupSize`,S.__docgenInfo={description:"Size of the avatars in an {@link AvatarGroup}. Maps to the Figma `size` property. The values match\nthe {@link AvatarSize} values of the same name.",displayName:`AvatarGroupSize`,filePath:`/home/runner/work/enchanted-react-components/enchanted-react-components/src/components/AvatarGroup/AvatarGroup.tsx`,methods:[],props:{},tags:{}}}catch{}try{C.displayName=`AvatarGroupSurface`,C.__docgenInfo={description:`Surface an {@link AvatarGroup} sits on. Maps to the Figma \`surface\` property. It colors the 2px
ring around each avatar so the avatars look cut out of each other, and it switches the overflow
count to inverse colors on the inverse surfaces. The values match {@link BadgeBackground }.`,displayName:`AvatarGroupSurface`,filePath:`/home/runner/work/enchanted-react-components/enchanted-react-components/src/components/AvatarGroup/AvatarGroup.tsx`,methods:[],props:{},tags:{}}}catch{}try{D.displayName=`AvatarGroup`,D.__docgenInfo={description:"Shows a stack of overlapping avatars, such as the people who work on a document, with an\noptional overflow count for the rest. Use a single {@link Avatar} for one person.\n\nIt renders a `div` (Base UI has no avatar group primitive) and builds on the library\n{@link Avatar} and {@link Button}: the overflow count is a neutral contained `Button` and the only\ninteractive part. Pass `overflowPeople` to open a menu of the remaining people from it. Restyle it with design tokens, the `style` prop, or `::part(root)` on the\n`ThemeProvider` host.",displayName:`AvatarGroup`,filePath:`/home/runner/work/enchanted-react-components/enchanted-react-components/src/components/AvatarGroup/AvatarGroup.tsx`,methods:[],props:{size:{defaultValue:{value:`32px`},declarations:[{fileName:`enchanted-react-components/src/components/AvatarGroup/AvatarGroup.tsx`,name:`AvatarGroupProps`}],description:"Size of every avatar in the group and of the overflow count. It overrides the `size` of each\n{@link Avatar} child.",name:`size`,parent:{fileName:`enchanted-react-components/src/components/AvatarGroup/AvatarGroup.tsx`,name:`AvatarGroupProps`},required:!1,tags:{default:`AvatarGroupSize.Size32`},type:{name:`enum`,raw:`AvatarGroupSizeType`,value:[{value:`"24px"`},{value:`"32px"`},{value:`"40px"`}]}},surface:{defaultValue:{value:`canvas`},declarations:[{fileName:`enchanted-react-components/src/components/AvatarGroup/AvatarGroup.tsx`,name:`AvatarGroupProps`}],description:"Surface the group sits on. Set it to the background behind the group so the ring around each\navatar matches it; use `none` for no ring.",name:`surface`,parent:{fileName:`enchanted-react-components/src/components/AvatarGroup/AvatarGroup.tsx`,name:`AvatarGroupProps`},required:!1,tags:{default:`AvatarGroupSurface.Canvas`},type:{name:`enum`,raw:`AvatarGroupSurfaceType`,value:[{value:`"none"`},{value:`"canvas"`},{value:`"secondary"`},{value:`"tertiary"`},{value:`"primaryInverse"`},{value:`"canvasInverse"`},{value:`"primary"`}]}},children:{defaultValue:null,declarations:[{fileName:`enchanted-react-components/src/components/AvatarGroup/AvatarGroup.tsx`,name:`AvatarGroupProps`}],description:"The avatars, in order: the first one is drawn on top. Pass {@link Avatar} elements; each one\ntakes the group `size` and has no border unless it sets `border` itself, as in Figma. Maps to\nthe Figma `avatars` slot.",name:`children`,parent:{fileName:`enchanted-react-components/src/components/AvatarGroup/AvatarGroup.tsx`,name:`AvatarGroupProps`},required:!1,tags:{},type:{name:`ReactNode`}},showOverflow:{defaultValue:{value:`true`},declarations:[{fileName:`enchanted-react-components/src/components/AvatarGroup/AvatarGroup.tsx`,name:`AvatarGroupProps`}],description:`Shows the overflow count after the avatars, a button for the people the group does not show.`,name:`showOverflow`,parent:{fileName:`enchanted-react-components/src/components/AvatarGroup/AvatarGroup.tsx`,name:`AvatarGroupProps`},required:!1,tags:{default:`true`},type:{name:`boolean`}},overflowLabel:{defaultValue:{value:`+99`},declarations:[{fileName:`enchanted-react-components/src/components/AvatarGroup/AvatarGroup.tsx`,name:`AvatarGroupProps`}],description:"Text of the overflow count, such as `+5`. Keep it short.",name:`overflowLabel`,parent:{fileName:`enchanted-react-components/src/components/AvatarGroup/AvatarGroup.tsx`,name:`AvatarGroupProps`},required:!1,tags:{default:`'+99'`},type:{name:`string`}},overflowAriaLabel:{defaultValue:null,declarations:[{fileName:`enchanted-react-components/src/components/AvatarGroup/AvatarGroup.tsx`,name:`AvatarGroupProps`}],description:`Accessible name of the overflow button, such as \`Show 5 more people\`. Set it whenever the
overflow count is shown: without it, a screen reader reads only the count. It is a code-only
prop with no Figma property.`,name:`overflowAriaLabel`,parent:{fileName:`enchanted-react-components/src/components/AvatarGroup/AvatarGroup.tsx`,name:`AvatarGroupProps`},required:!1,tags:{},type:{name:`string`}},overflowPeople:{defaultValue:null,declarations:[{fileName:`enchanted-react-components/src/components/AvatarGroup/AvatarGroup.tsx`,name:`AvatarGroupProps`}],description:`The people the group does not show. When it has items, the overflow button opens a
{@link Menu} with one row per person, showing their avatar and name. It is a code-only prop
with no Figma property, and \`renderOverflow\` takes precedence over it.`,name:`overflowPeople`,parent:{fileName:`enchanted-react-components/src/components/AvatarGroup/AvatarGroup.tsx`,name:`AvatarGroupProps`},required:!1,tags:{},type:{name:`AvatarGroupPerson[]`}},onOverflowClick:{defaultValue:null,declarations:[{fileName:`enchanted-react-components/src/components/AvatarGroup/AvatarGroup.tsx`,name:`AvatarGroupProps`}],description:"Called when the overflow button is clicked. It is a code-only prop with no Figma property. To\nopen a {@link Menu} or {@link Popover }, use `overflowPeople` or `renderOverflow` instead.",name:`onOverflowClick`,parent:{fileName:`enchanted-react-components/src/components/AvatarGroup/AvatarGroup.tsx`,name:`AvatarGroupProps`},required:!1,tags:{},type:{name:`((event: BaseUIEvent<MouseEvent<HTMLButtonElement, MouseEvent>>) => void)`}},renderOverflow:{defaultValue:null,declarations:[{fileName:`enchanted-react-components/src/components/AvatarGroup/AvatarGroup.tsx`,name:`AvatarGroupProps`}],description:`Wraps the overflow button, for example to make it the \`trigger\` of a {@link Menu} or
{@link Popover } that lists the remaining people. It receives the button element and returns
what to render in its place. It is a code-only prop with no Figma property.`,name:`renderOverflow`,parent:{fileName:`enchanted-react-components/src/components/AvatarGroup/AvatarGroup.tsx`,name:`AvatarGroupProps`},required:!1,tags:{},type:{name:`((overflowButton: ReactElement<ButtonProps, string | JSXElementConstructor<any>>) => ReactNode)`}}},tags:{example:`\`\`\`tsx
<AvatarGroup size={AvatarGroupSize.Size32} overflowLabel="+3" overflowAriaLabel="Show 3 more people">
  <Avatar>AB</Avatar>
  <Avatar color={AvatarColor.Blue}>CD</Avatar>
</AvatarGroup>
\`\`\`
\`\`\`tsx
<AvatarGroup
  overflowLabel="+2"
  overflowAriaLabel="Show 2 more people"
  overflowPeople={[{ name: 'Dennis Ritchie' }, { name: 'Barbara Liskov' }]}
>
  {avatars}
</AvatarGroup>
\`\`\`
\`\`\`tsx
<AvatarGroup
  overflowLabel="+2"
  overflowAriaLabel="Show 2 more people"
  renderOverflow={(button) => <Menu trigger={button}>{remaining}</Menu>}
>
  {avatars}
</AvatarGroup>
\`\`\``}}}catch{}})))()}var k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z;function Q(){return(Q=e((()=>{O(),m(),g(),v(),r(),k=n(),{expect:A,userEvent:j,waitFor:M,within:N}=__STORYBOOK_MODULE_TEST__,P=e=>Object.entries(e).filter(([e])=>e!==`displayName`&&e!==`__docgenInfo`).map(([,e])=>e),F=[{initials:`AL`,color:p.Blue},{initials:`GH`,color:p.Green},{initials:`AT`,color:p.Purple},{initials:`KJ`,color:p.Orange},{initials:`LT`,color:p.Teal},{initials:`MH`,color:p.Magenta}],I=[{name:`Dennis Ritchie`,initials:`DR`,color:p.Red},{name:`Barbara Liskov`,initials:`BL`,color:p.Yellow}],L=({initials:e,color:t})=>(0,k.jsx)(h,{size:f.Size24,color:t,border:!1,children:e}),R=F.map(e=>(0,k.jsx)(h,{color:e.color,children:e.initials},e.initials)),z={parameters:{chromatic:{disableSnapshot:!0}},title:`Components/Data display/AvatarGroup`,component:D,tags:[`autodocs`],args:{children:R,overflowLabel:`+2`,overflowAriaLabel:`Show 2 more people`,overflowPeople:I.map(e=>({name:e.name,avatar:L(e)}))},argTypes:{size:{control:`select`,options:P(S)},surface:{control:`select`,options:P(C)},children:{control:!1},renderOverflow:{control:!1},overflowPeople:{control:`object`}}},B={},V={display:`flex`,flexDirection:`column`,alignItems:`flex-start`,gap:`calc(var(--padding-sm) * 2)`},H={render:e=>(0,k.jsx)(`div`,{style:V,children:P(S).map(t=>(0,k.jsx)(D,{...e,size:t},t))})},U={[C.Primary]:`var(--color-background-primary)`,[C.Canvas]:`var(--color-background-canvas)`,[C.Secondary]:`var(--color-background-secondary)`,[C.Tertiary]:`var(--color-background-tertiary)`,[C.PrimaryInverse]:`var(--color-background-primary-inverse)`,[C.CanvasInverse]:`var(--color-background-canvas-inverse)`,[C.None]:`transparent`},W={render:e=>(0,k.jsx)(`div`,{style:V,children:P(C).map(t=>(0,k.jsx)(`div`,{style:{background:U[t],padding:`var(--padding-sm)`},children:(0,k.jsx)(D,{...e,surface:t})},t))})},G={args:{children:R.slice(0,3),showOverflow:!1}},K=async e=>{let t=e.firstElementChild;return!t||(await M(()=>A(t.shadowRoot??t.firstElementChild).not.toBeNull(),{timeout:1e3}).catch(()=>void 0),!t.shadowRoot&&!t.firstElementChild)?null:t.shadowRoot??t},q={args:{renderOverflow:e=>(0,k.jsx)(_,{trigger:e,children:I.map(e=>(0,k.jsx)(y,{showAvatar:!0,avatar:L(e),children:e.name},e.name))})},play:async({canvasElement:e})=>{let t=await K(e);if(!t)return;let n=N(t);await j.click(await n.findByRole(`button`,{name:`Show 2 more people`}));let r=await n.findAllByRole(`menuitem`);await A(r.map(e=>e.textContent)).toEqual(I.map(e=>`${e.initials}${e.name}`))}},J=e=>(0,k.jsx)(`div`,{style:V,children:P(C).flatMap(t=>P(S).map(n=>(0,k.jsx)(`div`,{style:{background:U[t],padding:`var(--padding-sm)`},children:(0,k.jsx)(D,{...e,surface:t,size:n})},`${t}-${n}`)))}),Y={name:`AllVariants-Light`,tags:[`visual`],parameters:{chromatic:{disableSnapshot:!1}},globals:{theme:i.Light},render:e=>J(e)},X={name:`AllVariants-Dark`,tags:[`visual`],parameters:{chromatic:{disableSnapshot:!1}},globals:{theme:i.Dark},render:e=>J(e)},Z=[`Default`,`Sizes`,`Surfaces`,`WithoutOverflow`,`WithOverflowMenu`,`AllVariantsLight`,`AllVariantsDark`],B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{}`,...B.parameters?.docs?.source},description:{story:`Six 32px avatars and an overflow count, on the canvas background. Start here. The overflow count
opens a menu of the remaining people.`,...B.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  render: args => <div style={column}>
      {getEnumValues(AvatarGroupSize).map(size => <AvatarGroup key={size} {...args} size={size} />)}
    </div>
}`,...H.parameters?.docs?.source},description:{story:"`24px`, `32px` and `40px`. Every avatar and the overflow count take the group size.",...H.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  render: args => <div style={column}>
      {getEnumValues(AvatarGroupSurface).map(surface => <div key={surface} style={{
      background: SURFACE_BACKGROUND[surface],
      padding: 'var(--padding-sm)'
    }}>
          <AvatarGroup {...args} surface={surface} />
        </div>)}
    </div>
}`,...W.parameters?.docs?.source},description:{story:"Set `surface` to the background behind the group, so the ring around each avatar matches it and\nthe avatars look cut out of each other. Use `none` for no ring. The inverse surfaces also switch\nthe overflow count to inverse colors.",...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  args: {
    children: avatars.slice(0, 3),
    showOverflow: false
  }
}`,...G.parameters?.docs?.source},description:{story:"Turn `showOverflow` off when the group shows everyone.",...G.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  args: {
    renderOverflow: button => <Menu trigger={button}>
        {REMAINING.map(person => <MenuItem key={person.name} showAvatar avatar={remainingAvatar(person)}>
            {person.name}
          </MenuItem>)}
      </Menu>
  },
  play: async ({
    canvasElement
  }) => {
    const root = await findRoot(canvasElement);
    if (!root) return;
    const canvas = within(root);
    await userEvent.click(await canvas.findByRole('button', {
      name: 'Show 2 more people'
    }));
    const items = await canvas.findAllByRole('menuitem');
    await expect(items.map(item => item.textContent)).toEqual(REMAINING.map(person => \`\${person.initials}\${person.name}\`));
  }
}`,...q.parameters?.docs?.source},description:{story:"Use `renderOverflow` to make the overflow count the trigger of a `Menu` (or `Popover`) that\nlists the people the group does not show, each row with the avatar and name of the person.",...q.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'AllVariants-Light',
  tags: ['visual'],
  parameters: {
    chromatic: {
      disableSnapshot: false
    }
  },
  globals: {
    theme: ThemeMode.Light
  },
  render: args => matrix(args)
}`,...Y.parameters?.docs?.source},description:{story:`Every size on every surface in the light theme, for visual regression review. Not
documentation: learn from the axis stories above.`,...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'AllVariants-Dark',
  tags: ['visual'],
  parameters: {
    chromatic: {
      disableSnapshot: false
    }
  },
  globals: {
    theme: ThemeMode.Dark
  },
  render: args => matrix(args)
}`,...X.parameters?.docs?.source},description:{story:`Every size on every surface in the dark theme, for visual regression review. Not
documentation: learn from the axis stories above.`,...X.parameters?.docs?.description}}}})))()}Q();export{X as AllVariantsDark,Y as AllVariantsLight,B as Default,H as Sizes,W as Surfaces,q as WithOverflowMenu,G as WithoutOverflow,Z as __namedExportsOrder,z as default};