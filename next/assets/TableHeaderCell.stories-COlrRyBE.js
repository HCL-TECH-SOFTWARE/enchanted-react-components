import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{a as t,i as n,r}from"./iframe-BYVa2_rL.js";import{r as i,t as a}from"./Table-CTzkNP-i.js";import{a as o,i as s,n as c,o as l,r as u,t as d}from"./TableHeaderRow-6AsQOrTy.js";var f,p,m,h,g,_,v,y,b,x,S,C,w;function T(){return(T=e((()=>{n(),i(),c(),l(),f=t(),p=e=>Object.entries(e).filter(([e])=>e!==`displayName`&&e!==`__docgenInfo`).map(([,e])=>e),m={inlineSize:`calc(240px + 2 * var(--padding-md) + 2 * var(--stroke-default))`},h={parameters:{chromatic:{disableSnapshot:!0}},title:`Components/Data display/TableHeaderCell`,component:u,tags:[`autodocs`],args:{children:`Name`,showSortIcon:!0},argTypes:{align:{control:`select`,options:p(s)},sort:{control:`select`,options:p(o)}},decorators:[(e,{parameters:t})=>t.ownTable?(0,f.jsx)(e,{}):(0,f.jsx)(a,{style:m,header:(0,f.jsx)(d,{children:(0,f.jsx)(e,{})})})]},g=e=>(0,f.jsx)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`var(--padding-xl)`},children:p(s).map(t=>(0,f.jsx)(a,{style:m,header:p(o).map(n=>(0,f.jsx)(d,{children:(0,f.jsxs)(u,{...e,align:t,sort:n,children:[t,` / `,n]})},n))},t))}),_={},v={parameters:{ownTable:!0},render:e=>(0,f.jsx)(a,{style:m,header:p(s).map(t=>(0,f.jsx)(d,{children:(0,f.jsx)(u,{...e,align:t,children:t})},t))})},y={parameters:{ownTable:!0},render:e=>(0,f.jsx)(a,{style:m,header:p(o).map(t=>(0,f.jsx)(d,{children:(0,f.jsx)(u,{...e,sort:t,children:t})},t))})},b={args:{showSortIcon:!1}},x={args:{align:s.Right,sort:o.Descending,children:`Orders`}},S={parameters:{chromatic:{disableSnapshot:!1},ownTable:!0},name:`AllVariants-Light`,tags:[`visual`],globals:{theme:r.Light},render:g},C={parameters:{chromatic:{disableSnapshot:!1},ownTable:!0},name:`AllVariants-Dark`,tags:[`visual`],globals:{theme:r.Dark},render:g},w=[`Default`,`Alignments`,`Sorts`,`WithoutSortIcon`,`SortedNumeric`,`AllVariantsLight`,`AllVariantsDark`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{}`,..._.parameters?.docs?.source},description:{story:`The default TableHeaderCell: an unsorted column. The sort icon shows on hover and focus. Start here.`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  parameters: {
    ownTable: true
  },
  render: args => <Table style={tableStyle} header={getEnumValues(TableHeaderCellAlign).map(align => <TableHeaderRow key={align}>
          <TableHeaderCell {...args} align={align}>
            {align}
          </TableHeaderCell>
        </TableHeaderRow>)} />
}`,...v.parameters?.docs?.source},description:{story:`Left for text and identifiers, right for numbers. Hover a header to see where the sort icon sits.`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  parameters: {
    ownTable: true
  },
  render: args => <Table style={tableStyle} header={getEnumValues(TableHeaderCellSort).map(sort => <TableHeaderRow key={sort}>
          <TableHeaderCell {...args} sort={sort}>
            {sort}
          </TableHeaderCell>
        </TableHeaderRow>)} />
}`,...y.parameters?.docs?.source},description:{story:"The sort direction. A sorted column sets `aria-sort` and shows its arrow at all times.",...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    showSortIcon: false
  }
}`,...b.parameters?.docs?.source},description:{story:`A column that cannot be sorted has no sort icon.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    align: TableHeaderCellAlign.Right,
    sort: TableHeaderCellSort.Descending,
    children: 'Orders'
  }
}`,...x.parameters?.docs?.source},description:{story:`A right-aligned column sorted from high to low, for example a numeric column.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  parameters: {
    chromatic: {
      disableSnapshot: false
    },
    ownTable: true
  },
  name: 'AllVariants-Light',
  tags: ['visual'],
  globals: {
    theme: ThemeMode.Light
  },
  render: renderAllVariants
}`,...S.parameters?.docs?.source},description:{story:`A visual-regression matrix for the light theme. Not documentation: see the axis stories above.`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  parameters: {
    chromatic: {
      disableSnapshot: false
    },
    ownTable: true
  },
  name: 'AllVariants-Dark',
  tags: ['visual'],
  globals: {
    theme: ThemeMode.Dark
  },
  render: renderAllVariants
}`,...C.parameters?.docs?.source},description:{story:`A visual-regression matrix for the dark theme. Not documentation: see the axis stories above.`,...C.parameters?.docs?.description}}}})))()}T();export{v as Alignments,C as AllVariantsDark,S as AllVariantsLight,_ as Default,x as SortedNumeric,y as Sorts,b as WithoutSortIcon,w as __namedExportsOrder,h as default};