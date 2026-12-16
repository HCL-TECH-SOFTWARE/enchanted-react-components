import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{a as t,i as n,r}from"./iframe-CcCLA2gH.js";import{n as i,t as a}from"./information-3a4ynkiE.js";import{n as o,r as s,t as c}from"./ListItem-CT244mk4.js";import{n as l,t as u}from"./rocket-D2JeDqdK.js";var d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j;function M(){return(M=e((()=>{i(),u(),s(),n(),d=t(),f=e=>Object.entries(e).filter(([e])=>e!==`displayName`&&e!==`__docgenInfo`).map(([,e])=>e),p=`calc(var(--padding-md) * 20)`,m=({children:e})=>(0,d.jsx)(`div`,{style:{display:`flex`,flexDirection:`column`,width:p},children:e}),h={parameters:{chromatic:{disableSnapshot:!0}},title:`Components/Data display/ListItem`,component:c,tags:[`autodocs`],args:{label:`Item 1`},argTypes:{size:{control:`select`,options:f(o)},icon:{control:!1},avatar:{control:!1},descriptionIcon:{control:!1},render:{control:!1},ref:{control:!1}},decorators:[(e,{tags:t})=>t.includes(`visual`)?e():(0,d.jsx)(m,{children:e()})]},g={args:{tabIndex:0}},_={render:e=>(0,d.jsx)(d.Fragment,{children:f(o).map(t=>(0,d.jsx)(c,{...e,size:t,label:t},t))})},v={args:{showIcon:!0,icon:(0,d.jsx)(l,{})}},y={args:{showAvatar:!0}},b={args:{showDescription:!0,description:`Optional`,showDescriptionIcon:!0,descriptionIcon:(0,d.jsx)(a,{})}},x={args:{showIndicator:!0,selected:!0}},S={args:{showDraggable:!0}},C={args:{showCheckbox:!0,checked:!0}},w={args:{showEndActions:!0,showShortcut:!0,shortcut:`⇧⌘K`,showSubmenuIndicator:!0}},T={render:e=>(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(c,{...e,showDivider:!0}),(0,d.jsx)(c,{...e,label:`Item 2`})]})},E={args:{disabled:!0}},D=[{name:`Default`,props:{}},{name:`Highlighted`,props:{"data-highlighted":``}},{name:`Selected`,props:{showIndicator:!0,selected:!0}},{name:`Indicator reserved`,props:{showIndicator:!0}},{name:`Icon`,props:{showIcon:!0,icon:(0,d.jsx)(l,{})}},{name:`Avatar`,props:{showAvatar:!0}},{name:`Description`,props:{showDescription:!0,description:`Optional`,showDescriptionIcon:!0,descriptionIcon:(0,d.jsx)(a,{})}},{name:`End actions`,props:{showEndActions:!0,showShortcut:!0,shortcut:`⇧⌘K`,showSubmenuIndicator:!0}},{name:`Draggable`,props:{showDraggable:!0}},{name:`Checkbox`,props:{showCheckbox:!0,checked:!0}},{name:`Divider`,props:{showDivider:!0}},{name:`Disabled`,props:{disabled:!0}}],O=f(o),k={parameters:{chromatic:{disableSnapshot:!1}},name:`AllVariants-Light`,tags:[`visual`],globals:{theme:r.Light},render:e=>(0,d.jsx)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(${O.length}, ${p})`,gap:`calc(var(--padding-sm) * 2)`,alignItems:`start`},children:D.map(t=>O.map(n=>(0,d.jsx)(`div`,{children:(0,d.jsx)(c,{...e,...t.props,size:n,label:`${t.name}, ${n}`})},`${t.name}-${n}`)))})},A={parameters:{chromatic:{disableSnapshot:!1}},name:`AllVariants-Dark`,tags:[`visual`],globals:{theme:r.Dark},render:k.render},j=[`Default`,`Sizes`,`WithIcon`,`WithAvatar`,`WithDescription`,`Selected`,`WithDraggable`,`WithCheckbox`,`WithEndActions`,`WithDivider`,`Disabled`,`AllVariantsLight`,`AllVariantsDark`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    tabIndex: 0
  }
}`,...g.parameters?.docs?.source},description:{story:`A plain row with a label. Start here: every other story turns one Figma property on. The story gives
the row \`tabIndex={0}\` so you can Tab to it and see the focus ring, hover it, or hold the mouse down
to see the active state. A row inside a Menu or Select is focusable on its own.`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: args => <>
      {values(ListItemSize).map(size => <ListItem key={size} {...args} size={size} label={size} />)}
    </>
}`,..._.parameters?.docs?.source},description:{story:"`medium` (36px, 14px text) is the default; `small` (30px, 12px text) suits dense lists. Figma `size`.",..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    showIcon: true,
    icon: <RocketIcon />
  }
}`,...v.parameters?.docs?.source},description:{story:"`showIcon` shows the `icon` node before the label. Figma `showIcon`, `icon`.",...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    showAvatar: true
  }
}`,...y.parameters?.docs?.source},description:{story:"`showAvatar` shows the avatar tile before the label; pass `avatar` to replace its default icon. Figma `showAvatar`.",...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    showDescription: true,
    description: 'Optional',
    showDescriptionIcon: true,
    descriptionIcon: <InformationIcon />
  }
}`,...b.parameters?.docs?.source},description:{story:"`showDescription` adds secondary text under the label; `showDescriptionIcon` puts an icon before it. Figma `showDescription`.",...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    showIndicator: true,
    selected: true
  }
}`,...x.parameters?.docs?.source},description:{story:"`showIndicator` reserves the checkmark column and `selected` shows the checkmark. Figma `showIndicator`, `selected`.",...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    showDraggable: true
  }
}`,...S.parameters?.docs?.source},description:{story:"`showDraggable` shows the drag handle at the start of the row. Figma `showDraggable`.",...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    showCheckbox: true,
    checked: true
  }
}`,...C.parameters?.docs?.source},description:{story:"`showCheckbox` shows the Enchanted Checkbox before the label, and `checked` sets whether it is\nchecked. It only displays the state: the row is the control. Figma `showCheckbox`.",...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    showEndActions: true,
    showShortcut: true,
    shortcut: '⇧⌘K',
    showSubmenuIndicator: true
  }
}`,...w.parameters?.docs?.source},description:{story:"`showEndActions` shows the end area; `showShortcut` and `showSubmenuIndicator` fill it. Figma `showEndActions`.",...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: args => <>
      <ListItem {...args} showDivider />
      <ListItem {...args} label="Item 2" />
    </>
}`,...T.parameters?.docs?.source},description:{story:"`showDivider` draws a line under the row to separate groups. Figma `showDivider`.",...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true
  }
}`,...E.parameters?.docs?.source},description:{story:"`disabled` dims the row and removes it from interaction. Figma `disabled`.",...E.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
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
}`,...k.parameters?.docs?.source},description:{story:`Every state and size in the light theme, for visual regression review. Not
documentation: learn from the stories above. Focus is checked by hand.`,...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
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
  render: AllVariantsLight.render
}`,...A.parameters?.docs?.source},description:{story:`Every state and size in the dark theme, for visual regression review. Not
documentation: learn from the stories above. Focus is checked by hand.`,...A.parameters?.docs?.description}}}})))()}M();export{A as AllVariantsDark,k as AllVariantsLight,g as Default,E as Disabled,x as Selected,_ as Sizes,y as WithAvatar,C as WithCheckbox,b as WithDescription,T as WithDivider,S as WithDraggable,w as WithEndActions,v as WithIcon,j as __namedExportsOrder,h as default};