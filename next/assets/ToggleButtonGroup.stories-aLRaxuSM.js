import{a as e,n as t}from"./rolldown-runtime-sJBDdmOt.js";import{t as n}from"./react-DlPsW1c0.js";import{i as r,n as i,r as a}from"./iframe-CifS0uDu.js";import{n as o,t as s}from"./utils-BJiwLGs4.js";import{n as c,t as l}from"./cn-CRapKfbA.js";import{i as ee,r as te,s as ne,t as re}from"./useRenderElement-C8rYmKZ3.js";import{n as ie,t as u}from"./useStableCallback-lbTtxp-x.js";import{n as ae,t as d}from"./useControlled-BhjZCh3j.js";import{n as oe,t as f}from"./ToolbarRootContext-BSVG_TaV.js";import{n as p,t as se}from"./CompositeRoot-DrIKs0CD.js";import{a as m,c as h,i as g,o as _,s as ce,t as v}from"./ToggleButton-DuCznYt0.js";var y,b;function x(){return(x=t((()=>{o(),y=[{elem:`path`,attrs:{d:`M12 6H26V8H12zM12 12H22V14H12zM12 18H26V20H12zM12 24H22V26H12zM6 4H8V28H6z`}}],b=s(`text--align--left`,`0 0 32 32`,y)})))()}var S,C;function le(){return(le=t((()=>{o(),S=[{elem:`path`,attrs:{d:`M6 6H26V8H6zM10 12H22V14H10zM6 18H26V20H6zM10 24H22V26H10z`}}],C=s(`text--align--center`,`0 0 32 32`,S)})))()}var ue,w;function de(){return(de=t((()=>{o(),ue=[{elem:`path`,attrs:{d:`M6 6H20V8H6zM10 12H20V14H10zM6 18H20V20H6zM10 24H20V26H10zM24 4H26V28H24z`}}],w=s(`text--align--right`,`0 0 32 32`,ue)})))()}var fe,pe;function me(){return(me=t((()=>{o(),fe=[{elem:`path`,attrs:{d:`M18.25,25H9V7h8.5a5.25,5.25,0,0,1,4,8.65A5.25,5.25,0,0,1,18.25,25ZM12,22h6.23a2.25,2.25,0,1,0,0-4.5H12Zm0-7.5h5.5a2.25,2.25,0,1,0,0-4.5H12Z`}}],pe=s(`text--bold`,`0 0 32 32`,fe)})))()}var he,ge;function T(){return(T=t((()=>{o(),he=[{elem:`path`,attrs:{d:`M25 9L25 7 12 7 12 9 17.14 9 12.77 23 7 23 7 25 20 25 20 23 14.86 23 19.23 9 25 9z`}}],ge=s(`text--italic`,`0 0 32 32`,he)})))()}var E,D;function O(){return(O=t((()=>{o(),E=[{elem:`path`,attrs:{d:`M4 26H28V28H4zM16 23a7 7 0 01-7-7V5h2V16a5 5 0 0010 0V5h2V16A7 7 0 0116 23z`}}],D=s(`text--underline`,`0 0 32 32`,E)})))()}function _e(){return k.useContext(A)}var k,A;function j(){return(j=t((()=>{k=e(n(),1),A=k.createContext(void 0)})))()}var M,N,P;function F(){return(F=t((()=>{M=e(n(),1),u(),d(),ne(),re(),p(),f(),j(),h(),N=r(),P=M.forwardRef(function(e,t){let{defaultValue:n,disabled:r=!1,loopFocus:i=!0,onValueChange:a,orientation:o=`horizontal`,multiple:s=!1,value:c,className:l,render:ne,style:re,...u}=e,d=oe(!0),f=_e(),p=n??ee,m=c!==void 0||n!==void 0,h=(d?.disabled??!1)||(f?.disabled??!1)||r,[g,_]=ae({controlled:c,default:p,name:`ToggleGroup`,state:`value`}),v=ie((e,t,n)=>{let r;s?(r=g.slice(),t?r.push(e):r.splice(g.indexOf(e),1)):r=t?[e]:[],a?.(r,n),n.isCanceled||_(r)}),y={disabled:h,multiple:s,orientation:o},b=M.useMemo(()=>({disabled:h,setGroupValue:v,value:g,isValueInitialized:m}),[h,v,g,m]),x={role:`group`},S=te(`div`,e,{enabled:!!d,state:y,ref:t,props:[x,u]});return(0,N.jsx)(ce.Provider,{value:b,children:d?S:(0,N.jsx)(se,{render:ne,className:l,style:re,state:y,refs:[t],props:[x,u],loopFocus:i,enableHomeAndEndKeys:!0,orientation:o})})})})))()}var I,L,R,z;function B(){return(B=t((()=>{I=n(),F(),c(),_(),L=r(),R={Medium:`medium`,Small:`small`},z=({size:e=R.Medium,disablePadding:t=!1,inverse:n=!1,children:r,className:i,...a})=>{let o=(0,I.useMemo)(()=>({size:e,disablePadding:t,inverse:n}),[e,t,n]);return(0,L.jsx)(m.Provider,{value:o,children:(0,L.jsx)(P,{...a,part:`root`,className:typeof i==`function`?e=>l(`toggleButtonGroupRoot`,i(e)):l(`toggleButtonGroupRoot`,i),children:r})})};try{R.displayName=`ToggleButtonGroupSize`,R.__docgenInfo={description:"Size of a {@link ToggleButtonGroup}. Maps to the Figma `size` property.",displayName:`ToggleButtonGroupSize`,filePath:`/home/runner/work/enchanted-react-components/enchanted-react-components/src/components/ToggleButtonGroup/ToggleButtonGroup.tsx`,methods:[],props:{},tags:{}}}catch{}try{z.displayName=`ToggleButtonGroup`,z.__docgenInfo={description:"Groups related toggle buttons that share one border, such as text alignment (one pressed at a\ntime) or text formatting (several pressed with `multiple`). Use a single `ToggleButton` for one\noption on its own, and a button group for related actions that have no on state.\n\nIt builds on the Base UI `ToggleGroup`, which receives all other props. The value is always an\narray of the pressed buttons' `value`s, and the arrow keys move focus between the buttons. Restyle\nit with design tokens, the `style` prop, or `::part(root)` on the `ThemeProvider` host.",displayName:`ToggleButtonGroup`,filePath:`/home/runner/work/enchanted-react-components/enchanted-react-components/src/components/ToggleButtonGroup/ToggleButtonGroup.tsx`,methods:[],props:{size:{defaultValue:{value:`medium`},declarations:[{fileName:`enchanted-react-components/src/components/ToggleButtonGroup/ToggleButtonGroup.tsx`,name:`ToggleButtonGroupProps`}],description:"Size of every button in the group. It wins over the `size` set on a single button.",name:`size`,parent:{fileName:`enchanted-react-components/src/components/ToggleButtonGroup/ToggleButtonGroup.tsx`,name:`ToggleButtonGroupProps`},required:!1,tags:{default:`ToggleButtonGroupSize.Medium`},type:{name:`enum`,raw:`ToggleButtonGroupSizeType`,value:[{value:`"small"`},{value:`"medium"`}]}},disablePadding:{defaultValue:{value:`false`},declarations:[{fileName:`enchanted-react-components/src/components/ToggleButtonGroup/ToggleButtonGroup.tsx`,name:`ToggleButtonGroupProps`}],description:"Compact version of every button in the group: 24px for `medium` and 16px for `small`.",name:`disablePadding`,parent:{fileName:`enchanted-react-components/src/components/ToggleButtonGroup/ToggleButtonGroup.tsx`,name:`ToggleButtonGroupProps`},required:!1,tags:{default:`false`},type:{name:`boolean`}},inverse:{defaultValue:{value:`false`},declarations:[{fileName:`enchanted-react-components/src/components/ToggleButtonGroup/ToggleButtonGroup.tsx`,name:`ToggleButtonGroupProps`}],description:`Uses light colors for every button so the group stays readable on a dark or colored background.`,name:`inverse`,parent:{fileName:`enchanted-react-components/src/components/ToggleButtonGroup/ToggleButtonGroup.tsx`,name:`ToggleButtonGroupProps`},required:!1,tags:{default:`false`},type:{name:`boolean`}},children:{defaultValue:null,declarations:[{fileName:`enchanted-react-components/src/components/ToggleButtonGroup/ToggleButtonGroup.tsx`,name:`ToggleButtonGroupProps`}],description:"The `ToggleButton` components of the group, each with its own `value`. Give the group an\n`aria-label`, and every icon-only button its own `aria-label`.",name:`children`,parent:{fileName:`enchanted-react-components/src/components/ToggleButtonGroup/ToggleButtonGroup.tsx`,name:`ToggleButtonGroupProps`},required:!1,tags:{},type:{name:`ReactNode`}},className:{defaultValue:null,declarations:[{fileName:`enchanted-react-components/node_modules/@base-ui/react/internals/types.d.mts`,name:`TypeLiteral`}],description:`CSS class applied to the element, or a function that
returns a class based on the component's state.`,name:`className`,required:!1,tags:{},type:{name:`string | ((state: ToggleGroupState) => string)`}},render:{defaultValue:null,declarations:[{fileName:`enchanted-react-components/node_modules/@base-ui/react/internals/types.d.mts`,name:`TypeLiteral`}],description:`Allows you to replace the component's HTML element
with a different tag, or compose it with another component.

Accepts a \`ReactElement\` or a function that returns the element to render.`,name:`render`,required:!1,tags:{},type:{name:`ReactElement<unknown, string | JSXElementConstructor<any>> | ComponentRenderFn<HTMLProps, ToggleGroupState>`}},style:{defaultValue:null,declarations:[{fileName:`enchanted-react-components/node_modules/@base-ui/react/internals/types.d.mts`,name:`TypeLiteral`}],description:`Style applied to the element, or a function that
returns a style object based on the component's state.`,name:`style`,required:!1,tags:{},type:{name:`CSSProperties | ((state: ToggleGroupState) => CSSProperties)`}}},tags:{example:`\`\`\`tsx
<ToggleButtonGroup aria-label="Text alignment" defaultValue={['left']}>
  <ToggleButton value="left" icon={<AlignLeftIcon />} aria-label="Align left" />
  <ToggleButton value="center" icon={<AlignCenterIcon />} aria-label="Align center" />
</ToggleButtonGroup>
\`\`\``}}}catch{}})))()}var ve,V,H,ye,U,W,G,K,q,J,Y,X,Z,Q,be;function $(){return($=t((()=>{ve=n(),x(),le(),de(),me(),T(),O(),g(),B(),a(),V=r(),H=e=>Object.entries(e).filter(([e])=>e!==`displayName`&&e!==`__docgenInfo`).map(([,e])=>e),ye={title:`Components/Inputs/ToggleButtonGroup`,component:z,tags:[`autodocs`],args:{"aria-label":`Text alignment`,defaultValue:[`left`]},argTypes:{size:{control:`select`,options:H(R)}},render:e=>(0,V.jsxs)(z,{...e,children:[(0,V.jsx)(v,{value:`left`,icon:(0,V.jsx)(b,{}),"aria-label":`Align left`}),(0,V.jsx)(v,{value:`center`,icon:(0,V.jsx)(C,{}),"aria-label":`Align center`}),(0,V.jsx)(v,{value:`right`,icon:(0,V.jsx)(w,{}),"aria-label":`Align right`})]})},U={},W={render:e=>(0,V.jsx)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`calc(var(--padding-sm) * 2)`},children:H(R).map(t=>(0,V.jsxs)(z,{...e,size:t,children:[(0,V.jsx)(v,{value:`left`,icon:(0,V.jsx)(b,{}),"aria-label":`Align left`}),(0,V.jsx)(v,{value:`center`,icon:(0,V.jsx)(C,{}),"aria-label":`Align center`}),(0,V.jsx)(v,{value:`right`,icon:(0,V.jsx)(w,{}),"aria-label":`Align right`})]},t))})},G={args:{multiple:!0,"aria-label":`Text formatting`,defaultValue:[`bold`,`underline`]},render:e=>(0,V.jsxs)(z,{...e,children:[(0,V.jsx)(v,{value:`bold`,icon:(0,V.jsx)(pe,{}),"aria-label":`Bold`}),(0,V.jsx)(v,{value:`italic`,icon:(0,V.jsx)(ge,{}),"aria-label":`Italic`}),(0,V.jsx)(v,{value:`underline`,icon:(0,V.jsx)(D,{}),"aria-label":`Underline`})]})},K={args:{"aria-label":`View`,defaultValue:[`day`]},render:e=>(0,V.jsxs)(z,{...e,children:[(0,V.jsx)(v,{value:`day`,children:`Day`}),(0,V.jsx)(v,{value:`week`,children:`Week`})]})},q={args:{disablePadding:!0}},J={args:{disabled:!0}},Y={decorators:[e=>(0,V.jsx)(`div`,{style:{padding:`calc(var(--padding-sm) * 2)`,background:`var(--color-background-primary-inverse)`},children:(0,V.jsx)(e,{})})],args:{inverse:!0}},X=({inverse:e})=>(0,V.jsx)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(2, max-content)`,alignItems:`center`,justifyItems:`start`,gap:`calc(var(--padding-sm) * 2) calc(var(--padding-sm) * 3)`},children:H(R).map(t=>(0,V.jsx)(ve.Fragment,{children:[!1,!0].map(n=>(0,V.jsxs)(z,{"aria-label":`${t} ${n?`compact`:`standard`}`,size:t,disablePadding:n,inverse:e,multiple:!0,defaultValue:[`center`,`right`],children:[(0,V.jsx)(v,{value:`left`,icon:(0,V.jsx)(b,{}),"aria-label":`Align left`}),(0,V.jsx)(v,{value:`center`,icon:(0,V.jsx)(C,{}),"aria-label":`Align center`}),(0,V.jsx)(v,{value:`right`,icon:(0,V.jsx)(w,{}),"aria-label":`Align right`})]},String(n)))},t))}),Z={name:`AllVariants-Light`,tags:[`visual`,`!autodocs`],globals:{theme:i.Light},render:()=>(0,V.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`calc(var(--padding-sm) * 4)`},children:[(0,V.jsx)(X,{inverse:!1}),(0,V.jsx)(`div`,{style:{padding:`calc(var(--padding-sm) * 2)`,background:`var(--color-background-primary-inverse)`},children:(0,V.jsx)(X,{inverse:!0})})]})},Q={name:`AllVariants-Dark`,tags:[`visual`,`!autodocs`],globals:{theme:i.Dark},render:Z.render},be=[`Default`,`Sizes`,`Multiple`,`WithLabels`,`DisablePadding`,`Disabled`,`Inverse`,`AllVariantsLight`,`AllVariantsDark`],U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{}`,...U.parameters?.docs?.source},description:{story:`Three buttons that share one border, with one pressed at a time. Start here: use the arrow keys to move between them.`,...U.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  render: args => <div style={{
    display: 'flex',
    alignItems: 'center',
    gap: 'calc(var(--padding-sm) * 2)'
  }}>
      {getEnumValues(ToggleButtonGroupSize).map(size => <ToggleButtonGroup key={size} {...args} size={size}>
          <ToggleButton value="left" icon={<AlignLeftIcon />} aria-label="Align left" />
          <ToggleButton value="center" icon={<AlignCenterIcon />} aria-label="Align center" />
          <ToggleButton value="right" icon={<AlignRightIcon />} aria-label="Align right" />
        </ToggleButtonGroup>)}
    </div>
}`,...W.parameters?.docs?.source},description:{story:"`medium` is 36px high and `small` is 24px. The size applies to every button in the group.",...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  args: {
    multiple: true,
    'aria-label': 'Text formatting',
    defaultValue: ['bold', 'underline']
  },
  render: args => <ToggleButtonGroup {...args}>
      <ToggleButton value="bold" icon={<BoldIcon />} aria-label="Bold" />
      <ToggleButton value="italic" icon={<ItalicIcon />} aria-label="Italic" />
      <ToggleButton value="underline" icon={<UnderlineIcon />} aria-label="Underline" />
    </ToggleButtonGroup>
}`,...G.parameters?.docs?.source},description:{story:"`multiple` lets several buttons be pressed at once, such as text formatting. Without it one is pressed at a time.",...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'View',
    defaultValue: ['day']
  },
  render: args => <ToggleButtonGroup {...args}>
      <ToggleButton value="day">Day</ToggleButton>
      <ToggleButton value="week">Week</ToggleButton>
    </ToggleButtonGroup>
}`,...K.parameters?.docs?.source},description:{story:`A group of two, and a group with labels instead of icons.`,...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  args: {
    disablePadding: true
  }
}`,...q.parameters?.docs?.source},description:{story:"`disablePadding` is the compact version: 24px for `medium` and 16px for `small`.",...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true
  }
}`,...J.parameters?.docs?.source},description:{story:"`disabled` turns off every button in the group.",...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  decorators: [Story => <div style={{
    padding: 'calc(var(--padding-sm) * 2)',
    background: 'var(--color-background-primary-inverse)'
  }}>
        <Story />
      </div>],
  args: {
    inverse: true
  }
}`,...Y.parameters?.docs?.source},description:{story:"`inverse` is for dark or colored surfaces.",...Y.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'AllVariants-Light',
  tags: ['visual', '!autodocs'],
  globals: {
    theme: ThemeMode.Light
  },
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: 'calc(var(--padding-sm) * 4)'
  }}>
      <GroupTable inverse={false} />
      <div style={{
      padding: 'calc(var(--padding-sm) * 2)',
      background: 'var(--color-background-primary-inverse)'
    }}>
        <GroupTable inverse />
      </div>
    </div>
}`,...Z.parameters?.docs?.source},description:{story:"Every size with and without `disablePadding`, with two neighbors pressed to show the shared border, in the light\ntheme, for visual regression review. The inverse colors are below on a dark surface. Not documentation.",...Z.parameters?.docs?.description}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  name: 'AllVariants-Dark',
  tags: ['visual', '!autodocs'],
  globals: {
    theme: ThemeMode.Dark
  },
  render: AllVariantsLight.render
}`,...Q.parameters?.docs?.source},description:{story:`The same table in the dark theme, for visual regression review.`,...Q.parameters?.docs?.description}}}})))()}$();export{Q as AllVariantsDark,Z as AllVariantsLight,U as Default,q as DisablePadding,J as Disabled,Y as Inverse,G as Multiple,W as Sizes,K as WithLabels,be as __namedExportsOrder,ye as default};