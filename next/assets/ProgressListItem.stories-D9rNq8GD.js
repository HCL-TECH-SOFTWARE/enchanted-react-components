import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./react-DlPsW1c0.js";import{a as n,i as r,r as i}from"./iframe-DF1DqmO8.js";import{i as a,t as o}from"./Link-BRni0gnk.js";import{n as s,r as c,t as l}from"./ProgressListItem-DaprY4pw.js";var u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k;function A(){return(A=e((()=>{u=t(),r(),c(),a(),d=n(),{fn:f}=__STORYBOOK_MODULE_TEST__,p=`320px`,m=e=>Object.entries(e).filter(([e])=>e!==`displayName`&&e!==`__docgenInfo`).map(([,e])=>e),h=(e,{tags:t})=>t.includes(`visual`)?(0,d.jsx)(e,{}):(0,d.jsx)(`ul`,{style:{margin:0,padding:0,listStyle:`none`,inlineSize:p,fontFamily:`var(--font-family)`},children:(0,d.jsx)(e,{})}),g={parameters:{chromatic:{disableSnapshot:!0}},title:`Components/Feedback/ProgressListItem`,component:l,tags:[`autodocs`],decorators:[h],args:{fileName:`File name`,fileSize:`00.00 KB`},argTypes:{status:{control:`select`,options:m(s)}}},_={},v={render:e=>(0,d.jsx)(d.Fragment,{children:m(s).map(t=>(0,d.jsx)(l,{...e,status:t},t))})},y={args:{progress:60}},b={args:{status:s.Error,link:(0,d.jsx)(o,{href:`#learn-more`,children:`Learn more`})}},x={args:{status:s.Success,onAction:f()}},S={args:{showSize:!1}},C={args:{showDivider:!1}},w={args:{fileName:`Quarterly-financial-report-with-an-extremely-long-file-name-final-v2.pdf`}},T=[{name:`Default`,props:{}},{name:`Without size`,props:{showSize:!1}},{name:`Without divider`,props:{showDivider:!1}},{name:`With action`,props:{onAction:()=>void 0}}],E=e=>(0,d.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`max-content repeat(${T.length}, ${p})`,alignItems:`start`,gap:`calc(var(--padding-sm) * 3)`,fontFamily:`var(--font-family)`},children:[(0,d.jsx)(`span`,{}),T.map(({name:e})=>(0,d.jsx)(`strong`,{children:e},e)),m(s).map(t=>(0,d.jsxs)(u.Fragment,{children:[(0,d.jsx)(`span`,{children:t}),T.map(({name:n,props:r})=>(0,d.jsx)(`ul`,{style:{margin:0,padding:0,listStyle:`none`},children:(0,d.jsx)(l,{...e,...r,status:t,link:(0,d.jsx)(o,{href:`#learn-more`,children:`Learn more`})})},n))]},t))]}),D={parameters:{chromatic:{disableSnapshot:!1}},name:`AllVariants-Light`,tags:[`visual`],globals:{theme:i.Light},render:e=>(0,d.jsx)(E,{...e})},O={parameters:{chromatic:{disableSnapshot:!1}},name:`AllVariants-Dark`,tags:[`visual`],globals:{theme:i.Dark},render:e=>(0,d.jsx)(E,{...e})},k=[`Default`,`Statuses`,`WithProgress`,`WithLink`,`WithAction`,`WithoutSize`,`WithoutDivider`,`LongFileName`,`AllVariantsLight`,`AllVariantsDark`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{}`,..._.parameters?.docs?.source},description:{story:`A file that is being uploaded. Start here: every other story changes one thing about it. Hover it,
press it or Tab to its action button to see the other looks.`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: args => <>
      {getEnumValues(ProgressListItemStatus).map(status => <ProgressListItem key={status} {...args} status={status} />)}
    </>
}`,...v.parameters?.docs?.source},description:{story:"`processing` for an item that is being handled, `pending` for one that waits, `success` when it\nfinished and `error` when it failed. The color is not enough: the status text says the same.",...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    progress: 60
  }
}`,...y.parameters?.docs?.source},description:{story:"Pass `progress` (0 to 100) when the amount done is known. Without it the ring turns without an end.",...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    status: ProgressListItemStatus.Error,
    link: <Link href="#learn-more">Learn more</Link>
  }
}`,...b.parameters?.docs?.source},description:{story:'A failed item can offer a link, such as "Learn more", after its status text. Only `error` shows it.',...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    status: ProgressListItemStatus.Success,
    onAction: fn()
  }
}`,...x.parameters?.docs?.source},description:{story:"Set `onAction` to show an icon button that stops, shows the location of, or retries the item,\ndepending on its status. It shows while the row is hovered, focused or pressed, and Tab reaches it.",...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    showSize: false
  }
}`,...S.parameters?.docs?.source},description:{story:"Set `showSize` to `false` when the size is not known.",...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    showDivider: false
  }
}`,...C.parameters?.docs?.source},description:{story:"Set `showDivider` to `false` for the last item of a list.",...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    fileName: 'Quarterly-financial-report-with-an-extremely-long-file-name-final-v2.pdf'
  }
}`,...w.parameters?.docs?.source},description:{story:`A long name is cut with an ellipsis, so the row keeps its height.`,...w.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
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
  render: args => <AllVariantsGrid {...args} />
}`,...D.parameters?.docs?.source},description:{story:`Every status with each size, divider and action configuration, in the light theme, for visual regression
review. Not documentation: learn from the stories above. Statuses are rows and configurations are columns.`,...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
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
  render: args => <AllVariantsGrid {...args} />
}`,...O.parameters?.docs?.source},description:{story:`Every status with each size, divider and action configuration, in the dark theme, for visual regression
review. Not documentation: learn from the stories above. Statuses are rows and configurations are columns.`,...O.parameters?.docs?.description}}}})))()}A();export{O as AllVariantsDark,D as AllVariantsLight,_ as Default,w as LongFileName,v as Statuses,x as WithAction,b as WithLink,y as WithProgress,C as WithoutDivider,S as WithoutSize,k as __namedExportsOrder,g as default};