import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./react-DlPsW1c0.js";import{a as n,c as r,l as i,o as a}from"./iframe-DL16QmS5.js";import{n as o,t as s}from"./withBothDirections-CcFACDvk.js";import{n as c,t as l}from"./search-Bb9SrEru.js";import{n as u,r as d,t as f}from"./Combobox-DiXaGhEB.js";var p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J;function Y(){return(Y=e((()=>{p=t(),l(),r(),o(),d(),m=i(),{expect:h,fn:g,userEvent:_,waitFor:v,within:y}=__STORYBOOK_MODULE_TEST__,b=e=>Object.entries(e).filter(([e])=>e!==`displayName`&&e!==`__docgenInfo`).map(([,e])=>e),x=`calc(var(--padding-md) * 20)`,S=[{value:`apple`,label:`Apple`},{value:`banana`,label:`Banana`},{value:`cherry`,label:`Cherry`},{value:`grape`,label:`Grape`},{value:`mango`,label:`Mango`}],C=({children:e})=>(0,m.jsx)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`flex-start`,gap:`calc(var(--padding-sm) * 2)`},children:e}),w={parameters:{chromatic:{disableSnapshot:!0}},title:`Components/Inputs/Combobox`,component:f,tags:[`autodocs`],args:{label:`Label`,placeholder:`Placeholder`,options:S,style:{width:x}},argTypes:{size:{control:`select`,options:b(u)},options:{control:!1},startAdornment:{control:!1}}},T=async e=>{let t=e.firstElementChild;return!t||(await v(()=>h(t.shadowRoot??t.firstElementChild).not.toBeNull(),{timeout:1e3}).catch(()=>void 0),!t.shadowRoot&&!t.firstElementChild)?null:t.shadowRoot??t},E={},D={render:e=>(0,m.jsx)(C,{children:b(u).map(t=>(0,m.jsx)(f,{...e,size:t,label:t},t))})},O={args:{onValueChange:g()},globals:{shadowRootType:n.None},play:async({canvasElement:e,args:t})=>{let n=await T(e);if(!n)return;let r=y(n),i=await r.findByRole(`combobox`,{name:`Label`});await _.click(i),await _.type(i,`ch`),await v(()=>h(i).toHaveValue(`ch`),{timeout:3e3}),await v(()=>h(r.queryByRole(`option`,{name:`Apple`})).toBeNull(),{timeout:3e3}),await _.click(await r.findByRole(`option`,{name:`Cherry`})),await h(t.onValueChange).toHaveBeenCalledWith(`cherry`)}},k={args:{defaultValue:`apple`}},A={args:{multiple:!0,defaultValue:[`apple`,`banana`,`cherry`],onValueChange:g()},play:async({canvasElement:e,args:t})=>{let n=await T(e);n&&(await _.click(await y(n).findByRole(`button`,{name:`Remove Banana`})),await h(t.onValueChange).toHaveBeenCalledWith([`apple`,`cherry`]))}},j={args:{invalid:!0,errorMessage:`Error message`}},M={args:{multiple:!0,invalid:!0,errorMessage:`Error message`,defaultValue:[`apple`]}},N={args:{disabled:!0}},P={args:{readOnly:!0,defaultValue:`apple`},play:async({canvasElement:e})=>{let t=await T(e);if(!t)return;let n=y(t),r=await n.findByRole(`combobox`,{name:`Label`});if(await _.click(r),await _.keyboard(`x{ArrowDown}`),await h(r).toHaveValue(`Apple`),await h(n.queryByRole(`listbox`)).toBeNull(),await h(getComputedStyle(r).caretColor).toBe(`rgba(0, 0, 0, 0)`),!(r instanceof HTMLInputElement))throw Error(`Expected a Combobox input`);r.select(),await h(r.selectionStart).toBe(0),await h(r.selectionEnd).toBe(r.value.length)}},F={args:{readOnly:!0,multiple:!0,defaultValue:[`apple`,`banana`]}},I={args:{required:!0}},L={args:{helperText:`This is a helper text.`}},R={args:{startAdornment:(0,m.jsx)(c,{"aria-hidden":!0})}},z={args:{options:[{value:`apple`,label:`Apple`},{value:`banana`,label:`Banana`,disabled:!0},{value:`cherry`,label:`Cherry`}],defaultOpen:!0},render:e=>(0,m.jsx)(`div`,{style:{minBlockSize:`calc(var(--padding-md) * 14)`},children:(0,m.jsx)(f,{...e})})},B={args:{showItemIndicator:!0,multiple:!0,defaultValue:[`banana`],defaultOpen:!0},render:e=>(0,m.jsx)(`div`,{style:{minBlockSize:`calc(var(--padding-md) * 14)`},children:(0,m.jsx)(f,{...e})})},V={args:{defaultOpen:!0,defaultValue:`apple`},render:e=>(0,m.jsx)(`div`,{style:{minBlockSize:`calc(var(--padding-md) * 14)`},children:(0,m.jsx)(f,{...e})})},H={render:e=>{let[t,n]=(0,p.useState)(`apple`);return(0,m.jsx)(f,{label:e.label,placeholder:e.placeholder,style:e.style,options:S,value:t,onValueChange:n,helperText:t?`Chosen: ${t}`:`Nothing chosen`})}},U=[{name:`Default`,props:{}},{name:`Filled`,props:{defaultValue:`apple`}},{name:`Invalid`,props:{invalid:!0,errorMessage:`Error message`}},{name:`Invalid filled`,props:{invalid:!0,errorMessage:`Error message`,defaultValue:`apple`}},{name:`Disabled`,props:{disabled:!0}},{name:`Disabled filled`,props:{disabled:!0,defaultValue:`apple`}},{name:`Read only`,props:{readOnly:!0,defaultValue:`apple`}}],W=[{name:`Medium`,props:{size:u.Medium}},{name:`Small`,props:{size:u.Small}}],G=({args:e})=>(0,m.jsx)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(${W.length*2}, ${x})`,gap:`calc(var(--padding-sm) * 3) calc(var(--padding-sm) * 2)`},children:U.map(t=>[!1,!0].flatMap(n=>W.map(r=>{let i=t.props.defaultValue,a={...e,...r.props,...t.props,multiple:n,defaultValue:n?typeof i==`string`?[i]:[]:i,label:`${t.name}, ${r.name}${n?`, multiple`:``}`};return(0,m.jsx)(f,{...a},`${t.name}-${r.name}-${n}`)})))}),K={parameters:{...s.parameters,chromatic:{disableSnapshot:!1}},name:`AllVariants-Light`,decorators:s.decorators,tags:[`visual`],globals:{theme:a.Light},render:e=>(0,m.jsx)(G,{args:e})},q={parameters:{...s.parameters,chromatic:{disableSnapshot:!1}},name:`AllVariants-Dark`,decorators:s.decorators,tags:[`visual`],globals:{theme:a.Dark},render:e=>(0,m.jsx)(G,{args:e})},J=[`Default`,`Sizes`,`FiltersAndSelects`,`Filled`,`Multiple`,`Invalid`,`InvalidMultiple`,`Disabled`,`ReadOnly`,`ReadOnlyMultiple`,`Required`,`WithHelperText`,`WithStartAdornment`,`WithDisabledOption`,`WithItemIndicator`,`Open`,`Controlled`,`AllVariantsLight`,`AllVariantsDark`],E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{}`,...E.parameters?.docs?.source},description:{story:`A labelled, empty field with a list to choose from. Start here: every other story changes one thing about it.`,...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: args => <Row>
      {values(ComboboxSize).map(size => <Combobox key={size} {...args} size={size} label={size} />)}
    </Row>
}`,...D.parameters?.docs?.source},description:{story:"`medium` is the default; `small` suits dense layouts such as table cells and toolbars. Figma `size`.",...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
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
}`,...O.parameters?.docs?.source},description:{story:`Typing filters the list, and clicking or pressing Enter on a row chooses it. The list closes and the
field shows the choice. The play function types, then chooses, and checks the callback.`,...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    defaultValue: 'apple'
  }
}`,...k.parameters?.docs?.source},description:{story:"`defaultValue` (or `value`) chooses an option at the start. Hover and focus the field to see its states; the × clears it.",...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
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
}`,...A.parameters?.docs?.source},description:{story:"`multiple` lets the user choose several options. Each choice becomes a chip with its own remove button, and\nthe × clears them all. `showClearIcon` hides that clear-all button. Figma `multiple` and `showClearIcon`.",...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    invalid: true,
    errorMessage: 'Error message'
  }
}`,...j.parameters?.docs?.source},description:{story:"`invalid` switches to error colors, adds the warning icon and shows the `errorMessage`. Figma `invalid`.",...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  args: {
    multiple: true,
    invalid: true,
    errorMessage: 'Error message',
    defaultValue: ['apple']
  }
}`,...M.parameters?.docs?.source},description:{story:"With `multiple`, the warning icon moves to the label so the chips keep their room. Figma `invalid` with `multiple`.",...M.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true
  }
}`,...N.parameters?.docs?.source},description:{story:"`disabled` blocks interaction and dims the field, label and helper text. Figma `disabled`.",...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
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
}`,...P.parameters?.docs?.source},description:{story:"`readOnly` shows the chosen value without a border, fill, caret or hover state. A click does not focus the text box, and the list stays closed.",...P.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  args: {
    readOnly: true,
    multiple: true,
    defaultValue: ['apple', 'banana']
  }
}`,...F.parameters?.docs?.source},description:{story:"`readOnly` with `multiple` shows the chips without their remove buttons.",...F.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  args: {
    required: true
  }
}`,...I.parameters?.docs?.source},description:{story:"`required` adds the asterisk after the label and marks the field required.",...I.parameters?.docs?.description}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  args: {
    helperText: 'This is a helper text.'
  }
}`,...L.parameters?.docs?.source},description:{story:"Supporting text under the field, for context the label alone cannot give. Figma `helperText`.",...L.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  args: {
    startAdornment: <SearchIcon aria-hidden />
  }
}`,...R.parameters?.docs?.source},description:{story:"`startAdornment` puts an icon before the text, such as a search icon. Figma `showStartAdornment`.",...R.parameters?.docs?.description}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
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
}`,...z.parameters?.docs?.source},description:{story:"An option with `disabled: true` is dimmed and cannot be chosen.",...z.parameters?.docs?.description}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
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
}`,...B.parameters?.docs?.source},description:{story:"`showItemIndicator` marks the chosen options with a check mark and reserves the space for it, which is\nuseful with `multiple`, where chosen rows stay in the list. Figma ListItem `showIndicator`.",...B.parameters?.docs?.description}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  args: {
    defaultOpen: true,
    defaultValue: 'apple'
  },
  render: args => <div style={{
    minBlockSize: 'calc(var(--padding-md) * 14)'
  }}>
      <Combobox {...args} />
    </div>
}`,...V.parameters?.docs?.source},description:{story:"`open` (or `defaultOpen`) shows the list, with the caret pointing up. Figma `open`.",...V.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  render: args => {
    const [value, setValue] = useState<string | null>('apple');
    return <Combobox label={args.label} placeholder={args.placeholder} style={args.style} options={fruits} value={value} onValueChange={setValue} helperText={value ? \`Chosen: \${value}\` : 'Nothing chosen'} />;
  }
}`,...H.parameters?.docs?.source},description:{story:"Controlled use: the parent owns `value` and updates it from `onValueChange`.",...H.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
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
  render: args => <Matrix args={args as ComboboxProps} />
}`,...K.parameters?.docs?.source},description:{story:`Every state, size and selection mode in the light theme, for visual regression review. Shown in both text directions: left-to-right, then right-to-left.`,...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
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
  render: args => <Matrix args={args as ComboboxProps} />
}`,...q.parameters?.docs?.source},description:{story:`Every state, size and selection mode in the dark theme, for visual regression review. Shown in both text directions: left-to-right, then right-to-left.`,...q.parameters?.docs?.description}}}})))()}Y();export{q as AllVariantsDark,K as AllVariantsLight,H as Controlled,E as Default,N as Disabled,k as Filled,O as FiltersAndSelects,j as Invalid,M as InvalidMultiple,A as Multiple,V as Open,P as ReadOnly,F as ReadOnlyMultiple,I as Required,D as Sizes,z as WithDisabledOption,L as WithHelperText,B as WithItemIndicator,R as WithStartAdornment,J as __namedExportsOrder,w as default};