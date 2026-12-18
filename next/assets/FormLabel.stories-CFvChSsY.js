import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{a as t,i as n,r}from"./iframe-BYVa2_rL.js";import{a as i,i as a,r as o,t as s}from"./Button-DOlhoFY2.js";import{n as c,t as l}from"./FieldRoot-DyKiJfEx.js";import{r as u,t as d}from"./TextField-2cxJ1R7n.js";import{n as f,t as p}from"./FormLabel-CjwNA1ou.js";var m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j;function M(){return(M=e((()=>{c(),n(),i(),u(),f(),m=t(),h=()=>(0,m.jsx)(s,{variant:a.Text,size:o.ExtraSmall,children:`Action`}),g=({children:e})=>(0,m.jsx)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`flex-start`,gap:`calc(var(--padding-sm) * 3)`},children:e}),_={parameters:{chromatic:{disableSnapshot:!0}},title:`Components/Inputs/FormLabel`,component:p,tags:[`autodocs`],args:{label:`Label`,style:{width:`calc(var(--padding-md) * 20)`}},decorators:[(e,{parameters:t})=>t.ownsField?e():(0,m.jsx)(l,{children:(0,m.jsx)(e,{})})],argTypes:{helpIcon:{control:!1},actions:{control:!1}}},v={},y={args:{required:!0}},b={args:{invalid:!0,showErrorIcon:!0}},x={args:{disabled:!0,helperText:`Helper text`}},S={args:{helperText:`Helper text`}},C={args:{label:`A label long enough that it has to wrap onto a second line`,helperText:`Helper text long enough that it has to wrap onto a second line`}},w={args:{label:`Label`.repeat(40),helperText:`Helper`.repeat(30),showHelpIcon:!0,showErrorIcon:!0,invalid:!0}},T={args:{showHelpIcon:!0}},E={args:{showActionButton:!0,actions:(0,m.jsx)(h,{})}},D={args:{showErrorIcon:!0,invalid:!0}},O={parameters:{ownsField:!0},render:({label:e,required:t,invalid:n,disabled:r,inverse:i,style:a,...o})=>(0,m.jsx)(d,{label:e,required:t,invalid:n,disabled:r,inverse:i,placeholder:`Placeholder`,style:a,labelProps:o})},k={parameters:{chromatic:{disableSnapshot:!1}},name:`AllVariants-Light`,tags:[`visual`],globals:{theme:r.Light},render:e=>(0,m.jsxs)(g,{children:[(0,m.jsx)(p,{...e}),(0,m.jsx)(p,{...e,required:!0}),(0,m.jsx)(p,{...e,invalid:!0,showErrorIcon:!0}),(0,m.jsx)(p,{...e,disabled:!0,helperText:`Helper text`}),(0,m.jsx)(p,{...e,helperText:`Helper text`}),(0,m.jsx)(p,{...e,showHelpIcon:!0}),(0,m.jsx)(p,{...e,showActionButton:!0,actions:(0,m.jsx)(h,{})})]})},A={parameters:{chromatic:{disableSnapshot:!1}},name:`AllVariants-Dark`,tags:[`visual`],globals:{theme:r.Dark},render:e=>(0,m.jsxs)(g,{children:[(0,m.jsx)(p,{...e}),(0,m.jsx)(p,{...e,required:!0}),(0,m.jsx)(p,{...e,invalid:!0,showErrorIcon:!0}),(0,m.jsx)(p,{...e,disabled:!0,helperText:`Helper text`}),(0,m.jsx)(p,{...e,helperText:`Helper text`}),(0,m.jsx)(p,{...e,showHelpIcon:!0}),(0,m.jsx)(p,{...e,showActionButton:!0,actions:(0,m.jsx)(h,{})})]})},j=[`Default`,`Required`,`Invalid`,`Disabled`,`WithHelperText`,`LongText`,`LongUnbrokenText`,`WithHelpIcon`,`WithAction`,`WithErrorIcon`,`WithControl`,`AllVariantsLight`,`AllVariantsDark`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{}`,...v.parameters?.docs?.source},description:{story:`The label above a form control. Start here: every other story changes one thing about it.`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    required: true
  }
}`,...y.parameters?.docs?.source},description:{story:"`required` adds an asterisk after the label. It is decoration; set `required` on the form control too. Figma `required`.",...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    invalid: true,
    showErrorIcon: true
  }
}`,...b.parameters?.docs?.source},description:{story:"`invalid` switches the label to the error color. Pair it with `showErrorIcon` for a warning icon. Figma `invalid`.",...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true,
    helperText: 'Helper text'
  }
}`,...x.parameters?.docs?.source},description:{story:"`disabled` dims the label and helper text. Figma `disabled`.",...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    helperText: 'Helper text'
  }
}`,...S.parameters?.docs?.source},description:{story:"Supporting text under the label, for context the label alone cannot give. Figma `helperText`.",...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'A label long enough that it has to wrap onto a second line',
    helperText: 'Helper text long enough that it has to wrap onto a second line'
  }
}`,...C.parameters?.docs?.source},description:{story:`A label and helper text longer than the row wrap to a new line instead of overflowing.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Label'.repeat(40),
    helperText: 'Helper'.repeat(30),
    showHelpIcon: true,
    showErrorIcon: true,
    invalid: true
  }
}`,...w.parameters?.docs?.source},description:{story:`A label with no spaces breaks mid-word so it stays inside the row and the icons keep their place.`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    showHelpIcon: true
  }
}`,...T.parameters?.docs?.source},description:{story:"`showHelpIcon` shows a help icon next to the label; pass `helpIcon` to swap in a button that opens a tooltip. Figma `showHelpIcon`.",...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    showActionButton: true,
    actions: <ActionButton />
  }
}`,...E.parameters?.docs?.source},description:{story:'`actions` puts a link or text button at the end of the row, such as "Forgot password". Figma `showActionButton`.',...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    showErrorIcon: true,
    invalid: true
  }
}`,...D.parameters?.docs?.source},description:{story:"`showErrorIcon` shows a warning icon at the end of the row, for a field that failed validation. Figma `showErrorIcon`.",...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  parameters: {
    ownsField: true
  },
  render: ({
    label,
    required,
    invalid,
    disabled,
    inverse,
    style,
    ...labelProps
  }) => <TextField label={label} required={required} invalid={invalid} disabled={disabled} inverse={inverse} placeholder="Placeholder" style={style} labelProps={labelProps} />
}`,...O.parameters?.docs?.source},description:{story:"The label names the control and takes the focus color while the control has focus. It is shown\nwith a TextField, which renders a FormLabel for its `label` and brings its own Base UI `Field.Root`.\nThe story args that FormLabel shares with TextField go to the field; the rest go to `labelProps`.",...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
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
  render: args => <Row>
      <FormLabel {...args} />
      <FormLabel {...args} required />
      <FormLabel {...args} invalid showErrorIcon />
      <FormLabel {...args} disabled helperText="Helper text" />
      <FormLabel {...args} helperText="Helper text" />
      <FormLabel {...args} showHelpIcon />
      <FormLabel {...args} showActionButton actions={<ActionButton />} />
    </Row>
}`,...k.parameters?.docs?.source},description:{story:`Every state and option in the light theme, for visual regression review.`,...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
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
  render: args => <Row>
      <FormLabel {...args} />
      <FormLabel {...args} required />
      <FormLabel {...args} invalid showErrorIcon />
      <FormLabel {...args} disabled helperText="Helper text" />
      <FormLabel {...args} helperText="Helper text" />
      <FormLabel {...args} showHelpIcon />
      <FormLabel {...args} showActionButton actions={<ActionButton />} />
    </Row>
}`,...A.parameters?.docs?.source},description:{story:`Every state and option in the dark theme, for visual regression review.`,...A.parameters?.docs?.description}}}})))()}M();export{A as AllVariantsDark,k as AllVariantsLight,v as Default,x as Disabled,b as Invalid,C as LongText,w as LongUnbrokenText,y as Required,E as WithAction,O as WithControl,D as WithErrorIcon,T as WithHelpIcon,S as WithHelperText,j as __namedExportsOrder,_ as default};