import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{a as t,i as n,r}from"./iframe-DF1DqmO8.js";import{n as i,t as a}from"./TablePagination-mWlg1P1X.js";var o,s,c,l,u,d,f,p,m,h,g,_,v;function y(){return(y=e((()=>{n(),i(),o=t(),s=[10,25,50].map(e=>({value:String(e),label:String(e)})),c={parameters:{chromatic:{disableSnapshot:!0}},title:`Components/Data display/TablePagination`,component:a,tags:[`autodocs`],args:{"aria-label":`Table pagination`,rangeLabel:`1–10 of 21`,totalPages:3}},l=e=>(0,o.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`var(--padding-xl)`},children:[(0,o.jsx)(a,{...e}),(0,o.jsx)(a,{...e,selectionCount:`2 rows selected`}),(0,o.jsx)(a,{...e,showFirstLastButtons:!0}),(0,o.jsx)(a,{...e,showPageInput:!0,pageInputLabel:`Page`}),(0,o.jsx)(a,{...e,defaultPage:2,showFirstLastButtons:!0}),(0,o.jsx)(a,{...e,selectionCount:`2 rows selected`,rowsPerPageLabel:`Rows per page`,rowsPerPageOptions:s,defaultRowsPerPageValue:`10`,showFirstLastButtons:!0,showPageInput:!0,pageInputLabel:`Page`})]}),u={},d={args:{selectionCount:`2 rows selected`}},f={args:{showFirstLastButtons:!0}},p={args:{rowsPerPageLabel:`Rows per page`,rowsPerPageOptions:s,defaultRowsPerPageValue:`10`}},m={args:{showPageInput:!0,pageInputLabel:`Page`}},h={args:{selectionCount:`2 rows selected`,rowsPerPageLabel:`Rows per page`,rowsPerPageOptions:s,defaultRowsPerPageValue:`10`,showFirstLastButtons:!0,showPageInput:!0,pageInputLabel:`Page`}},g={parameters:{chromatic:{disableSnapshot:!1}},name:`AllVariants-Light`,tags:[`visual`],globals:{theme:r.Light},render:l},_={parameters:{chromatic:{disableSnapshot:!1}},name:`AllVariants-Dark`,tags:[`visual`],globals:{theme:r.Dark},render:l},v=[`Default`,`WithSelectionCount`,`WithFirstAndLastButtons`,`WithRowsPerPage`,`WithPageInput`,`AllControls`,`AllVariantsLight`,`AllVariantsDark`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{}`,...u.parameters?.docs?.source},description:{story:`The default TablePagination: the range and the previous and next buttons, on the first page. Start here.`,...u.parameters?.docs?.description}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    selectionCount: '2 rows selected'
  }
}`,...d.parameters?.docs?.source},description:{story:`The selection count at the start. Show it in one place only: turn it off while the table toolbar is visible.`,...d.parameters?.docs?.description}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    showFirstLastButtons: true
  }
}`,...f.parameters?.docs?.source},description:{story:`First and last page buttons next to the previous and next buttons. All buttons work and disable at the ends.`,...f.parameters?.docs?.description}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    rowsPerPageLabel: 'Rows per page',
    rowsPerPageOptions,
    defaultRowsPerPageValue: '10'
  }
}`,...p.parameters?.docs?.source},description:{story:`A rows-per-page select before the range, for choosing how many rows a page shows.`,...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    showPageInput: true,
    pageInputLabel: 'Page'
  }
}`,...m.parameters?.docs?.source},description:{story:`A page combobox between the buttons, for jumping to a page. Choose a page from the list or type its number.`,...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    selectionCount: '2 rows selected',
    rowsPerPageLabel: 'Rows per page',
    rowsPerPageOptions,
    defaultRowsPerPageValue: '10',
    showFirstLastButtons: true,
    showPageInput: true,
    pageInputLabel: 'Page'
  }
}`,...h.parameters?.docs?.source},description:{story:`Every control: selection count, rows per page, range, first, previous, page input, next and last.`,...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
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
}`,...g.parameters?.docs?.source},description:{story:`A visual-regression matrix for the light theme. Not documentation: see the axis stories above.`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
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
}`,..._.parameters?.docs?.source},description:{story:`A visual-regression matrix for the dark theme. Not documentation: see the axis stories above.`,..._.parameters?.docs?.description}}}})))()}y();export{h as AllControls,_ as AllVariantsDark,g as AllVariantsLight,u as Default,f as WithFirstAndLastButtons,m as WithPageInput,p as WithRowsPerPage,d as WithSelectionCount,v as __namedExportsOrder,c as default};