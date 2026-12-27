import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{c as t,l as n,o as r}from"./iframe-DL16QmS5.js";import{n as i,t as a}from"./withBothDirections-CcFACDvk.js";import{n as o,t as s}from"./TablePagination-B4tlX_x4.js";var c,l,u,d,f,p,m,h,g,_,v,y,b;function x(){return(x=e((()=>{t(),i(),o(),c=n(),l=[10,25,50].map(e=>({value:String(e),label:String(e)})),u={parameters:{chromatic:{disableSnapshot:!0}},title:`Components/Data display/TablePagination`,component:s,tags:[`autodocs`],args:{"aria-label":`Table pagination`,rangeLabel:`1–10 of 21`,totalPages:3}},d=e=>(0,c.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`var(--padding-xl)`},children:[(0,c.jsx)(s,{...e}),(0,c.jsx)(s,{...e,selectionCount:`2 rows selected`}),(0,c.jsx)(s,{...e,showFirstLastButtons:!0}),(0,c.jsx)(s,{...e,showPageInput:!0,pageInputLabel:`Page`}),(0,c.jsx)(s,{...e,defaultPage:2,showFirstLastButtons:!0}),(0,c.jsx)(s,{...e,selectionCount:`2 rows selected`,rowsPerPageLabel:`Rows per page`,rowsPerPageOptions:l,defaultRowsPerPageValue:`10`,showFirstLastButtons:!0,showPageInput:!0,pageInputLabel:`Page`})]}),f={},p={args:{selectionCount:`2 rows selected`}},m={args:{showFirstLastButtons:!0}},h={args:{rowsPerPageLabel:`Rows per page`,rowsPerPageOptions:l,defaultRowsPerPageValue:`10`}},g={args:{showPageInput:!0,pageInputLabel:`Page`}},_={args:{selectionCount:`2 rows selected`,rowsPerPageLabel:`Rows per page`,rowsPerPageOptions:l,defaultRowsPerPageValue:`10`,showFirstLastButtons:!0,showPageInput:!0,pageInputLabel:`Page`}},v={parameters:{...a.parameters,chromatic:{disableSnapshot:!1}},name:`AllVariants-Light`,tags:[`visual`],decorators:a.decorators,globals:{theme:r.Light},render:d},y={parameters:{...a.parameters,chromatic:{disableSnapshot:!1}},name:`AllVariants-Dark`,tags:[`visual`],decorators:a.decorators,globals:{theme:r.Dark},render:d},b=[`Default`,`WithSelectionCount`,`WithFirstAndLastButtons`,`WithRowsPerPage`,`WithPageInput`,`AllControls`,`AllVariantsLight`,`AllVariantsDark`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{}`,...f.parameters?.docs?.source},description:{story:`The default TablePagination: the range and the previous and next buttons, on the first page. Start here.`,...f.parameters?.docs?.description}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    selectionCount: '2 rows selected'
  }
}`,...p.parameters?.docs?.source},description:{story:`The selection count at the start. Show it in one place only: turn it off while the table toolbar is visible.`,...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    showFirstLastButtons: true
  }
}`,...m.parameters?.docs?.source},description:{story:`First and last page buttons next to the previous and next buttons. All buttons work and disable at the ends.`,...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    rowsPerPageLabel: 'Rows per page',
    rowsPerPageOptions,
    defaultRowsPerPageValue: '10'
  }
}`,...h.parameters?.docs?.source},description:{story:`A rows-per-page select before the range, for choosing how many rows a page shows.`,...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    showPageInput: true,
    pageInputLabel: 'Page'
  }
}`,...g.parameters?.docs?.source},description:{story:`A page combobox between the buttons, for jumping to a page. Choose a page from the list or type its number.`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    selectionCount: '2 rows selected',
    rowsPerPageLabel: 'Rows per page',
    rowsPerPageOptions,
    defaultRowsPerPageValue: '10',
    showFirstLastButtons: true,
    showPageInput: true,
    pageInputLabel: 'Page'
  }
}`,..._.parameters?.docs?.source},description:{story:`Every control: selection count, rows per page, range, first, previous, page input, next and last.`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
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
  render: renderAllVariants
}`,...v.parameters?.docs?.source},description:{story:`A visual-regression matrix for the light theme. Not documentation: see the axis stories above. Shown in both text directions: left-to-right, then right-to-left.`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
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
  render: renderAllVariants
}`,...y.parameters?.docs?.source},description:{story:`A visual-regression matrix for the dark theme. Not documentation: see the axis stories above. Shown in both text directions: left-to-right, then right-to-left.`,...y.parameters?.docs?.description}}}})))()}x();export{_ as AllControls,y as AllVariantsDark,v as AllVariantsLight,f as Default,m as WithFirstAndLastButtons,g as WithPageInput,h as WithRowsPerPage,p as WithSelectionCount,b as __namedExportsOrder,u as default};