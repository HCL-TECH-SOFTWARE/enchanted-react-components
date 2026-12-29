import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./react-DlPsW1c0.js";import{c as n,l as r,o as i}from"./iframe-BqfjpJ2i.js";import{n as a,t as ee}from"./cn-CRapKfbA.js";import{a as o,i as s,n as c,t as l}from"./Button-Dea_iprx.js";import{n as u,t as d}from"./withBothDirections-jmakN43U.js";import{a as f,i as p,n as m,o as h,t as g}from"./Avatar-Brn_Tdex.js";import{r as _,t as v}from"./Menu-CA6Maa43.js";import{n as y,t as b}from"./MenuItem-BZVFi56Y.js";var x,S,C,w,T,E,D,O;function k(){return(k=e((()=>{x=t(),a(),h(),o(),_(),y(),S=r(),C={Size24:`24px`,Size32:`32px`,Size40:`40px`},w={Primary:`primary`,Canvas:`canvas`,Secondary:`secondary`,Tertiary:`tertiary`,PrimaryInverse:`primaryInverse`,CanvasInverse:`canvasInverse`,None:`none`},T=e=>{let t=e.trim().split(/\s+/).filter(Boolean);return((t[0]?.charAt(0)??``)+(t.length>1?t[t.length-1]?.charAt(0)??``:``)).toUpperCase()},E=e=>{let{avatar:t}=e;return(0,x.isValidElement)(t)&&t.type===g?(0,x.cloneElement)(t,{size:p.Size24,variant:t.props.variant??f.Circular,border:t.props.border??!1}):t??(0,S.jsx)(g,{size:p.Size24,variant:f.Circular,border:!1,children:T(e.name)})},D=[w.PrimaryInverse,w.CanvasInverse],O=({size:e=C.Size32,surface:t=w.Canvas,children:n,showOverflow:r=!0,overflowLabel:i=`+99`,overflowAriaLabel:a,overflowPeople:o,onOverflowClick:u,renderOverflow:d,className:f,...p})=>{let m=x.Children.toArray(n),h=(0,S.jsx)(l,{className:`avatarGroupOverflow`,variant:s.Contained,color:c.Neutral,inverse:D.includes(t),"aria-label":a,onClick:u,children:i});return(0,S.jsxs)(`div`,{...p,part:`root`,className:ee(`avatarGroupRoot`,f),"data-size":e,"data-surface":t,children:[m.length>0&&(0,S.jsx)(`div`,{className:`avatarGroupAvatars`,children:m.map((t,n)=>(0,S.jsx)(`span`,{className:`avatarGroupItem`,style:{zIndex:m.length-n},children:(0,x.isValidElement)(t)&&t.type===g?(0,x.cloneElement)(t,{size:e,border:t.props.border??!1}):t},(0,x.isValidElement)(t)?t.key:n))}),r&&(d?d(h):o&&o.length>0?(0,S.jsx)(v,{trigger:h,children:o.map(e=>(0,S.jsx)(b,{showAvatar:!0,avatar:E(e),onClick:e.onSelect,children:e.name},e.name))}):h)]})};try{C.displayName=`AvatarGroupSize`,C.__docgenInfo={description:"Size of the avatars in an {@link AvatarGroup}. Maps to the Figma `size` property. The values match\nthe {@link AvatarSize} values of the same name.",displayName:`AvatarGroupSize`,filePath:`/home/runner/work/enchanted-react-components/enchanted-react-components/src/components/AvatarGroup/AvatarGroup.tsx`,methods:[],props:{},tags:{}}}catch{}try{w.displayName=`AvatarGroupSurface`,w.__docgenInfo={description:`Surface an {@link AvatarGroup} sits on. Maps to the Figma \`surface\` property. It colors the 2px
ring around each avatar so the avatars look cut out of each other, and it switches the overflow
count to inverse colors on the inverse surfaces. The values match {@link BadgeBackground }.`,displayName:`AvatarGroupSurface`,filePath:`/home/runner/work/enchanted-react-components/enchanted-react-components/src/components/AvatarGroup/AvatarGroup.tsx`,methods:[],props:{},tags:{}}}catch{}try{O.displayName=`AvatarGroup`,O.__docgenInfo={description:"Shows a stack of overlapping avatars, such as the people who work on a document, with an\noptional overflow count for the rest. Use a single {@link Avatar} for one person.\n\nIt renders a `div` (Base UI has no avatar group primitive) and builds on the library\n{@link Avatar} and {@link Button}: the overflow count is a neutral contained `Button` and the only\ninteractive part. Pass `overflowPeople` to open a menu of the remaining people from it. Restyle it with design tokens, the `style` prop, or `::part(root)` on the\n`ThemeProvider` host.",displayName:`AvatarGroup`,filePath:`/home/runner/work/enchanted-react-components/enchanted-react-components/src/components/AvatarGroup/AvatarGroup.tsx`,methods:[],props:{size:{defaultValue:{value:`32px`},declarations:[{fileName:`enchanted-react-components/src/components/AvatarGroup/AvatarGroup.tsx`,name:`AvatarGroupProps`}],description:"Size of every avatar in the group and of the overflow count. It overrides the `size` of each\n{@link Avatar} child.",name:`size`,parent:{fileName:`enchanted-react-components/src/components/AvatarGroup/AvatarGroup.tsx`,name:`AvatarGroupProps`},required:!1,tags:{default:`AvatarGroupSize.Size32`},type:{name:`enum`,raw:`AvatarGroupSizeType`,value:[{value:`"24px"`},{value:`"32px"`},{value:`"40px"`}]}},surface:{defaultValue:{value:`canvas`},declarations:[{fileName:`enchanted-react-components/src/components/AvatarGroup/AvatarGroup.tsx`,name:`AvatarGroupProps`}],description:"Surface the group sits on. Set it to the background behind the group so the ring around each\navatar matches it; use `none` for no ring.",name:`surface`,parent:{fileName:`enchanted-react-components/src/components/AvatarGroup/AvatarGroup.tsx`,name:`AvatarGroupProps`},required:!1,tags:{default:`AvatarGroupSurface.Canvas`},type:{name:`enum`,raw:`AvatarGroupSurfaceType`,value:[{value:`"none"`},{value:`"canvas"`},{value:`"secondary"`},{value:`"tertiary"`},{value:`"primaryInverse"`},{value:`"canvasInverse"`},{value:`"primary"`}]}},children:{defaultValue:null,declarations:[{fileName:`enchanted-react-components/src/components/AvatarGroup/AvatarGroup.tsx`,name:`AvatarGroupProps`}],description:"The avatars, in order: the first one is drawn on top. Pass {@link Avatar} elements; each one\ntakes the group `size` and has no border unless it sets `border` itself, as in Figma. Maps to\nthe Figma `avatars` slot.",name:`children`,parent:{fileName:`enchanted-react-components/src/components/AvatarGroup/AvatarGroup.tsx`,name:`AvatarGroupProps`},required:!1,tags:{},type:{name:`ReactNode`}},showOverflow:{defaultValue:{value:`true`},declarations:[{fileName:`enchanted-react-components/src/components/AvatarGroup/AvatarGroup.tsx`,name:`AvatarGroupProps`}],description:`Shows the overflow count after the avatars, a button for the people the group does not show.`,name:`showOverflow`,parent:{fileName:`enchanted-react-components/src/components/AvatarGroup/AvatarGroup.tsx`,name:`AvatarGroupProps`},required:!1,tags:{default:`true`},type:{name:`boolean`}},overflowLabel:{defaultValue:{value:`+99`},declarations:[{fileName:`enchanted-react-components/src/components/AvatarGroup/AvatarGroup.tsx`,name:`AvatarGroupProps`}],description:"Text of the overflow count, such as `+5`. Keep it short.",name:`overflowLabel`,parent:{fileName:`enchanted-react-components/src/components/AvatarGroup/AvatarGroup.tsx`,name:`AvatarGroupProps`},required:!1,tags:{default:`'+99'`},type:{name:`string`}},overflowAriaLabel:{defaultValue:null,declarations:[{fileName:`enchanted-react-components/src/components/AvatarGroup/AvatarGroup.tsx`,name:`AvatarGroupProps`}],description:`Accessible name of the overflow button, such as \`Show 5 more people\`. Set it whenever the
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
\`\`\``}}}catch{}})))()}var A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{k(),h(),_(),y(),n(),u(),A=r(),{expect:j,userEvent:M,waitFor:N,within:P}=__STORYBOOK_MODULE_TEST__,F=e=>Object.entries(e).filter(([e])=>e!==`displayName`&&e!==`__docgenInfo`).map(([,e])=>e),I=[{initials:`AL`,color:m.Blue},{initials:`GH`,color:m.Green},{initials:`AT`,color:m.Purple},{initials:`KJ`,color:m.Orange},{initials:`LT`,color:m.Teal},{initials:`MH`,color:m.Magenta}],L=[{name:`Dennis Ritchie`,initials:`DR`,color:m.Red},{name:`Barbara Liskov`,initials:`BL`,color:m.Yellow}],R=({initials:e,color:t})=>(0,A.jsx)(g,{size:p.Size24,color:t,border:!1,children:e}),z=I.map(e=>(0,A.jsx)(g,{color:e.color,children:e.initials},e.initials)),B={parameters:{chromatic:{disableSnapshot:!0}},title:`Components/Data display/AvatarGroup`,component:O,tags:[`autodocs`],args:{children:z,overflowLabel:`+2`,overflowAriaLabel:`Show 2 more people`,overflowPeople:L.map(e=>({name:e.name,avatar:R(e)}))},argTypes:{size:{control:`select`,options:F(C)},surface:{control:`select`,options:F(w)},children:{control:!1},renderOverflow:{control:!1},overflowPeople:{control:`object`}}},V={},H={display:`flex`,flexDirection:`column`,alignItems:`flex-start`,gap:`calc(var(--padding-sm) * 2)`},U={render:e=>(0,A.jsx)(`div`,{style:H,children:F(C).map(t=>(0,A.jsx)(O,{...e,size:t},t))})},W={[w.Primary]:`var(--color-background-primary)`,[w.Canvas]:`var(--color-background-canvas)`,[w.Secondary]:`var(--color-background-secondary)`,[w.Tertiary]:`var(--color-background-tertiary)`,[w.PrimaryInverse]:`var(--color-background-primary-inverse)`,[w.CanvasInverse]:`var(--color-background-canvas-inverse)`,[w.None]:`transparent`},G={render:e=>(0,A.jsx)(`div`,{style:H,children:F(w).map(t=>(0,A.jsx)(`div`,{style:{background:W[t],padding:`var(--padding-sm)`},children:(0,A.jsx)(O,{...e,surface:t})},t))})},K={args:{children:z.slice(0,3),showOverflow:!1}},q=async e=>{let t=e.firstElementChild;return!t||(await N(()=>j(t.shadowRoot??t.firstElementChild).not.toBeNull(),{timeout:1e3}).catch(()=>void 0),!t.shadowRoot&&!t.firstElementChild)?null:t.shadowRoot??t},J={args:{renderOverflow:e=>(0,A.jsx)(v,{trigger:e,children:L.map(e=>(0,A.jsx)(b,{showAvatar:!0,avatar:R(e),children:e.name},e.name))})},play:async({canvasElement:e})=>{let t=await q(e);if(!t)return;let n=P(t);await M.click(await n.findByRole(`button`,{name:`Show 2 more people`}));let r=await n.findAllByRole(`menuitem`);await j(r.map(e=>e.textContent)).toEqual(L.map(e=>`${e.initials}${e.name}`))}},Y=e=>(0,A.jsx)(`div`,{style:H,children:F(w).flatMap(t=>F(C).map(n=>(0,A.jsx)(`div`,{style:{background:W[t],padding:`var(--padding-sm)`},children:(0,A.jsx)(O,{...e,surface:t,size:n})},`${t}-${n}`)))}),X={name:`AllVariants-Light`,tags:[`visual`],decorators:d.decorators,parameters:{...d.parameters,chromatic:{disableSnapshot:!1}},globals:{theme:i.Light},render:e=>Y(e)},Z={name:`AllVariants-Dark`,tags:[`visual`],decorators:d.decorators,parameters:{...d.parameters,chromatic:{disableSnapshot:!1}},globals:{theme:i.Dark},render:e=>Y(e)},Q=[`Default`,`Sizes`,`Surfaces`,`WithoutOverflow`,`WithOverflowMenu`,`AllVariantsLight`,`AllVariantsDark`],V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{}`,...V.parameters?.docs?.source},description:{story:`Six 32px avatars and an overflow count, on the canvas background. Start here. The overflow count
opens a menu of the remaining people.`,...V.parameters?.docs?.description}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  render: args => <div style={column}>
      {getEnumValues(AvatarGroupSize).map(size => <AvatarGroup key={size} {...args} size={size} />)}
    </div>
}`,...U.parameters?.docs?.source},description:{story:"`24px`, `32px` and `40px`. Every avatar and the overflow count take the group size.",...U.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  render: args => <div style={column}>
      {getEnumValues(AvatarGroupSurface).map(surface => <div key={surface} style={{
      background: SURFACE_BACKGROUND[surface],
      padding: 'var(--padding-sm)'
    }}>
          <AvatarGroup {...args} surface={surface} />
        </div>)}
    </div>
}`,...G.parameters?.docs?.source},description:{story:"Set `surface` to the background behind the group, so the ring around each avatar matches it and\nthe avatars look cut out of each other. Use `none` for no ring. The inverse surfaces also switch\nthe overflow count to inverse colors.",...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  args: {
    children: avatars.slice(0, 3),
    showOverflow: false
  }
}`,...K.parameters?.docs?.source},description:{story:"Turn `showOverflow` off when the group shows everyone.",...K.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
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
}`,...J.parameters?.docs?.source},description:{story:"Use `renderOverflow` to make the overflow count the trigger of a `Menu` (or `Popover`) that\nlists the people the group does not show, each row with the avatar and name of the person.",...J.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'AllVariants-Light',
  tags: ['visual'],
  decorators: bothDirections.decorators,
  parameters: {
    ...bothDirections.parameters,
    chromatic: {
      disableSnapshot: false
    }
  },
  globals: {
    theme: ThemeMode.Light
  },
  render: args => matrix(args)
}`,...X.parameters?.docs?.source},description:{story:`Every size on every surface in the light theme, for visual regression review. Not
documentation: learn from the axis stories above.
Shown in both text directions: left-to-right, then right-to-left.`,...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'AllVariants-Dark',
  tags: ['visual'],
  decorators: bothDirections.decorators,
  parameters: {
    ...bothDirections.parameters,
    chromatic: {
      disableSnapshot: false
    }
  },
  globals: {
    theme: ThemeMode.Dark
  },
  render: args => matrix(args)
}`,...Z.parameters?.docs?.source},description:{story:`Every size on every surface in the dark theme, for visual regression review. Not
documentation: learn from the axis stories above.
Shown in both text directions: left-to-right, then right-to-left.`,...Z.parameters?.docs?.description}}}})))()}$();export{Z as AllVariantsDark,X as AllVariantsLight,V as Default,U as Sizes,G as Surfaces,J as WithOverflowMenu,K as WithoutOverflow,Q as __namedExportsOrder,B as default};