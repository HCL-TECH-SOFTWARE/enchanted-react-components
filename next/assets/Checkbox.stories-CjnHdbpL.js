import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./react-DlPsW1c0.js";import{c as n,l as r,o as i}from"./iframe-DL16QmS5.js";import{n as a,t as o}from"./withBothDirections-CcFACDvk.js";import{n as s,t as c}from"./Checkbox-T9qrsSsO.js";var l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F;function I(){return(I=e((()=>{l=t(),n(),a(),s(),u=r(),{expect:d,fn:f,userEvent:p,waitFor:m,within:h}=__STORYBOOK_MODULE_TEST__,g={parameters:{chromatic:{disableSnapshot:!0}},title:`Components/Inputs/Checkbox`,component:c,tags:[`autodocs`],args:{label:`Label`}},_=async e=>{let t=e.firstElementChild;if(!t)return null;await m(()=>d(t.shadowRoot??t.firstElementChild).not.toBeNull(),{timeout:1e3}).catch(()=>void 0);let n=t.shadowRoot??t;return!t.shadowRoot&&!t.firstElementChild?null:h(n).findByRole(`checkbox`)},v=({children:e})=>(0,u.jsx)(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:`var(--gap-xxs)`,alignItems:`flex-start`},children:e}),y=e=>(0,u.jsx)(`div`,{style:{display:`grid`,fontFamily:`var(--font-family)`},children:[!1,!0].flatMap(t=>[!1,!0].map(n=>(0,u.jsx)(`div`,{children:(0,u.jsxs)(v,{children:[(0,u.jsx)(c,{...e,invalid:t,disabled:n,errorMessage:`Error message`,label:`Unchecked`}),(0,u.jsx)(c,{...e,invalid:t,disabled:n,errorMessage:`Error message`,label:`Checked`,checked:!0}),(0,u.jsx)(c,{...e,invalid:t,disabled:n,errorMessage:`Error message`,label:`Indeterminate`,indeterminate:!0}),(0,u.jsx)(c,{...e,invalid:t,disabled:n,errorMessage:`Error message`,label:`Required`,required:!0})]})},`${t}-${n}`)))}),b={},x={render:e=>(0,u.jsxs)(v,{children:[(0,u.jsx)(c,{...e,label:`Unchecked`,checked:!1}),(0,u.jsx)(c,{...e,label:`Checked`,checked:!0})]})},S={render:e=>(0,u.jsxs)(v,{children:[(0,u.jsx)(c,{...e,label:`Not indeterminate`,indeterminate:!1}),(0,u.jsx)(c,{...e,label:`Indeterminate`,indeterminate:!0})]})},C={args:{errorMessage:`Error message`},render:e=>(0,u.jsxs)(v,{children:[(0,u.jsx)(c,{...e,label:`Not invalid`,invalid:!1}),(0,u.jsx)(c,{...e,label:`Invalid`,invalid:!0})]})},w={render:e=>(0,u.jsxs)(v,{children:[(0,u.jsx)(c,{...e,label:`Enabled`,disabled:!1}),(0,u.jsx)(c,{...e,label:`Disabled`,disabled:!0})]})},T={render:e=>(0,u.jsxs)(v,{children:[(0,u.jsx)(c,{...e,label:`With padding`,disablePadding:!1}),(0,u.jsx)(c,{...e,label:`Without padding`,disablePadding:!0})]})},E={args:{helperText:`Helper text`}},D={args:{invalid:!0,errorMessage:`Error message`,showErrorMessage:!1}},O={args:{required:!0}},k={args:{showLabel:!1,"aria-label":`Label`}},A={play:async({canvasElement:e})=>{let t=await _(e);t&&(t.focus(),await d(t.getRootNode()).toHaveProperty(`activeElement`,t))}},j={args:{onCheckedChange:f()},render:e=>{let[t,n]=(0,l.useState)(!1);return(0,u.jsx)(c,{...e,checked:t,onCheckedChange:(t,r)=>{n(t),e.onCheckedChange?.(t,r)}})},play:async({canvasElement:e,args:t})=>{let n=await _(e);n&&(await p.click(n),await d(t.onCheckedChange).toHaveBeenCalledWith(!0,d.anything()),await d(n).toBeChecked())}},M={render:e=>{let t=[`Option 1`,`Option 2`,`Option 3`],[n,r]=(0,l.useState)([`Option 1`]),i=n.length===t.length,a=n.length>0&&!i;return(0,u.jsxs)(`div`,{style:{display:`grid`,fontFamily:`var(--font-family)`},children:[(0,u.jsx)(c,{...e,label:`Select all`,checked:i,indeterminate:a,onCheckedChange:e=>r(e?t:[])}),(0,u.jsx)(`div`,{style:{display:`grid`},children:t.map(t=>(0,u.jsx)(c,{...e,label:t,checked:n.includes(t),onCheckedChange:e=>r(n=>e?[...n,t]:n.filter(e=>e!==t))},t))})]})},play:async({canvasElement:e})=>{let t=e.firstElementChild;if(!t||!t.shadowRoot&&!t.firstElementChild)return;let n=t.shadowRoot??t,[r,...i]=await h(n).findAllByRole(`checkbox`);if(r){await d(r).toHaveAttribute(`aria-checked`,`mixed`),await p.click(r);for(let e of i)await d(e).toBeChecked();await d(r).toBeChecked(),await p.click(r);for(let e of i)await d(e).not.toBeChecked()}}},N={parameters:{...o.parameters,chromatic:{disableSnapshot:!1}},name:`AllVariants-Light`,decorators:o.decorators,tags:[`visual`],globals:{theme:i.Light},render:y},P={parameters:{...o.parameters,chromatic:{disableSnapshot:!1}},name:`AllVariants-Dark`,decorators:o.decorators,tags:[`visual`],globals:{theme:i.Dark},render:y},F=[`Default`,`Checked`,`Indeterminate`,`Invalid`,`Disabled`,`DisablePadding`,`WithHelperText`,`WithoutErrorMessage`,`Required`,`WithoutLabel`,`Focused`,`Controlled`,`IndeterminateTest`,`AllVariantsLight`,`AllVariantsDark`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{}`,...b.parameters?.docs?.source},description:{story:`A single labelled option the user can switch on or off. Start here: every other story changes one thing about it.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: args => <Row>
      <Checkbox {...args} label="Unchecked" checked={false} />
      <Checkbox {...args} label="Checked" checked />
    </Row>
}`,...x.parameters?.docs?.source},description:{story:"Use this comparison when reviewing the selected and unselected appearances. Figma `checked`.",...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: args => <Row>
      <Checkbox {...args} label="Not indeterminate" indeterminate={false} />
      <Checkbox {...args} label="Indeterminate" indeterminate />
    </Row>
}`,...S.parameters?.docs?.source},description:{story:"Use this comparison for a parent option whose children may be partly selected. Figma `indeterminate`.",...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    errorMessage: 'Error message'
  },
  render: args => <Row>
      <Checkbox {...args} label="Not invalid" invalid={false} />
      <Checkbox {...args} label="Invalid" invalid />
    </Row>
}`,...C.parameters?.docs?.source},description:{story:"Use this comparison to review validation styling and its error message. Figma `invalid`.",...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: args => <Row>
      <Checkbox {...args} label="Enabled" disabled={false} />
      <Checkbox {...args} label="Disabled" disabled />
    </Row>
}`,...w.parameters?.docs?.source},description:{story:"Use this comparison to review the available and unavailable control states. Figma `disabled`.",...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: args => <Row>
      <Checkbox {...args} label="With padding" disablePadding={false} />
      <Checkbox {...args} label="Without padding" disablePadding />
    </Row>
}`,...T.parameters?.docs?.source},description:{story:"Use this comparison when choosing between standard and dense table-cell layouts. Figma `disablePadding`.",...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    helperText: 'Helper text'
  }
}`,...E.parameters?.docs?.source},description:{story:"Use helper text when an option needs context beyond its short label. Figma `helperText` and `showHelperText`.",...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    invalid: true,
    errorMessage: 'Error message',
    showErrorMessage: false
  }
}`,...D.parameters?.docs?.source},description:{story:"Suppress the message when invalid styling should remain without inline error copy. Figma `showErrorMessage`.",...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    required: true
  }
}`,...O.parameters?.docs?.source},description:{story:"Use this when the form must receive a selection before submission. Figma `required`.",...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    showLabel: false,
    'aria-label': 'Label'
  }
}`,...k.parameters?.docs?.source},description:{story:"Use a visually hidden label only when another accessible name is provided. Figma `showLabel`.",...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const checkbox = await findCheckbox(canvasElement);
    if (!checkbox) return;
    // user-event's Tab does not cross shadow roots, so focus the control directly.
    checkbox.focus();
    await expect(checkbox.getRootNode()).toHaveProperty('activeElement', checkbox);
  }
}`,...A.parameters?.docs?.source},description:{story:"Shows the focus ring on the focused control. Tab to a checkbox to see the same ring; it turns red while `invalid`.",...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    onCheckedChange: fn()
  },
  render: args => {
    const [checked, setChecked] = useState(false);
    return <Checkbox {...args} checked={checked} onCheckedChange={(value, event) => {
      setChecked(value);
      args.onCheckedChange?.(value, event);
    }} />;
  },
  play: async ({
    canvasElement,
    args
  }) => {
    const checkbox = await findCheckbox(canvasElement);
    if (!checkbox) return;
    await userEvent.click(checkbox);
    await expect(args.onCheckedChange).toHaveBeenCalledWith(true, expect.anything());
    await expect(checkbox).toBeChecked();
  }
}`,...j.parameters?.docs?.source},description:{story:`Use controlled state when the parent must coordinate this selection with other form state.`,...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  render: args => {
    const options = ['Option 1', 'Option 2', 'Option 3'];
    const [selected, setSelected] = useState<string[]>(['Option 1']);
    const all = selected.length === options.length;
    const some = selected.length > 0 && !all;
    return <div style={{
      display: 'grid',
      fontFamily: 'var(--font-family)'
    }}>
        <Checkbox {...args} label="Select all" checked={all} indeterminate={some} onCheckedChange={value => setSelected(value ? options : [])} />
        <div style={{
        display: 'grid'
      }}>
          {options.map(option => <Checkbox key={option} {...args} label={option} checked={selected.includes(option)} onCheckedChange={value => setSelected(current => value ? [...current, option] : current.filter(item => item !== option))} />)}
        </div>
      </div>;
  },
  play: async ({
    canvasElement
  }) => {
    // \`findCheckbox\` expects a single checkbox and throws on several, so query all of them here.
    const host = canvasElement.firstElementChild as HTMLElement | null;
    // A closed shadow root cannot be queried, so skip the checks in that mode.
    if (!host || !host.shadowRoot && !host.firstElementChild) return;
    const root = (host.shadowRoot ?? host) as unknown as HTMLElement;
    const [parent, ...children] = await within(root).findAllByRole('checkbox');
    if (!parent) return;
    await expect(parent).toHaveAttribute('aria-checked', 'mixed');
    await userEvent.click(parent);
    for (const child of children) await expect(child).toBeChecked();
    await expect(parent).toBeChecked();
    await userEvent.click(parent);
    for (const child of children) await expect(child).not.toBeChecked();
  }
}`,...M.parameters?.docs?.source},description:{story:"Use indeterminate for a parent option whose children may be partly selected. The parent is indeterminate while\nonly some children are selected; click it to select all, and again to clear all. Figma `indeterminate`.",...M.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  parameters: {
    ...bothDirections.parameters,
    chromatic: {
      disableSnapshot: false
    }
  },
  name: 'AllVariants-Light',
  decorators: bothDirections.decorators,
  tags: ['visual'],
  globals: {
    theme: ThemeMode.Light
  },
  render: renderAllVariants
}`,...N.parameters?.docs?.source},description:{story:`Review the full Checkbox state matrix against the light theme during visual regression checks. Shown in both text directions: left-to-right, then right-to-left.`,...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  parameters: {
    ...bothDirections.parameters,
    chromatic: {
      disableSnapshot: false
    }
  },
  name: 'AllVariants-Dark',
  decorators: bothDirections.decorators,
  tags: ['visual'],
  globals: {
    theme: ThemeMode.Dark
  },
  render: renderAllVariants
}`,...P.parameters?.docs?.source},description:{story:`Review the full Checkbox state matrix against the dark theme during visual regression checks. Shown in both text directions: left-to-right, then right-to-left.`,...P.parameters?.docs?.description}}}})))()}I();export{P as AllVariantsDark,N as AllVariantsLight,x as Checked,j as Controlled,b as Default,T as DisablePadding,w as Disabled,A as Focused,S as Indeterminate,M as IndeterminateTest,C as Invalid,O as Required,E as WithHelperText,D as WithoutErrorMessage,k as WithoutLabel,F as __namedExportsOrder,g as default};