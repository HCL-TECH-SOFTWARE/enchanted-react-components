import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./react-DlPsW1c0.js";import{c as n,l as r,o as i}from"./iframe-DL16QmS5.js";import{n as a,t as o}from"./withBothDirections-CcFACDvk.js";import{i as s,t as c}from"./Link-C9dDGCOJ.js";import{n as l,r as u,t as d}from"./ProgressListItem-DRYjQ-0F.js";var f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j;function M(){return(M=e((()=>{f=t(),n(),a(),u(),s(),p=r(),{fn:m}=__STORYBOOK_MODULE_TEST__,h=`320px`,g=e=>Object.entries(e).filter(([e])=>e!==`displayName`&&e!==`__docgenInfo`).map(([,e])=>e),_=(e,{tags:t})=>t.includes(`visual`)?(0,p.jsx)(e,{}):(0,p.jsx)(`ul`,{style:{margin:0,padding:0,listStyle:`none`,inlineSize:h,fontFamily:`var(--font-family)`},children:(0,p.jsx)(e,{})}),v={parameters:{chromatic:{disableSnapshot:!0}},title:`Components/Feedback/ProgressListItem`,component:d,tags:[`autodocs`],decorators:[_],args:{fileName:`File name`,fileSize:`00.00 KB`},argTypes:{status:{control:`select`,options:g(l)}}},y={},b={render:e=>(0,p.jsx)(p.Fragment,{children:g(l).map(t=>(0,p.jsx)(d,{...e,status:t},t))})},x={args:{progress:60}},S={args:{status:l.Error,link:(0,p.jsx)(c,{href:`#learn-more`,children:`Learn more`})}},C={args:{status:l.Success,onAction:m()}},w={args:{showSize:!1}},T={args:{showDivider:!1}},E={args:{fileName:`Quarterly-financial-report-with-an-extremely-long-file-name-final-v2.pdf`}},D=[{name:`Default`,props:{}},{name:`Without size`,props:{showSize:!1}},{name:`Without divider`,props:{showDivider:!1}},{name:`With action`,props:{onAction:()=>void 0}}],O=e=>(0,p.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`max-content repeat(${D.length}, ${h})`,alignItems:`start`,gap:`calc(var(--padding-sm) * 3)`,fontFamily:`var(--font-family)`},children:[(0,p.jsx)(`span`,{}),D.map(({name:e})=>(0,p.jsx)(`strong`,{children:e},e)),g(l).map(t=>(0,p.jsxs)(f.Fragment,{children:[(0,p.jsx)(`span`,{children:t}),D.map(({name:n,props:r})=>(0,p.jsx)(`ul`,{style:{margin:0,padding:0,listStyle:`none`},children:(0,p.jsx)(d,{...e,...r,status:t,link:(0,p.jsx)(c,{href:`#learn-more`,children:`Learn more`})})},n))]},t))]}),k={parameters:{...o.parameters,chromatic:{disableSnapshot:!1}},name:`AllVariants-Light`,tags:[`visual`],decorators:o.decorators,globals:{theme:i.Light},render:e=>(0,p.jsx)(O,{...e})},A={parameters:{...o.parameters,chromatic:{disableSnapshot:!1}},name:`AllVariants-Dark`,tags:[`visual`],decorators:o.decorators,globals:{theme:i.Dark},render:e=>(0,p.jsx)(O,{...e})},j=[`Default`,`Statuses`,`WithProgress`,`WithLink`,`WithAction`,`WithoutSize`,`WithoutDivider`,`LongFileName`,`AllVariantsLight`,`AllVariantsDark`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{}`,...y.parameters?.docs?.source},description:{story:`A file that is being uploaded. Start here: every other story changes one thing about it. Hover it,
press it or Tab to its action button to see the other looks.`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: args => <>
      {getEnumValues(ProgressListItemStatus).map(status => <ProgressListItem key={status} {...args} status={status} />)}
    </>
}`,...b.parameters?.docs?.source},description:{story:"`processing` for an item that is being handled, `pending` for one that waits, `success` when it\nfinished and `error` when it failed. The color is not enough: the status text says the same.",...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    progress: 60
  }
}`,...x.parameters?.docs?.source},description:{story:"Pass `progress` (0 to 100) when the amount done is known. Without it the ring turns without an end.",...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    status: ProgressListItemStatus.Error,
    link: <Link href="#learn-more">Learn more</Link>
  }
}`,...S.parameters?.docs?.source},description:{story:'A failed item can offer a link, such as "Learn more", after its status text. Only `error` shows it.',...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    status: ProgressListItemStatus.Success,
    onAction: fn()
  }
}`,...C.parameters?.docs?.source},description:{story:"Set `onAction` to show an icon button that stops, shows the location of, or retries the item,\ndepending on its status. It shows while the row is hovered, focused or pressed, and Tab reaches it.",...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    showSize: false
  }
}`,...w.parameters?.docs?.source},description:{story:"Set `showSize` to `false` when the size is not known.",...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    showDivider: false
  }
}`,...T.parameters?.docs?.source},description:{story:"Set `showDivider` to `false` for the last item of a list.",...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    fileName: 'Quarterly-financial-report-with-an-extremely-long-file-name-final-v2.pdf'
  }
}`,...E.parameters?.docs?.source},description:{story:`A long name is cut with an ellipsis, so the row keeps its height.`,...E.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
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
  render: args => <AllVariantsGrid {...args} />
}`,...k.parameters?.docs?.source},description:{story:`Every status with each size, divider and action configuration, in the light theme, for visual regression
review. Not documentation: learn from the stories above. Statuses are rows and configurations are columns.
Shown in both text directions: left-to-right, then right-to-left.`,...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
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
  render: args => <AllVariantsGrid {...args} />
}`,...A.parameters?.docs?.source},description:{story:`Every status with each size, divider and action configuration, in the dark theme, for visual regression
review. Not documentation: learn from the stories above. Statuses are rows and configurations are columns.
Shown in both text directions: left-to-right, then right-to-left.`,...A.parameters?.docs?.description}}}})))()}M();export{A as AllVariantsDark,k as AllVariantsLight,y as Default,E as LongFileName,b as Statuses,C as WithAction,S as WithLink,x as WithProgress,T as WithoutDivider,w as WithoutSize,j as __namedExportsOrder,v as default};