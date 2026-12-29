import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{c as t,l as n,o as r}from"./iframe-BqfjpJ2i.js";import{a as i,i as a,n as o,r as s,t as c}from"./Button-Dea_iprx.js";import{n as l,t as u}from"./withBothDirections-jmakN43U.js";import{i as d,o as f,t as p}from"./Avatar-Brn_Tdex.js";import{n as m,r as h,t as g}from"./TextField-Dwbk7CSg.js";import{i as _,r as v,t as y}from"./Tag-ZSngMyJ_.js";import{n as b,t as x}from"./edit-FPGNJ_YW.js";import{n as S,t as ee}from"./Switch-B0--I4y1.js";import{n as C,t as w}from"./overflow-menu--vertical-Dmuyy-sa.js";import{r as T,t as E}from"./Table-LezSu7PO.js";import{a as D,i as O,n as k,o as A,r as j,t as M}from"./TableRow-8qNsXYe3.js";var N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{t(),l(),b(),w(),f(),i(),S(),T(),k(),_(),h(),A(),N=n(),P=e=>Object.entries(e).filter(([e])=>e!==`displayName`&&e!==`__docgenInfo`).map(([,e])=>e),F=160,I=200,L=e=>`calc(${e}px + 2 * var(--padding-md) + 2 * var(--stroke-default))`,R={parameters:{chromatic:{disableSnapshot:!0}},title:`Components/Data display/TableCell`,component:j,tags:[`autodocs`],args:{children:`Quarterly report`},argTypes:{type:{control:`select`,options:P(D)},size:{control:`select`,options:P(O)}},decorators:[(e,{parameters:t})=>t.ownTable?(0,N.jsx)(e,{}):(0,N.jsx)(E,{children:(0,N.jsx)(M,{children:(0,N.jsx)(e,{})})})]},z={[D.Text]:`Administrator`,[D.TextMultiline]:`A long description that does not fit on one line and wraps onto a second line`,[D.Number]:`1,250`,[D.Identifier]:`Dave Jones`,[D.Tag]:(0,N.jsx)(y,{type:v.Info,children:`In progress`}),[D.Switch]:(0,N.jsx)(ee,{label:`Active`,defaultChecked:!0}),[D.TextField]:(0,N.jsx)(g,{size:m.Small,"aria-label":`Name`,defaultValue:`Input text`})},B=(e,t=O.Medium)=>(0,N.jsx)(E,{children:P(D).map(n=>(0,N.jsx)(M,{children:(0,N.jsx)(j,{...e,type:n,size:t,avatar:n===D.Identifier?(0,N.jsx)(p,{size:t===O.Small?d.Size24:d.Size32,children:`DJ`}):void 0,action1:n===D.Actions?(0,N.jsx)(c,{variant:a.Text,color:o.Neutral,size:s.Small,iconButton:!0,"aria-label":`Edit`,icon:(0,N.jsx)(x,{})}):void 0,overflowMenu:n===D.Actions?(0,N.jsx)(c,{variant:a.Text,color:o.Neutral,size:s.Small,iconButton:!0,"aria-label":`More actions`,icon:(0,N.jsx)(C,{})}):void 0,children:z[n]})},n))}),V=e=>(0,N.jsx)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`var(--padding-xl)`},children:P(O).map(t=>(0,N.jsx)(`div`,{children:B(e,t)},t))}),H={},U={parameters:{ownTable:!0},render:e=>B(e)},W={parameters:{ownTable:!0},render:e=>(0,N.jsx)(E,{children:P(O).map(t=>(0,N.jsx)(M,{children:(0,N.jsx)(j,{...e,size:t,children:t})},t))})},G={args:{type:D.Identifier,avatar:(0,N.jsx)(p,{size:d.Size32,children:`DJ`}),caption:`dave.jones@example.com`,children:`Dave Jones`}},K={args:{caption:`Updated today`}},q={args:{children:`A very long text that does not fit into the width of the column and is cut off`},parameters:{ownTable:!0},decorators:[e=>(0,N.jsx)(E,{style:{inlineSize:L(F)},children:(0,N.jsx)(M,{children:(0,N.jsx)(e,{})})})]},J={args:{type:D.TextMultiline,children:`A long description that does not fit on one line and wraps onto a second line`},parameters:{ownTable:!0},decorators:[e=>(0,N.jsx)(E,{style:{inlineSize:L(I)},children:(0,N.jsx)(M,{children:(0,N.jsx)(e,{})})})]},Y={args:{type:D.Actions,children:null,action1:(0,N.jsx)(c,{variant:a.Text,color:o.Neutral,size:s.Small,iconButton:!0,"aria-label":`Edit Dave Jones`,icon:(0,N.jsx)(x,{})}),overflowMenu:(0,N.jsx)(c,{variant:a.Text,color:o.Neutral,size:s.Small,iconButton:!0,"aria-label":`More actions for Dave Jones`,icon:(0,N.jsx)(C,{})})}},X={parameters:{...u.parameters,chromatic:{disableSnapshot:!1},ownTable:!0},name:`AllVariants-Light`,tags:[`visual`],decorators:u.decorators,globals:{theme:r.Light},render:V},Z={parameters:{...u.parameters,chromatic:{disableSnapshot:!1},ownTable:!0},name:`AllVariants-Dark`,tags:[`visual`],decorators:u.decorators,globals:{theme:r.Dark},render:V},Q=[`Default`,`Types`,`Sizes`,`Identifier`,`WithCaption`,`Truncated`,`Multiline`,`WithActions`,`AllVariantsLight`,`AllVariantsDark`],H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{}`,...H.parameters?.docs?.source},description:{story:`The default TableCell: one line of text. Start here.`,...H.parameters?.docs?.description}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  parameters: {
    ownTable: true
  },
  render: args => typesTable(args)
}`,...U.parameters?.docs?.source},description:{story:`Every cell type, each with the content it is made for. Numbers and actions align to the end.`,...U.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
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
}`,...W.parameters?.docs?.source},description:{story:`The two cell sizes: medium is 48px high, small is 36px for dense tables.`,...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  args: {
    type: TableCellType.Identifier,
    avatar: <Avatar size={AvatarSize.Size32}>DJ</Avatar>,
    caption: 'dave.jones@example.com',
    children: 'Dave Jones'
  }
}`,...G.parameters?.docs?.source},description:{story:`An identifier cell: an avatar, the name and a caption under it. Use it with the large table size.`,...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  args: {
    caption: 'Updated today'
  }
}`,...K.parameters?.docs?.source},description:{story:`A text cell with a caption under the text.`,...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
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
}`,...q.parameters?.docs?.source},description:{story:`A long text on one line ends with an ellipsis. Keep the full value reachable, for example in a tooltip.`,...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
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
}`,...J.parameters?.docs?.source},description:{story:`A text that wraps onto two lines. Use it with the large table size; it exists in the medium size only.`,...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  args: {
    type: TableCellType.Actions,
    children: null,
    action1: <Button variant={ButtonVariant.Text} color={ButtonColor.Neutral} size={ButtonSize.Small} iconButton aria-label="Edit Dave Jones" icon={<EditIcon />} />,
    overflowMenu: <Button variant={ButtonVariant.Text} color={ButtonColor.Neutral} size={ButtonSize.Small} iconButton aria-label="More actions for Dave Jones" icon={<OverflowMenuIcon />} />
  }
}`,...Y.parameters?.docs?.source},description:{story:"An actions cell: up to two inline actions, then the overflow menu. Icon-only buttons need an `aria-label`.",...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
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
}`,...X.parameters?.docs?.source},description:{story:`A visual-regression matrix for the light theme. Not documentation: see the axis stories above. Shown in both text directions: left-to-right, then right-to-left.`,...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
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
}`,...Z.parameters?.docs?.source},description:{story:`A visual-regression matrix for the dark theme. Not documentation: see the axis stories above. Shown in both text directions: left-to-right, then right-to-left.`,...Z.parameters?.docs?.description}}}})))()}$();export{Z as AllVariantsDark,X as AllVariantsLight,H as Default,G as Identifier,J as Multiline,W as Sizes,q as Truncated,U as Types,Y as WithActions,K as WithCaption,Q as __namedExportsOrder,R as default};