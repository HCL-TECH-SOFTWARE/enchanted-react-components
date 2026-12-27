import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{c as t,l as n,o as r}from"./iframe-DL16QmS5.js";import{n as i,t as a}from"./withBothDirections-CcFACDvk.js";import{n as o,t as s}from"./Switch-DOnaRqaH.js";var c,l,u,d,f,p,m,h,g,_,v;function y(){return(y=e((()=>{t(),i(),o(),c=n(),l={parameters:{chromatic:{disableSnapshot:!0}},title:`Components/Inputs/Switch`,component:s,tags:[`autodocs`],args:{label:`Label`}},u={},d={args:{defaultChecked:!0}},f={args:{label:void 0,"aria-label":`Label`}},p={args:{helperText:`Helper text`}},m={args:{disabled:!0}},h=()=>(0,c.jsx)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(2, max-content)`,gap:`var(--gap-xxs) var(--padding-lg)`},children:[!1,!0].map(e=>[!1,!0].map(t=>[!1,!0].map(n=>(0,c.jsx)(s,{label:`Label`,helperText:e?`Helper text`:void 0,disabled:t,defaultChecked:n},`${e}-${t}-${n}`))))}),g={parameters:{...a.parameters,chromatic:{disableSnapshot:!1}},tags:[`visual`],decorators:a.decorators,globals:{theme:r.Light},render:()=>(0,c.jsx)(h,{})},_={parameters:{...a.parameters,chromatic:{disableSnapshot:!1}},tags:[`visual`],decorators:a.decorators,globals:{theme:r.Dark},render:()=>(0,c.jsx)(h,{})},v=[`Default`,`Checked`,`WithoutLabel`,`WithHelperText`,`Disabled`,`AllVariantsLight`,`AllVariantsDark`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{}`,...u.parameters?.docs?.source},description:{story:`Toggles a single setting on or off, taking effect immediately. Use Checkbox when the choice is
part of a form that is confirmed separately.`,...u.parameters?.docs?.description}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    defaultChecked: true
  }
}`,...d.parameters?.docs?.source},description:{story:"Starts in the on position. Use `defaultChecked` when the component keeps its own state.",...d.parameters?.docs?.description}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    label: undefined,
    'aria-label': 'Label'
  }
}`,...f.parameters?.docs?.source},description:{story:"Hides the visible label (Figma `showLabel` off) by omitting `label`. Without a visible label the\nswitch has no accessible name, so pass `aria-label` or `aria-labelledby`.",...f.parameters?.docs?.description}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    helperText: 'Helper text'
  }
}`,...p.parameters?.docs?.source},description:{story:`Adds supporting text below the label, linked to the switch as its description.`,...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true
  }
}`,...m.parameters?.docs?.source},description:{story:`Blocks interaction when the setting cannot be changed right now.`,...m.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  parameters: {
    ...bothDirections.parameters,
    chromatic: {
      disableSnapshot: false
    }
  },
  tags: ['visual'],
  decorators: bothDirections.decorators,
  globals: {
    theme: ThemeMode.Light
  },
  render: () => <AllVariantsMatrix />
}`,...g.parameters?.docs?.source},description:{story:`Visual regression snapshot of every off/on, enabled/disabled and helper text combination in the light theme. Shown in both text directions: left-to-right, then right-to-left.`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  parameters: {
    ...bothDirections.parameters,
    chromatic: {
      disableSnapshot: false
    }
  },
  tags: ['visual'],
  decorators: bothDirections.decorators,
  globals: {
    theme: ThemeMode.Dark
  },
  render: () => <AllVariantsMatrix />
}`,..._.parameters?.docs?.source},description:{story:`Visual regression snapshot of every off/on, enabled/disabled and helper text combination in the dark theme. Shown in both text directions: left-to-right, then right-to-left.`,..._.parameters?.docs?.description}}}})))()}y();export{_ as AllVariantsDark,g as AllVariantsLight,d as Checked,u as Default,m as Disabled,p as WithHelperText,f as WithoutLabel,v as __namedExportsOrder,l as default};