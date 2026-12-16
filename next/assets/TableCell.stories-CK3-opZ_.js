import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{a as t,i as n,r}from"./iframe-DF1DqmO8.js";import{a as i,i as a,n as o,r as s,t as c}from"./Button-Cnr-TMcF.js";import{i as l,o as u,t as d}from"./Avatar-BCsKT_I6.js";import{n as f,r as p,t as m}from"./TextField-TFOAeMpL.js";import{n as h,t as g}from"./edit-J_mggbbr.js";import{n as _,t as v}from"./Switch-DXvjAQJ6.js";import{n as y,t as b}from"./overflow-menu--vertical-BMgeCN_2.js";import{i as x,r as S,t as C}from"./Tag-BzZOUY4v.js";import{i as w,n as T,r as E,t as D}from"./TableCell-Cpj6TK1c.js";var O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q;function J(){return(J=e((()=>{n(),h(),b(),u(),i(),_(),x(),p(),w(),O=t(),k=e=>Object.entries(e).filter(([e])=>e!==`displayName`&&e!==`__docgenInfo`).map(([,e])=>e),A=160,j=200,M={parameters:{chromatic:{disableSnapshot:!0}},title:`Components/Data display/TableCell`,component:D,tags:[`autodocs`],args:{children:`Quarterly report`},argTypes:{type:{control:`select`,options:k(E)},size:{control:`select`,options:k(T)}},decorators:[e=>(0,O.jsx)(`table`,{style:{tableLayout:`fixed`,width:`100%`},children:(0,O.jsx)(`tbody`,{children:(0,O.jsx)(`tr`,{children:(0,O.jsx)(e,{})})})})]},N={tableLayout:`fixed`,width:`100%`},P={[E.Text]:`Administrator`,[E.TextMultiline]:`A long description that does not fit on one line and wraps onto a second line`,[E.Number]:`1,250`,[E.Identifier]:`Dave Jones`,[E.Tag]:(0,O.jsx)(C,{type:S.Info,children:`In progress`}),[E.Switch]:(0,O.jsx)(v,{label:`Active`,defaultChecked:!0}),[E.TextField]:(0,O.jsx)(m,{size:f.Small,"aria-label":`Name`,defaultValue:`Input text`})},F=(e,t=T.Medium)=>(0,O.jsx)(`table`,{style:N,children:(0,O.jsx)(`tbody`,{children:k(E).map(n=>(0,O.jsx)(`tr`,{children:(0,O.jsx)(D,{...e,type:n,size:t,avatar:n===E.Identifier?(0,O.jsx)(d,{size:t===T.Small?l.Size24:l.Size32,children:`DJ`}):void 0,action1:n===E.Actions?(0,O.jsx)(c,{variant:a.Text,color:o.Neutral,size:s.Small,iconButton:!0,"aria-label":`Edit`,icon:(0,O.jsx)(g,{})}):void 0,overflowMenu:n===E.Actions?(0,O.jsx)(c,{variant:a.Text,color:o.Neutral,size:s.Small,iconButton:!0,"aria-label":`More actions`,icon:(0,O.jsx)(y,{})}):void 0,children:P[n]})},n))})}),I=e=>(0,O.jsx)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`var(--padding-xl)`},children:k(T).map(t=>(0,O.jsx)(`div`,{children:F(e,t)},t))}),L={},R={decorators:[],render:e=>F(e)},z={decorators:[],render:e=>(0,O.jsx)(`table`,{style:N,children:(0,O.jsx)(`tbody`,{children:k(T).map(t=>(0,O.jsx)(`tr`,{children:(0,O.jsx)(D,{...e,size:t,children:t})},t))})})},B={args:{type:E.Identifier,avatar:(0,O.jsx)(d,{size:l.Size32,children:`DJ`}),caption:`dave.jones@example.com`,children:`Dave Jones`}},V={args:{caption:`Updated today`}},H={args:{children:`A very long text that does not fit into the width of the column and is cut off`},decorators:[e=>(0,O.jsx)(`table`,{style:{tableLayout:`fixed`,width:A},children:(0,O.jsx)(`tbody`,{children:(0,O.jsx)(`tr`,{children:(0,O.jsx)(e,{})})})})]},U={args:{type:E.TextMultiline,children:`A long description that does not fit on one line and wraps onto a second line`},decorators:[e=>(0,O.jsx)(`table`,{style:{tableLayout:`fixed`,width:j},children:(0,O.jsx)(`tbody`,{children:(0,O.jsx)(`tr`,{children:(0,O.jsx)(e,{})})})})]},W={args:{type:E.Actions,children:null,action1:(0,O.jsx)(c,{variant:a.Text,color:o.Neutral,size:s.Small,iconButton:!0,"aria-label":`Edit Dave Jones`,icon:(0,O.jsx)(g,{})}),overflowMenu:(0,O.jsx)(c,{variant:a.Text,color:o.Neutral,size:s.Small,iconButton:!0,"aria-label":`More actions for Dave Jones`,icon:(0,O.jsx)(y,{})})}},G={parameters:{chromatic:{disableSnapshot:!1}},name:`AllVariants-Light`,tags:[`visual`],globals:{theme:r.Light},render:I},K={parameters:{chromatic:{disableSnapshot:!1}},name:`AllVariants-Dark`,tags:[`visual`],globals:{theme:r.Dark},render:I},q=[`Default`,`Types`,`Sizes`,`Identifier`,`WithCaption`,`Truncated`,`Multiline`,`WithActions`,`AllVariantsLight`,`AllVariantsDark`],L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{}`,...L.parameters?.docs?.source},description:{story:`The default TableCell: one line of text. Start here.`,...L.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  decorators: [],
  render: args => typesTable(args)
}`,...R.parameters?.docs?.source},description:{story:`Every cell type, each with the content it is made for. Numbers and actions align to the end.`,...R.parameters?.docs?.description}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  decorators: [],
  render: args => <table style={tableStyle}>
      <tbody>
        {getEnumValues(TableCellSize).map(size => <tr key={size}>
            <TableCell {...args} size={size}>
              {size}
            </TableCell>
          </tr>)}
      </tbody>
    </table>
}`,...z.parameters?.docs?.source},description:{story:`The two cell sizes: medium is 48px high, small is 36px for dense tables.`,...z.parameters?.docs?.description}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  args: {
    type: TableCellType.Identifier,
    avatar: <Avatar size={AvatarSize.Size32}>DJ</Avatar>,
    caption: 'dave.jones@example.com',
    children: 'Dave Jones'
  }
}`,...B.parameters?.docs?.source},description:{story:`An identifier cell: an avatar, the name and a caption under it. Use it with the large table size.`,...B.parameters?.docs?.description}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  args: {
    caption: 'Updated today'
  }
}`,...V.parameters?.docs?.source},description:{story:`A text cell with a caption under the text.`,...V.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  args: {
    children: 'A very long text that does not fit into the width of the column and is cut off'
  },
  decorators: [Story => <table style={{
    tableLayout: 'fixed',
    width: TRUNCATED_DEMO_WIDTH
  }}>
        <tbody>
          <tr>
            <Story />
          </tr>
        </tbody>
      </table>]
}`,...H.parameters?.docs?.source},description:{story:`A long text on one line ends with an ellipsis. Keep the full value reachable, for example in a tooltip.`,...H.parameters?.docs?.description}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  args: {
    type: TableCellType.TextMultiline,
    children: 'A long description that does not fit on one line and wraps onto a second line'
  },
  decorators: [Story => <table style={{
    tableLayout: 'fixed',
    width: MULTILINE_DEMO_WIDTH
  }}>
        <tbody>
          <tr>
            <Story />
          </tr>
        </tbody>
      </table>]
}`,...U.parameters?.docs?.source},description:{story:`A text that wraps onto two lines. Use it with the large table size; it exists in the medium size only.`,...U.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  args: {
    type: TableCellType.Actions,
    children: null,
    action1: <Button variant={ButtonVariant.Text} color={ButtonColor.Neutral} size={ButtonSize.Small} iconButton aria-label="Edit Dave Jones" icon={<EditIcon />} />,
    overflowMenu: <Button variant={ButtonVariant.Text} color={ButtonColor.Neutral} size={ButtonSize.Small} iconButton aria-label="More actions for Dave Jones" icon={<OverflowMenuIcon />} />
  }
}`,...W.parameters?.docs?.source},description:{story:"An actions cell: up to two inline actions, then the overflow menu. Icon-only buttons need an `aria-label`.",...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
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
}`,...G.parameters?.docs?.source},description:{story:`A visual-regression matrix for the light theme. Not documentation: see the axis stories above.`,...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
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
}`,...K.parameters?.docs?.source},description:{story:`A visual-regression matrix for the dark theme. Not documentation: see the axis stories above.`,...K.parameters?.docs?.description}}}})))()}J();export{K as AllVariantsDark,G as AllVariantsLight,L as Default,B as Identifier,U as Multiline,z as Sizes,H as Truncated,R as Types,W as WithActions,V as WithCaption,q as __namedExportsOrder,M as default};