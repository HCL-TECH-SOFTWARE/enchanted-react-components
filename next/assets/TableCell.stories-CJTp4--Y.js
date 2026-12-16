import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{a as t,i as n,r}from"./iframe-CcCLA2gH.js";import{a as i,i as a,n as o,r as s,t as c}from"./Button-DSOQDfDU.js";import{i as l,o as u,t as d}from"./Avatar-nv0_GLr8.js";import{n as f,r as p,t as m}from"./TextField-DWISJONM.js";import{i as h,r as g,t as _}from"./Tag-BGHY4Y_y.js";import{n as v,t as y}from"./edit-fVjHP5Yh.js";import{n as b,t as x}from"./Switch-BGWgVfCR.js";import{n as S,t as C}from"./overflow-menu--vertical-viYQ_PkF.js";import{r as w,t as T}from"./Table-Dht__wXg.js";import{a as E,i as D,n as O,o as k,r as A,t as j}from"./TableRow-CXwwI1-H.js";var M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z;function Q(){return(Q=e((()=>{n(),v(),C(),u(),i(),b(),w(),O(),h(),p(),k(),M=t(),N=e=>Object.entries(e).filter(([e])=>e!==`displayName`&&e!==`__docgenInfo`).map(([,e])=>e),P=160,F=200,I=e=>`calc(${e}px + 2 * var(--padding-md) + 2 * var(--stroke-default))`,L={parameters:{chromatic:{disableSnapshot:!0}},title:`Components/Data display/TableCell`,component:A,tags:[`autodocs`],args:{children:`Quarterly report`},argTypes:{type:{control:`select`,options:N(E)},size:{control:`select`,options:N(D)}},decorators:[(e,{parameters:t})=>t.ownTable?(0,M.jsx)(e,{}):(0,M.jsx)(T,{children:(0,M.jsx)(j,{children:(0,M.jsx)(e,{})})})]},R={[E.Text]:`Administrator`,[E.TextMultiline]:`A long description that does not fit on one line and wraps onto a second line`,[E.Number]:`1,250`,[E.Identifier]:`Dave Jones`,[E.Tag]:(0,M.jsx)(_,{type:g.Info,children:`In progress`}),[E.Switch]:(0,M.jsx)(x,{label:`Active`,defaultChecked:!0}),[E.TextField]:(0,M.jsx)(m,{size:f.Small,"aria-label":`Name`,defaultValue:`Input text`})},z=(e,t=D.Medium)=>(0,M.jsx)(T,{children:N(E).map(n=>(0,M.jsx)(j,{children:(0,M.jsx)(A,{...e,type:n,size:t,avatar:n===E.Identifier?(0,M.jsx)(d,{size:t===D.Small?l.Size24:l.Size32,children:`DJ`}):void 0,action1:n===E.Actions?(0,M.jsx)(c,{variant:a.Text,color:o.Neutral,size:s.Small,iconButton:!0,"aria-label":`Edit`,icon:(0,M.jsx)(y,{})}):void 0,overflowMenu:n===E.Actions?(0,M.jsx)(c,{variant:a.Text,color:o.Neutral,size:s.Small,iconButton:!0,"aria-label":`More actions`,icon:(0,M.jsx)(S,{})}):void 0,children:R[n]})},n))}),B=e=>(0,M.jsx)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`var(--padding-xl)`},children:N(D).map(t=>(0,M.jsx)(`div`,{children:z(e,t)},t))}),V={},H={parameters:{ownTable:!0},render:e=>z(e)},U={parameters:{ownTable:!0},render:e=>(0,M.jsx)(T,{children:N(D).map(t=>(0,M.jsx)(j,{children:(0,M.jsx)(A,{...e,size:t,children:t})},t))})},W={args:{type:E.Identifier,avatar:(0,M.jsx)(d,{size:l.Size32,children:`DJ`}),caption:`dave.jones@example.com`,children:`Dave Jones`}},G={args:{caption:`Updated today`}},K={args:{children:`A very long text that does not fit into the width of the column and is cut off`},parameters:{ownTable:!0},decorators:[e=>(0,M.jsx)(T,{style:{inlineSize:I(P)},children:(0,M.jsx)(j,{children:(0,M.jsx)(e,{})})})]},q={args:{type:E.TextMultiline,children:`A long description that does not fit on one line and wraps onto a second line`},parameters:{ownTable:!0},decorators:[e=>(0,M.jsx)(T,{style:{inlineSize:I(F)},children:(0,M.jsx)(j,{children:(0,M.jsx)(e,{})})})]},J={args:{type:E.Actions,children:null,action1:(0,M.jsx)(c,{variant:a.Text,color:o.Neutral,size:s.Small,iconButton:!0,"aria-label":`Edit Dave Jones`,icon:(0,M.jsx)(y,{})}),overflowMenu:(0,M.jsx)(c,{variant:a.Text,color:o.Neutral,size:s.Small,iconButton:!0,"aria-label":`More actions for Dave Jones`,icon:(0,M.jsx)(S,{})})}},Y={parameters:{chromatic:{disableSnapshot:!1},ownTable:!0},name:`AllVariants-Light`,tags:[`visual`],globals:{theme:r.Light},render:B},X={parameters:{chromatic:{disableSnapshot:!1},ownTable:!0},name:`AllVariants-Dark`,tags:[`visual`],globals:{theme:r.Dark},render:B},Z=[`Default`,`Types`,`Sizes`,`Identifier`,`WithCaption`,`Truncated`,`Multiline`,`WithActions`,`AllVariantsLight`,`AllVariantsDark`],V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{}`,...V.parameters?.docs?.source},description:{story:`The default TableCell: one line of text. Start here.`,...V.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  parameters: {
    ownTable: true
  },
  render: args => typesTable(args)
}`,...H.parameters?.docs?.source},description:{story:`Every cell type, each with the content it is made for. Numbers and actions align to the end.`,...H.parameters?.docs?.description}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  parameters: {
    ownTable: true
  },
  render: args => <Table>
      {getEnumValues(TableCellSize).map(size => <TableRow key={size}>
          <TableCell {...args} size={size}>
            {size}
          </TableCell>
        </TableRow>)}
    </Table>
}`,...U.parameters?.docs?.source},description:{story:`The two cell sizes: medium is 48px high, small is 36px for dense tables.`,...U.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  args: {
    type: TableCellType.Identifier,
    avatar: <Avatar size={AvatarSize.Size32}>DJ</Avatar>,
    caption: 'dave.jones@example.com',
    children: 'Dave Jones'
  }
}`,...W.parameters?.docs?.source},description:{story:`An identifier cell: an avatar, the name and a caption under it. Use it with the large table size.`,...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  args: {
    caption: 'Updated today'
  }
}`,...G.parameters?.docs?.source},description:{story:`A text cell with a caption under the text.`,...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  args: {
    children: 'A very long text that does not fit into the width of the column and is cut off'
  },
  parameters: {
    ownTable: true
  },
  decorators: [Story => <Table style={{
    inlineSize: frameWidth(TRUNCATED_DEMO_WIDTH)
  }}>
        <TableRow>
          <Story />
        </TableRow>
      </Table>]
}`,...K.parameters?.docs?.source},description:{story:`A long text on one line ends with an ellipsis. Keep the full value reachable, for example in a tooltip.`,...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  args: {
    type: TableCellType.TextMultiline,
    children: 'A long description that does not fit on one line and wraps onto a second line'
  },
  parameters: {
    ownTable: true
  },
  decorators: [Story => <Table style={{
    inlineSize: frameWidth(MULTILINE_DEMO_WIDTH)
  }}>
        <TableRow>
          <Story />
        </TableRow>
      </Table>]
}`,...q.parameters?.docs?.source},description:{story:`A text that wraps onto two lines. Use it with the large table size; it exists in the medium size only.`,...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  args: {
    type: TableCellType.Actions,
    children: null,
    action1: <Button variant={ButtonVariant.Text} color={ButtonColor.Neutral} size={ButtonSize.Small} iconButton aria-label="Edit Dave Jones" icon={<EditIcon />} />,
    overflowMenu: <Button variant={ButtonVariant.Text} color={ButtonColor.Neutral} size={ButtonSize.Small} iconButton aria-label="More actions for Dave Jones" icon={<OverflowMenuIcon />} />
  }
}`,...J.parameters?.docs?.source},description:{story:"An actions cell: up to two inline actions, then the overflow menu. Icon-only buttons need an `aria-label`.",...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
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
}`,...Y.parameters?.docs?.source},description:{story:`A visual-regression matrix for the light theme. Not documentation: see the axis stories above.`,...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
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
}`,...X.parameters?.docs?.source},description:{story:`A visual-regression matrix for the dark theme. Not documentation: see the axis stories above.`,...X.parameters?.docs?.description}}}})))()}Q();export{X as AllVariantsDark,Y as AllVariantsLight,V as Default,W as Identifier,q as Multiline,U as Sizes,K as Truncated,H as Types,J as WithActions,G as WithCaption,Z as __namedExportsOrder,L as default};