import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./react-DlPsW1c0.js";import{a as n,i as r,r as i}from"./iframe-BYVa2_rL.js";import{n as a,t as o}from"./Checkbox-I1euNDZJ.js";var s,c,l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N;function P(){return(P=e((()=>{s=t(),r(),a(),c=n(),{expect:l,fn:u,userEvent:d,waitFor:f,within:p}=__STORYBOOK_MODULE_TEST__,m={parameters:{chromatic:{disableSnapshot:!0}},title:`Components/Inputs/Checkbox`,component:o,tags:[`autodocs`],args:{label:`Label`}},h=async e=>{let t=e.firstElementChild;if(!t)return null;await f(()=>l(t.shadowRoot??t.firstElementChild).not.toBeNull(),{timeout:1e3}).catch(()=>void 0);let n=t.shadowRoot??t;return!t.shadowRoot&&!t.firstElementChild?null:p(n).findByRole(`checkbox`)},g=({children:e})=>(0,c.jsx)(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:`var(--gap-xxs)`,alignItems:`flex-start`},children:e}),_=e=>(0,c.jsx)(`div`,{style:{display:`grid`,fontFamily:`var(--font-family)`},children:[!1,!0].flatMap(t=>[!1,!0].map(n=>(0,c.jsx)(`div`,{children:(0,c.jsxs)(g,{children:[(0,c.jsx)(o,{...e,invalid:t,disabled:n,errorMessage:`Error message`,label:`Unchecked`}),(0,c.jsx)(o,{...e,invalid:t,disabled:n,errorMessage:`Error message`,label:`Checked`,checked:!0}),(0,c.jsx)(o,{...e,invalid:t,disabled:n,errorMessage:`Error message`,label:`Indeterminate`,indeterminate:!0}),(0,c.jsx)(o,{...e,invalid:t,disabled:n,errorMessage:`Error message`,label:`Required`,required:!0})]})},`${t}-${n}`)))}),v={},y={render:e=>(0,c.jsxs)(g,{children:[(0,c.jsx)(o,{...e,label:`Unchecked`,checked:!1}),(0,c.jsx)(o,{...e,label:`Checked`,checked:!0})]})},b={render:e=>(0,c.jsxs)(g,{children:[(0,c.jsx)(o,{...e,label:`Not indeterminate`,indeterminate:!1}),(0,c.jsx)(o,{...e,label:`Indeterminate`,indeterminate:!0})]})},x={args:{errorMessage:`Error message`},render:e=>(0,c.jsxs)(g,{children:[(0,c.jsx)(o,{...e,label:`Not invalid`,invalid:!1}),(0,c.jsx)(o,{...e,label:`Invalid`,invalid:!0})]})},S={render:e=>(0,c.jsxs)(g,{children:[(0,c.jsx)(o,{...e,label:`Enabled`,disabled:!1}),(0,c.jsx)(o,{...e,label:`Disabled`,disabled:!0})]})},C={render:e=>(0,c.jsxs)(g,{children:[(0,c.jsx)(o,{...e,label:`With padding`,disablePadding:!1}),(0,c.jsx)(o,{...e,label:`Without padding`,disablePadding:!0})]})},w={args:{helperText:`Helper text`}},T={args:{invalid:!0,errorMessage:`Error message`,showErrorMessage:!1}},E={args:{required:!0}},D={args:{showLabel:!1,"aria-label":`Label`}},O={play:async({canvasElement:e})=>{let t=await h(e);t&&(t.focus(),await l(t.getRootNode()).toHaveProperty(`activeElement`,t))}},k={args:{onCheckedChange:u()},render:e=>{let[t,n]=(0,s.useState)(!1);return(0,c.jsx)(o,{...e,checked:t,onCheckedChange:(t,r)=>{n(t),e.onCheckedChange?.(t,r)}})},play:async({canvasElement:e,args:t})=>{let n=await h(e);n&&(await d.click(n),await l(t.onCheckedChange).toHaveBeenCalledWith(!0,l.anything()),await l(n).toBeChecked())}},A={render:e=>{let t=[`Option 1`,`Option 2`,`Option 3`],[n,r]=(0,s.useState)([`Option 1`]),i=n.length===t.length,a=n.length>0&&!i;return(0,c.jsxs)(`div`,{style:{display:`grid`,fontFamily:`var(--font-family)`},children:[(0,c.jsx)(o,{...e,label:`Select all`,checked:i,indeterminate:a,onCheckedChange:e=>r(e?t:[])}),(0,c.jsx)(`div`,{style:{display:`grid`},children:t.map(t=>(0,c.jsx)(o,{...e,label:t,checked:n.includes(t),onCheckedChange:e=>r(n=>e?[...n,t]:n.filter(e=>e!==t))},t))})]})},play:async({canvasElement:e})=>{let t=e.firstElementChild;if(!t||!t.shadowRoot&&!t.firstElementChild)return;let n=t.shadowRoot??t,[r,...i]=await p(n).findAllByRole(`checkbox`);if(r){await l(r).toHaveAttribute(`aria-checked`,`mixed`),await d.click(r);for(let e of i)await l(e).toBeChecked();await l(r).toBeChecked(),await d.click(r);for(let e of i)await l(e).not.toBeChecked()}}},j={parameters:{chromatic:{disableSnapshot:!1}},name:`AllVariants-Light`,tags:[`visual`],globals:{theme:i.Light},render:_},M={parameters:{chromatic:{disableSnapshot:!1}},name:`AllVariants-Dark`,tags:[`visual`],globals:{theme:i.Dark},render:_},N=[`Default`,`Checked`,`Indeterminate`,`Invalid`,`Disabled`,`DisablePadding`,`WithHelperText`,`WithoutErrorMessage`,`Required`,`WithoutLabel`,`Focused`,`Controlled`,`IndeterminateTest`,`AllVariantsLight`,`AllVariantsDark`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{}`,...v.parameters?.docs?.source},description:{story:`A single labelled option the user can switch on or off. Start here: every other story changes one thing about it.`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: args => <Row>
      <Checkbox {...args} label="Unchecked" checked={false} />
      <Checkbox {...args} label="Checked" checked />
    </Row>
}`,...y.parameters?.docs?.source},description:{story:"Use this comparison when reviewing the selected and unselected appearances. Figma `checked`.",...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: args => <Row>
      <Checkbox {...args} label="Not indeterminate" indeterminate={false} />
      <Checkbox {...args} label="Indeterminate" indeterminate />
    </Row>
}`,...b.parameters?.docs?.source},description:{story:"Use this comparison for a parent option whose children may be partly selected. Figma `indeterminate`.",...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    errorMessage: 'Error message'
  },
  render: args => <Row>
      <Checkbox {...args} label="Not invalid" invalid={false} />
      <Checkbox {...args} label="Invalid" invalid />
    </Row>
}`,...x.parameters?.docs?.source},description:{story:"Use this comparison to review validation styling and its error message. Figma `invalid`.",...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: args => <Row>
      <Checkbox {...args} label="Enabled" disabled={false} />
      <Checkbox {...args} label="Disabled" disabled />
    </Row>
}`,...S.parameters?.docs?.source},description:{story:"Use this comparison to review the available and unavailable control states. Figma `disabled`.",...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: args => <Row>
      <Checkbox {...args} label="With padding" disablePadding={false} />
      <Checkbox {...args} label="Without padding" disablePadding />
    </Row>
}`,...C.parameters?.docs?.source},description:{story:"Use this comparison when choosing between standard and dense table-cell layouts. Figma `disablePadding`.",...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    helperText: 'Helper text'
  }
}`,...w.parameters?.docs?.source},description:{story:"Use helper text when an option needs context beyond its short label. Figma `helperText` and `showHelperText`.",...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    invalid: true,
    errorMessage: 'Error message',
    showErrorMessage: false
  }
}`,...T.parameters?.docs?.source},description:{story:"Suppress the message when invalid styling should remain without inline error copy. Figma `showErrorMessage`.",...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    required: true
  }
}`,...E.parameters?.docs?.source},description:{story:"Use this when the form must receive a selection before submission. Figma `required`.",...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    showLabel: false,
    'aria-label': 'Label'
  }
}`,...D.parameters?.docs?.source},description:{story:"Use a visually hidden label only when another accessible name is provided. Figma `showLabel`.",...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const checkbox = await findCheckbox(canvasElement);
    if (!checkbox) return;
    // user-event's Tab does not cross shadow roots, so focus the control directly.
    checkbox.focus();
    await expect(checkbox.getRootNode()).toHaveProperty('activeElement', checkbox);
  }
}`,...O.parameters?.docs?.source},description:{story:"Shows the focus ring on the focused control. Tab to a checkbox to see the same ring; it turns red while `invalid`.",...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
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
}`,...k.parameters?.docs?.source},description:{story:`Use controlled state when the parent must coordinate this selection with other form state.`,...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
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
}`,...A.parameters?.docs?.source},description:{story:"Use indeterminate for a parent option whose children may be partly selected. The parent is indeterminate while\nonly some children are selected; click it to select all, and again to clear all. Figma `indeterminate`.",...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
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
  render: renderAllVariants
}`,...j.parameters?.docs?.source},description:{story:`Review the full Checkbox state matrix against the light theme during visual regression checks.`,...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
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
  render: renderAllVariants
}`,...M.parameters?.docs?.source},description:{story:`Review the full Checkbox state matrix against the dark theme during visual regression checks.`,...M.parameters?.docs?.description}}}})))()}P();export{M as AllVariantsDark,j as AllVariantsLight,y as Checked,k as Controlled,v as Default,C as DisablePadding,S as Disabled,O as Focused,b as Indeterminate,A as IndeterminateTest,x as Invalid,E as Required,w as WithHelperText,T as WithoutErrorMessage,D as WithoutLabel,N as __namedExportsOrder,m as default};