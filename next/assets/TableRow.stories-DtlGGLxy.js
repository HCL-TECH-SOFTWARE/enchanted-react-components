import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{a as t,i as n,r}from"./iframe-CcCLA2gH.js";import{n as i,t as a}from"./Checkbox-BJCp620I.js";import{n as o,r as s,t as c}from"./Table-Dht__wXg.js";import{a as l,n as u,o as d,r as f,t as p}from"./TableRow-CXwwI1-H.js";var m,h,g,_,v,y,b,x,S,C,w,T,E;function D(){return(D=e((()=>{n(),i(),d(),s(),u(),m=t(),h=e=>Object.entries(e).filter(([e])=>e!==`displayName`&&e!==`__docgenInfo`).map(([,e])=>e),g=(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(f,{children:`Dave Jones`}),(0,m.jsx)(f,{children:`Administrator`}),(0,m.jsx)(f,{type:l.Number,children:`1,250`})]}),_={parameters:{chromatic:{disableSnapshot:!0}},title:`Components/Data display/TableRow`,component:p,tags:[`autodocs`],args:{children:g},argTypes:{size:{control:`select`,options:h(o)}},decorators:[(e,{parameters:t})=>t.ownTable?(0,m.jsx)(e,{}):(0,m.jsx)(c,{children:(0,m.jsx)(e,{})})]},v=e=>(0,m.jsx)(c,{children:h(o).flatMap(t=>[(0,m.jsx)(p,{...e,size:t},`${t}-default`),(0,m.jsx)(p,{...e,size:t,selected:!0,showCheckboxAtRest:!0,checkbox:(0,m.jsx)(a,{"aria-label":`Select Dave Jones`,disablePadding:!0,checked:!0})},`${t}-selected`),(0,m.jsx)(p,{...e,size:t,showCheckboxAtRest:!0,checkbox:(0,m.jsx)(a,{"aria-label":`Select Dave Jones`,disablePadding:!0})},`${t}-checkbox`)])}),y={},b={parameters:{ownTable:!0},render:e=>(0,m.jsx)(c,{children:h(o).map(t=>(0,m.jsxs)(p,{...e,size:t,children:[(0,m.jsx)(f,{children:t}),(0,m.jsx)(f,{children:`Administrator`}),(0,m.jsx)(f,{type:l.Number,children:`1,250`})]},t))})},x={args:{checkbox:(0,m.jsx)(a,{"aria-label":`Select Dave Jones`,disablePadding:!0})}},S={args:{selected:!0,checkbox:(0,m.jsx)(a,{"aria-label":`Select Dave Jones`,disablePadding:!0,checked:!0})}},C={args:{showCheckboxAtRest:!0,checkbox:(0,m.jsx)(a,{"aria-label":`Select Dave Jones`,disablePadding:!0})}},w={parameters:{chromatic:{disableSnapshot:!1},ownTable:!0},name:`AllVariants-Light`,tags:[`visual`],globals:{theme:r.Light},render:v},T={parameters:{chromatic:{disableSnapshot:!1},ownTable:!0},name:`AllVariants-Dark`,tags:[`visual`],globals:{theme:r.Dark},render:v},E=[`Default`,`Sizes`,`WithCheckbox`,`Selected`,`CheckboxAtRest`,`AllVariantsLight`,`AllVariantsDark`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{}`,...y.parameters?.docs?.source},description:{story:`The default TableRow: cells only. Hover the row to see its fill. Start here.`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  parameters: {
    ownTable: true
  },
  render: args => <Table>
      {getEnumValues(TableSize).map(size => <TableRow key={size} {...args} size={size}>
          <TableCell>{size}</TableCell>
          <TableCell>Administrator</TableCell>
          <TableCell type={TableCellType.Number}>1,250</TableCell>
        </TableRow>)}
    </Table>
}`,...b.parameters?.docs?.source},description:{story:`The row heights: small is 36px, medium 48px and large 56px. Set the same size on the table, the rows and the cells.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    checkbox: <Checkbox aria-label="Select Dave Jones" disablePadding />
  }
}`,...x.parameters?.docs?.source},description:{story:`A row with a checkbox. The checkbox shows on hover and focus, so hover the row to see it.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    selected: true,
    checkbox: <Checkbox aria-label="Select Dave Jones" disablePadding checked />
  }
}`,...S.parameters?.docs?.source},description:{story:`A selected row has a tinted fill and a checked checkbox. Never rely on the fill alone.`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    showCheckboxAtRest: true,
    checkbox: <Checkbox aria-label="Select Dave Jones" disablePadding />
  }
}`,...C.parameters?.docs?.source},description:{story:`Once any row is selected, show the checkbox of every row at rest.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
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
}`,...w.parameters?.docs?.source},description:{story:`A visual-regression matrix for the light theme. Not documentation: see the axis stories above.`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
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
}`,...T.parameters?.docs?.source},description:{story:`A visual-regression matrix for the dark theme. Not documentation: see the axis stories above.`,...T.parameters?.docs?.description}}}})))()}D();export{T as AllVariantsDark,w as AllVariantsLight,C as CheckboxAtRest,y as Default,S as Selected,b as Sizes,x as WithCheckbox,E as __namedExportsOrder,_ as default};