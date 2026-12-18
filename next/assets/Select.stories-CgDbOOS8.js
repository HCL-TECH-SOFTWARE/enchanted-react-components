import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./react-DlPsW1c0.js";import{a as n,i as r,r as i}from"./iframe-BYVa2_rL.js";import{n as a,r as o,t as s}from"./Select-BsDadyhV.js";var c,l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k;function A(){return(A=e((()=>{c=t(),o(),r(),l=n(),u=e=>Object.entries(e).filter(([e])=>e!==`displayName`&&e!==`__docgenInfo`).map(([,e])=>e),d=`calc(var(--padding-md) * 20)`,f=[{value:`item-1`,label:`Item 1`},{value:`item-2`,label:`Item 2`},{value:`item-3`,label:`Item 3`},{value:`item-4`,label:`Item 4`}],p=({children:e})=>(0,l.jsx)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`flex-start`,gap:`calc(var(--padding-sm) * 2)`},children:e}),m={parameters:{chromatic:{disableSnapshot:!0}},title:`Components/Inputs/Select`,component:s,tags:[`autodocs`],args:{label:`Label`,placeholder:`Placeholder`,options:f,style:{width:d}},argTypes:{size:{control:`select`,options:u(a)},options:{control:!1},menu:{control:!1},labelProps:{control:!1}}},h={},g={render:e=>(0,l.jsx)(p,{children:u(a).map(t=>(0,l.jsx)(s,{...e,size:t,label:t},t))})},_={args:{defaultValue:`item-2`}},v={args:{defaultOpen:!0,defaultValue:`item-2`}},y={args:{invalid:!0,errorMessage:`Error message`}},b={args:{disabled:!0}},x={args:{readOnly:!0,defaultValue:`item-2`}},S={args:{required:!0}},C={args:{helperText:`This is a helper text.`}},w={parameters:{chromatic:{disableSnapshot:!0}},render:e=>{let[t,n]=(0,c.useState)(`item-1`);return(0,l.jsx)(s,{...e,value:t,onValueChange:n,helperText:`Chosen: ${f.find(e=>e.value===t)?.label??`none`}`})}},T=[{name:`Default`,props:{}},{name:`Filled`,props:{defaultValue:`item-2`}},{name:`Invalid`,props:{invalid:!0,errorMessage:`Error message`}},{name:`Invalid filled`,props:{invalid:!0,errorMessage:`Error message`,defaultValue:`item-2`}},{name:`Disabled`,props:{disabled:!0}},{name:`Disabled filled`,props:{disabled:!0,defaultValue:`item-2`}},{name:`Read only`,props:{readOnly:!0,defaultValue:`item-2`}}],E=[{name:`Medium`,props:{size:a.Medium}},{name:`Small`,props:{size:a.Small}}],D={parameters:{chromatic:{disableSnapshot:!1}},name:`AllVariants-Light`,tags:[`visual`],globals:{theme:i.Light},render:e=>(0,l.jsx)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(${E.length}, ${d})`,gap:`calc(var(--padding-sm) * 3) calc(var(--padding-sm) * 2)`,alignItems:`start`},children:T.map(t=>E.map(n=>(0,l.jsx)(s,{...e,...n.props,...t.props,inverse:!1,label:`${t.name}, ${n.name}`},`${t.name}-${n.name}`)))})},O={parameters:{chromatic:{disableSnapshot:!1}},name:`AllVariants-Dark`,tags:[`visual`],globals:{theme:i.Dark},render:e=>(0,l.jsx)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(${E.length}, ${d})`,gap:`calc(var(--padding-sm) * 3) calc(var(--padding-sm) * 2)`,alignItems:`start`},children:T.map(t=>E.map(n=>(0,l.jsx)(s,{...e,...n.props,...t.props,inverse:!1,label:`${t.name}, ${n.name}`},`${t.name}-${n.name}`)))})},k=[`Default`,`Sizes`,`Filled`,`Open`,`Invalid`,`Disabled`,`ReadOnly`,`Required`,`WithHelperText`,`Controlled`,`AllVariantsLight`,`AllVariantsDark`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{}`,...h.parameters?.docs?.source},description:{story:`A labelled, empty select with four options. Start here: every other story changes one thing about it.`,...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: args => <Row>
      {values(SelectSize).map(size => <Select key={size} {...args} size={size} label={size} />)}
    </Row>
}`,...g.parameters?.docs?.source},description:{story:"`medium` is the default; `small` suits dense layouts such as table cells and toolbars. Figma `size`.",...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    defaultValue: 'item-2'
  }
}`,..._.parameters?.docs?.source},description:{story:"`defaultValue` (or `value`) chooses an option, whose label then shows in the trigger.",..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    defaultOpen: true,
    defaultValue: 'item-2'
  }
}`,...v.parameters?.docs?.source},description:{story:"`defaultOpen` shows the popup list; the caret points up while it is open. Figma `open`.",...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    invalid: true,
    errorMessage: 'Error message'
  }
}`,...y.parameters?.docs?.source},description:{story:"`invalid` switches to error colors, adds the warning icon and shows the `errorMessage`. Figma `invalid`.",...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true
  }
}`,...b.parameters?.docs?.source},description:{story:"`disabled` blocks interaction and dims the field and label. Figma `disabled`.",...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    readOnly: true,
    defaultValue: 'item-2'
  }
}`,...x.parameters?.docs?.source},description:{story:"`readOnly` shows the chosen option as plain text, without a border, fill or caret. Figma `readOnly`.",...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    required: true
  }
}`,...S.parameters?.docs?.source},description:{story:"`required` adds the asterisk after the label and marks the select required.",...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    helperText: 'This is a helper text.'
  }
}`,...C.parameters?.docs?.source},description:{story:"Supporting text under the field, for context the label alone cannot give. Figma `helperText`.",...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  parameters: {
    chromatic: {
      disableSnapshot: true
    }
  },
  render: args => {
    const [value, setValue] = useState<string | null>('item-1');
    return <Select {...args} value={value} onValueChange={setValue} helperText={\`Chosen: \${options.find(option => option.value === value)?.label ?? 'none'}\`} />;
  }
}`,...w.parameters?.docs?.source},description:{story:"Controlled use: the parent owns `value` and updates it from `onValueChange`, for example to validate\non change or enable an action once a value is chosen. It documents the API for developers and has no\nFigma state, so Chromatic does not snapshot it.",...w.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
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
    gridTemplateColumns: \`repeat(\${columns.length}, \${fieldWidth})\`,
    gap: 'calc(var(--padding-sm) * 3) calc(var(--padding-sm) * 2)',
    alignItems: 'start'
  }}>
      {states.map(state => columns.map(column => <Select key={\`\${state.name}-\${column.name}\`} {...args} {...column.props} {...state.props} inverse={false} label={\`\${state.name}, \${column.name}\`} />))}
    </div>
}`,...D.parameters?.docs?.source},description:{story:`Every state and size in the light theme, for visual regression review. Not
documentation: learn from the stories above. The open popup, hover and focus are checked by hand.`,...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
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
  render: args => <div style={{
    display: 'grid',
    gridTemplateColumns: \`repeat(\${columns.length}, \${fieldWidth})\`,
    gap: 'calc(var(--padding-sm) * 3) calc(var(--padding-sm) * 2)',
    alignItems: 'start'
  }}>
      {states.map(state => columns.map(column => <Select key={\`\${state.name}-\${column.name}\`} {...args} {...column.props} {...state.props} inverse={false} label={\`\${state.name}, \${column.name}\`} />))}
    </div>
}`,...O.parameters?.docs?.source},description:{story:`Every state and size in the dark theme, for visual regression review. Not
documentation: learn from the stories above. The open popup, hover and focus are checked by hand.`,...O.parameters?.docs?.description}}}})))()}A();export{O as AllVariantsDark,D as AllVariantsLight,w as Controlled,h as Default,b as Disabled,_ as Filled,y as Invalid,v as Open,x as ReadOnly,S as Required,g as Sizes,C as WithHelperText,k as __namedExportsOrder,m as default};