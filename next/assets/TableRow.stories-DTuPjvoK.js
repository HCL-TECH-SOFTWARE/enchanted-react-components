import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{c as t,l as n,o as r}from"./iframe-BqfjpJ2i.js";import{n as i,t as a}from"./withBothDirections-jmakN43U.js";import{n as o,t as s}from"./Checkbox-w3FqqwEk.js";import{n as c,r as l,t as u}from"./Table-LezSu7PO.js";import{a as d,n as f,o as p,r as m,t as h}from"./TableRow-8qNsXYe3.js";var g,_,v,y,b,x,S,C,w,T,E,D,O;function k(){return(k=e((()=>{t(),i(),o(),p(),l(),f(),g=n(),_=e=>Object.entries(e).filter(([e])=>e!==`displayName`&&e!==`__docgenInfo`).map(([,e])=>e),v=(0,g.jsxs)(g.Fragment,{children:[(0,g.jsx)(m,{children:`Dave Jones`}),(0,g.jsx)(m,{children:`Administrator`}),(0,g.jsx)(m,{type:d.Number,children:`1,250`})]}),y={parameters:{chromatic:{disableSnapshot:!0}},title:`Components/Data display/TableRow`,component:h,tags:[`autodocs`],args:{children:v},argTypes:{size:{control:`select`,options:_(c)}},decorators:[(e,{parameters:t})=>t.ownTable?(0,g.jsx)(e,{}):(0,g.jsx)(u,{children:(0,g.jsx)(e,{})})]},b=e=>(0,g.jsx)(u,{children:_(c).flatMap(t=>[(0,g.jsx)(h,{...e,size:t},`${t}-default`),(0,g.jsx)(h,{...e,size:t,selected:!0,showCheckboxAtRest:!0,checkbox:(0,g.jsx)(s,{"aria-label":`Select Dave Jones`,disablePadding:!0,checked:!0})},`${t}-selected`),(0,g.jsx)(h,{...e,size:t,showCheckboxAtRest:!0,checkbox:(0,g.jsx)(s,{"aria-label":`Select Dave Jones`,disablePadding:!0})},`${t}-checkbox`)])}),x={},S={parameters:{ownTable:!0},render:e=>(0,g.jsx)(u,{children:_(c).map(t=>(0,g.jsxs)(h,{...e,size:t,children:[(0,g.jsx)(m,{children:t}),(0,g.jsx)(m,{children:`Administrator`}),(0,g.jsx)(m,{type:d.Number,children:`1,250`})]},t))})},C={args:{checkbox:(0,g.jsx)(s,{"aria-label":`Select Dave Jones`,disablePadding:!0})}},w={args:{selected:!0,checkbox:(0,g.jsx)(s,{"aria-label":`Select Dave Jones`,disablePadding:!0,checked:!0})}},T={args:{showCheckboxAtRest:!0,checkbox:(0,g.jsx)(s,{"aria-label":`Select Dave Jones`,disablePadding:!0})}},E={parameters:{...a.parameters,chromatic:{disableSnapshot:!1},ownTable:!0},name:`AllVariants-Light`,tags:[`visual`],decorators:a.decorators,globals:{theme:r.Light},render:b},D={parameters:{...a.parameters,chromatic:{disableSnapshot:!1},ownTable:!0},name:`AllVariants-Dark`,tags:[`visual`],decorators:a.decorators,globals:{theme:r.Dark},render:b},O=[`Default`,`Sizes`,`WithCheckbox`,`Selected`,`CheckboxAtRest`,`AllVariantsLight`,`AllVariantsDark`],x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{}`,...x.parameters?.docs?.source},description:{story:`The default TableRow: cells only. Hover the row to see its fill. Start here.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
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
}`,...S.parameters?.docs?.source},description:{story:`The row heights: small is 36px, medium 48px and large 56px. Set the same size on the table, the rows and the cells.`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    checkbox: <Checkbox aria-label="Select Dave Jones" disablePadding />
  }
}`,...C.parameters?.docs?.source},description:{story:`A row with a checkbox. The checkbox shows on hover and focus, so hover the row to see it.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    selected: true,
    checkbox: <Checkbox aria-label="Select Dave Jones" disablePadding checked />
  }
}`,...w.parameters?.docs?.source},description:{story:`A selected row has a tinted fill and a checked checkbox. Never rely on the fill alone.`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    showCheckboxAtRest: true,
    checkbox: <Checkbox aria-label="Select Dave Jones" disablePadding />
  }
}`,...T.parameters?.docs?.source},description:{story:`Once any row is selected, show the checkbox of every row at rest.`,...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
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
}`,...E.parameters?.docs?.source},description:{story:`A visual-regression matrix for the light theme. Not documentation: see the axis stories above. Shown in both text directions: left-to-right, then right-to-left.`,...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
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
}`,...D.parameters?.docs?.source},description:{story:`A visual-regression matrix for the dark theme. Not documentation: see the axis stories above. Shown in both text directions: left-to-right, then right-to-left.`,...D.parameters?.docs?.description}}}})))()}k();export{D as AllVariantsDark,E as AllVariantsLight,T as CheckboxAtRest,x as Default,w as Selected,S as Sizes,C as WithCheckbox,O as __namedExportsOrder,y as default};