import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{c as t,l as n,o as r}from"./iframe-DL16QmS5.js";import{n as i,t as a}from"./information-68Af-pcL.js";import{n as o,t as s}from"./withBothDirections-CcFACDvk.js";import{n as c,r as l,t as u}from"./ListItem-BdGo0sLg.js";import{n as d,t as f}from"./rocket-D7hWnL4p.js";var p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N;function P(){return(P=e((()=>{i(),f(),l(),t(),o(),p=n(),m=e=>Object.entries(e).filter(([e])=>e!==`displayName`&&e!==`__docgenInfo`).map(([,e])=>e),h=`calc(var(--padding-md) * 20)`,g=({children:e})=>(0,p.jsx)(`div`,{style:{display:`flex`,flexDirection:`column`,width:h},children:e}),_={parameters:{chromatic:{disableSnapshot:!0}},title:`Components/Data display/ListItem`,component:u,tags:[`autodocs`],args:{label:`Item 1`},argTypes:{size:{control:`select`,options:m(c)},icon:{control:!1},avatar:{control:!1},descriptionIcon:{control:!1},render:{control:!1},ref:{control:!1}},decorators:[(e,{tags:t})=>t.includes(`visual`)?e():(0,p.jsx)(g,{children:e()})]},v={args:{tabIndex:0}},y={render:e=>(0,p.jsx)(p.Fragment,{children:m(c).map(t=>(0,p.jsx)(u,{...e,size:t,label:t},t))})},b={args:{showIcon:!0,icon:(0,p.jsx)(d,{})}},x={args:{showAvatar:!0}},S={args:{showDescription:!0,description:`Optional`,showDescriptionIcon:!0,descriptionIcon:(0,p.jsx)(a,{})}},C={args:{showIndicator:!0,selected:!0}},w={args:{showDraggable:!0}},T={args:{showCheckbox:!0,checked:!0}},E={args:{showEndActions:!0,showShortcut:!0,shortcut:`⇧⌘K`,showSubmenuIndicator:!0}},D={render:e=>(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(u,{...e,showDivider:!0}),(0,p.jsx)(u,{...e,label:`Item 2`})]})},O={args:{disabled:!0}},k=[{name:`Default`,props:{}},{name:`Highlighted`,props:{"data-highlighted":``}},{name:`Selected`,props:{showIndicator:!0,selected:!0}},{name:`Indicator reserved`,props:{showIndicator:!0}},{name:`Icon`,props:{showIcon:!0,icon:(0,p.jsx)(d,{})}},{name:`Avatar`,props:{showAvatar:!0}},{name:`Description`,props:{showDescription:!0,description:`Optional`,showDescriptionIcon:!0,descriptionIcon:(0,p.jsx)(a,{})}},{name:`End actions`,props:{showEndActions:!0,showShortcut:!0,shortcut:`⇧⌘K`,showSubmenuIndicator:!0}},{name:`Draggable`,props:{showDraggable:!0}},{name:`Checkbox`,props:{showCheckbox:!0,checked:!0}},{name:`Divider`,props:{showDivider:!0}},{name:`Disabled`,props:{disabled:!0}}],A=m(c),j={parameters:{...s.parameters,chromatic:{disableSnapshot:!1}},name:`AllVariants-Light`,tags:[`visual`],decorators:s.decorators,globals:{theme:r.Light},render:e=>(0,p.jsx)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(${A.length}, ${h})`,gap:`calc(var(--padding-sm) * 2)`,alignItems:`start`},children:k.map(t=>A.map(n=>(0,p.jsx)(`div`,{children:(0,p.jsx)(u,{...e,...t.props,size:n,label:`${t.name}, ${n}`})},`${t.name}-${n}`)))})},M={parameters:{...s.parameters,chromatic:{disableSnapshot:!1}},name:`AllVariants-Dark`,tags:[`visual`],decorators:s.decorators,globals:{theme:r.Dark},render:j.render},N=[`Default`,`Sizes`,`WithIcon`,`WithAvatar`,`WithDescription`,`Selected`,`WithDraggable`,`WithCheckbox`,`WithEndActions`,`WithDivider`,`Disabled`,`AllVariantsLight`,`AllVariantsDark`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    tabIndex: 0
  }
}`,...v.parameters?.docs?.source},description:{story:`A plain row with a label. Start here: every other story turns one Figma property on. The story gives
the row \`tabIndex={0}\` so you can Tab to it and see the focus ring, hover it, or hold the mouse down
to see the active state. A row inside a Menu or Select is focusable on its own.`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: args => <>
      {values(ListItemSize).map(size => <ListItem key={size} {...args} size={size} label={size} />)}
    </>
}`,...y.parameters?.docs?.source},description:{story:"`medium` (36px, 14px text) is the default; `small` (30px, 12px text) suits dense lists. Figma `size`.",...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    showIcon: true,
    icon: <RocketIcon />
  }
}`,...b.parameters?.docs?.source},description:{story:"`showIcon` shows the `icon` node before the label. Figma `showIcon`, `icon`.",...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    showAvatar: true
  }
}`,...x.parameters?.docs?.source},description:{story:"`showAvatar` shows the avatar tile before the label; pass `avatar` to replace its default icon. Figma `showAvatar`.",...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    showDescription: true,
    description: 'Optional',
    showDescriptionIcon: true,
    descriptionIcon: <InformationIcon />
  }
}`,...S.parameters?.docs?.source},description:{story:"`showDescription` adds secondary text under the label; `showDescriptionIcon` puts an icon before it. Figma `showDescription`.",...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    showIndicator: true,
    selected: true
  }
}`,...C.parameters?.docs?.source},description:{story:"`showIndicator` reserves the checkmark column and `selected` shows the checkmark. Figma `showIndicator`, `selected`.",...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    showDraggable: true
  }
}`,...w.parameters?.docs?.source},description:{story:"`showDraggable` shows the drag handle at the start of the row. Figma `showDraggable`.",...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    showCheckbox: true,
    checked: true
  }
}`,...T.parameters?.docs?.source},description:{story:"`showCheckbox` shows the Enchanted Checkbox before the label, and `checked` sets whether it is\nchecked. It only displays the state: the row is the control. Figma `showCheckbox`.",...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    showEndActions: true,
    showShortcut: true,
    shortcut: '⇧⌘K',
    showSubmenuIndicator: true
  }
}`,...E.parameters?.docs?.source},description:{story:"`showEndActions` shows the end area; `showShortcut` and `showSubmenuIndicator` fill it. Figma `showEndActions`.",...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: args => <>
      <ListItem {...args} showDivider />
      <ListItem {...args} label="Item 2" />
    </>
}`,...D.parameters?.docs?.source},description:{story:"`showDivider` draws a line under the row to separate groups. Figma `showDivider`.",...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true
  }
}`,...O.parameters?.docs?.source},description:{story:"`disabled` dims the row and removes it from interaction. Figma `disabled`.",...O.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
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
}`,...j.parameters?.docs?.source},description:{story:`Every state and size in the light theme, for visual regression review. Not
documentation: learn from the stories above. Focus is checked by hand.
Shown in both text directions: left-to-right, then right-to-left.`,...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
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
  render: AllVariantsLight.render
}`,...M.parameters?.docs?.source},description:{story:`Every state and size in the dark theme, for visual regression review. Not
documentation: learn from the stories above. Focus is checked by hand.
Shown in both text directions: left-to-right, then right-to-left.`,...M.parameters?.docs?.description}}}})))()}P();export{M as AllVariantsDark,j as AllVariantsLight,v as Default,O as Disabled,C as Selected,y as Sizes,x as WithAvatar,T as WithCheckbox,S as WithDescription,D as WithDivider,w as WithDraggable,E as WithEndActions,b as WithIcon,N as __namedExportsOrder,_ as default};