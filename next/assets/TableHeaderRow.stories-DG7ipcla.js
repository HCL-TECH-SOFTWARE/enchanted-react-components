import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./react-DlPsW1c0.js";import{a as n,i as r,r as i}from"./iframe-BYVa2_rL.js";import{n as a,t as o}from"./Checkbox-I1euNDZJ.js";import{n as s,r as c,t as l}from"./Table-CTzkNP-i.js";import{a as u,i as d,n as f,o as p,r as m,t as h}from"./TableHeaderRow-6AsQOrTy.js";var g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N;function P(){return(P=e((()=>{g=t(),r(),a(),p(),c(),f(),_=n(),{expect:v,userEvent:y,within:b}=__STORYBOOK_MODULE_TEST__,x=e=>Object.entries(e).filter(([e])=>e!==`displayName`&&e!==`__docgenInfo`).map(([,e])=>e),S=e=>{let t=e.firstElementChild;return!t||!t.shadowRoot&&!t.firstElementChild?null:t.shadowRoot??t},C=(0,_.jsxs)(_.Fragment,{children:[(0,_.jsx)(m,{sort:u.Ascending,showSortIcon:!0,children:`Name`}),(0,_.jsx)(m,{children:`Role`}),(0,_.jsx)(m,{align:d.Right,showSortIcon:!0,children:`Orders`})]}),w={parameters:{chromatic:{disableSnapshot:!0}},title:`Components/Data display/TableHeaderRow`,component:h,tags:[`autodocs`],args:{children:C},argTypes:{size:{control:`select`,options:x(s)}},decorators:[(e,{parameters:t})=>t.ownTable?(0,_.jsx)(e,{}):(0,_.jsx)(l,{header:(0,_.jsx)(e,{})})]},T=e=>(0,_.jsx)(l,{header:x(s).flatMap(t=>[(0,_.jsx)(h,{...e,size:t},`${t}-default`),(0,_.jsx)(h,{...e,size:t,checkbox:(0,_.jsx)(o,{"aria-label":`Select all rows`,disablePadding:!0})},`${t}-checkbox`),(0,_.jsx)(h,{...e,size:t,checkbox:(0,_.jsx)(o,{"aria-label":`Select all rows`,disablePadding:!0,indeterminate:!0})},`${t}-some`)])}),E={},D={parameters:{ownTable:!0},render:e=>(0,_.jsx)(l,{header:x(s).map(t=>(0,_.jsx)(h,{...e,size:t},t))})},O={args:{checkbox:(0,_.jsx)(o,{"aria-label":`Select all rows`,disablePadding:!0})}},k={args:{checkbox:(0,_.jsx)(o,{"aria-label":`Select all rows`,disablePadding:!0,indeterminate:!0})}},A={play:async({canvasElement:e})=>{let t=S(e);if(!t)return;let n=await b(t).findByRole(`checkbox`,{name:`Select all rows`});await v(n).not.toBeChecked(),await y.click(n),await v(n).toBeChecked(),await y.click(n),await v(n).not.toBeChecked()},render:e=>{let[t,n]=(0,g.useState)(!1);return(0,_.jsx)(h,{...e,checkbox:(0,_.jsx)(o,{"aria-label":`Select all rows`,disablePadding:!0,checked:t,onCheckedChange:n})})}},j={parameters:{chromatic:{disableSnapshot:!1},ownTable:!0},name:`AllVariants-Light`,tags:[`visual`],globals:{theme:i.Light},render:T},M={parameters:{chromatic:{disableSnapshot:!1},ownTable:!0},name:`AllVariants-Dark`,tags:[`visual`],globals:{theme:i.Dark},render:T},N=[`Default`,`Sizes`,`WithCheckbox`,`SomeSelected`,`Controlled`,`AllVariantsLight`,`AllVariantsDark`],E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{}`,...E.parameters?.docs?.source},description:{story:`The default TableHeaderRow: header cells and a divider under the row. Start here.`,...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  parameters: {
    ownTable: true
  },
  render: args => <Table header={getEnumValues(TableSize).map(size => <TableHeaderRow key={size} {...args} size={size} />)} />
}`,...D.parameters?.docs?.source},description:{story:`The row heights: small is 36px, medium and large are 48px. Use the same size as the table.`,...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    checkbox: <Checkbox aria-label="Select all rows" disablePadding />
  }
}`,...O.parameters?.docs?.source},description:{story:`A header row with the select-all checkbox. It is always visible.`,...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    checkbox: <Checkbox aria-label="Select all rows" disablePadding indeterminate />
  }
}`,...k.parameters?.docs?.source},description:{story:`The select-all checkbox is indeterminate while only some rows are selected.`,...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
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
}`,...A.parameters?.docs?.source},description:{story:`A controlled select-all checkbox. Click it to select or clear all rows.`,...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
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
}`,...j.parameters?.docs?.source},description:{story:`A visual-regression matrix for the light theme. Not documentation: see the axis stories above.`,...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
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
}`,...M.parameters?.docs?.source},description:{story:`A visual-regression matrix for the dark theme. Not documentation: see the axis stories above.`,...M.parameters?.docs?.description}}}})))()}P();export{M as AllVariantsDark,j as AllVariantsLight,A as Controlled,E as Default,D as Sizes,k as SomeSelected,O as WithCheckbox,N as __namedExportsOrder,w as default};