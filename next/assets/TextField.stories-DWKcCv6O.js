import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./react-DlPsW1c0.js";import{a as n,i as r,r as i}from"./iframe-DF1DqmO8.js";import{n as a,t as o}from"./utils-IDHbdXL4.js";import{n as s,t as c}from"./close-CDFarktG.js";import{a as ee,i as l,n as u,r as d,t as f}from"./Button-Cnr-TMcF.js";import{n as p,t as m}from"./search-DVCPBO2Y.js";import{n as h,r as g,t as _}from"./TextField-TFOAeMpL.js";import{n as v,t as y}from"./document-Drn-EcHO.js";var b,x;function S(){return(S=e((()=>{a(),b=[{elem:`path`,attrs:{d:`M12 15H6.11A9 9 0 0110 8.86l1.79-1.2L10.69 6 8.9 7.2A11 11 0 004 16.35V23a2 2 0 002 2h6a2 2 0 002-2V17A2 2 0 0012 15zM26 15H20.11A9 9 0 0124 8.86l1.79-1.2L24.7 6 22.9 7.2A11 11 0 0018 16.35V23a2 2 0 002 2h6a2 2 0 002-2V17A2 2 0 0026 15z`}}],x=o(`quotes`,`0 0 32 32`,b)})))()}var C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{C=t(),s(),v(),S(),m(),r(),ee(),g(),w=n(),T=e=>Object.entries(e).filter(([e])=>e!==`displayName`&&e!==`__docgenInfo`).map(([,e])=>e),E=`calc(var(--padding-md) * 20)`,D=()=>(0,w.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`var(--gap-xxs)`,padding:`var(--padding-xs) var(--padding-sm)`,background:`var(--color-background-secondary)`},children:[(0,w.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`var(--gap-sm)`},children:[(0,w.jsx)(x,{"aria-hidden":!0,style:{width:`var(--size-icon-sm)`,height:`var(--size-icon-sm)`}}),(0,w.jsx)(`strong`,{style:{flex:1,font:`var(--type-caption-font-weight) var(--type-caption-font-size) var(--type-font-family)`},children:`Name Surname`}),(0,w.jsx)(f,{iconButton:!0,icon:(0,w.jsx)(c,{"aria-hidden":!0}),variant:l.Text,color:u.Neutral,size:d.Small,"aria-label":`Remove quote`})]}),(0,w.jsx)(`span`,{children:`Lorem ipsum dolor sit amet`})]}),O=()=>(0,w.jsxs)(`div`,{style:{display:`inline-flex`,alignItems:`center`,gap:`var(--gap-sm)`,margin:`var(--padding-sm)`,padding:`var(--padding-xs) var(--padding-sm)`,border:`var(--stroke-default) solid var(--color-border-secondary)`,borderRadius:`var(--corner-radius-md)`},children:[(0,w.jsx)(y,{"aria-hidden":!0,style:{width:`var(--size-icon-md)`,height:`var(--size-icon-md)`}}),(0,w.jsx)(`span`,{children:`project-brief.pdf`}),(0,w.jsx)(f,{iconButton:!0,icon:(0,w.jsx)(c,{"aria-hidden":!0}),variant:l.Text,color:u.Neutral,size:d.Small,"aria-label":`Remove attachment`})]}),k=({children:e})=>(0,w.jsx)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`flex-start`,gap:`calc(var(--padding-sm) * 2)`},children:e}),A={parameters:{chromatic:{disableSnapshot:!0}},title:`Components/Inputs/TextField`,component:_,tags:[`autodocs`],args:{label:`Label`,placeholder:`Placeholder`,style:{width:E}},argTypes:{size:{control:`select`,options:T(h)},ref:{control:!1},showDragHandle:{if:{arg:`multiline`}},rows:{if:{arg:`multiline`}},endAdornment:{control:!1},contentTop:{control:!1},contentBottom:{control:!1}}},j={},M={render:e=>(0,w.jsx)(k,{children:T(h).map(t=>(0,w.jsx)(_,{...e,size:t,label:t},t))})},N={render:e=>(0,w.jsxs)(k,{children:[(0,w.jsx)(_,{...e,label:`Single line`,multiline:!1}),(0,w.jsx)(_,{...e,label:`Multiline`,multiline:!0,defaultValue:`A longer text
that spans
several lines.`})]})},P={args:{defaultValue:`Input text`,autoFocus:!0}},F={args:{defaultValue:`Input text`}},I={args:{invalid:!0,errorMessage:`Error message`}},L={args:{disabled:!0}},R={args:{readOnly:!0,defaultValue:`Input text`}},z={args:{required:!0}},B={args:{helperText:`This is a helper text.`}},V={args:{unitLabel:`px`,defaultValue:`16`}},H={args:{endAdornment:(0,w.jsx)(p,{"aria-hidden":!0})}},U={args:{multiline:!0,contentTop:(0,w.jsx)(D,{})}},W={args:{multiline:!0,contentBottom:(0,w.jsx)(O,{})}},G={args:{multiline:!0,showDragHandle:!0}},K={render:e=>{let[t,n]=(0,C.useState)(`Input text`);return(0,w.jsx)(_,{...e,value:t,onValueChange:n,helperText:`${t.length} characters`})}},q=[{name:`Default`,props:{}},{name:`Filled`,props:{defaultValue:`Input text`}},{name:`Invalid`,props:{invalid:!0,errorMessage:`Error message`}},{name:`Invalid filled`,props:{invalid:!0,errorMessage:`Error message`,defaultValue:`Input text`}},{name:`Disabled`,props:{disabled:!0}},{name:`Disabled filled`,props:{disabled:!0,defaultValue:`Input text`}},{name:`Read only`,props:{readOnly:!0,defaultValue:`Input text`}}],J=[{name:`Medium`,props:{size:h.Medium}},{name:`Small`,props:{size:h.Small}},{name:`Medium multiline`,props:{size:h.Medium,multiline:!0}},{name:`Small multiline`,props:{size:h.Small,multiline:!0}}],Y=({args:e})=>(0,w.jsx)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(${J.length}, ${E})`,gap:`calc(var(--padding-sm) * 3) calc(var(--padding-sm) * 2)`},children:q.map(t=>J.map(n=>(0,w.jsx)(_,{...e,...n.props,...t.props,label:`${t.name}, ${n.name}`},`${t.name}-${n.name}`)))}),X={parameters:{chromatic:{disableSnapshot:!1}},name:`AllVariants-Light`,tags:[`visual`],globals:{theme:i.Light},render:e=>(0,w.jsx)(Y,{args:e})},Z={parameters:{chromatic:{disableSnapshot:!1}},name:`AllVariants-Dark`,tags:[`visual`],globals:{theme:i.Dark},render:e=>(0,w.jsx)(Y,{args:e})},Q=[`Default`,`Sizes`,`Multiline`,`WithClearButton`,`Filled`,`Invalid`,`Disabled`,`ReadOnly`,`Required`,`WithHelperText`,`WithUnitLabel`,`WithEndAdornment`,`WithContentTop`,`WithContentBottom`,`WithDragHandle`,`Controlled`,`AllVariantsLight`,`AllVariantsDark`],j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{}`,...j.parameters?.docs?.source},description:{story:`A labelled, empty single-line field. Start here: every other story changes one thing about it.`,...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  render: args => <Row>
      {values(TextFieldSize).map(size => <TextField key={size} {...args} size={size} label={size} />)}
    </Row>
}`,...M.parameters?.docs?.source},description:{story:"`medium` is the default; `small` suits dense layouts such as table cells and toolbars. Figma `size`.",...M.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  render: args => <Row>
      <TextField {...args} label="Single line" multiline={false} />
      <TextField {...args} label="Multiline" multiline defaultValue={'A longer text\\nthat spans\\nseveral lines.'} />
    </Row>
}`,...N.parameters?.docs?.source},description:{story:"`multiline` renders a textarea for longer text; it grows as the user types. Figma `multiline`.",...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  args: {
    defaultValue: 'Input text',
    autoFocus: true
  }
}`,...P.parameters?.docs?.source},description:{story:"`showClearIcon` shows an × button while the field is focused and has a value; clicking it empties the field and\nkeeps focus there. The field starts focused with a value so the button is visible. Clicking in the Controls panel\nmoves focus out of the field and hides the button, so click back into the field after changing a control.\n`clearLabel` is the button's accessible name, not visible text. Figma `showClearIcon`.",...P.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  args: {
    defaultValue: 'Input text'
  }
}`,...F.parameters?.docs?.source},description:{story:"`defaultValue` (or `value`) fills the field. Hover and focus the field to see its states, and the clear button while focused.",...F.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  args: {
    invalid: true,
    errorMessage: 'Error message'
  }
}`,...I.parameters?.docs?.source},description:{story:"`invalid` switches to error colors, adds the warning icon and shows the `errorMessage`. Figma `invalid`.",...I.parameters?.docs?.description}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true
  }
}`,...L.parameters?.docs?.source},description:{story:"`disabled` blocks interaction and dims the field, label and helper text. Figma `disabled`.",...L.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  args: {
    readOnly: true,
    defaultValue: 'Input text'
  }
}`,...R.parameters?.docs?.source},description:{story:"`readOnly` shows a value the user can select but not change, without a border or fill. Figma `readOnly`.",...R.parameters?.docs?.description}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  args: {
    required: true
  }
}`,...z.parameters?.docs?.source},description:{story:"`required` adds the asterisk after the label and marks the input required.",...z.parameters?.docs?.description}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  args: {
    helperText: 'This is a helper text.'
  }
}`,...B.parameters?.docs?.source},description:{story:"Supporting text under the field, for context the label alone cannot give. Figma `helperText`.",...B.parameters?.docs?.description}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  args: {
    unitLabel: 'px',
    defaultValue: '16'
  }
}`,...V.parameters?.docs?.source},description:{story:"A short unit after the value, such as `px` or `kg`. Figma `unitLabel`.",...V.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  args: {
    endAdornment: <SearchIcon aria-hidden />
  }
}`,...H.parameters?.docs?.source},description:{story:"`endAdornment` puts a control or icon at the end of the field, such as a search or visibility toggle. Figma `endAdornment`.",...H.parameters?.docs?.description}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  args: {
    multiline: true,
    contentTop: <ReplyQuote />
  }
}`,...U.parameters?.docs?.source},description:{story:"`contentTop` adds content above the input row, inside the border. It is for a response or quote\nwhile writing a reply, such as the message being answered. Figma `contentTop`.",...U.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  args: {
    multiline: true,
    contentBottom: <Attachment />
  }
}`,...W.parameters?.docs?.source},description:{story:"`contentBottom` adds content below the input row, inside the border. It is for attachments while\nwriting a message, such as a file. Figma `contentBottom`.",...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  args: {
    multiline: true,
    showDragHandle: true
  }
}`,...G.parameters?.docs?.source},description:{story:"`showDragHandle` lets the user resize a multiline field vertically by dragging its corner. Figma `showDragHandle`.",...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: args => {
    const [value, setValue] = useState('Input text');
    return <TextField {...args} value={value} onValueChange={setValue} helperText={\`\${value.length} characters\`} />;
  }
}`,...K.parameters?.docs?.source},description:{story:"Controlled use: the parent owns `value` and updates it from `onValueChange`.",...K.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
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
  render: args => <Matrix args={args} />
}`,...X.parameters?.docs?.source},description:{story:`Every state, size and line mode in the light theme, for visual regression review.`,...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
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
  render: args => <Matrix args={args} />
}`,...Z.parameters?.docs?.source},description:{story:`Every state, size and line mode in the dark theme, for visual regression review.`,...Z.parameters?.docs?.description}}}})))()}$();export{Z as AllVariantsDark,X as AllVariantsLight,K as Controlled,j as Default,L as Disabled,F as Filled,I as Invalid,N as Multiline,R as ReadOnly,z as Required,M as Sizes,P as WithClearButton,W as WithContentBottom,U as WithContentTop,G as WithDragHandle,H as WithEndAdornment,B as WithHelperText,V as WithUnitLabel,Q as __namedExportsOrder,A as default};