import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./react-DlPsW1c0.js";import{a as n,i as r,r as i}from"./iframe-DF1DqmO8.js";import{n as a,t as o}from"./Checkbox-p8UwRVq6.js";import{n as s,r as c}from"./Table-C2jQlCxY.js";import{i as l,n as u,r as d,t as f}from"./TableHeaderCell-B_n7tUCz.js";import{n as p,t as m}from"./TableHeaderRow-Du1nf5b0.js";var h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M;function N(){return(N=e((()=>{h=t(),r(),a(),l(),c(),p(),g=n(),{expect:_,userEvent:v,within:y}=__STORYBOOK_MODULE_TEST__,b=e=>Object.entries(e).filter(([e])=>e!==`displayName`&&e!==`__docgenInfo`).map(([,e])=>e),x=e=>{let t=e.firstElementChild;return!t||!t.shadowRoot&&!t.firstElementChild?null:t.shadowRoot??t},S=(0,g.jsxs)(g.Fragment,{children:[(0,g.jsx)(f,{sort:d.Ascending,showSortIcon:!0,children:`Name`}),(0,g.jsx)(f,{children:`Role`}),(0,g.jsx)(f,{align:u.Right,showSortIcon:!0,children:`Orders`})]}),C={parameters:{chromatic:{disableSnapshot:!0}},title:`Components/Data display/TableHeaderRow`,component:m,tags:[`autodocs`],args:{children:S},argTypes:{size:{control:`select`,options:b(s)}},decorators:[e=>(0,g.jsx)(`table`,{style:{tableLayout:`fixed`,width:`100%`},children:(0,g.jsx)(`thead`,{children:(0,g.jsx)(e,{})})})]},w=e=>(0,g.jsx)(`table`,{style:{tableLayout:`fixed`,width:`100%`},children:(0,g.jsx)(`thead`,{children:b(s).flatMap(t=>[(0,g.jsx)(m,{...e,size:t},`${t}-default`),(0,g.jsx)(m,{...e,size:t,checkbox:(0,g.jsx)(o,{"aria-label":`Select all rows`,disablePadding:!0})},`${t}-checkbox`),(0,g.jsx)(m,{...e,size:t,checkbox:(0,g.jsx)(o,{"aria-label":`Select all rows`,disablePadding:!0,indeterminate:!0})},`${t}-some`)])})}),T={},E={decorators:[],render:e=>(0,g.jsx)(`table`,{style:{tableLayout:`fixed`,width:`100%`},children:(0,g.jsx)(`thead`,{children:b(s).map(t=>(0,g.jsx)(m,{...e,size:t},t))})})},D={args:{checkbox:(0,g.jsx)(o,{"aria-label":`Select all rows`,disablePadding:!0})}},O={args:{checkbox:(0,g.jsx)(o,{"aria-label":`Select all rows`,disablePadding:!0,indeterminate:!0})}},k={play:async({canvasElement:e})=>{let t=x(e);if(!t)return;let n=await y(t).findByRole(`checkbox`,{name:`Select all rows`});await _(n).not.toBeChecked(),await v.click(n),await _(n).toBeChecked(),await v.click(n),await _(n).not.toBeChecked()},render:e=>{let[t,n]=(0,h.useState)(!1);return(0,g.jsx)(m,{...e,checkbox:(0,g.jsx)(o,{"aria-label":`Select all rows`,disablePadding:!0,checked:t,onCheckedChange:n})})}},A={parameters:{chromatic:{disableSnapshot:!1}},name:`AllVariants-Light`,tags:[`visual`],globals:{theme:i.Light},render:w},j={parameters:{chromatic:{disableSnapshot:!1}},name:`AllVariants-Dark`,tags:[`visual`],globals:{theme:i.Dark},render:w},M=[`Default`,`Sizes`,`WithCheckbox`,`SomeSelected`,`Controlled`,`AllVariantsLight`,`AllVariantsDark`],T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{}`,...T.parameters?.docs?.source},description:{story:`The default TableHeaderRow: header cells and a divider under the row. Start here.`,...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  decorators: [],
  render: args => <table style={{
    tableLayout: 'fixed',
    width: '100%'
  }}>
      <thead>
        {getEnumValues(TableSize).map(size => <TableHeaderRow key={size} {...args} size={size} />)}
      </thead>
    </table>
}`,...E.parameters?.docs?.source},description:{story:`The row heights: small is 36px, medium and large are 48px. Use the same size as the table.`,...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    checkbox: <Checkbox aria-label="Select all rows" disablePadding />
  }
}`,...D.parameters?.docs?.source},description:{story:`A header row with the select-all checkbox. It is always visible.`,...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    checkbox: <Checkbox aria-label="Select all rows" disablePadding indeterminate />
  }
}`,...O.parameters?.docs?.source},description:{story:`The select-all checkbox is indeterminate while only some rows are selected.`,...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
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
}`,...k.parameters?.docs?.source},description:{story:`A controlled select-all checkbox. Click it to select or clear all rows.`,...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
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
}`,...A.parameters?.docs?.source},description:{story:`A visual-regression matrix for the light theme. Not documentation: see the axis stories above.`,...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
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
}`,...j.parameters?.docs?.source},description:{story:`A visual-regression matrix for the dark theme. Not documentation: see the axis stories above.`,...j.parameters?.docs?.description}}}})))()}N();export{j as AllVariantsDark,A as AllVariantsLight,k as Controlled,T as Default,E as Sizes,O as SomeSelected,D as WithCheckbox,M as __namedExportsOrder,C as default};