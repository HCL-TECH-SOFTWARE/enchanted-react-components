import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./react-DlPsW1c0.js";import{c as n,l as r,o as i}from"./iframe-DL16QmS5.js";import{n as a,t as o}from"./withBothDirections-CcFACDvk.js";import{n as s,r as c,t as l}from"./Select-DksTySE-.js";var u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j;function M(){return(M=e((()=>{u=t(),c(),n(),a(),d=r(),f=e=>Object.entries(e).filter(([e])=>e!==`displayName`&&e!==`__docgenInfo`).map(([,e])=>e),p=`calc(var(--padding-md) * 20)`,m=[{value:`item-1`,label:`Item 1`},{value:`item-2`,label:`Item 2`},{value:`item-3`,label:`Item 3`},{value:`item-4`,label:`Item 4`}],h=({children:e})=>(0,d.jsx)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`flex-start`,gap:`calc(var(--padding-sm) * 2)`},children:e}),g={parameters:{chromatic:{disableSnapshot:!0}},title:`Components/Inputs/Select`,component:l,tags:[`autodocs`],args:{label:`Label`,placeholder:`Placeholder`,options:m,style:{width:p}},argTypes:{size:{control:`select`,options:f(s)},options:{control:!1},menu:{control:!1},labelProps:{control:!1}}},_={},v={render:e=>(0,d.jsx)(h,{children:f(s).map(t=>(0,d.jsx)(l,{...e,size:t,label:t},t))})},y={args:{defaultValue:`item-2`}},b={args:{defaultOpen:!0,defaultValue:`item-2`}},x={args:{invalid:!0,errorMessage:`Error message`}},S={args:{disabled:!0}},C={args:{readOnly:!0,defaultValue:`item-2`}},w={args:{required:!0}},T={args:{helperText:`This is a helper text.`}},E={parameters:{chromatic:{disableSnapshot:!0}},render:e=>{let[t,n]=(0,u.useState)(`item-1`);return(0,d.jsx)(l,{...e,value:t,onValueChange:n,helperText:`Chosen: ${m.find(e=>e.value===t)?.label??`none`}`})}},D=[{name:`Default`,props:{}},{name:`Filled`,props:{defaultValue:`item-2`}},{name:`Invalid`,props:{invalid:!0,errorMessage:`Error message`}},{name:`Invalid filled`,props:{invalid:!0,errorMessage:`Error message`,defaultValue:`item-2`}},{name:`Disabled`,props:{disabled:!0}},{name:`Disabled filled`,props:{disabled:!0,defaultValue:`item-2`}},{name:`Read only`,props:{readOnly:!0,defaultValue:`item-2`}}],O=[{name:`Medium`,props:{size:s.Medium}},{name:`Small`,props:{size:s.Small}}],k={parameters:{...o.parameters,chromatic:{disableSnapshot:!1}},name:`AllVariants-Light`,tags:[`visual`],decorators:o.decorators,globals:{theme:i.Light},render:e=>(0,d.jsx)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(${O.length}, ${p})`,gap:`calc(var(--padding-sm) * 3) calc(var(--padding-sm) * 2)`,alignItems:`start`},children:D.map(t=>O.map(n=>(0,d.jsx)(l,{...e,...n.props,...t.props,inverse:!1,label:`${t.name}, ${n.name}`},`${t.name}-${n.name}`)))})},A={parameters:{...o.parameters,chromatic:{disableSnapshot:!1}},name:`AllVariants-Dark`,tags:[`visual`],decorators:o.decorators,globals:{theme:i.Dark},render:e=>(0,d.jsx)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(${O.length}, ${p})`,gap:`calc(var(--padding-sm) * 3) calc(var(--padding-sm) * 2)`,alignItems:`start`},children:D.map(t=>O.map(n=>(0,d.jsx)(l,{...e,...n.props,...t.props,inverse:!1,label:`${t.name}, ${n.name}`},`${t.name}-${n.name}`)))})},j=[`Default`,`Sizes`,`Filled`,`Open`,`Invalid`,`Disabled`,`ReadOnly`,`Required`,`WithHelperText`,`Controlled`,`AllVariantsLight`,`AllVariantsDark`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{}`,..._.parameters?.docs?.source},description:{story:`A labelled, empty select with four options. Start here: every other story changes one thing about it.`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: args => <Row>
      {values(SelectSize).map(size => <Select key={size} {...args} size={size} label={size} />)}
    </Row>
}`,...v.parameters?.docs?.source},description:{story:"`medium` is the default; `small` suits dense layouts such as table cells and toolbars. Figma `size`.",...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    defaultValue: 'item-2'
  }
}`,...y.parameters?.docs?.source},description:{story:"`defaultValue` (or `value`) chooses an option, whose label then shows in the trigger.",...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    defaultOpen: true,
    defaultValue: 'item-2'
  }
}`,...b.parameters?.docs?.source},description:{story:"`defaultOpen` shows the popup list; the caret points up while it is open. Figma `open`.",...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    invalid: true,
    errorMessage: 'Error message'
  }
}`,...x.parameters?.docs?.source},description:{story:"`invalid` switches to error colors, adds the warning icon and shows the `errorMessage`. Figma `invalid`.",...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true
  }
}`,...S.parameters?.docs?.source},description:{story:"`disabled` blocks interaction and dims the field and label. Figma `disabled`.",...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    readOnly: true,
    defaultValue: 'item-2'
  }
}`,...C.parameters?.docs?.source},description:{story:"`readOnly` shows the chosen option as plain text, without a border, fill or caret. Figma `readOnly`.",...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    required: true
  }
}`,...w.parameters?.docs?.source},description:{story:"`required` adds the asterisk after the label and marks the select required.",...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    helperText: 'This is a helper text.'
  }
}`,...T.parameters?.docs?.source},description:{story:"Supporting text under the field, for context the label alone cannot give. Figma `helperText`.",...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  parameters: {
    chromatic: {
      disableSnapshot: true
    }
  },
  render: args => {
    const [value, setValue] = useState<string | null>('item-1');
    return <Select {...args} value={value} onValueChange={setValue} helperText={\`Chosen: \${options.find(option => option.value === value)?.label ?? 'none'}\`} />;
  }
}`,...E.parameters?.docs?.source},description:{story:"Controlled use: the parent owns `value` and updates it from `onValueChange`, for example to validate\non change or enable an action once a value is chosen. It documents the API for developers and has no\nFigma state, so Chromatic does not snapshot it.",...E.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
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
    gridTemplateColumns: \`repeat(\${columns.length}, \${fieldWidth})\`,
    gap: 'calc(var(--padding-sm) * 3) calc(var(--padding-sm) * 2)',
    alignItems: 'start'
  }}>
      {states.map(state => columns.map(column => <Select key={\`\${state.name}-\${column.name}\`} {...args} {...column.props} {...state.props} inverse={false} label={\`\${state.name}, \${column.name}\`} />))}
    </div>
}`,...k.parameters?.docs?.source},description:{story:`Every state and size in the light theme, for visual regression review. Not
documentation: learn from the stories above. The open popup, hover and focus are checked by hand.
Shown in both text directions: left-to-right, then right-to-left.`,...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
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
  render: args => <div style={{
    display: 'grid',
    gridTemplateColumns: \`repeat(\${columns.length}, \${fieldWidth})\`,
    gap: 'calc(var(--padding-sm) * 3) calc(var(--padding-sm) * 2)',
    alignItems: 'start'
  }}>
      {states.map(state => columns.map(column => <Select key={\`\${state.name}-\${column.name}\`} {...args} {...column.props} {...state.props} inverse={false} label={\`\${state.name}, \${column.name}\`} />))}
    </div>
}`,...A.parameters?.docs?.source},description:{story:`Every state and size in the dark theme, for visual regression review. Not
documentation: learn from the stories above. The open popup, hover and focus are checked by hand.
Shown in both text directions: left-to-right, then right-to-left.`,...A.parameters?.docs?.description}}}})))()}M();export{A as AllVariantsDark,k as AllVariantsLight,E as Controlled,_ as Default,S as Disabled,y as Filled,x as Invalid,b as Open,C as ReadOnly,w as Required,v as Sizes,T as WithHelperText,j as __namedExportsOrder,g as default};