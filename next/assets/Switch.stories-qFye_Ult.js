import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{a as t,i as n,r}from"./iframe-CcCLA2gH.js";import{n as i,t as a}from"./Switch-BGWgVfCR.js";var o,s,c,l,u,d,f,p,m,h,g;function _(){return(_=e((()=>{n(),i(),o=t(),s={parameters:{chromatic:{disableSnapshot:!0}},title:`Components/Inputs/Switch`,component:a,tags:[`autodocs`],args:{label:`Label`}},c={},l={args:{defaultChecked:!0}},u={args:{label:void 0,"aria-label":`Label`}},d={args:{helperText:`Helper text`}},f={args:{disabled:!0}},p=()=>(0,o.jsx)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(2, max-content)`,gap:`var(--gap-xxs) var(--padding-lg)`},children:[!1,!0].map(e=>[!1,!0].map(t=>[!1,!0].map(n=>(0,o.jsx)(a,{label:`Label`,helperText:e?`Helper text`:void 0,disabled:t,defaultChecked:n},`${e}-${t}-${n}`))))}),m={parameters:{chromatic:{disableSnapshot:!1}},tags:[`visual`],globals:{theme:r.Light},render:()=>(0,o.jsx)(p,{})},h={parameters:{chromatic:{disableSnapshot:!1}},tags:[`visual`],globals:{theme:r.Dark},render:()=>(0,o.jsx)(p,{})},g=[`Default`,`Checked`,`WithoutLabel`,`WithHelperText`,`Disabled`,`AllVariantsLight`,`AllVariantsDark`],c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{}`,...c.parameters?.docs?.source},description:{story:`Toggles a single setting on or off, taking effect immediately. Use Checkbox when the choice is
part of a form that is confirmed separately.`,...c.parameters?.docs?.description}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    defaultChecked: true
  }
}`,...l.parameters?.docs?.source},description:{story:"Starts in the on position. Use `defaultChecked` when the component keeps its own state.",...l.parameters?.docs?.description}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    label: undefined,
    'aria-label': 'Label'
  }
}`,...u.parameters?.docs?.source},description:{story:"Hides the visible label (Figma `showLabel` off) by omitting `label`. Without a visible label the\nswitch has no accessible name, so pass `aria-label` or `aria-labelledby`.",...u.parameters?.docs?.description}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    helperText: 'Helper text'
  }
}`,...d.parameters?.docs?.source},description:{story:`Adds supporting text below the label, linked to the switch as its description.`,...d.parameters?.docs?.description}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true
  }
}`,...f.parameters?.docs?.source},description:{story:`Blocks interaction when the setting cannot be changed right now.`,...f.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  parameters: {
    chromatic: {
      disableSnapshot: false
    }
  },
  tags: ['visual'],
  globals: {
    theme: ThemeMode.Light
  },
  render: () => <AllVariantsMatrix />
}`,...m.parameters?.docs?.source},description:{story:`Visual regression snapshot of every off/on, enabled/disabled and helper text combination in the light theme.`,...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  parameters: {
    chromatic: {
      disableSnapshot: false
    }
  },
  tags: ['visual'],
  globals: {
    theme: ThemeMode.Dark
  },
  render: () => <AllVariantsMatrix />
}`,...h.parameters?.docs?.source},description:{story:`Visual regression snapshot of every off/on, enabled/disabled and helper text combination in the dark theme.`,...h.parameters?.docs?.description}}}})))()}_();export{h as AllVariantsDark,m as AllVariantsLight,l as Checked,c as Default,f as Disabled,d as WithHelperText,u as WithoutLabel,g as __namedExportsOrder,s as default};