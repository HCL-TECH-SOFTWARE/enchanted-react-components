import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./react-DlPsW1c0.js";import{c as n,l as r,o as i}from"./iframe-DL16QmS5.js";import{n as a,t as o}from"./withBothDirections-CcFACDvk.js";import{n as s,t as c}from"./Checkbox-T9qrsSsO.js";import{n as l,r as u,t as d}from"./Table-DGXAcoN7.js";import{a as f,i as p,n as m,o as h,r as g,t as _}from"./TableRow-MaTDn05u.js";import{a as v,i as y,n as b,o as x,r as S,t as C}from"./TableHeaderRow-UXTTk0FQ.js";import{n as w,t as T}from"./TablePagination-B4tlX_x4.js";import{n as E,t as D}from"./Table.pattern.data-Bd0piH68.js";var O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J;function Y(){return(Y=e((()=>{O=t(),n(),a(),s(),h(),x(),b(),w(),m(),u(),E(),k=r(),A=e=>Object.entries(e).filter(([e])=>e!==`displayName`&&e!==`__docgenInfo`).map(([,e])=>e),j=10,M=[10,25,50].map(e=>({value:String(e),label:String(e)})),N=D.slice(0,j).map(e=>({...e,orders:e.orders.toLocaleString(`en-US`)})),P=`1\u2013${N.length} of ${D.length}`,F=Math.ceil(D.length/j),I=e=>e===l.Small?p.Small:p.Medium,L=e=>(0,k.jsxs)(C,{size:e,children:[(0,k.jsx)(S,{sort:v.Ascending,showSortIcon:!0,children:`Name`}),(0,k.jsx)(S,{children:`Role`}),(0,k.jsx)(S,{align:y.Right,children:`Orders`})]}),R=e=>N.map(t=>(0,k.jsxs)(_,{size:e,children:[(0,k.jsx)(g,{size:I(e),children:t.name}),(0,k.jsx)(g,{size:I(e),children:t.role}),(0,k.jsx)(g,{size:I(e),type:f.Number,children:t.orders})]},t.id)),z={parameters:{chromatic:{disableSnapshot:!0}},title:`Components/Data display/Table`,component:d,tags:[`autodocs`],args:{"aria-label":`People`,header:L(l.Medium),children:R(l.Medium)},argTypes:{size:{control:`select`,options:A(l)}}},B=e=>(0,k.jsx)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`var(--padding-xl)`},children:A(l).map(t=>(0,k.jsx)(d,{...e,"aria-label":`People, ${t}`,size:t,header:L(t),pagination:(0,k.jsx)(T,{"aria-label":`Pagination, ${t}`,rangeLabel:P,totalPages:F}),children:R(t)},t))}),V={},H={render:e=>(0,k.jsx)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`var(--padding-xl)`},children:A(l).map(t=>(0,k.jsx)(d,{...e,"aria-label":`People, ${t}`,size:t,header:L(t),children:R(t)},t))})},U={render:e=>{let[t,n]=(0,O.useState)(10),[r,i]=(0,O.useState)(0),a=Math.max(1,Math.ceil(D.length/t)),o=r*t,s=D.slice(o,o+t);return(0,k.jsx)(d,{...e,pagination:(0,k.jsx)(T,{"aria-label":`Table pagination`,rowsPerPageLabel:`Rows per page`,rowsPerPageOptions:M,rowsPerPageValue:String(t),onRowsPerPageChange:e=>{n(Number(e)),i(0)},rangeLabel:`${o+1}\u2013${o+s.length} of ${D.length}`,page:r+1,totalPages:a,onPageChange:e=>i(e-1),showFirstLastButtons:!0,showPageInput:!0,pageInputLabel:`Page`}),children:s.map(e=>(0,k.jsxs)(_,{children:[(0,k.jsx)(g,{children:e.name}),(0,k.jsx)(g,{children:e.role}),(0,k.jsx)(g,{type:f.Number,children:e.orders.toLocaleString(`en-US`)})]},e.id))})}},W={render:e=>{let[t,n]=(0,O.useState)(()=>new Set(N.slice(0,2).map(e=>e.id))),r=t.size===N.length,i=t.size>0&&!r,a=e=>n(e?new Set(N.map(e=>e.id)):new Set),o=(e,t)=>n(n=>{let r=new Set(n);return t?r.add(e):r.delete(e),r});return(0,k.jsx)(d,{...e,header:(0,k.jsxs)(C,{checkbox:(0,k.jsx)(c,{"aria-label":`Select all rows`,disablePadding:!0,checked:r,indeterminate:i,onCheckedChange:a}),children:[(0,k.jsx)(S,{children:`Name`}),(0,k.jsx)(S,{children:`Role`}),(0,k.jsx)(S,{align:y.Right,children:`Orders`})]}),children:N.map(e=>(0,k.jsxs)(_,{selected:t.has(e.id),showCheckboxAtRest:t.size>0,checkbox:(0,k.jsx)(c,{"aria-label":`Select ${e.name}`,disablePadding:!0,checked:t.has(e.id),onCheckedChange:t=>o(e.id,t)}),children:[(0,k.jsx)(g,{children:e.name}),(0,k.jsx)(g,{children:e.role}),(0,k.jsx)(g,{type:f.Number,children:e.orders})]},e.id))})}},G={args:{header:void 0}},K={parameters:{...o.parameters,chromatic:{disableSnapshot:!1}},name:`AllVariants-Light`,decorators:o.decorators,tags:[`visual`],globals:{theme:i.Light},render:B},q={parameters:{...o.parameters,chromatic:{disableSnapshot:!1}},name:`AllVariants-Dark`,decorators:o.decorators,tags:[`visual`],globals:{theme:i.Dark},render:B},J=[`Default`,`Sizes`,`WithPagination`,`WithSelection`,`WithoutHeader`,`AllVariantsLight`,`AllVariantsDark`],V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{}`,...V.parameters?.docs?.source},description:{story:`The default Table: a header row and the first ten sample rows. Start here.`,...V.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  render: args => <div style={{
    display: "flex",
    flexDirection: "column",
    gap: "var(--padding-xl)"
  }}>
      {getEnumValues(TableSize).map(size => <Table key={size} {...args} aria-label={\`People, \${size}\`} size={size} header={header(size)}>
          {rows(size)}
        </Table>)}
    </div>
}`,...H.parameters?.docs?.source},description:{story:`The table sizes: small is 36px rows for dense views, medium 48px and large 56px. Set the same size on every part.`,...H.parameters?.docs?.description}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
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
}`,...U.parameters?.docs?.source},description:{story:`A table with a working pagination bar below the rows: a rows-per-page select, the range, first, previous,
next and last buttons and a page input. Use it to check how every control looks and behaves together.
Turn pagination off when all rows fit on one page.`,...U.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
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
}`,...W.parameters?.docs?.source},description:{story:`Rows with checkboxes and a select-all checkbox. Select rows or use select all; two rows start selected.`,...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  args: {
    header: undefined
  }
}`,...G.parameters?.docs?.source},description:{story:`A table without a header row, for lists whose columns are obvious. Give it an accessible name.`,...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  parameters: {
    ...bothDirections.parameters,
    chromatic: {
      disableSnapshot: false
    }
  },
  name: "AllVariants-Light",
  decorators: bothDirections.decorators,
  tags: ["visual"],
  globals: {
    theme: ThemeMode.Light
  },
  render: renderAllVariants
}`,...K.parameters?.docs?.source},description:{story:`A visual-regression matrix of every table size with pagination, for the light theme. Not documentation: see the axis stories above. Shown in both text directions: left-to-right, then right-to-left.`,...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  parameters: {
    ...bothDirections.parameters,
    chromatic: {
      disableSnapshot: false
    }
  },
  name: "AllVariants-Dark",
  decorators: bothDirections.decorators,
  tags: ["visual"],
  globals: {
    theme: ThemeMode.Dark
  },
  render: renderAllVariants
}`,...q.parameters?.docs?.source},description:{story:`A visual-regression matrix of every table size with pagination, for the dark theme. Not documentation: see the axis stories above. Shown in both text directions: left-to-right, then right-to-left.`,...q.parameters?.docs?.description}}}})))()}Y();export{q as AllVariantsDark,K as AllVariantsLight,V as Default,H as Sizes,U as WithPagination,W as WithSelection,G as WithoutHeader,J as __namedExportsOrder,z as default};