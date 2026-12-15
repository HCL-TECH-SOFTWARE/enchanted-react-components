import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{a as t,i as n,r}from"./iframe-BcEHiyFK.js";import{i,n as a,r as o,t as s}from"./TableHeaderCell-v_AJ5Rxz.js";var c,l,u,d,f,p,m,h,g,_,v,y,b;function x(){return(x=e((()=>{n(),i(),c=t(),l=e=>Object.entries(e).filter(([e])=>e!==`displayName`&&e!==`__docgenInfo`).map(([,e])=>e),u={title:`Components/Data display/TableHeaderCell`,component:s,tags:[`autodocs`],args:{children:`Name`,showSortIcon:!0},argTypes:{align:{control:`select`,options:l(a)},sort:{control:`select`,options:l(o)}},decorators:[e=>(0,c.jsx)(`table`,{style:{tableLayout:`fixed`,width:240},children:(0,c.jsx)(`thead`,{children:(0,c.jsx)(`tr`,{children:(0,c.jsx)(e,{})})})})]},d={tableLayout:`fixed`,width:240},f=e=>(0,c.jsx)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`var(--padding-xl)`},children:l(a).map(t=>(0,c.jsx)(`table`,{style:d,children:(0,c.jsx)(`thead`,{children:l(o).map(n=>(0,c.jsx)(`tr`,{children:(0,c.jsxs)(s,{...e,align:t,sort:n,children:[t,` / `,n]})},n))})},t))}),p={},m={decorators:[],render:e=>(0,c.jsx)(`table`,{style:d,children:(0,c.jsx)(`thead`,{children:l(a).map(t=>(0,c.jsx)(`tr`,{children:(0,c.jsx)(s,{...e,align:t,children:t})},t))})})},h={decorators:[],render:e=>(0,c.jsx)(`table`,{style:d,children:(0,c.jsx)(`thead`,{children:l(o).map(t=>(0,c.jsx)(`tr`,{children:(0,c.jsx)(s,{...e,sort:t,children:t})},t))})})},g={args:{showSortIcon:!1}},_={args:{align:a.Right,sort:o.Descending,children:`Orders`}},v={name:`AllVariants-Light`,tags:[`visual`],globals:{theme:r.Light},render:f},y={name:`AllVariants-Dark`,tags:[`visual`],globals:{theme:r.Dark},render:f},b=[`Default`,`Alignments`,`Sorts`,`WithoutSortIcon`,`SortedNumeric`,`AllVariantsLight`,`AllVariantsDark`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{}`,...p.parameters?.docs?.source},description:{story:`The default TableHeaderCell: an unsorted column. The sort icon shows on hover and focus. Start here.`,...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  decorators: [],
  render: args => <table style={tableStyle}>
      <thead>
        {getEnumValues(TableHeaderCellAlign).map(align => <tr key={align}>
            <TableHeaderCell {...args} align={align}>
              {align}
            </TableHeaderCell>
          </tr>)}
      </thead>
    </table>
}`,...m.parameters?.docs?.source},description:{story:`Left for text and identifiers, right for numbers. Hover a header to see where the sort icon sits.`,...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  decorators: [],
  render: args => <table style={tableStyle}>
      <thead>
        {getEnumValues(TableHeaderCellSort).map(sort => <tr key={sort}>
            <TableHeaderCell {...args} sort={sort}>
              {sort}
            </TableHeaderCell>
          </tr>)}
      </thead>
    </table>
}`,...h.parameters?.docs?.source},description:{story:"The sort direction. A sorted column sets `aria-sort` and shows its arrow at all times.",...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    showSortIcon: false
  }
}`,...g.parameters?.docs?.source},description:{story:`A column that cannot be sorted has no sort icon.`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    align: TableHeaderCellAlign.Right,
    sort: TableHeaderCellSort.Descending,
    children: 'Orders'
  }
}`,..._.parameters?.docs?.source},description:{story:`A right-aligned column sorted from high to low, for example a numeric column.`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: 'AllVariants-Light',
  tags: ['visual'],
  globals: {
    theme: ThemeMode.Light
  },
  render: renderAllVariants
}`,...v.parameters?.docs?.source},description:{story:`A visual-regression matrix for the light theme. Not documentation: see the axis stories above.`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: 'AllVariants-Dark',
  tags: ['visual'],
  globals: {
    theme: ThemeMode.Dark
  },
  render: renderAllVariants
}`,...y.parameters?.docs?.source},description:{story:`A visual-regression matrix for the dark theme. Not documentation: see the axis stories above.`,...y.parameters?.docs?.description}}}})))()}x();export{m as Alignments,y as AllVariantsDark,v as AllVariantsLight,p as Default,_ as SortedNumeric,h as Sorts,g as WithoutSortIcon,b as __namedExportsOrder,u as default};