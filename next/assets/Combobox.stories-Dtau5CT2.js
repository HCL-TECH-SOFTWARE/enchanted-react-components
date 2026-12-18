import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./react-DlPsW1c0.js";import{a as n,i as r,n as i,r as a}from"./iframe-BYVa2_rL.js";import{n as o,t as s}from"./search-C4w-6QMW.js";import{n as c,r as l,t as u}from"./Combobox-Dj2ZZFUq.js";var d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K;function q(){return(q=e((()=>{d=t(),s(),r(),l(),f=n(),{expect:p,fn:m,userEvent:h,waitFor:g,within:_}=__STORYBOOK_MODULE_TEST__,v=e=>Object.entries(e).filter(([e])=>e!==`displayName`&&e!==`__docgenInfo`).map(([,e])=>e),y=`calc(var(--padding-md) * 20)`,b=[{value:`apple`,label:`Apple`},{value:`banana`,label:`Banana`},{value:`cherry`,label:`Cherry`},{value:`grape`,label:`Grape`},{value:`mango`,label:`Mango`}],x=({children:e})=>(0,f.jsx)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`flex-start`,gap:`calc(var(--padding-sm) * 2)`},children:e}),S={parameters:{chromatic:{disableSnapshot:!0}},title:`Components/Inputs/Combobox`,component:u,tags:[`autodocs`],args:{label:`Label`,placeholder:`Placeholder`,options:b,style:{width:y}},argTypes:{size:{control:`select`,options:v(c)},options:{control:!1},startAdornment:{control:!1}}},C=async e=>{let t=e.firstElementChild;return!t||(await g(()=>p(t.shadowRoot??t.firstElementChild).not.toBeNull(),{timeout:1e3}).catch(()=>void 0),!t.shadowRoot&&!t.firstElementChild)?null:t.shadowRoot??t},w={},T={render:e=>(0,f.jsx)(x,{children:v(c).map(t=>(0,f.jsx)(u,{...e,size:t,label:t},t))})},E={args:{onValueChange:m()},globals:{shadowRootType:i.None},play:async({canvasElement:e,args:t})=>{let n=await C(e);if(!n)return;let r=_(n),i=await r.findByRole(`combobox`,{name:`Label`});await h.click(i),await h.type(i,`ch`),await g(()=>p(i).toHaveValue(`ch`),{timeout:3e3}),await g(()=>p(r.queryByRole(`option`,{name:`Apple`})).toBeNull(),{timeout:3e3}),await h.click(await r.findByRole(`option`,{name:`Cherry`})),await p(t.onValueChange).toHaveBeenCalledWith(`cherry`)}},D={args:{defaultValue:`apple`}},O={args:{multiple:!0,defaultValue:[`apple`,`banana`,`cherry`],onValueChange:m()},play:async({canvasElement:e,args:t})=>{let n=await C(e);n&&(await h.click(await _(n).findByRole(`button`,{name:`Remove Banana`})),await p(t.onValueChange).toHaveBeenCalledWith([`apple`,`cherry`]))}},k={args:{invalid:!0,errorMessage:`Error message`}},A={args:{multiple:!0,invalid:!0,errorMessage:`Error message`,defaultValue:[`apple`]}},j={args:{disabled:!0}},M={args:{readOnly:!0,defaultValue:`apple`},play:async({canvasElement:e})=>{let t=await C(e);if(!t)return;let n=_(t),r=await n.findByRole(`combobox`,{name:`Label`});if(await h.click(r),await h.keyboard(`x{ArrowDown}`),await p(r).toHaveValue(`Apple`),await p(n.queryByRole(`listbox`)).toBeNull(),await p(getComputedStyle(r).caretColor).toBe(`rgba(0, 0, 0, 0)`),!(r instanceof HTMLInputElement))throw Error(`Expected a Combobox input`);r.select(),await p(r.selectionStart).toBe(0),await p(r.selectionEnd).toBe(r.value.length)}},N={args:{readOnly:!0,multiple:!0,defaultValue:[`apple`,`banana`]}},P={args:{required:!0}},F={args:{helperText:`This is a helper text.`}},I={args:{startAdornment:(0,f.jsx)(o,{"aria-hidden":!0})}},L={args:{options:[{value:`apple`,label:`Apple`},{value:`banana`,label:`Banana`,disabled:!0},{value:`cherry`,label:`Cherry`}],defaultOpen:!0},render:e=>(0,f.jsx)(`div`,{style:{minBlockSize:`calc(var(--padding-md) * 14)`},children:(0,f.jsx)(u,{...e})})},R={args:{showItemIndicator:!0,multiple:!0,defaultValue:[`banana`],defaultOpen:!0},render:e=>(0,f.jsx)(`div`,{style:{minBlockSize:`calc(var(--padding-md) * 14)`},children:(0,f.jsx)(u,{...e})})},z={args:{defaultOpen:!0,defaultValue:`apple`},render:e=>(0,f.jsx)(`div`,{style:{minBlockSize:`calc(var(--padding-md) * 14)`},children:(0,f.jsx)(u,{...e})})},B={render:e=>{let[t,n]=(0,d.useState)(`apple`);return(0,f.jsx)(u,{label:e.label,placeholder:e.placeholder,style:e.style,options:b,value:t,onValueChange:n,helperText:t?`Chosen: ${t}`:`Nothing chosen`})}},V=[{name:`Default`,props:{}},{name:`Filled`,props:{defaultValue:`apple`}},{name:`Invalid`,props:{invalid:!0,errorMessage:`Error message`}},{name:`Invalid filled`,props:{invalid:!0,errorMessage:`Error message`,defaultValue:`apple`}},{name:`Disabled`,props:{disabled:!0}},{name:`Disabled filled`,props:{disabled:!0,defaultValue:`apple`}},{name:`Read only`,props:{readOnly:!0,defaultValue:`apple`}}],H=[{name:`Medium`,props:{size:c.Medium}},{name:`Small`,props:{size:c.Small}}],U=({args:e})=>(0,f.jsx)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(${H.length*2}, ${y})`,gap:`calc(var(--padding-sm) * 3) calc(var(--padding-sm) * 2)`},children:V.map(t=>[!1,!0].flatMap(n=>H.map(r=>{let i=t.props.defaultValue,a={...e,...r.props,...t.props,multiple:n,defaultValue:n?typeof i==`string`?[i]:[]:i,label:`${t.name}, ${r.name}${n?`, multiple`:``}`};return(0,f.jsx)(u,{...a},`${t.name}-${r.name}-${n}`)})))}),W={parameters:{chromatic:{disableSnapshot:!1}},name:`AllVariants-Light`,tags:[`visual`],globals:{theme:a.Light},render:e=>(0,f.jsx)(U,{args:e})},G={parameters:{chromatic:{disableSnapshot:!1}},name:`AllVariants-Dark`,tags:[`visual`],globals:{theme:a.Dark},render:e=>(0,f.jsx)(U,{args:e})},K=[`Default`,`Sizes`,`FiltersAndSelects`,`Filled`,`Multiple`,`Invalid`,`InvalidMultiple`,`Disabled`,`ReadOnly`,`ReadOnlyMultiple`,`Required`,`WithHelperText`,`WithStartAdornment`,`WithDisabledOption`,`WithItemIndicator`,`Open`,`Controlled`,`AllVariantsLight`,`AllVariantsDark`],w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{}`,...w.parameters?.docs?.source},description:{story:`A labelled, empty field with a list to choose from. Start here: every other story changes one thing about it.`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: args => <Row>
      {values(ComboboxSize).map(size => <Combobox key={size} {...args} size={size} label={size} />)}
    </Row>
}`,...T.parameters?.docs?.source},description:{story:"`medium` is the default; `small` suits dense layouts such as table cells and toolbars. Figma `size`.",...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    onValueChange: fn()
  },
  // The synthetic typing of \`userEvent\` does not reach React's input handler inside a shadow root, so the
  // list never filters. Render this story without the boundary; the unit tests do the same.
  globals: {
    shadowRootType: ShadowRootType.None
  },
  play: async ({
    canvasElement,
    args
  }) => {
    const root = await findRoot(canvasElement);
    if (!root) return;
    const view = within(root);
    const input = await view.findByRole('combobox', {
      name: 'Label'
    });
    await userEvent.click(input);
    await userEvent.type(input, 'ch');
    // Fails here, with a clear message, if the keystrokes never reached the input.
    await waitFor(() => expect(input).toHaveValue('ch'), {
      timeout: 3000
    });
    // Filtering is applied after the input event, so wait for the non-matching row to leave the list.
    // The longer timeout covers slower CI runners such as Chromatic.
    await waitFor(() => expect(view.queryByRole('option', {
      name: 'Apple'
    })).toBeNull(), {
      timeout: 3000
    });
    // Query again so the click never lands on a node from before the re-render.
    await userEvent.click(await view.findByRole('option', {
      name: 'Cherry'
    }));
    await expect(args.onValueChange).toHaveBeenCalledWith('cherry');
  }
}`,...E.parameters?.docs?.source},description:{story:`Typing filters the list, and clicking or pressing Enter on a row chooses it. The list closes and the
field shows the choice. The play function types, then chooses, and checks the callback.`,...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    defaultValue: 'apple'
  }
}`,...D.parameters?.docs?.source},description:{story:"`defaultValue` (or `value`) chooses an option at the start. Hover and focus the field to see its states; the × clears it.",...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    multiple: true,
    defaultValue: ['apple', 'banana', 'cherry'],
    onValueChange: fn()
  },
  play: async ({
    canvasElement,
    args
  }) => {
    const root = await findRoot(canvasElement);
    if (!root) return;
    await userEvent.click(await within(root).findByRole('button', {
      name: 'Remove Banana'
    }));
    await expect(args.onValueChange).toHaveBeenCalledWith(['apple', 'cherry']);
  }
}`,...O.parameters?.docs?.source},description:{story:"`multiple` lets the user choose several options. Each choice becomes a chip with its own remove button, and\nthe × clears them all. `showClearIcon` hides that clear-all button. Figma `multiple` and `showClearIcon`.",...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    invalid: true,
    errorMessage: 'Error message'
  }
}`,...k.parameters?.docs?.source},description:{story:"`invalid` switches to error colors, adds the warning icon and shows the `errorMessage`. Figma `invalid`.",...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: {
    multiple: true,
    invalid: true,
    errorMessage: 'Error message',
    defaultValue: ['apple']
  }
}`,...A.parameters?.docs?.source},description:{story:"With `multiple`, the warning icon moves to the label so the chips keep their room. Figma `invalid` with `multiple`.",...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true
  }
}`,...j.parameters?.docs?.source},description:{story:"`disabled` blocks interaction and dims the field, label and helper text. Figma `disabled`.",...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  args: {
    readOnly: true,
    defaultValue: 'apple'
  },
  play: async ({
    canvasElement
  }) => {
    const root = await findRoot(canvasElement);
    if (!root) return;
    const view = within(root);
    const input = await view.findByRole('combobox', {
      name: 'Label'
    });
    await userEvent.click(input);
    await userEvent.keyboard('x{ArrowDown}');
    await expect(input).toHaveValue('Apple');
    await expect(view.queryByRole('listbox')).toBeNull();
    await expect(getComputedStyle(input).caretColor).toBe('rgba(0, 0, 0, 0)');
    // Hiding the caret must not prevent selecting the value for copying.
    if (!(input instanceof HTMLInputElement)) throw new Error('Expected a Combobox input');
    input.select();
    await expect(input.selectionStart).toBe(0);
    await expect(input.selectionEnd).toBe(input.value.length);
  }
}`,...M.parameters?.docs?.source},description:{story:"`readOnly` shows the chosen value without a border, fill, caret or hover state. A click does not focus the text box, and the list stays closed.",...M.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  args: {
    readOnly: true,
    multiple: true,
    defaultValue: ['apple', 'banana']
  }
}`,...N.parameters?.docs?.source},description:{story:"`readOnly` with `multiple` shows the chips without their remove buttons.",...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  args: {
    required: true
  }
}`,...P.parameters?.docs?.source},description:{story:"`required` adds the asterisk after the label and marks the field required.",...P.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  args: {
    helperText: 'This is a helper text.'
  }
}`,...F.parameters?.docs?.source},description:{story:"Supporting text under the field, for context the label alone cannot give. Figma `helperText`.",...F.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  args: {
    startAdornment: <SearchIcon aria-hidden />
  }
}`,...I.parameters?.docs?.source},description:{story:"`startAdornment` puts an icon before the text, such as a search icon. Figma `showStartAdornment`.",...I.parameters?.docs?.description}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  args: {
    options: [{
      value: 'apple',
      label: 'Apple'
    }, {
      value: 'banana',
      label: 'Banana',
      disabled: true
    }, {
      value: 'cherry',
      label: 'Cherry'
    }],
    defaultOpen: true
  },
  render: args => <div style={{
    minBlockSize: 'calc(var(--padding-md) * 14)'
  }}>
      <Combobox {...args} />
    </div>
}`,...L.parameters?.docs?.source},description:{story:"An option with `disabled: true` is dimmed and cannot be chosen.",...L.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  args: {
    showItemIndicator: true,
    multiple: true,
    defaultValue: ['banana'],
    defaultOpen: true
  },
  render: args => <div style={{
    minBlockSize: 'calc(var(--padding-md) * 14)'
  }}>
      <Combobox {...args} />
    </div>
}`,...R.parameters?.docs?.source},description:{story:"`showItemIndicator` marks the chosen options with a check mark and reserves the space for it, which is\nuseful with `multiple`, where chosen rows stay in the list. Figma ListItem `showIndicator`.",...R.parameters?.docs?.description}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  args: {
    defaultOpen: true,
    defaultValue: 'apple'
  },
  render: args => <div style={{
    minBlockSize: 'calc(var(--padding-md) * 14)'
  }}>
      <Combobox {...args} />
    </div>
}`,...z.parameters?.docs?.source},description:{story:"`open` (or `defaultOpen`) shows the list, with the caret pointing up. Figma `open`.",...z.parameters?.docs?.description}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  render: args => {
    const [value, setValue] = useState<string | null>('apple');
    return <Combobox label={args.label} placeholder={args.placeholder} style={args.style} options={fruits} value={value} onValueChange={setValue} helperText={value ? \`Chosen: \${value}\` : 'Nothing chosen'} />;
  }
}`,...B.parameters?.docs?.source},description:{story:"Controlled use: the parent owns `value` and updates it from `onValueChange`.",...B.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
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
  render: args => <Matrix args={args as ComboboxProps} />
}`,...W.parameters?.docs?.source},description:{story:`Every state, size and selection mode in the light theme, for visual regression review.`,...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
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
  render: args => <Matrix args={args as ComboboxProps} />
}`,...G.parameters?.docs?.source},description:{story:`Every state, size and selection mode in the dark theme, for visual regression review.`,...G.parameters?.docs?.description}}}})))()}q();export{G as AllVariantsDark,W as AllVariantsLight,B as Controlled,w as Default,j as Disabled,D as Filled,E as FiltersAndSelects,k as Invalid,A as InvalidMultiple,O as Multiple,z as Open,M as ReadOnly,N as ReadOnlyMultiple,P as Required,T as Sizes,L as WithDisabledOption,F as WithHelperText,R as WithItemIndicator,I as WithStartAdornment,K as __namedExportsOrder,S as default};