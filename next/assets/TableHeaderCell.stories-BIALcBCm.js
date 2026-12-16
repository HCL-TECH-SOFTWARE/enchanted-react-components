import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{a as t,i as n,r}from"./iframe-DF1DqmO8.js";import{i,n as a,r as o,t as s}from"./TableHeaderCell-B_n7tUCz.js";var c,l,u,d,f,p,m,h,g,_,v,y,b,x;function S(){return(S=e((()=>{n(),i(),c=t(),l=e=>Object.entries(e).filter(([e])=>e!==`displayName`&&e!==`__docgenInfo`).map(([,e])=>e),u=240,d={parameters:{chromatic:{disableSnapshot:!0}},title:`Components/Data display/TableHeaderCell`,component:s,tags:[`autodocs`],args:{children:`Name`,showSortIcon:!0},argTypes:{align:{control:`select`,options:l(a)},sort:{control:`select`,options:l(o)}},decorators:[e=>(0,c.jsx)(`table`,{style:{tableLayout:`fixed`,width:u},children:(0,c.jsx)(`thead`,{children:(0,c.jsx)(`tr`,{children:(0,c.jsx)(e,{})})})})]},f={tableLayout:`fixed`,width:u},p=e=>(0,c.jsx)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`var(--padding-xl)`},children:l(a).map(t=>(0,c.jsx)(`table`,{style:f,children:(0,c.jsx)(`thead`,{children:l(o).map(n=>(0,c.jsx)(`tr`,{children:(0,c.jsxs)(s,{...e,align:t,sort:n,children:[t,` / `,n]})},n))})},t))}),m={},h={decorators:[],render:e=>(0,c.jsx)(`table`,{style:f,children:(0,c.jsx)(`thead`,{children:l(a).map(t=>(0,c.jsx)(`tr`,{children:(0,c.jsx)(s,{...e,align:t,children:t})},t))})})},g={decorators:[],render:e=>(0,c.jsx)(`table`,{style:f,children:(0,c.jsx)(`thead`,{children:l(o).map(t=>(0,c.jsx)(`tr`,{children:(0,c.jsx)(s,{...e,sort:t,children:t})},t))})})},_={args:{showSortIcon:!1}},v={args:{align:a.Right,sort:o.Descending,children:`Orders`}},y={parameters:{chromatic:{disableSnapshot:!1}},name:`AllVariants-Light`,tags:[`visual`],globals:{theme:r.Light},render:p},b={parameters:{chromatic:{disableSnapshot:!1}},name:`AllVariants-Dark`,tags:[`visual`],globals:{theme:r.Dark},render:p},x=[`Default`,`Alignments`,`Sorts`,`WithoutSortIcon`,`SortedNumeric`,`AllVariantsLight`,`AllVariantsDark`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{}`,...m.parameters?.docs?.source},description:{story:`The default TableHeaderCell: an unsorted column. The sort icon shows on hover and focus. Start here.`,...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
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
}`,...h.parameters?.docs?.source},description:{story:`Left for text and identifiers, right for numbers. Hover a header to see where the sort icon sits.`,...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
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
}`,...g.parameters?.docs?.source},description:{story:"The sort direction. A sorted column sets `aria-sort` and shows its arrow at all times.",...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    showSortIcon: false
  }
}`,..._.parameters?.docs?.source},description:{story:`A column that cannot be sorted has no sort icon.`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    align: TableHeaderCellAlign.Right,
    sort: TableHeaderCellSort.Descending,
    children: 'Orders'
  }
}`,...v.parameters?.docs?.source},description:{story:`A right-aligned column sorted from high to low, for example a numeric column.`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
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
}`,...y.parameters?.docs?.source},description:{story:`A visual-regression matrix for the light theme. Not documentation: see the axis stories above.`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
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
}`,...b.parameters?.docs?.source},description:{story:`A visual-regression matrix for the dark theme. Not documentation: see the axis stories above.`,...b.parameters?.docs?.description}}}})))()}S();export{h as Alignments,b as AllVariantsDark,y as AllVariantsLight,m as Default,v as SortedNumeric,g as Sorts,_ as WithoutSortIcon,x as __namedExportsOrder,d as default};