import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{c as t,l as n,o as r}from"./iframe-DL16QmS5.js";import{a as i,i as a,r as o,t as s}from"./Button-DcaQhKZ3.js";import{n as c,t as l}from"./withBothDirections-CcFACDvk.js";import{n as u,t as d}from"./FieldRoot-D2zzQpLr.js";import{r as f,t as p}from"./TextField-DZpOPFVu.js";import{n as m,t as h}from"./FormLabel-DFZ8t97p.js";var g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N;function P(){return(P=e((()=>{u(),t(),c(),i(),f(),m(),g=n(),_=()=>(0,g.jsx)(s,{variant:a.Text,size:o.ExtraSmall,children:`Action`}),v=({children:e})=>(0,g.jsx)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`flex-start`,gap:`calc(var(--padding-sm) * 3)`},children:e}),y={parameters:{chromatic:{disableSnapshot:!0}},title:`Components/Inputs/FormLabel`,component:h,tags:[`autodocs`],args:{label:`Label`,style:{width:`calc(var(--padding-md) * 20)`}},decorators:[(e,{parameters:t})=>t.ownsField?e():(0,g.jsx)(d,{children:(0,g.jsx)(e,{})})],argTypes:{helpIcon:{control:!1},actions:{control:!1}}},b={},x={args:{required:!0}},S={args:{invalid:!0,showErrorIcon:!0}},C={args:{disabled:!0,helperText:`Helper text`}},w={args:{helperText:`Helper text`}},T={args:{label:`A label long enough that it has to wrap onto a second line`,helperText:`Helper text long enough that it has to wrap onto a second line`}},E={args:{label:`Label`.repeat(40),helperText:`Helper`.repeat(30),showHelpIcon:!0,showErrorIcon:!0,invalid:!0}},D={args:{showHelpIcon:!0}},O={args:{showActionButton:!0,actions:(0,g.jsx)(_,{})}},k={args:{showErrorIcon:!0,invalid:!0}},A={parameters:{ownsField:!0},render:({label:e,required:t,invalid:n,disabled:r,inverse:i,style:a,...o})=>(0,g.jsx)(p,{label:e,required:t,invalid:n,disabled:r,inverse:i,placeholder:`Placeholder`,style:a,labelProps:o})},j={parameters:{...l.parameters,chromatic:{disableSnapshot:!1}},name:`AllVariants-Light`,tags:[`visual`],decorators:l.decorators,globals:{theme:r.Light},render:e=>(0,g.jsxs)(v,{children:[(0,g.jsx)(h,{...e}),(0,g.jsx)(h,{...e,required:!0}),(0,g.jsx)(h,{...e,invalid:!0,showErrorIcon:!0}),(0,g.jsx)(h,{...e,disabled:!0,helperText:`Helper text`}),(0,g.jsx)(h,{...e,helperText:`Helper text`}),(0,g.jsx)(h,{...e,showHelpIcon:!0}),(0,g.jsx)(h,{...e,showActionButton:!0,actions:(0,g.jsx)(_,{})})]})},M={parameters:{...l.parameters,chromatic:{disableSnapshot:!1}},name:`AllVariants-Dark`,tags:[`visual`],decorators:l.decorators,globals:{theme:r.Dark},render:e=>(0,g.jsxs)(v,{children:[(0,g.jsx)(h,{...e}),(0,g.jsx)(h,{...e,required:!0}),(0,g.jsx)(h,{...e,invalid:!0,showErrorIcon:!0}),(0,g.jsx)(h,{...e,disabled:!0,helperText:`Helper text`}),(0,g.jsx)(h,{...e,helperText:`Helper text`}),(0,g.jsx)(h,{...e,showHelpIcon:!0}),(0,g.jsx)(h,{...e,showActionButton:!0,actions:(0,g.jsx)(_,{})})]})},N=[`Default`,`Required`,`Invalid`,`Disabled`,`WithHelperText`,`LongText`,`LongUnbrokenText`,`WithHelpIcon`,`WithAction`,`WithErrorIcon`,`WithControl`,`AllVariantsLight`,`AllVariantsDark`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{}`,...b.parameters?.docs?.source},description:{story:`The label above a form control. Start here: every other story changes one thing about it.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    required: true
  }
}`,...x.parameters?.docs?.source},description:{story:"`required` adds an asterisk after the label. It is decoration; set `required` on the form control too. Figma `required`.",...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    invalid: true,
    showErrorIcon: true
  }
}`,...S.parameters?.docs?.source},description:{story:"`invalid` switches the label to the error color. Pair it with `showErrorIcon` for a warning icon. Figma `invalid`.",...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true,
    helperText: 'Helper text'
  }
}`,...C.parameters?.docs?.source},description:{story:"`disabled` dims the label and helper text. Figma `disabled`.",...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    helperText: 'Helper text'
  }
}`,...w.parameters?.docs?.source},description:{story:"Supporting text under the label, for context the label alone cannot give. Figma `helperText`.",...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'A label long enough that it has to wrap onto a second line',
    helperText: 'Helper text long enough that it has to wrap onto a second line'
  }
}`,...T.parameters?.docs?.source},description:{story:`A label and helper text longer than the row wrap to a new line instead of overflowing.`,...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Label'.repeat(40),
    helperText: 'Helper'.repeat(30),
    showHelpIcon: true,
    showErrorIcon: true,
    invalid: true
  }
}`,...E.parameters?.docs?.source},description:{story:`A label with no spaces breaks mid-word so it stays inside the row and the icons keep their place.`,...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    showHelpIcon: true
  }
}`,...D.parameters?.docs?.source},description:{story:"`showHelpIcon` shows a help icon next to the label; pass `helpIcon` to swap in a button that opens a tooltip. Figma `showHelpIcon`.",...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    showActionButton: true,
    actions: <ActionButton />
  }
}`,...O.parameters?.docs?.source},description:{story:'`actions` puts a link or text button at the end of the row, such as "Forgot password". Figma `showActionButton`.',...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    showErrorIcon: true,
    invalid: true
  }
}`,...k.parameters?.docs?.source},description:{story:"`showErrorIcon` shows a warning icon at the end of the row, for a field that failed validation. Figma `showErrorIcon`.",...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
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
}`,...A.parameters?.docs?.source},description:{story:"The label names the control and takes the focus color while the control has focus. It is shown\nwith a TextField, which renders a FormLabel for its `label` and brings its own Base UI `Field.Root`.\nThe story args that FormLabel shares with TextField go to the field; the rest go to `labelProps`.",...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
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
  render: args => <Row>
      <FormLabel {...args} />
      <FormLabel {...args} required />
      <FormLabel {...args} invalid showErrorIcon />
      <FormLabel {...args} disabled helperText="Helper text" />
      <FormLabel {...args} helperText="Helper text" />
      <FormLabel {...args} showHelpIcon />
      <FormLabel {...args} showActionButton actions={<ActionButton />} />
    </Row>
}`,...j.parameters?.docs?.source},description:{story:`Every state and option in the light theme, for visual regression review. Shown in both text directions: left-to-right, then right-to-left.`,...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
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
  render: args => <Row>
      <FormLabel {...args} />
      <FormLabel {...args} required />
      <FormLabel {...args} invalid showErrorIcon />
      <FormLabel {...args} disabled helperText="Helper text" />
      <FormLabel {...args} helperText="Helper text" />
      <FormLabel {...args} showHelpIcon />
      <FormLabel {...args} showActionButton actions={<ActionButton />} />
    </Row>
}`,...M.parameters?.docs?.source},description:{story:`Every state and option in the dark theme, for visual regression review. Shown in both text directions: left-to-right, then right-to-left.`,...M.parameters?.docs?.description}}}})))()}P();export{M as AllVariantsDark,j as AllVariantsLight,b as Default,C as Disabled,S as Invalid,T as LongText,E as LongUnbrokenText,x as Required,O as WithAction,A as WithControl,k as WithErrorIcon,D as WithHelpIcon,w as WithHelperText,N as __namedExportsOrder,y as default};