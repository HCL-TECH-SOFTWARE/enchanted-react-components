import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./react-DlPsW1c0.js";import{a as n,i as r,r as i}from"./iframe-DF1DqmO8.js";import{n as a,t as o}from"./Checkbox-p8UwRVq6.js";import{n as s,r as c,t as l}from"./Table-C2jQlCxY.js";import{i as u,n as d,r as f,t as p}from"./TableCell-Cpj6TK1c.js";import{i as m,n as h,r as g,t as _}from"./TableHeaderCell-B_n7tUCz.js";import{n as v,t as y}from"./TableHeaderRow-Du1nf5b0.js";import{n as b,t as x}from"./TablePagination-mWlg1P1X.js";import{n as S,t as C}from"./TableRow-DWDl7lGZ.js";import{n as w,t as T}from"./Table.pattern.data-Bd0piH68.js";var E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K;function q(){return(q=e((()=>{E=t(),r(),a(),u(),m(),v(),b(),S(),c(),w(),D=n(),O=e=>Object.entries(e).filter(([e])=>e!==`displayName`&&e!==`__docgenInfo`).map(([,e])=>e),k=10,A=[10,25,50].map(e=>({value:String(e),label:String(e)})),j=T.slice(0,k).map(e=>({...e,orders:e.orders.toLocaleString(`en-US`)})),M=`1\u2013${j.length} of ${T.length}`,N=Math.ceil(T.length/k),P=e=>e===s.Small?d.Small:d.Medium,F=e=>(0,D.jsxs)(y,{size:e,children:[(0,D.jsx)(_,{sort:g.Ascending,showSortIcon:!0,children:`Name`}),(0,D.jsx)(_,{children:`Role`}),(0,D.jsx)(_,{align:h.Right,children:`Orders`})]}),I=e=>j.map(t=>(0,D.jsxs)(C,{size:e,children:[(0,D.jsx)(p,{size:P(e),children:t.name}),(0,D.jsx)(p,{size:P(e),children:t.role}),(0,D.jsx)(p,{size:P(e),type:f.Number,children:t.orders})]},t.id)),L={parameters:{chromatic:{disableSnapshot:!0}},title:`Components/Data display/Table`,component:l,tags:[`autodocs`],args:{"aria-label":`People`,header:F(s.Medium),children:I(s.Medium)},argTypes:{size:{control:`select`,options:O(s)}}},R=e=>(0,D.jsx)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`var(--padding-xl)`},children:O(s).map(t=>(0,D.jsx)(l,{...e,"aria-label":`People, ${t}`,size:t,header:F(t),pagination:(0,D.jsx)(x,{"aria-label":`Pagination, ${t}`,rangeLabel:M,totalPages:N}),children:I(t)},t))}),z={},B={render:e=>(0,D.jsx)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`var(--padding-xl)`},children:O(s).map(t=>(0,D.jsx)(l,{...e,"aria-label":`People, ${t}`,size:t,header:F(t),children:I(t)},t))})},V={render:e=>{let[t,n]=(0,E.useState)(10),[r,i]=(0,E.useState)(0),a=Math.max(1,Math.ceil(T.length/t)),o=r*t,s=T.slice(o,o+t);return(0,D.jsx)(l,{...e,pagination:(0,D.jsx)(x,{"aria-label":`Table pagination`,rowsPerPageLabel:`Rows per page`,rowsPerPageOptions:A,rowsPerPageValue:String(t),onRowsPerPageChange:e=>{n(Number(e)),i(0)},rangeLabel:`${o+1}\u2013${o+s.length} of ${T.length}`,page:r+1,totalPages:a,onPageChange:e=>i(e-1),showFirstLastButtons:!0,showPageInput:!0,pageInputLabel:`Page`}),children:s.map(e=>(0,D.jsxs)(C,{children:[(0,D.jsx)(p,{children:e.name}),(0,D.jsx)(p,{children:e.role}),(0,D.jsx)(p,{type:f.Number,children:e.orders.toLocaleString(`en-US`)})]},e.id))})}},H={render:e=>{let[t,n]=(0,E.useState)(()=>new Set(j.slice(0,2).map(e=>e.id))),r=t.size===j.length,i=t.size>0&&!r,a=e=>n(e?new Set(j.map(e=>e.id)):new Set),s=(e,t)=>n(n=>{let r=new Set(n);return t?r.add(e):r.delete(e),r});return(0,D.jsx)(l,{...e,header:(0,D.jsxs)(y,{checkbox:(0,D.jsx)(o,{"aria-label":`Select all rows`,disablePadding:!0,checked:r,indeterminate:i,onCheckedChange:a}),children:[(0,D.jsx)(_,{children:`Name`}),(0,D.jsx)(_,{children:`Role`}),(0,D.jsx)(_,{align:h.Right,children:`Orders`})]}),children:j.map(e=>(0,D.jsxs)(C,{selected:t.has(e.id),showCheckboxAtRest:t.size>0,checkbox:(0,D.jsx)(o,{"aria-label":`Select ${e.name}`,disablePadding:!0,checked:t.has(e.id),onCheckedChange:t=>s(e.id,t)}),children:[(0,D.jsx)(p,{children:e.name}),(0,D.jsx)(p,{children:e.role}),(0,D.jsx)(p,{type:f.Number,children:e.orders})]},e.id))})}},U={args:{header:void 0}},W={parameters:{chromatic:{disableSnapshot:!1}},name:`AllVariants-Light`,tags:[`visual`],globals:{theme:i.Light},render:R},G={parameters:{chromatic:{disableSnapshot:!1}},name:`AllVariants-Dark`,tags:[`visual`],globals:{theme:i.Dark},render:R},K=[`Default`,`Sizes`,`WithPagination`,`WithSelection`,`WithoutHeader`,`AllVariantsLight`,`AllVariantsDark`],z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{}`,...z.parameters?.docs?.source},description:{story:`The default Table: a header row and the first ten sample rows. Start here.`,...z.parameters?.docs?.description}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  render: args => <div style={{
    display: "flex",
    flexDirection: "column",
    gap: "var(--padding-xl)"
  }}>
      {getEnumValues(TableSize).map(size => <Table key={size} {...args} aria-label={\`People, \${size}\`} size={size} header={header(size)}>
          {rows(size)}
        </Table>)}
    </div>
}`,...B.parameters?.docs?.source},description:{story:`The table sizes: small is 36px rows for dense views, medium 48px and large 56px. Set the same size on every part.`,...B.parameters?.docs?.description}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  render: args => {
    const [rowsPerPage, setRowsPerPage] = useState(10);
    const [page, setPage] = useState(0);
    const pageTotal = Math.max(1, Math.ceil(PEOPLE.length / rowsPerPage));
    const start = page * rowsPerPage;
    const pageRows = PEOPLE.slice(start, start + rowsPerPage);
    return <Table {...args} pagination={<TablePagination aria-label="Table pagination" rowsPerPageLabel="Rows per page" rowsPerPageOptions={ROWS_PER_PAGE_OPTIONS} rowsPerPageValue={String(rowsPerPage)} onRowsPerPageChange={value => {
      setRowsPerPage(Number(value));
      setPage(0);
    }} rangeLabel={\`\${start + 1}\\u2013\${start + pageRows.length} of \${PEOPLE.length}\`} page={page + 1} totalPages={pageTotal} onPageChange={next => setPage(next - 1)} showFirstLastButtons showPageInput pageInputLabel="Page" />}>
        {pageRows.map(person => <TableRow key={person.id}>
            <TableCell>{person.name}</TableCell>
            <TableCell>{person.role}</TableCell>
            <TableCell type={TableCellType.Number}>
              {person.orders.toLocaleString("en-US")}
            </TableCell>
          </TableRow>)}
      </Table>;
  }
}`,...V.parameters?.docs?.source},description:{story:`A table with a working pagination bar below the rows: a rows-per-page select, the range, first, previous,
next and last buttons and a page input. Use it to check how every control looks and behaves together.
Turn pagination off when all rows fit on one page.`,...V.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  render: args => {
    const [selected, setSelected] = useState<ReadonlySet<string>>(() => new Set(people.slice(0, 2).map(p => p.id)));
    const allSelected = selected.size === people.length;
    const someSelected = selected.size > 0 && !allSelected;
    const toggleAll = (checked: boolean) => setSelected(checked ? new Set(people.map(p => p.id)) : new Set());
    const toggle = (id: string, checked: boolean) => setSelected(current => {
      const next = new Set(current);
      if (checked) next.add(id);else next.delete(id);
      return next;
    });
    return <Table {...args} header={<TableHeaderRow checkbox={<Checkbox aria-label="Select all rows" disablePadding checked={allSelected} indeterminate={someSelected} onCheckedChange={toggleAll} />}>
            <TableHeaderCell>Name</TableHeaderCell>
            <TableHeaderCell>Role</TableHeaderCell>
            <TableHeaderCell align={TableHeaderCellAlign.Right}>
              Orders
            </TableHeaderCell>
          </TableHeaderRow>}>
        {people.map(person => <TableRow key={person.id} selected={selected.has(person.id)}
      // Once any row is selected, every row shows its checkbox.
      showCheckboxAtRest={selected.size > 0} checkbox={<Checkbox aria-label={\`Select \${person.name}\`} disablePadding checked={selected.has(person.id)} onCheckedChange={checked => toggle(person.id, checked)} />}>
            <TableCell>{person.name}</TableCell>
            <TableCell>{person.role}</TableCell>
            <TableCell type={TableCellType.Number}>{person.orders}</TableCell>
          </TableRow>)}
      </Table>;
  }
}`,...H.parameters?.docs?.source},description:{story:`Rows with checkboxes and a select-all checkbox. Select rows or use select all; two rows start selected.`,...H.parameters?.docs?.description}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  args: {
    header: undefined
  }
}`,...U.parameters?.docs?.source},description:{story:`A table without a header row, for lists whose columns are obvious. Give it an accessible name.`,...U.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  parameters: {
    chromatic: {
      disableSnapshot: false
    }
  },
  name: "AllVariants-Light",
  tags: ["visual"],
  globals: {
    theme: ThemeMode.Light
  },
  render: renderAllVariants
}`,...W.parameters?.docs?.source},description:{story:`A visual-regression matrix of every table size with pagination, for the light theme. Not documentation: see the axis stories above.`,...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  parameters: {
    chromatic: {
      disableSnapshot: false
    }
  },
  name: "AllVariants-Dark",
  tags: ["visual"],
  globals: {
    theme: ThemeMode.Dark
  },
  render: renderAllVariants
}`,...G.parameters?.docs?.source},description:{story:`A visual-regression matrix of every table size with pagination, for the dark theme. Not documentation: see the axis stories above.`,...G.parameters?.docs?.description}}}})))()}q();export{G as AllVariantsDark,W as AllVariantsLight,z as Default,B as Sizes,V as WithPagination,H as WithSelection,U as WithoutHeader,K as __namedExportsOrder,L as default};