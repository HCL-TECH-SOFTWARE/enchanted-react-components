import{a as e,n as t}from"./rolldown-runtime-sJBDdmOt.js";import{t as n}from"./react-DlPsW1c0.js";import{c as r,l as i,o as a}from"./iframe-DL16QmS5.js";import{n as o,t as s}from"./warning-CTeYWB0o.js";import{n as c,t as l}from"./cn-CRapKfbA.js";import{n as u,t as d}from"./useIsoLayoutEffect-OFfZZJm7.js";import{l as f,o as p,r as m,t as h}from"./useRenderElement-CbT1BmIH.js";import{n as g,t as _}from"./useStableCallback-CfBHLbe4.js";import{n as v,t as y}from"./withBothDirections-CcFACDvk.js";import{n as ee,t as b}from"./useBaseUiId-ChhlIpp3.js";import{n as te,t as ne}from"./useValueChanged-wk7KUyFV.js";import{n as re,t as x}from"./useControlled-BhjZCh3j.js";import{i as ie,n as ae,r as oe,t as S}from"./Checkbox-T9qrsSsO.js";import{_ as se,a as ce,b as le,d as ue,g as de,i as fe,n as pe,o as C,s as me,t as w,u as he,x as T}from"./useLabelableId-nxKl3W28.js";import{t as ge}from"./areArraysEqual-CSdUHIl_.js";import{n as _e,t as ve}from"./useFieldValidation-BqTnR8-5.js";import{n as ye,t as be}from"./FieldRoot-D2zzQpLr.js";import{i as xe,n as Se,r as Ce,t as we}from"./FieldsetLegend-CsabNIcF.js";function Te(e){let{allValues:t=p,value:n,onValueChange:r}=e,i=E.useRef(n),a=E.useRef(new Map),[o,s]=E.useState(`mixed`),[c,l]=E.useState(()=>({registry:new Map})),u=n.length===t.length,d=n.length!==t.length&&n.length>0,f=g(r),m=g((e,t)=>{let n=c.registry;return n.set(e,(n.get(e)??p).concat(t)),l({registry:n}),()=>{let r=(n.get(e)??p).filter(e=>e!==t);r.length===0?n.delete(e):n.set(e,r),l({registry:n})}}),h=E.useCallback(()=>({indeterminate:d,checked:u,"aria-controls":t.flatMap(e=>c.registry.get(e)??p).join(` `)||void 0,onCheckedChange(e,r){let c=i.current,l=t.filter(e=>a.current.get(e)&&c.includes(e)),u=t.filter(e=>!a.current.get(e)||c.includes(e));if(c.length===u.length||c.length===0){n.length===u.length?f(l,r):f(u,r);return}let d=`mixed`,p=c;o===`mixed`?(d=`on`,p=u):o===`on`&&(d=`off`,p=l),f(p,r),r.isCanceled||s(d)}}),[t,u,c,d,f,o,n.length]),_=E.useCallback(e=>({checked:n.includes(e),onCheckedChange(t,r){let a=n.slice();t?a.push(e):a.splice(a.indexOf(e),1),f(a,r),r.isCanceled||(i.current=a,s(`mixed`))}}),[f,n]);return E.useMemo(()=>({getParentProps:h,getChildProps:_,registerChildId:m,disabledStatesRef:a}),[h,_,m])}var E;function Ee(){return(Ee=t((()=>{E=e(n(),1),_(),f()})))()}var D,De,Oe;function ke(){return(ke=t((()=>{D=e(n(),1),x(),d(),_(),f(),b(),h(),ie(),ve(),de(),he(),fe(),w(),T(),Ee(),C(),ne(),De=i(),Oe=D.forwardRef(function(e,t){let{allValues:n,className:r,defaultValue:i,disabled:a=!1,id:o,onValueChange:s,render:c,value:l,style:d,...f}=e,{disabled:h,name:_,state:v,validation:y,setFilled:b,setDirty:ne,validityData:x}=se(),{labelId:ie,registerControlId:ae,getDescriptionProps:S}=ce(),{clearErrors:de,elementRef:fe}=me(),C=h||a,[w,he]=re({controlled:l,default:i??p,name:`CheckboxGroup`,state:`value`}),T=g((e,t)=>{s?.(e,t),t.isCanceled||he(e)}),ve=Te({allValues:n,value:w,onValueChange:T});pe({id:null});let ye=ee(o),be=y.getInputControl,xe=D.useMemo(()=>({get current(){return be()}}),[be]),Se=g(()=>{let e=fe.current;if(!e)return w;let t=new Set;for(let[n,r]of y.registeredInputs)r.value!==void 0&&n.checked&&_e(n,e)&&t.add(r.value);return w.filter(e=>t.has(e))});ue(xe,ye,w,Se,!!_&&!C,_),u(()=>{b(w.length>0)},[w,b]),te(w,()=>{_&&de(_);let e=Array.isArray(x.initialValue)?x.initialValue:p;ne(!ge(w,e)),y.change(w)});let Ce={...v,disabled:C},we=D.useMemo(()=>({allValues:n,value:w,setValue:T,parent:ve,disabled:C,validation:y,registerControlId:ae}),[n,w,T,ve,C,y,ae]),E=m(`div`,e,{state:Ce,ref:t,props:[{id:o,role:`group`,"aria-labelledby":ie},f,S],stateAttributesMapping:le});return(0,De.jsx)(oe.Provider,{value:we,children:E})})})))()}var O,k,A,j;function Ae(){return(Ae=t((()=>{O=n(),ke(),ye(),xe(),Se(),s(),c(),k=i(),A={Vertical:`vertical`,Horizontal:`horizontal`},j=({className:e,style:t,children:n,label:r,showLabel:i=!0,required:a=!1,orientation:s=A.Vertical,helperText:c,showHelperText:u=!1,errorMessage:d,showErrorMessage:f=!0,invalid:p=!1,disabled:m=!1,...h})=>{let g=(0,O.useId)(),_=(0,O.useId)(),v=i&&!!r,y=u&&!!c,ee=p&&f&&!!d,b=[y?g:null,ee?_:null].filter(Boolean).join(` `);return(0,k.jsxs)(be,{className:l(`checkboxGroupRoot`,e),style:t,part:`root`,disabled:m,invalid:p,"data-orientation":s,"data-invalid":p?``:void 0,"data-disabled":m?``:void 0,children:[(0,k.jsxs)(Ce,{className:`checkboxGroupFieldset`,"aria-describedby":b||void 0,children:[v&&(0,k.jsxs)(we,{className:`checkboxGroupLabel`,children:[(0,k.jsxs)(`span`,{className:`checkboxGroupLabelText`,children:[r,a&&(0,k.jsx)(`span`,{"aria-hidden":`true`,children:` *`})]}),p&&(0,k.jsx)(o,{className:`checkboxGroupErrorIcon`,"aria-hidden":!0})]}),(0,k.jsx)(Oe,{...h,disabled:m,className:`checkboxGroupControls`,children:n})]}),y&&(0,k.jsx)(`p`,{id:g,className:`checkboxGroupHelperText`,children:c}),ee&&(0,k.jsx)(`p`,{id:_,className:`checkboxGroupErrorMessage`,children:d})]})};try{A.displayName=`CheckboxGroupOrientation`,A.__docgenInfo={description:"How the checkboxes of a {@link CheckboxGroup} are laid out. Figma `orientation`.",displayName:`CheckboxGroupOrientation`,filePath:`/home/runner/work/enchanted-react-components/enchanted-react-components/src/components/CheckboxGroup/CheckboxGroup.tsx`,methods:[],props:{},tags:{}}}catch{}try{j.displayName=`CheckboxGroup`,j.__docgenInfo={description:"Groups related `Checkbox` elements under one label, with shared helper text and error message.\nUse it to select several options in a form; use a single `Checkbox` for one option.\n\nBuilds on the Base UI `CheckboxGroup` inside `Field` and `Fieldset`: the label is the fieldset legend,\nand the helper text and error message are linked to the group with `aria-describedby`.\nStyles live in the `ThemeProvider` boundary; override with tokens or `::part(root)`.",displayName:`CheckboxGroup`,filePath:`/home/runner/work/enchanted-react-components/enchanted-react-components/src/components/CheckboxGroup/CheckboxGroup.tsx`,methods:[],props:{className:{defaultValue:null,declarations:[{fileName:`enchanted-react-components/src/components/CheckboxGroup/CheckboxGroup.tsx`,name:`CheckboxGroupProps`}],description:"Extra class name for the root element. Unlike the Base UI prop, it cannot be a function of the state. Figma `className`.",name:`className`,parent:{fileName:`enchanted-react-components/src/components/CheckboxGroup/CheckboxGroup.tsx`,name:`CheckboxGroupProps`},required:!1,tags:{},type:{name:`string`}},style:{defaultValue:null,declarations:[{fileName:`enchanted-react-components/src/components/CheckboxGroup/CheckboxGroup.tsx`,name:`CheckboxGroupProps`}],description:`Inline style for the root element; use it to override tokens for one instance.`,name:`style`,parent:{fileName:`enchanted-react-components/src/components/CheckboxGroup/CheckboxGroup.tsx`,name:`CheckboxGroupProps`},required:!1,tags:{},type:{name:`CSSProperties`}},children:{defaultValue:null,declarations:[{fileName:`enchanted-react-components/src/components/CheckboxGroup/CheckboxGroup.tsx`,name:`CheckboxGroupProps`}],description:"The `Checkbox` elements of the group (the Figma `formGroup` slot). Pass each checkbox its own `value`.",name:`children`,parent:{fileName:`enchanted-react-components/src/components/CheckboxGroup/CheckboxGroup.tsx`,name:`CheckboxGroupProps`},required:!1,tags:{},type:{name:`ReactNode`}},label:{defaultValue:null,declarations:[{fileName:`enchanted-react-components/src/components/CheckboxGroup/CheckboxGroup.tsx`,name:`CheckboxGroupProps`}],description:"Text of the group label. Not a Figma property of CheckboxGroup itself: it is the `label` of the\nFormLabel nested in the design. Without it, no label is rendered and the group needs an `aria-label`.",name:`label`,parent:{fileName:`enchanted-react-components/src/components/CheckboxGroup/CheckboxGroup.tsx`,name:`CheckboxGroupProps`},required:!1,tags:{},type:{name:`string`}},showLabel:{defaultValue:{value:`true`},declarations:[{fileName:`enchanted-react-components/src/components/CheckboxGroup/CheckboxGroup.tsx`,name:`CheckboxGroupProps`}],description:"Shows the group `label`. Set to `false` for a group without visible text; then provide an `aria-label`.\nFigma `showLabel`.",name:`showLabel`,parent:{fileName:`enchanted-react-components/src/components/CheckboxGroup/CheckboxGroup.tsx`,name:`CheckboxGroupProps`},required:!1,tags:{default:`true`},type:{name:`boolean`}},required:{defaultValue:{value:`false`},declarations:[{fileName:`enchanted-react-components/src/components/CheckboxGroup/CheckboxGroup.tsx`,name:`CheckboxGroupProps`}],description:"Shows an asterisk after the label (the `required` property of the nested FormLabel). It does not\nvalidate anything; set `required` on the checkboxes for that.",name:`required`,parent:{fileName:`enchanted-react-components/src/components/CheckboxGroup/CheckboxGroup.tsx`,name:`CheckboxGroupProps`},required:!1,tags:{default:`false`},type:{name:`boolean`}},orientation:{defaultValue:{value:`vertical`},declarations:[{fileName:`enchanted-react-components/src/components/CheckboxGroup/CheckboxGroup.tsx`,name:`CheckboxGroupProps`}],description:"Lays the checkboxes out in a column or in a wrapping row. Figma `orientation`.",name:`orientation`,parent:{fileName:`enchanted-react-components/src/components/CheckboxGroup/CheckboxGroup.tsx`,name:`CheckboxGroupProps`},required:!1,tags:{default:`CheckboxGroupOrientation.Vertical`},type:{name:`enum`,raw:`CheckboxGroupOrientationType`,value:[{value:`"vertical"`},{value:`"horizontal"`}]}},helperText:{defaultValue:null,declarations:[{fileName:`enchanted-react-components/src/components/CheckboxGroup/CheckboxGroup.tsx`,name:`CheckboxGroupProps`}],description:"Supporting text under the checkboxes. Rendered only when set and `showHelperText` is `true`. Figma `helperText`.",name:`helperText`,parent:{fileName:`enchanted-react-components/src/components/CheckboxGroup/CheckboxGroup.tsx`,name:`CheckboxGroupProps`},required:!1,tags:{},type:{name:`string`}},showHelperText:{defaultValue:{value:`false`},declarations:[{fileName:`enchanted-react-components/src/components/CheckboxGroup/CheckboxGroup.tsx`,name:`CheckboxGroupProps`}],description:"Shows the `helperText`. Figma `showHelperText`.",name:`showHelperText`,parent:{fileName:`enchanted-react-components/src/components/CheckboxGroup/CheckboxGroup.tsx`,name:`CheckboxGroupProps`},required:!1,tags:{default:`false`},type:{name:`boolean`}},errorMessage:{defaultValue:null,declarations:[{fileName:`enchanted-react-components/src/components/CheckboxGroup/CheckboxGroup.tsx`,name:`CheckboxGroupProps`}],description:"Message shown under the checkboxes while `invalid` is `true`. Ignored otherwise. Figma `errorMessage`.",name:`errorMessage`,parent:{fileName:`enchanted-react-components/src/components/CheckboxGroup/CheckboxGroup.tsx`,name:`CheckboxGroupProps`},required:!1,tags:{},type:{name:`string`}},showErrorMessage:{defaultValue:{value:`true`},declarations:[{fileName:`enchanted-react-components/src/components/CheckboxGroup/CheckboxGroup.tsx`,name:`CheckboxGroupProps`}],description:"Shows the `errorMessage` while `invalid` is `true`. Figma `showErrorMessage`.",name:`showErrorMessage`,parent:{fileName:`enchanted-react-components/src/components/CheckboxGroup/CheckboxGroup.tsx`,name:`CheckboxGroupProps`},required:!1,tags:{default:`true`},type:{name:`boolean`}},invalid:{defaultValue:{value:`false`},declarations:[{fileName:`enchanted-react-components/src/components/CheckboxGroup/CheckboxGroup.tsx`,name:`CheckboxGroupProps`}],description:"Marks the group as failing validation: error label color, the error icon, and the `errorMessage`.\nSet `invalid` on the checkboxes too to color their controls. Figma `invalid`.",name:`invalid`,parent:{fileName:`enchanted-react-components/src/components/CheckboxGroup/CheckboxGroup.tsx`,name:`CheckboxGroupProps`},required:!1,tags:{default:`false`},type:{name:`boolean`}},disabled:{defaultValue:{value:`false`},declarations:[{fileName:`enchanted-react-components/src/components/CheckboxGroup/CheckboxGroup.tsx`,name:`CheckboxGroupProps`}],description:"Disables every checkbox in the group (Base UI `CheckboxGroup` `disabled`). Figma `disabled`.",name:`disabled`,parent:{fileName:`enchanted-react-components/src/components/CheckboxGroup/CheckboxGroup.tsx`,name:`CheckboxGroupProps`},required:!1,tags:{default:`false`},type:{name:`boolean`}},render:{defaultValue:null,declarations:[{fileName:`enchanted-react-components/node_modules/@base-ui/react/internals/types.d.mts`,name:`TypeLiteral`}],description:`Allows you to replace the component's HTML element
with a different tag, or compose it with another component.

Accepts a \`ReactElement\` or a function that returns the element to render.`,name:`render`,required:!1,tags:{},type:{name:`ReactElement<unknown, string | JSXElementConstructor<any>> | ComponentRenderFn<HTMLProps, CheckboxGroupState>`}}},tags:{}}}catch{}})))()}var M,N,P,je,F,Me,Ne,Pe,I,L,Fe,R,z,B,V,H,U,W,G,K,q,J,Y,X,Ie,Le,Re,Z,Q,$,ze;function Be(){return(Be=t((()=>{M=n(),r(),v(),ae(),Ae(),N=i(),{expect:P,fn:je,userEvent:F,within:Me}=__STORYBOOK_MODULE_TEST__,Ne=e=>Object.entries(e).filter(([e])=>e!==`displayName`&&e!==`__docgenInfo`).map(([,e])=>e),Pe={parameters:{chromatic:{disableSnapshot:!0}},title:`Components/Inputs/CheckboxGroup`,component:j,tags:[`autodocs`],args:{label:`Label`},argTypes:{orientation:{control:`select`,options:Ne(A)}}},I=({invalid:e})=>(0,N.jsx)(N.Fragment,{children:[`1`,`2`,`3`,`4`].map(t=>(0,N.jsx)(S,{value:t,label:`Label`,invalid:e},t))}),L=e=>(0,N.jsx)(j,{...e,children:(0,N.jsx)(I,{invalid:e.invalid})}),Fe=e=>(0,N.jsx)(`div`,{style:{display:`grid`,gap:`var(--gap-sm)`,fontFamily:`var(--font-family)`},children:Ne(A).flatMap(t=>[!1,!0].flatMap(n=>[!1,!0].map(r=>(0,N.jsxs)(`div`,{children:[(0,N.jsxs)(`div`,{children:[t,` / `,n?`Disabled`:`Enabled`,` / `,r?`Invalid`:`Valid`]}),(0,N.jsx)(j,{...e,orientation:t,disabled:n,invalid:r,errorMessage:`Error message`,value:[`2`,`4`],children:(0,N.jsx)(I,{invalid:r})})]},`${t}-${n}-${r}`))))}),R={render:L},z={render:e=>(0,N.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:`calc(var(--padding-xl) * 2)`,alignItems:`flex-start`},children:[(0,N.jsx)(j,{...e,label:`Vertical`,orientation:A.Vertical,children:(0,N.jsx)(I,{})}),(0,N.jsx)(j,{...e,label:`Horizontal`,orientation:A.Horizontal,children:(0,N.jsx)(I,{})})]})},B={args:{invalid:!0,errorMessage:`Error message`},render:L},V={args:{invalid:!0,errorMessage:`Error message`,orientation:A.Horizontal},render:L},H={args:{disabled:!0},render:L},U={args:{disabled:!0,orientation:A.Horizontal},render:L},W={args:{disabled:!0,invalid:!0,errorMessage:`Error message`},render:L},G={args:{disabled:!0,invalid:!0,errorMessage:`Error message`,orientation:A.Horizontal},render:L},K={args:{helperText:`This is a helper text.`,showHelperText:!0},render:L},q={args:{invalid:!0,errorMessage:`Error message`,showErrorMessage:!0},render:L},J={args:{required:!0},render:L},Y={args:{showLabel:!1,"aria-label":`Label`},render:L},X={args:{onValueChange:je()},render:e=>{let[t,n]=(0,M.useState)([`2`]);return(0,N.jsx)(j,{...e,value:t,onValueChange:(t,r)=>{n(t),e.onValueChange?.(t,r)},children:(0,N.jsx)(I,{})})}},Ie=24,Le={label:`All items`,children:[{label:`Group A`,children:[{label:`Item A1`,value:`a1`},{label:`Item A2`,value:`a2`}]},{label:`Item B`,value:`b`}]},Re=e=>e.children?e.children.flatMap(Re):e.value?[e.value]:[],Z={render:e=>{let[t,n]=(0,M.useState)([`a1`]),r=(e,i)=>{let a=Re(e),o=a.filter(e=>t.includes(e)).length,s=o===a.length;return(0,N.jsxs)(`div`,{style:{display:`grid`,paddingInlineStart:i===0?0:`${Ie}px`},children:[e.children?(0,N.jsx)(S,{label:e.label,checked:s,indeterminate:o>0&&!s,onCheckedChange:e=>n(t=>{let n=t.filter(e=>!a.includes(e));return e?[...n,...a]:n})}):(0,N.jsx)(S,{value:e.value,label:e.label}),e.children?.map(e=>r(e,i+1))]},e.label)};return(0,N.jsx)(j,{...e,value:t,onValueChange:n,children:r(Le,0)})},play:async({canvasElement:e})=>{let t=e.firstElementChild;if(!t||!t.shadowRoot&&!t.firstElementChild)return;let n=t.shadowRoot??t,[r,i,a,o,s]=await Me(n).findAllByRole(`checkbox`);if(r&&i&&a&&o&&s){await P(r).toHaveAttribute(`aria-checked`,`mixed`),await P(i).toHaveAttribute(`aria-checked`,`mixed`),await F.click(o),await P(i).toBeChecked(),await P(r).toHaveAttribute(`aria-checked`,`mixed`),await F.click(r);for(let e of[i,a,o,s])await P(e).toBeChecked();await F.click(r);for(let e of[r,i,a,o,s])await P(e).not.toBeChecked()}}},Q={parameters:{...y.parameters,chromatic:{disableSnapshot:!1}},name:`AllVariants-Light`,decorators:y.decorators,tags:[`visual`],globals:{theme:a.Light},render:Fe},$={parameters:{...y.parameters,chromatic:{disableSnapshot:!1}},name:`AllVariants-Dark`,decorators:y.decorators,tags:[`visual`],globals:{theme:a.Dark},render:Fe},ze=[`Default`,`Orientation`,`Invalid`,`InvalidHorizontal`,`Disabled`,`DisabledHorizontal`,`DisabledInvalid`,`DisabledInvalidHorizontal`,`WithHelperText`,`WithErrorMessage`,`Required`,`WithoutLabel`,`Controlled`,`NestedIndeterminate`,`AllVariantsLight`,`AllVariantsDark`],R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  render: renderGroup
}`,...R.parameters?.docs?.source},description:{story:`A labelled group of four options. Start here: every other story changes one thing about it.`,...R.parameters?.docs?.description}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  render: args => <div style={{
    display: 'flex',
    flexWrap: 'wrap',
    gap: 'calc(var(--padding-xl) * 2)',
    alignItems: 'flex-start'
  }}>
      <CheckboxGroup {...args} label="Vertical" orientation={CheckboxGroupOrientation.Vertical}>
        <Options />
      </CheckboxGroup>
      <CheckboxGroup {...args} label="Horizontal" orientation={CheckboxGroupOrientation.Horizontal}>
        <Options />
      </CheckboxGroup>
    </div>
}`,...z.parameters?.docs?.source},description:{story:"`orientation` lays the checkboxes out in a column (default) or a wrapping row. Figma `orientation`.",...z.parameters?.docs?.description}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  args: {
    invalid: true,
    errorMessage: 'Error message'
  },
  render: renderGroup
}`,...B.parameters?.docs?.source},description:{story:"`invalid` turns the label red, adds the error icon, and shows the `errorMessage`. Figma `invalid`.",...B.parameters?.docs?.description}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  args: {
    invalid: true,
    errorMessage: 'Error message',
    orientation: CheckboxGroupOrientation.Horizontal
  },
  render: renderGroup
}`,...V.parameters?.docs?.source},description:{story:"`invalid` with the horizontal layout. Figma `invalid` and `orientation`.",...V.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true
  },
  render: renderGroup
}`,...H.parameters?.docs?.source},description:{story:"`disabled` blocks interaction on every checkbox and dims the label. Figma `disabled`.",...H.parameters?.docs?.description}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true,
    orientation: CheckboxGroupOrientation.Horizontal
  },
  render: renderGroup
}`,...U.parameters?.docs?.source},description:{story:"`disabled` with the horizontal layout. Figma `disabled` and `orientation`.",...U.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true,
    invalid: true,
    errorMessage: 'Error message'
  },
  render: renderGroup
}`,...W.parameters?.docs?.source},description:{story:"`disabled` together with `invalid`: the label is dimmed, the error icon and message keep the error color.",...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true,
    invalid: true,
    errorMessage: 'Error message',
    orientation: CheckboxGroupOrientation.Horizontal
  },
  render: renderGroup
}`,...G.parameters?.docs?.source},description:{story:"`disabled` and `invalid` with the horizontal layout. Figma `disabled`, `invalid` and `orientation`.",...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  args: {
    helperText: 'This is a helper text.',
    showHelperText: true
  },
  render: renderGroup
}`,...K.parameters?.docs?.source},description:{story:"Supporting text under the checkboxes. Figma `helperText` and `showHelperText`.",...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  args: {
    invalid: true,
    errorMessage: 'Error message',
    showErrorMessage: true
  },
  render: renderGroup
}`,...q.parameters?.docs?.source},description:{story:"Error text under the checkboxes while `invalid`; `showErrorMessage={false}` hides it. Figma `errorMessage` and `showErrorMessage`.",...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  args: {
    required: true
  },
  render: renderGroup
}`,...J.parameters?.docs?.source},description:{story:"`required` adds the asterisk after the label. Figma FormLabel `required`.",...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  args: {
    showLabel: false,
    'aria-label': 'Label'
  },
  render: renderGroup
}`,...Y.parameters?.docs?.source},description:{story:"`showLabel={false}` hides the label; give the group an `aria-label` so it keeps an accessible name. Figma `showLabel`.",...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  args: {
    onValueChange: fn()
  },
  render: args => {
    const [value, setValue] = useState<string[]>(['2']);
    return <CheckboxGroup {...args} value={value} onValueChange={(next, details) => {
      setValue(next);
      args.onValueChange?.(next, details);
    }}>
        <Options />
      </CheckboxGroup>;
  }
}`,...X.parameters?.docs?.source},description:{story:"Controlled use: the parent owns `value` and updates it from `onValueChange`.",...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  render: args => {
    const [value, setValue] = useState<string[]>(['a1']);
    const renderNode = (node: NestedNode, level: number): React.ReactNode => {
      const leaves = leafValues(node);
      const count = leaves.filter(leaf => value.includes(leaf)).length;
      const all = count === leaves.length;
      return <div key={node.label} style={{
        display: 'grid',
        paddingInlineStart: level === 0 ? 0 : \`\${NESTED_INDENT_PX}px\`
      }}>
          {node.children ?
        // Parents have no \`value\`, so they stay out of the group's value and are controlled here.
        <Checkbox label={node.label} checked={all} indeterminate={count > 0 && !all} onCheckedChange={next => setValue(current => {
          const rest = current.filter(leaf => !leaves.includes(leaf));
          return next ? [...rest, ...leaves] : rest;
        })} /> : <Checkbox value={node.value} label={node.label} />}
          {node.children?.map(child => renderNode(child, level + 1))}
        </div>;
    };
    return <CheckboxGroup {...args} value={value} onValueChange={setValue}>
        {renderNode(NESTED_TREE, 0)}
      </CheckboxGroup>;
  },
  play: async ({
    canvasElement
  }) => {
    const host = canvasElement.firstElementChild as HTMLElement | null;
    // A closed shadow root cannot be queried, so skip the checks in that mode.
    if (!host || !host.shadowRoot && !host.firstElementChild) return;
    const root = (host.shadowRoot ?? host) as unknown as HTMLElement;
    const [all, groupA, a1, a2, itemB] = await within(root).findAllByRole('checkbox');
    if (!all || !groupA || !a1 || !a2 || !itemB) return;
    // Only A1 is selected, so both ancestors are partly selected.
    await expect(all).toHaveAttribute('aria-checked', 'mixed');
    await expect(groupA).toHaveAttribute('aria-checked', 'mixed');
    await userEvent.click(a2);
    await expect(groupA).toBeChecked();
    await expect(all).toHaveAttribute('aria-checked', 'mixed');
    await userEvent.click(all);
    for (const box of [groupA, a1, a2, itemB]) await expect(box).toBeChecked();
    await userEvent.click(all);
    for (const box of [all, groupA, a1, a2, itemB]) await expect(box).not.toBeChecked();
  }
}`,...Z.parameters?.docs?.source},description:{story:`Use nested checkboxes for hierarchical selections. Each level is indented by 24px. A parent is indeterminate
while only some of its descendants are selected; click it to select or clear all of them.`,...Z.parameters?.docs?.description}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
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
}`,...Q.parameters?.docs?.source},description:{story:`Review the full CheckboxGroup state matrix against the light theme during visual regression checks. Shown in both text directions: left-to-right, then right-to-left.`,...Q.parameters?.docs?.description}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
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
}`,...$.parameters?.docs?.source},description:{story:`Review the full CheckboxGroup state matrix against the dark theme during visual regression checks. Shown in both text directions: left-to-right, then right-to-left.`,...$.parameters?.docs?.description}}}})))()}Be();export{$ as AllVariantsDark,Q as AllVariantsLight,X as Controlled,R as Default,H as Disabled,U as DisabledHorizontal,W as DisabledInvalid,G as DisabledInvalidHorizontal,B as Invalid,V as InvalidHorizontal,Z as NestedIndeterminate,z as Orientation,J as Required,q as WithErrorMessage,K as WithHelperText,Y as WithoutLabel,ze as __namedExportsOrder,Pe as default};