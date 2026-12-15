import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./react-DlPsW1c0.js";import{a as n,i as r,r as i}from"./iframe-BcEHiyFK.js";import{i as a,t as o}from"./Link-CskgLQ0M.js";import{n as s,r as c,t as l}from"./ProgressListItem-alZ-7GZT.js";var u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O;function k(){return(k=e((()=>{u=t(),r(),c(),a(),d=n(),{fn:f}=__STORYBOOK_MODULE_TEST__,p=e=>Object.entries(e).filter(([e])=>e!==`displayName`&&e!==`__docgenInfo`).map(([,e])=>e),m=(e,{tags:t})=>t.includes(`visual`)?(0,d.jsx)(e,{}):(0,d.jsx)(`ul`,{style:{margin:0,padding:0,listStyle:`none`,inlineSize:`320px`,fontFamily:`var(--font-family)`},children:(0,d.jsx)(e,{})}),h={title:`Components/Feedback/ProgressListItem`,component:l,tags:[`autodocs`],decorators:[m],args:{fileName:`File name`,fileSize:`00.00 KB`},argTypes:{status:{control:`select`,options:p(s)}}},g={},_={render:e=>(0,d.jsx)(d.Fragment,{children:p(s).map(t=>(0,d.jsx)(l,{...e,status:t},t))})},v={args:{progress:60}},y={args:{status:s.Error,link:(0,d.jsx)(o,{href:`#learn-more`,children:`Learn more`})}},b={args:{status:s.Success,onAction:f()}},x={args:{showSize:!1}},S={args:{showDivider:!1}},C={args:{fileName:`Quarterly-financial-report-with-an-extremely-long-file-name-final-v2.pdf`}},w=[{name:`Default`,props:{}},{name:`Without size`,props:{showSize:!1}},{name:`Without divider`,props:{showDivider:!1}},{name:`With action`,props:{onAction:()=>void 0}}],T=e=>(0,d.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`max-content repeat(${w.length}, 320px)`,alignItems:`start`,gap:`calc(var(--padding-sm) * 3)`,fontFamily:`var(--font-family)`},children:[(0,d.jsx)(`span`,{}),w.map(({name:e})=>(0,d.jsx)(`strong`,{children:e},e)),p(s).map(t=>(0,d.jsxs)(u.Fragment,{children:[(0,d.jsx)(`span`,{children:t}),w.map(({name:n,props:r})=>(0,d.jsx)(`ul`,{style:{margin:0,padding:0,listStyle:`none`},children:(0,d.jsx)(l,{...e,...r,status:t,link:(0,d.jsx)(o,{href:`#learn-more`,children:`Learn more`})})},n))]},t))]}),E={name:`AllVariants-Light`,tags:[`visual`],globals:{theme:i.Light},render:e=>(0,d.jsx)(T,{...e})},D={name:`AllVariants-Dark`,tags:[`visual`],globals:{theme:i.Dark},render:e=>(0,d.jsx)(T,{...e})},O=[`Default`,`Statuses`,`WithProgress`,`WithLink`,`WithAction`,`WithoutSize`,`WithoutDivider`,`LongFileName`,`AllVariantsLight`,`AllVariantsDark`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{}`,...g.parameters?.docs?.source},description:{story:`A file that is being uploaded. Start here: every other story changes one thing about it. Hover it,
press it or Tab to its action button to see the other looks.`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: args => <>
      {getEnumValues(ProgressListItemStatus).map(status => <ProgressListItem key={status} {...args} status={status} />)}
    </>
}`,..._.parameters?.docs?.source},description:{story:"`processing` for an item that is being handled, `pending` for one that waits, `success` when it\nfinished and `error` when it failed. The color is not enough: the status text says the same.",..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    progress: 60
  }
}`,...v.parameters?.docs?.source},description:{story:"Pass `progress` (0 to 100) when the amount done is known. Without it the ring turns without an end.",...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    status: ProgressListItemStatus.Error,
    link: <Link href="#learn-more">Learn more</Link>
  }
}`,...y.parameters?.docs?.source},description:{story:'A failed item can offer a link, such as "Learn more", after its status text. Only `error` shows it.',...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    status: ProgressListItemStatus.Success,
    onAction: fn()
  }
}`,...b.parameters?.docs?.source},description:{story:"Set `onAction` to show an icon button that stops, shows the location of, or retries the item,\ndepending on its status. It shows while the row is hovered, focused or pressed, and Tab reaches it.",...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    showSize: false
  }
}`,...x.parameters?.docs?.source},description:{story:"Set `showSize` to `false` when the size is not known.",...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    showDivider: false
  }
}`,...S.parameters?.docs?.source},description:{story:"Set `showDivider` to `false` for the last item of a list.",...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    fileName: 'Quarterly-financial-report-with-an-extremely-long-file-name-final-v2.pdf'
  }
}`,...C.parameters?.docs?.source},description:{story:`A long name is cut with an ellipsis, so the row keeps its height.`,...C.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  name: 'AllVariants-Light',
  tags: ['visual'],
  globals: {
    theme: ThemeMode.Light
  },
  render: args => <AllVariantsGrid {...args} />
}`,...E.parameters?.docs?.source},description:{story:`Every status with each size, divider and action configuration, in the light theme, for visual regression
review. Not documentation: learn from the stories above. Statuses are rows and configurations are columns.`,...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  name: 'AllVariants-Dark',
  tags: ['visual'],
  globals: {
    theme: ThemeMode.Dark
  },
  render: args => <AllVariantsGrid {...args} />
}`,...D.parameters?.docs?.source},description:{story:`Every status with each size, divider and action configuration, in the dark theme, for visual regression
review. Not documentation: learn from the stories above. Statuses are rows and configurations are columns.`,...D.parameters?.docs?.description}}}})))()}k();export{D as AllVariantsDark,E as AllVariantsLight,g as Default,C as LongFileName,_ as Statuses,b as WithAction,y as WithLink,v as WithProgress,S as WithoutDivider,x as WithoutSize,O as __namedExportsOrder,h as default};