import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{a as t,i as n,r}from"./iframe-DF1DqmO8.js";import{n as i,t as a}from"./Checkbox-p8UwRVq6.js";import{n as o,r as s}from"./Table-C2jQlCxY.js";import{i as c,r as l,t as u}from"./TableCell-Cpj6TK1c.js";import{n as d,t as f}from"./TableRow-DWDl7lGZ.js";var p,m,h,g,_,v,y,b,x,S,C,w,T;function E(){return(E=e((()=>{n(),i(),c(),s(),d(),p=t(),m=e=>Object.entries(e).filter(([e])=>e!==`displayName`&&e!==`__docgenInfo`).map(([,e])=>e),h=(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(u,{children:`Dave Jones`}),(0,p.jsx)(u,{children:`Administrator`}),(0,p.jsx)(u,{type:l.Number,children:`1,250`})]}),g={parameters:{chromatic:{disableSnapshot:!0}},title:`Components/Data display/TableRow`,component:f,tags:[`autodocs`],args:{children:h},argTypes:{size:{control:`select`,options:m(o)}},decorators:[e=>(0,p.jsx)(`table`,{style:{tableLayout:`fixed`,width:`100%`},children:(0,p.jsx)(`tbody`,{children:(0,p.jsx)(e,{})})})]},_=e=>(0,p.jsx)(`table`,{style:{tableLayout:`fixed`,width:`100%`},children:(0,p.jsx)(`tbody`,{children:m(o).flatMap(t=>[(0,p.jsx)(f,{...e,size:t},`${t}-default`),(0,p.jsx)(f,{...e,size:t,selected:!0,showCheckboxAtRest:!0,checkbox:(0,p.jsx)(a,{"aria-label":`Select Dave Jones`,disablePadding:!0,checked:!0})},`${t}-selected`),(0,p.jsx)(f,{...e,size:t,showCheckboxAtRest:!0,checkbox:(0,p.jsx)(a,{"aria-label":`Select Dave Jones`,disablePadding:!0})},`${t}-checkbox`)])})}),v={},y={decorators:[],render:e=>(0,p.jsx)(`table`,{style:{tableLayout:`fixed`,width:`100%`},children:(0,p.jsx)(`tbody`,{children:m(o).map(t=>(0,p.jsxs)(f,{...e,size:t,children:[(0,p.jsx)(u,{children:t}),(0,p.jsx)(u,{children:`Administrator`}),(0,p.jsx)(u,{type:l.Number,children:`1,250`})]},t))})})},b={args:{checkbox:(0,p.jsx)(a,{"aria-label":`Select Dave Jones`,disablePadding:!0})}},x={args:{selected:!0,checkbox:(0,p.jsx)(a,{"aria-label":`Select Dave Jones`,disablePadding:!0,checked:!0})}},S={args:{showCheckboxAtRest:!0,checkbox:(0,p.jsx)(a,{"aria-label":`Select Dave Jones`,disablePadding:!0})}},C={parameters:{chromatic:{disableSnapshot:!1}},name:`AllVariants-Light`,tags:[`visual`],globals:{theme:r.Light},render:_},w={parameters:{chromatic:{disableSnapshot:!1}},name:`AllVariants-Dark`,tags:[`visual`],globals:{theme:r.Dark},render:_},T=[`Default`,`Sizes`,`WithCheckbox`,`Selected`,`CheckboxAtRest`,`AllVariantsLight`,`AllVariantsDark`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{}`,...v.parameters?.docs?.source},description:{story:`The default TableRow: cells only. Hover the row to see its fill. Start here.`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  decorators: [],
  render: args => <table style={{
    tableLayout: 'fixed',
    width: '100%'
  }}>
      <tbody>
        {getEnumValues(TableSize).map(size => <TableRow key={size} {...args} size={size}>
            <TableCell>{size}</TableCell>
            <TableCell>Administrator</TableCell>
            <TableCell type={TableCellType.Number}>1,250</TableCell>
          </TableRow>)}
      </tbody>
    </table>
}`,...y.parameters?.docs?.source},description:{story:`The row heights: small is 36px, medium 48px and large 56px. Set the same size on the table, the rows and the cells.`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    checkbox: <Checkbox aria-label="Select Dave Jones" disablePadding />
  }
}`,...b.parameters?.docs?.source},description:{story:`A row with a checkbox. The checkbox shows on hover and focus, so hover the row to see it.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    selected: true,
    checkbox: <Checkbox aria-label="Select Dave Jones" disablePadding checked />
  }
}`,...x.parameters?.docs?.source},description:{story:`A selected row has a tinted fill and a checked checkbox. Never rely on the fill alone.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    showCheckboxAtRest: true,
    checkbox: <Checkbox aria-label="Select Dave Jones" disablePadding />
  }
}`,...S.parameters?.docs?.source},description:{story:`Once any row is selected, show the checkbox of every row at rest.`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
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
}`,...C.parameters?.docs?.source},description:{story:`A visual-regression matrix for the light theme. Not documentation: see the axis stories above.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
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
}`,...w.parameters?.docs?.source},description:{story:`A visual-regression matrix for the dark theme. Not documentation: see the axis stories above.`,...w.parameters?.docs?.description}}}})))()}E();export{w as AllVariantsDark,C as AllVariantsLight,S as CheckboxAtRest,v as Default,x as Selected,y as Sizes,b as WithCheckbox,T as __namedExportsOrder,g as default};