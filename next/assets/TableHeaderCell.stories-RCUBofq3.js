import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{c as t,l as n,o as r}from"./iframe-BqfjpJ2i.js";import{n as i,t as a}from"./withBothDirections-jmakN43U.js";import{r as o,t as s}from"./Table-LezSu7PO.js";import{a as c,i as l,n as u,o as d,r as f,t as p}from"./TableHeaderRow-Dqgm_C1q.js";var m,h,g,_,v,y,b,x,S,C,w,T,E;function D(){return(D=e((()=>{t(),i(),o(),u(),d(),m=n(),h=e=>Object.entries(e).filter(([e])=>e!==`displayName`&&e!==`__docgenInfo`).map(([,e])=>e),g={inlineSize:`calc(240px + 2 * var(--padding-md) + 2 * var(--stroke-default))`},_={parameters:{chromatic:{disableSnapshot:!0}},title:`Components/Data display/TableHeaderCell`,component:f,tags:[`autodocs`],args:{children:`Name`,showSortIcon:!0},argTypes:{align:{control:`select`,options:h(l)},sort:{control:`select`,options:h(c)}},decorators:[(e,{parameters:t})=>t.ownTable?(0,m.jsx)(e,{}):(0,m.jsx)(s,{style:g,header:(0,m.jsx)(p,{children:(0,m.jsx)(e,{})})})]},v=e=>(0,m.jsx)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`var(--padding-xl)`},children:h(l).map(t=>(0,m.jsx)(s,{style:g,header:h(c).map(n=>(0,m.jsx)(p,{children:(0,m.jsxs)(f,{...e,align:t,sort:n,children:[t,` / `,n]})},n))},t))}),y={},b={parameters:{ownTable:!0},render:e=>(0,m.jsx)(s,{style:g,header:h(l).map(t=>(0,m.jsx)(p,{children:(0,m.jsx)(f,{...e,align:t,children:t})},t))})},x={parameters:{ownTable:!0},render:e=>(0,m.jsx)(s,{style:g,header:h(c).map(t=>(0,m.jsx)(p,{children:(0,m.jsx)(f,{...e,sort:t,children:t})},t))})},S={args:{showSortIcon:!1}},C={args:{align:l.Right,sort:c.Descending,children:`Orders`}},w={parameters:{...a.parameters,chromatic:{disableSnapshot:!1},ownTable:!0},name:`AllVariants-Light`,tags:[`visual`],decorators:a.decorators,globals:{theme:r.Light},render:v},T={parameters:{...a.parameters,chromatic:{disableSnapshot:!1},ownTable:!0},name:`AllVariants-Dark`,tags:[`visual`],decorators:a.decorators,globals:{theme:r.Dark},render:v},E=[`Default`,`Alignments`,`Sorts`,`WithoutSortIcon`,`SortedNumeric`,`AllVariantsLight`,`AllVariantsDark`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{}`,...y.parameters?.docs?.source},description:{story:`The default TableHeaderCell: an unsorted column. The sort icon shows on hover and focus. Start here.`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  parameters: {
    ownTable: true
  },
  render: args => <Table style={tableStyle} header={getEnumValues(TableHeaderCellAlign).map(align => <TableHeaderRow key={align}>
          <TableHeaderCell {...args} align={align}>
            {align}
          </TableHeaderCell>
        </TableHeaderRow>)} />
}`,...b.parameters?.docs?.source},description:{story:`Left for text and identifiers, right for numbers. Hover a header to see where the sort icon sits.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  parameters: {
    ownTable: true
  },
  render: args => <Table style={tableStyle} header={getEnumValues(TableHeaderCellSort).map(sort => <TableHeaderRow key={sort}>
          <TableHeaderCell {...args} sort={sort}>
            {sort}
          </TableHeaderCell>
        </TableHeaderRow>)} />
}`,...x.parameters?.docs?.source},description:{story:"The sort direction. A sorted column sets `aria-sort` and shows its arrow at all times.",...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    showSortIcon: false
  }
}`,...S.parameters?.docs?.source},description:{story:`A column that cannot be sorted has no sort icon.`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    align: TableHeaderCellAlign.Right,
    sort: TableHeaderCellSort.Descending,
    children: 'Orders'
  }
}`,...C.parameters?.docs?.source},description:{story:`A right-aligned column sorted from high to low, for example a numeric column.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  parameters: {
    ...bothDirections.parameters,
    chromatic: {
      disableSnapshot: false
    },
    ownTable: true
  },
  name: 'AllVariants-Light',
  tags: ['visual'],
  decorators: bothDirections.decorators,
  globals: {
    theme: ThemeMode.Light
  },
  render: renderAllVariants
}`,...w.parameters?.docs?.source},description:{story:`A visual-regression matrix for the light theme. Not documentation: see the axis stories above. Shown in both text directions: left-to-right, then right-to-left.`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  parameters: {
    ...bothDirections.parameters,
    chromatic: {
      disableSnapshot: false
    },
    ownTable: true
  },
  name: 'AllVariants-Dark',
  tags: ['visual'],
  decorators: bothDirections.decorators,
  globals: {
    theme: ThemeMode.Dark
  },
  render: renderAllVariants
}`,...T.parameters?.docs?.source},description:{story:`A visual-regression matrix for the dark theme. Not documentation: see the axis stories above. Shown in both text directions: left-to-right, then right-to-left.`,...T.parameters?.docs?.description}}}})))()}D();export{b as Alignments,T as AllVariantsDark,w as AllVariantsLight,y as Default,C as SortedNumeric,x as Sorts,S as WithoutSortIcon,E as __namedExportsOrder,_ as default};