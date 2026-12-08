import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{i as t,n,r}from"./iframe-CifS0uDu.js";import{n as i,t as a}from"./utils-BJiwLGs4.js";import{n as o,t as s}from"./information-CEulb-zu.js";import{n as c,r as l,t as u}from"./ListItem-DRmkYOnV.js";var d,f;function p(){return(p=e((()=>{i(),d=[{elem:`path`,attrs:{d:`M6.34 19H17.65V21H6.34z`,transform:`rotate(-45 11.995 20.002)`}},{elem:`path`,attrs:{d:`M17,30a1,1,0,0,1-.37-.07,1,1,0,0,1-.62-.79l-1-7,2-.28.75,5.27L21,24.52V17a1,1,0,0,1,.29-.71l4.07-4.07A8.94,8.94,0,0,0,28,5.86V4H26.14a8.94,8.94,0,0,0-6.36,2.64l-4.07,4.07A1,1,0,0,1,15,11H7.48L4.87,14.26l5.27.75-.28,2-7-1a1,1,0,0,1-.79-.62,1,1,0,0,1,.15-1l4-5A1,1,0,0,1,7,9h7.59l3.77-3.78A10.92,10.92,0,0,1,26.14,2H28a2,2,0,0,1,2,2V5.86a10.92,10.92,0,0,1-3.22,7.78L23,17.41V25a1,1,0,0,1-.38.78l-5,4A1,1,0,0,1,17,30Z`}}],f=a(`rocket`,`0 0 32 32`,d)})))()}var m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P;function F(){return(F=e((()=>{o(),p(),l(),r(),m=t(),h=e=>Object.entries(e).filter(([e])=>e!==`displayName`&&e!==`__docgenInfo`).map(([,e])=>e),g=`calc(var(--padding-md) * 20)`,_=({children:e})=>(0,m.jsx)(`div`,{style:{display:`flex`,flexDirection:`column`,width:g},children:e}),v={title:`Components/Data display/ListItem`,component:u,tags:[`autodocs`],args:{label:`Item 1`},argTypes:{size:{control:`select`,options:h(c)},icon:{control:!1},avatar:{control:!1},descriptionIcon:{control:!1},render:{control:!1},ref:{control:!1}},decorators:[(e,{tags:t})=>t.includes(`visual`)?e():(0,m.jsx)(_,{children:e()})]},y={args:{tabIndex:0}},b={render:e=>(0,m.jsx)(m.Fragment,{children:h(c).map(t=>(0,m.jsx)(u,{...e,size:t,label:t},t))})},x={args:{showIcon:!0,icon:(0,m.jsx)(f,{})}},S={args:{showAvatar:!0}},C={args:{showDescription:!0,description:`Optional`,showDescriptionIcon:!0,descriptionIcon:(0,m.jsx)(s,{})}},w={args:{showIndicator:!0,selected:!0}},T={args:{showDraggable:!0}},E={args:{showCheckbox:!0,checked:!0}},D={args:{showEndActions:!0,showShortcut:!0,shortcut:`⇧⌘K`,showSubmenuIndicator:!0}},O={render:e=>(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(u,{...e,showDivider:!0}),(0,m.jsx)(u,{...e,label:`Item 2`})]})},k={args:{disabled:!0}},A=[{name:`Default`,props:{}},{name:`Highlighted`,props:{"data-highlighted":``}},{name:`Selected`,props:{showIndicator:!0,selected:!0}},{name:`Indicator reserved`,props:{showIndicator:!0}},{name:`Icon`,props:{showIcon:!0,icon:(0,m.jsx)(f,{})}},{name:`Avatar`,props:{showAvatar:!0}},{name:`Description`,props:{showDescription:!0,description:`Optional`,showDescriptionIcon:!0,descriptionIcon:(0,m.jsx)(s,{})}},{name:`End actions`,props:{showEndActions:!0,showShortcut:!0,shortcut:`⇧⌘K`,showSubmenuIndicator:!0}},{name:`Draggable`,props:{showDraggable:!0}},{name:`Checkbox`,props:{showCheckbox:!0,checked:!0}},{name:`Divider`,props:{showDivider:!0}},{name:`Disabled`,props:{disabled:!0}}],j=h(c),M={name:`AllVariants-Light`,tags:[`visual`],globals:{theme:n.Light},render:e=>(0,m.jsx)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(${j.length}, ${g})`,gap:`calc(var(--padding-sm) * 2)`,alignItems:`start`},children:A.map(t=>j.map(n=>(0,m.jsx)(`div`,{children:(0,m.jsx)(u,{...e,...t.props,size:n,label:`${t.name}, ${n}`})},`${t.name}-${n}`)))})},N={name:`AllVariants-Dark`,tags:[`visual`],globals:{theme:n.Dark},render:M.render},P=[`Default`,`Sizes`,`WithIcon`,`WithAvatar`,`WithDescription`,`Selected`,`WithDraggable`,`WithCheckbox`,`WithEndActions`,`WithDivider`,`Disabled`,`AllVariantsLight`,`AllVariantsDark`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    tabIndex: 0
  }
}`,...y.parameters?.docs?.source},description:{story:`A plain row with a label. Start here: every other story turns one Figma property on. The story gives
the row \`tabIndex={0}\` so you can Tab to it and see the focus ring, hover it, or hold the mouse down
to see the active state. A row inside a Menu or Select is focusable on its own.`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: args => <>
      {values(ListItemSize).map(size => <ListItem key={size} {...args} size={size} label={size} />)}
    </>
}`,...b.parameters?.docs?.source},description:{story:"`medium` (36px, 14px text) is the default; `small` (30px, 12px text) suits dense lists. Figma `size`.",...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    showIcon: true,
    icon: <RocketIcon />
  }
}`,...x.parameters?.docs?.source},description:{story:"`showIcon` shows the `icon` node before the label. Figma `showIcon`, `icon`.",...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    showAvatar: true
  }
}`,...S.parameters?.docs?.source},description:{story:"`showAvatar` shows the avatar tile before the label; pass `avatar` to replace its default icon. Figma `showAvatar`.",...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    showDescription: true,
    description: 'Optional',
    showDescriptionIcon: true,
    descriptionIcon: <InformationIcon />
  }
}`,...C.parameters?.docs?.source},description:{story:"`showDescription` adds secondary text under the label; `showDescriptionIcon` puts an icon before it. Figma `showDescription`.",...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    showIndicator: true,
    selected: true
  }
}`,...w.parameters?.docs?.source},description:{story:"`showIndicator` reserves the checkmark column and `selected` shows the checkmark. Figma `showIndicator`, `selected`.",...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    showDraggable: true
  }
}`,...T.parameters?.docs?.source},description:{story:"`showDraggable` shows the drag handle at the start of the row. Figma `showDraggable`.",...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    showCheckbox: true,
    checked: true
  }
}`,...E.parameters?.docs?.source},description:{story:"`showCheckbox` shows the Enchanted Checkbox before the label, and `checked` sets whether it is\nchecked. It only displays the state: the row is the control. Figma `showCheckbox`.",...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    showEndActions: true,
    showShortcut: true,
    shortcut: '⇧⌘K',
    showSubmenuIndicator: true
  }
}`,...D.parameters?.docs?.source},description:{story:"`showEndActions` shows the end area; `showShortcut` and `showSubmenuIndicator` fill it. Figma `showEndActions`.",...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: args => <>
      <ListItem {...args} showDivider />
      <ListItem {...args} label="Item 2" />
    </>
}`,...O.parameters?.docs?.source},description:{story:"`showDivider` draws a line under the row to separate groups. Figma `showDivider`.",...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true
  }
}`,...k.parameters?.docs?.source},description:{story:"`disabled` dims the row and removes it from interaction. Figma `disabled`.",...k.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'AllVariants-Light',
  tags: ['visual'],
  globals: {
    theme: ThemeMode.Light
  },
  render: args => <div style={{
    display: 'grid',
    gridTemplateColumns: \`repeat(\${columns.length}, \${rowWidth})\`,
    gap: 'calc(var(--padding-sm) * 2)',
    alignItems: 'start'
  }}>
      {states.map(state => columns.map(size =>
    // A row with a divider renders two siblings; the wrapper keeps them in one grid cell.
    <div key={\`\${state.name}-\${size}\`}>
            <ListItem {...args} {...state.props} size={size} label={\`\${state.name}, \${size}\`} />
          </div>))}
    </div>
}`,...M.parameters?.docs?.source},description:{story:`Every state and size in the light theme, for visual regression review. Not
documentation: learn from the stories above. Focus is checked by hand.`,...M.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'AllVariants-Dark',
  tags: ['visual'],
  globals: {
    theme: ThemeMode.Dark
  },
  render: AllVariantsLight.render
}`,...N.parameters?.docs?.source},description:{story:`Every state and size in the dark theme, for visual regression review. Not
documentation: learn from the stories above. Focus is checked by hand.`,...N.parameters?.docs?.description}}}})))()}F();export{N as AllVariantsDark,M as AllVariantsLight,y as Default,k as Disabled,w as Selected,b as Sizes,S as WithAvatar,E as WithCheckbox,C as WithDescription,O as WithDivider,T as WithDraggable,D as WithEndActions,x as WithIcon,P as __namedExportsOrder,v as default};