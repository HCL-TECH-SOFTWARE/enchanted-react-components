import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./react-DlPsW1c0.js";import{c as n,l as r,o as i}from"./iframe-BqfjpJ2i.js";import{n as a,t as o}from"./withBothDirections-jmakN43U.js";import{n as s,t as c}from"./Checkbox-w3FqqwEk.js";import{n as l,r as u,t as d}from"./Table-LezSu7PO.js";import{a as f,i as p,n as m,o as h,r as g,t as _}from"./TableHeaderRow-Dqgm_C1q.js";var v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F;function I(){return(I=e((()=>{v=t(),n(),a(),s(),h(),u(),m(),y=r(),{expect:b,userEvent:x,within:S}=__STORYBOOK_MODULE_TEST__,C=e=>Object.entries(e).filter(([e])=>e!==`displayName`&&e!==`__docgenInfo`).map(([,e])=>e),w=e=>{let t=e.firstElementChild;return!t||!t.shadowRoot&&!t.firstElementChild?null:t.shadowRoot??t},T=(0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)(g,{sort:f.Ascending,showSortIcon:!0,children:`Name`}),(0,y.jsx)(g,{children:`Role`}),(0,y.jsx)(g,{align:p.Right,showSortIcon:!0,children:`Orders`})]}),E={parameters:{chromatic:{disableSnapshot:!0}},title:`Components/Data display/TableHeaderRow`,component:_,tags:[`autodocs`],args:{children:T},argTypes:{size:{control:`select`,options:C(l)}},decorators:[(e,{parameters:t})=>t.ownTable?(0,y.jsx)(e,{}):(0,y.jsx)(d,{header:(0,y.jsx)(e,{})})]},D=e=>(0,y.jsx)(d,{header:C(l).flatMap(t=>[(0,y.jsx)(_,{...e,size:t},`${t}-default`),(0,y.jsx)(_,{...e,size:t,checkbox:(0,y.jsx)(c,{"aria-label":`Select all rows`,disablePadding:!0})},`${t}-checkbox`),(0,y.jsx)(_,{...e,size:t,checkbox:(0,y.jsx)(c,{"aria-label":`Select all rows`,disablePadding:!0,indeterminate:!0})},`${t}-some`)])}),O={},k={parameters:{ownTable:!0},render:e=>(0,y.jsx)(d,{header:C(l).map(t=>(0,y.jsx)(_,{...e,size:t},t))})},A={args:{checkbox:(0,y.jsx)(c,{"aria-label":`Select all rows`,disablePadding:!0})}},j={args:{checkbox:(0,y.jsx)(c,{"aria-label":`Select all rows`,disablePadding:!0,indeterminate:!0})}},M={play:async({canvasElement:e})=>{let t=w(e);if(!t)return;let n=await S(t).findByRole(`checkbox`,{name:`Select all rows`});await b(n).not.toBeChecked(),await x.click(n),await b(n).toBeChecked(),await x.click(n),await b(n).not.toBeChecked()},render:e=>{let[t,n]=(0,v.useState)(!1);return(0,y.jsx)(_,{...e,checkbox:(0,y.jsx)(c,{"aria-label":`Select all rows`,disablePadding:!0,checked:t,onCheckedChange:n})})}},N={parameters:{...o.parameters,chromatic:{disableSnapshot:!1},ownTable:!0},name:`AllVariants-Light`,tags:[`visual`],decorators:o.decorators,globals:{theme:i.Light},render:D},P={parameters:{...o.parameters,chromatic:{disableSnapshot:!1},ownTable:!0},name:`AllVariants-Dark`,tags:[`visual`],decorators:o.decorators,globals:{theme:i.Dark},render:D},F=[`Default`,`Sizes`,`WithCheckbox`,`SomeSelected`,`Controlled`,`AllVariantsLight`,`AllVariantsDark`],O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{}`,...O.parameters?.docs?.source},description:{story:`The default TableHeaderRow: header cells and a divider under the row. Start here.`,...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  parameters: {
    ownTable: true
  },
  render: args => <Table header={getEnumValues(TableSize).map(size => <TableHeaderRow key={size} {...args} size={size} />)} />
}`,...k.parameters?.docs?.source},description:{story:`The row heights: small is 36px, medium and large are 48px. Use the same size as the table.`,...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: {
    checkbox: <Checkbox aria-label="Select all rows" disablePadding />
  }
}`,...A.parameters?.docs?.source},description:{story:`A header row with the select-all checkbox. It is always visible.`,...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    checkbox: <Checkbox aria-label="Select all rows" disablePadding indeterminate />
  }
}`,...j.parameters?.docs?.source},description:{story:`The select-all checkbox is indeterminate while only some rows are selected.`,...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const root = queryRoot(canvasElement);
    if (!root) return;
    const checkbox = await within(root).findByRole('checkbox', {
      name: 'Select all rows'
    });
    await expect(checkbox).not.toBeChecked();
    await userEvent.click(checkbox);
    await expect(checkbox).toBeChecked();
    await userEvent.click(checkbox);
    await expect(checkbox).not.toBeChecked();
  },
  render: args => {
    const [checked, setChecked] = useState(false);
    return <TableHeaderRow {...args} checkbox={<Checkbox aria-label="Select all rows" disablePadding checked={checked} onCheckedChange={setChecked} />} />;
  }
}`,...M.parameters?.docs?.source},description:{story:`A controlled select-all checkbox. Click it to select or clear all rows.`,...M.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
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
}`,...N.parameters?.docs?.source},description:{story:`A visual-regression matrix for the light theme. Not documentation: see the axis stories above. Shown in both text directions: left-to-right, then right-to-left.`,...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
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
}`,...P.parameters?.docs?.source},description:{story:`A visual-regression matrix for the dark theme. Not documentation: see the axis stories above. Shown in both text directions: left-to-right, then right-to-left.`,...P.parameters?.docs?.description}}}})))()}I();export{P as AllVariantsDark,N as AllVariantsLight,M as Controlled,O as Default,k as Sizes,j as SomeSelected,A as WithCheckbox,F as __namedExportsOrder,E as default};