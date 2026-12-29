import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./react-DlPsW1c0.js";import{c as n,l as r,o as i}from"./iframe-BqfjpJ2i.js";import{n as a,t as o}from"./utils-BfqG1nHg.js";import{n as ee,t as te}from"./cn-CRapKfbA.js";import{a as ne,i as s,n as c,t as l}from"./Button-Dea_iprx.js";import{n as re,t as u}from"./withBothDirections-jmakN43U.js";import{a as ie,i as d,n as f,o as p,t as ae}from"./Avatar-Brn_Tdex.js";import{n as oe,t as se}from"./Checkbox-w3FqqwEk.js";import{n as m,t as h}from"./download-DUKgJuXn.js";import{i as g,t as ce}from"./Radio-v5mY1Dj0.js";import{i as le,t as _}from"./RadioGroup-C2-yBt75.js";var v,y;function b(){return(b=e((()=>{a(),v=[{elem:`path`,attrs:{d:`M10 18H18V20H10zM10 13H22V15H10zM10 23H15V25H10z`}},{elem:`path`,attrs:{d:`M25,5H22V4a2,2,0,0,0-2-2H12a2,2,0,0,0-2,2V5H7A2,2,0,0,0,5,7V28a2,2,0,0,0,2,2H25a2,2,0,0,0,2-2V7A2,2,0,0,0,25,5ZM12,4h8V8H12ZM25,28H7V7h3v3H22V7h3Z`}}],y=o(`report`,`0 0 32 32`,v)})))()}var x,S,C,w,T,E,D;function O(){return(O=e((()=>{x=t(),ee(),p(),oe(),g(),S=r(),C={Small:`sm`,Medium:`md`,Large:`lg`},w={[C.Small]:d.Size32,[C.Medium]:d.Size40,[C.Large]:d.Size56},T=(e,t)=>{let[n,r]=(0,x.useState)(t);return[e===void 0?n:e,r]},E=e=>e!=null&&e!==!1,D=({size:e=C.Small,title:t,description:n,icon:r,avatar:i,showHeader:a=!0,showCheckbox:o=!1,showRadio:ee=!1,value:ne,headerActions:s,children:c,footerActions:l,selected:re,defaultSelected:u=!1,onSelectedChange:d,disabled:f=!1,className:p,...oe})=>{let m=(0,x.useId)(),h=`${m}-title`,[g,le]=T(re,u),_=t?h:void 0,v=a&&o,y=a&&ee&&!o,b=(v||y)&&!f,D=E(s),O=E(c),k=E(l);return(0,S.jsxs)(`div`,{...oe,part:`root`,className:te(`cardRoot`,p),"data-size":e,"data-selected":g?``:void 0,"data-disabled":f?``:void 0,"data-interactive":b?``:void 0,children:[a&&(0,S.jsxs)(`div`,{className:`cardHeader`,children:[v&&(0,S.jsx)(`div`,{className:`cardSelection`,children:(0,S.jsx)(se,{checked:g,onCheckedChange:e=>{le(e),d?.(e)},disabled:f,"aria-labelledby":_})}),y&&(0,S.jsx)(`div`,{className:`cardSelection`,children:(0,S.jsx)(ce,{value:ne??m,disabled:f,"aria-labelledby":_})}),i&&(0,S.jsx)(`div`,{className:`cardAvatar`,children:(0,S.jsx)(ae,{variant:ie.Rounded,...i,size:w[e]})}),(0,S.jsxs)(`div`,{className:`cardText`,children:[(0,S.jsxs)(`div`,{className:`cardLabel`,children:[E(r)&&(0,S.jsx)(`span`,{className:`cardIcon`,children:r}),(0,S.jsx)(`p`,{id:h,className:`cardTitle`,children:t})]}),n&&(0,S.jsx)(`p`,{className:`cardDescription`,children:n})]}),D&&(0,S.jsx)(`div`,{className:`cardHeaderActions`,children:s})]}),O&&(0,S.jsx)(`div`,{className:`cardContent`,children:c}),k&&(0,S.jsx)(`div`,{className:`cardFooter`,children:(0,S.jsx)(`div`,{className:`cardFooterActions`,children:l})})]})};try{C.displayName=`CardSize`,C.__docgenInfo={description:"Padding, gaps, avatar and type scale of a {@link Card}. Maps to the Figma `size` property.",displayName:`CardSize`,filePath:`/home/runner/work/enchanted-react-components/enchanted-react-components/src/components/Card/Card.tsx`,methods:[],props:{},tags:{}}}catch{}try{D.displayName=`Card`,D.__docgenInfo={description:"Groups content and actions about one subject on a single surface: a header with an optional\nselection control, avatar, icon, title, description and header actions, a content area, and a\nfooter with actions. For an asset or folder in a grid, use AssetCard; for supplementary content\nnext to the main view, use Panel.\n\nIt is a custom component rendered as a `div` (Base UI has no card primitive), composed from the\nlibrary's {@link Checkbox}, {@link Radio} and {@link Avatar}; other props are passed to the `div`.\nThe card is interactive as a whole only while it shows a checkbox or radio: then a click anywhere\non it toggles the selection, and it gets the hover, active and focus looks. Restyle it with tokens,\nthe `className` or `style` props, or `::part(root)` on the `ThemeProvider` host.",displayName:`Card`,filePath:`/home/runner/work/enchanted-react-components/enchanted-react-components/src/components/Card/Card.tsx`,methods:[],props:{size:{defaultValue:{value:`sm`},declarations:[{fileName:`enchanted-react-components/src/components/Card/Card.tsx`,name:`CardProps`}],description:`Padding, gaps, avatar and type scale. Switching it updates all of them together.`,name:`size`,parent:{fileName:`enchanted-react-components/src/components/Card/Card.tsx`,name:`CardProps`},required:!1,tags:{default:`CardSize.Small`},type:{name:`enum`,raw:`CardSizeType`,value:[{value:`"sm"`},{value:`"md"`},{value:`"lg"`}]}},title:{defaultValue:null,declarations:[{fileName:`enchanted-react-components/src/components/Card/Card.tsx`,name:`CardProps`}],description:"Title in the header. Figma `title`. It is also the accessible name of the selection checkbox or\nradio, so set it whenever `showCheckbox` or `showRadio` is on.",name:`title`,parent:{fileName:`enchanted-react-components/src/components/Card/Card.tsx`,name:`CardProps`},required:!1,tags:{},type:{name:`string`}},description:{defaultValue:null,declarations:[{fileName:`enchanted-react-components/src/components/Card/Card.tsx`,name:`CardProps`}],description:"Text under the title. Omit it to hide it. Figma `description` and `showDescription`.",name:`description`,parent:{fileName:`enchanted-react-components/src/components/Card/Card.tsx`,name:`CardProps`},required:!1,tags:{},type:{name:`string`}},icon:{defaultValue:null,declarations:[{fileName:`enchanted-react-components/src/components/Card/Card.tsx`,name:`CardProps`}],description:"Icon before the title, shown at 16×16px. Omit it to hide it. It is decorative, so pass it with\n`aria-hidden`. Figma `icon` and `showIcon`.",name:`icon`,parent:{fileName:`enchanted-react-components/src/components/Card/Card.tsx`,name:`CardProps`},required:!1,tags:{},type:{name:`ReactNode`}},avatar:{defaultValue:null,declarations:[{fileName:`enchanted-react-components/src/components/Card/Card.tsx`,name:`CardProps`}],description:"Props of the {@link Avatar} shown at the start of the header, such as `children` (initials), `src`\nor `color`. Omit it to hide the avatar. The card sets the avatar `size` from its own `size`, and\nthe avatar is rounded unless `variant` says otherwise. Figma `showAvatar`.",name:`avatar`,parent:{fileName:`enchanted-react-components/src/components/Card/Card.tsx`,name:`CardProps`},required:!1,tags:{},type:{name:`Omit<AvatarProps, "size">`}},showHeader:{defaultValue:{value:`true`},declarations:[{fileName:`enchanted-react-components/src/components/Card/Card.tsx`,name:`CardProps`}],description:"Shows the header row (selection control, avatar, icon, title, description and header actions).\nFigma `showHeader`.",name:`showHeader`,parent:{fileName:`enchanted-react-components/src/components/Card/Card.tsx`,name:`CardProps`},required:!1,tags:{default:`true`},type:{name:`boolean`}},showCheckbox:{defaultValue:{value:`false`},declarations:[{fileName:`enchanted-react-components/src/components/Card/Card.tsx`,name:`CardProps`}],description:"Shows a checkbox that selects the card. Use it when several cards can be selected. It is checked\nwhile the card is selected, and its hit area covers the card. Figma `showCheckbox`.",name:`showCheckbox`,parent:{fileName:`enchanted-react-components/src/components/Card/Card.tsx`,name:`CardProps`},required:!1,tags:{default:`false`},type:{name:`boolean`}},showRadio:{defaultValue:{value:`false`},declarations:[{fileName:`enchanted-react-components/src/components/Card/Card.tsx`,name:`CardProps`}],description:"Shows a radio that selects the card. Use it when exactly one of several cards can be selected:\nrender the cards inside a `RadioGroup`, give each a `value`, and the group's value decides which\nradio is checked and which card looks selected. Its hit area covers the card. Figma `showRadio`.",name:`showRadio`,parent:{fileName:`enchanted-react-components/src/components/Card/Card.tsx`,name:`CardProps`},required:!1,tags:{default:`false`},type:{name:`boolean`}},value:{defaultValue:null,declarations:[{fileName:`enchanted-react-components/src/components/Card/Card.tsx`,name:`CardProps`}],description:"Value of the radio inside its `RadioGroup`. Not a Figma property; the radio needs it to be\nselectable. Defaults to an id generated per card.",name:`value`,parent:{fileName:`enchanted-react-components/src/components/Card/Card.tsx`,name:`CardProps`},required:!1,tags:{},type:{name:`string`}},headerActions:{defaultValue:null,declarations:[{fileName:`enchanted-react-components/src/components/Card/Card.tsx`,name:`CardProps`}],description:"Actions at the end of the header, usually medium text icon buttons with an `aria-label`. Omit it\nto hide them. They stay above the card's selection hit area. Figma `headerActions` and\n`showHeaderActions`.",name:`headerActions`,parent:{fileName:`enchanted-react-components/src/components/Card/Card.tsx`,name:`CardProps`},required:!1,tags:{},type:{name:`ReactNode`}},children:{defaultValue:null,declarations:[{fileName:`enchanted-react-components/src/components/Card/Card.tsx`,name:`CardProps`}],description:"Body of the card. Omit it to hide the content area. Interactive elements in it (links, buttons,\ninputs) stay above the card's selection hit area. Figma `content` and `showContent`.",name:`children`,parent:{fileName:`enchanted-react-components/src/components/Card/Card.tsx`,name:`CardProps`},required:!1,tags:{},type:{name:`ReactNode`}},footerActions:{defaultValue:null,declarations:[{fileName:`enchanted-react-components/src/components/Card/Card.tsx`,name:`CardProps`}],description:"Actions at the end of the footer, usually an outlined secondary and a contained primary\n{@link Button }. Omit it to hide the footer. They stay above the card's selection hit area. Figma\n`footerActions`, `showFooter` and `showFooterActions`.",name:`footerActions`,parent:{fileName:`enchanted-react-components/src/components/Card/Card.tsx`,name:`CardProps`},required:!1,tags:{},type:{name:`ReactNode`}},selected:{defaultValue:null,declarations:[{fileName:`enchanted-react-components/src/components/Card/Card.tsx`,name:`CardProps`}],description:"Whether the card is selected. Makes the selection controlled. Figma `selected`. It sets\n`data-selected`, adds the 2px selected border and tint, and checks the checkbox; the outline alone\nis not enough, so show the checkbox or radio too. A radio card takes its checked state from its\n`RadioGroup` instead, and looks selected while its radio is checked.",name:`selected`,parent:{fileName:`enchanted-react-components/src/components/Card/Card.tsx`,name:`CardProps`},required:!1,tags:{},type:{name:`boolean`}},defaultSelected:{defaultValue:{value:`false`},declarations:[{fileName:`enchanted-react-components/src/components/Card/Card.tsx`,name:`CardProps`}],description:`Initial selection of an uncontrolled card.`,name:`defaultSelected`,parent:{fileName:`enchanted-react-components/src/components/Card/Card.tsx`,name:`CardProps`},required:!1,tags:{default:`false`},type:{name:`boolean`}},onSelectedChange:{defaultValue:null,declarations:[{fileName:`enchanted-react-components/src/components/Card/Card.tsx`,name:`CardProps`}],description:`Called with the new selection when the user toggles the checkbox.`,name:`onSelectedChange`,parent:{fileName:`enchanted-react-components/src/components/Card/Card.tsx`,name:`CardProps`},required:!1,tags:{},type:{name:`((selected: boolean) => void)`}},disabled:{defaultValue:{value:`false`},declarations:[{fileName:`enchanted-react-components/src/components/Card/Card.tsx`,name:`CardProps`}],description:"Whether the card is disabled. Figma `disabled`. It dims the card and disables the checkbox or\nradio. It does not disable the actions you pass in `headerActions`, `footerActions` or `children`:\nset `disabled` on them too.",name:`disabled`,parent:{fileName:`enchanted-react-components/src/components/Card/Card.tsx`,name:`CardProps`},required:!1,tags:{default:`false`},type:{name:`boolean`}}},tags:{example:`\`\`\`tsx
<Card
  title="Weekly report"
  description="Updated 2 hours ago"
  headerActions={<Button variant="text" color="neutral" iconButton icon={<DownloadIcon />} aria-label="Download" />}
  footerActions={<Button>Open</Button>}
>
  Revenue grew 4% week over week.
</Card>
\`\`\``}}}catch{}})))()}var k,A,j,M,N,ue,P,F,de,fe,I,pe,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,$,me;function he(){return(he=e((()=>{k=t(),m(),b(),p(),ne(),le(),n(),re(),O(),A=r(),{expect:j,fn:M,userEvent:N,waitFor:ue,within:P}=__STORYBOOK_MODULE_TEST__,F=e=>Object.entries(e).filter(([e])=>e!==`displayName`&&e!==`__docgenInfo`).map(([,e])=>e),de=(0,A.jsx)(l,{variant:s.Text,color:c.Neutral,iconButton:!0,icon:(0,A.jsx)(h,{"aria-hidden":!0}),"aria-label":`Download`}),fe=(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)(l,{variant:s.Outlined,color:c.Neutral,children:`Secondary`}),(0,A.jsx)(l,{children:`Primary`})]}),I=`Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna.`,pe={parameters:{chromatic:{disableSnapshot:!0}},title:`Components/Surfaces/Card`,component:D,tags:[`autodocs`],args:{title:`Title`,children:I,headerActions:de,footerActions:fe},argTypes:{size:{control:`select`,options:F(C)},icon:{control:!1},avatar:{control:!1},headerActions:{control:!1},footerActions:{control:!1}}},L=({children:e})=>(0,A.jsx)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(auto-fill, 344px)`,gap:`calc(var(--padding-sm) * 2)`,alignItems:`start`,fontFamily:`var(--font-family)`},children:e}),R=async e=>{let t=e.firstElementChild;return!t||(await ue(()=>j(t.shadowRoot??t.firstElementChild).not.toBeNull(),{timeout:1e3}).catch(()=>void 0),!t.shadowRoot&&!t.firstElementChild)?null:t.shadowRoot??t},z=e=>(0,A.jsx)(L,{children:F(C).flatMap(t=>[(0,A.jsx)(D,{...e,size:t,showCheckbox:!0,title:t},`${t}`),(0,A.jsx)(D,{...e,size:t,showCheckbox:!0,selected:!0,title:`${t} selected`},`${t}-selected`),(0,A.jsx)(D,{...e,size:t,showCheckbox:!0,disabled:!0,title:`${t} disabled`},`${t}-disabled`),(0,A.jsx)(D,{...e,size:t,showCheckbox:!0,selected:!0,disabled:!0,title:`${t} selected disabled`},`${t}-selected-disabled`)])}),B={render:e=>(0,A.jsx)(L,{children:(0,A.jsx)(D,{...e})})},V={render:e=>(0,A.jsx)(L,{children:F(C).map(t=>(0,A.jsx)(D,{...e,size:t,title:t},t))})},H={args:{description:`Updated 2 hours ago`},render:B.render},U={args:{icon:(0,A.jsx)(y,{"aria-hidden":!0}),title:`Weekly report`},render:B.render},W={args:{avatar:{children:`UN`,color:f.Orange},title:`User name`,description:`Product designer`},render:e=>(0,A.jsx)(L,{children:F(C).map(t=>(0,A.jsx)(D,{...e,size:t},t))})},G={args:{showCheckbox:!0,onSelectedChange:M()},render:B.render,play:async({canvasElement:e,args:t})=>{let n=await R(e);if(!n)return;let r=await P(n).findByRole(`checkbox`,{name:`Title`});await N.click(r),await j(t.onSelectedChange).toHaveBeenCalledWith(!0),await j(r).toBeChecked()}},K={render:e=>(0,A.jsx)(_,{label:`Plan`,defaultValue:`basic`,children:(0,A.jsxs)(L,{children:[(0,A.jsx)(D,{...e,showRadio:!0,value:`basic`,title:`Basic`,footerActions:void 0}),(0,A.jsx)(D,{...e,showRadio:!0,value:`standard`,title:`Standard`,footerActions:void 0}),(0,A.jsx)(D,{...e,showRadio:!0,value:`premium`,title:`Premium`,footerActions:void 0})]})}),play:async({canvasElement:e})=>{let t=await R(e);if(!t)return;let n=await P(t).findByRole(`radio`,{name:`Premium`});await N.click(n),await j(n).toBeChecked(),await j(P(t).getByRole(`radio`,{name:`Basic`})).not.toBeChecked()}},q={render:e=>(0,A.jsxs)(L,{children:[(0,A.jsx)(D,{...e,showCheckbox:!0,selected:!1,title:`Not selected`}),(0,A.jsx)(D,{...e,showCheckbox:!0,selected:!0,title:`Selected`})]})},J={render:e=>(0,A.jsxs)(L,{children:[(0,A.jsx)(D,{...e,showCheckbox:!0,title:`Enabled`}),(0,A.jsx)(D,{...e,showCheckbox:!0,disabled:!0,title:`Disabled`,headerActions:(0,A.jsx)(l,{variant:s.Text,color:c.Neutral,iconButton:!0,icon:(0,A.jsx)(h,{"aria-hidden":!0}),"aria-label":`Download`,disabled:!0}),footerActions:(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)(l,{variant:s.Outlined,color:c.Neutral,disabled:!0,children:`Secondary`}),(0,A.jsx)(l,{disabled:!0,children:`Primary`})]})})]})},Y={args:{children:void 0,footerActions:void 0,showCheckbox:!0,description:`Updated 2 hours ago`},render:B.render},X={args:{title:`A very long card title that cannot fit on one line of the card`,description:`A long description that also cannot fit on one line of the card`,children:`${I} ${I}`},render:B.render},Z={args:{showCheckbox:!0,onSelectedChange:M()},render:e=>{let[t,n]=(0,k.useState)(!1);return(0,A.jsx)(L,{children:(0,A.jsx)(D,{...e,selected:t,onSelectedChange:t=>{n(t),e.onSelectedChange?.(t)}})})},play:async({canvasElement:e,args:t})=>{let n=await R(e);if(!n)return;let r=await P(n).findByRole(`checkbox`,{name:`Title`});await N.click(r),await j(t.onSelectedChange).toHaveBeenCalledWith(!0),await j(r).toBeChecked()}},Q={parameters:{...u.parameters,chromatic:{disableSnapshot:!1}},name:`AllVariants-Light`,decorators:u.decorators,tags:[`visual`],globals:{theme:i.Light},render:z},$={parameters:{...u.parameters,chromatic:{disableSnapshot:!1}},name:`AllVariants-Dark`,decorators:u.decorators,tags:[`visual`],globals:{theme:i.Dark},render:z},me=[`Default`,`Sizes`,`WithDescription`,`WithIcon`,`WithAvatar`,`WithCheckbox`,`WithRadio`,`Selected`,`Disabled`,`HeaderOnly`,`LongText`,`Controlled`,`AllVariantsLight`,`AllVariantsDark`],B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  render: args => <Grid>
      <Card {...args} />
    </Grid>
}`,...B.parameters?.docs?.source},description:{story:`A small card with a title, a download action, body text and secondary and primary actions. Start here: it is the Figma default.`,...B.parameters?.docs?.description}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  render: args => <Grid>
      {getEnumValues(CardSize).map(size => <Card key={size} {...args} size={size} title={size} />)}
    </Grid>
}`,...V.parameters?.docs?.source},description:{story:"`sm` (12px padding) for dense grids, `md` (16px) and `lg` (24px) for more prominent cards. Padding, gaps, avatar and type change together. Figma `size`.",...V.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  args: {
    description: 'Updated 2 hours ago'
  },
  render: Default.render
}`,...H.parameters?.docs?.source},description:{story:"Add a `description` under the title for secondary details such as a date or owner. Figma `showDescription`.",...H.parameters?.docs?.description}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  args: {
    icon: <ReportIcon aria-hidden />,
    title: 'Weekly report'
  },
  render: Default.render
}`,...U.parameters?.docs?.source},description:{story:"Add an `icon` before the title to show the type of the subject. Figma `showIcon`.",...U.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  args: {
    avatar: {
      children: 'UN',
      color: AvatarColor.Orange
    },
    title: 'User name',
    description: 'Product designer'
  },
  render: args => <Grid>
      {getEnumValues(CardSize).map(size => <Card key={size} {...args} size={size} />)}
    </Grid>
}`,...W.parameters?.docs?.source},description:{story:"Add an `avatar` for a person or team. The card sizes it to 32, 40 or 56px with its own `size`. Figma `showAvatar`.",...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  args: {
    showCheckbox: true,
    onSelectedChange: fn()
  },
  render: Default.render,
  play: async ({
    canvasElement,
    args
  }) => {
    const root = await findRoot(canvasElement);
    if (!root) return;
    const checkbox = await within(root).findByRole('checkbox', {
      name: 'Title'
    });
    await userEvent.click(checkbox);
    await expect(args.onSelectedChange).toHaveBeenCalledWith(true);
    await expect(checkbox).toBeChecked();
  }
}`,...G.parameters?.docs?.source},description:{story:"Use the checkbox when several cards can be selected. A click anywhere on the card toggles it, and the checkbox shows the state, so the outline is not the only cue. Figma `showCheckbox`.",...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: args => <RadioGroup label="Plan" defaultValue="basic">
      <Grid>
        <Card {...args} showRadio value="basic" title="Basic" footerActions={undefined} />
        <Card {...args} showRadio value="standard" title="Standard" footerActions={undefined} />
        <Card {...args} showRadio value="premium" title="Premium" footerActions={undefined} />
      </Grid>
    </RadioGroup>,
  play: async ({
    canvasElement
  }) => {
    const root = await findRoot(canvasElement);
    if (!root) return;
    const premium = await within(root).findByRole('radio', {
      name: 'Premium'
    });
    await userEvent.click(premium);
    await expect(premium).toBeChecked();
    await expect(within(root).getByRole('radio', {
      name: 'Basic'
    })).not.toBeChecked();
  }
}`,...K.parameters?.docs?.source},description:{story:"Use radios when exactly one of several cards can be selected: put the cards in a `RadioGroup` and give each a `value`. The checked card looks selected. Figma `showRadio`.",...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: args => <Grid>
      <Card {...args} showCheckbox selected={false} title="Not selected" />
      <Card {...args} showCheckbox selected title="Selected" />
    </Grid>
}`,...q.parameters?.docs?.source},description:{story:"A selected card has a 2px selected border and a tint, and its checkbox is checked. Figma `selected`.",...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: args => <Grid>
      <Card {...args} showCheckbox title="Enabled" />
      <Card {...args} showCheckbox disabled title="Disabled" headerActions={<Button variant={ButtonVariant.Text} color={ButtonColor.Neutral} iconButton icon={<DownloadIcon aria-hidden />} aria-label="Download" disabled />} footerActions={<>
            <Button variant={ButtonVariant.Outlined} color={ButtonColor.Neutral} disabled>
              Secondary
            </Button>
            <Button disabled>Primary</Button>
          </>} />
    </Grid>
}`,...J.parameters?.docs?.source},description:{story:"A disabled card dims its content and disables its checkbox or radio. Disable the actions you pass in too. Figma `disabled`.",...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  args: {
    children: undefined,
    footerActions: undefined,
    showCheckbox: true,
    description: 'Updated 2 hours ago'
  },
  render: Default.render
}`,...Y.parameters?.docs?.source},description:{story:"Omit `children` and `footerActions` for a compact, header-only card. Figma `showContent` and `showFooter`.",...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'A very long card title that cannot fit on one line of the card',
    description: 'A long description that also cannot fit on one line of the card',
    children: \`\${content} \${content}\`
  },
  render: Default.render
}`,...X.parameters?.docs?.source},description:{story:`Long titles and descriptions stay on one line and end in an ellipsis; body text wraps.`,...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  args: {
    showCheckbox: true,
    onSelectedChange: fn()
  },
  render: args => {
    const [selected, setSelected] = useState(false);
    return <Grid>
        <Card {...args} selected={selected} onSelectedChange={value => {
        setSelected(value);
        args.onSelectedChange?.(value);
      }} />
      </Grid>;
  },
  play: async ({
    canvasElement,
    args
  }) => {
    const root = await findRoot(canvasElement);
    if (!root) return;
    const checkbox = await within(root).findByRole('checkbox', {
      name: 'Title'
    });
    await userEvent.click(checkbox);
    await expect(args.onSelectedChange).toHaveBeenCalledWith(true);
    await expect(checkbox).toBeChecked();
  }
}`,...Z.parameters?.docs?.source},description:{story:`Use controlled selection when the parent must coordinate it with other state, such as a bulk-action bar.`,...Z.parameters?.docs?.description}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  parameters: {
    ...bothDirections.parameters,
    chromatic: {
      disableSnapshot: false
    }
  },
  name: 'AllVariants-Light',
  decorators: bothDirections.decorators,
  tags: ['visual'],
  globals: {
    theme: ThemeMode.Light
  },
  render: renderAllVariants
}`,...Q.parameters?.docs?.source},description:{story:`Review every size in the default, selected, disabled and selected-disabled states against the light theme during visual regression checks. Shown in both text directions: left-to-right, then right-to-left.`,...Q.parameters?.docs?.description}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  parameters: {
    ...bothDirections.parameters,
    chromatic: {
      disableSnapshot: false
    }
  },
  name: 'AllVariants-Dark',
  decorators: bothDirections.decorators,
  tags: ['visual'],
  globals: {
    theme: ThemeMode.Dark
  },
  render: renderAllVariants
}`,...$.parameters?.docs?.source},description:{story:`Review every size in the default, selected, disabled and selected-disabled states against the dark theme during visual regression checks. Shown in both text directions: left-to-right, then right-to-left.`,...$.parameters?.docs?.description}}}})))()}he();export{$ as AllVariantsDark,Q as AllVariantsLight,Z as Controlled,B as Default,J as Disabled,Y as HeaderOnly,X as LongText,q as Selected,V as Sizes,W as WithAvatar,G as WithCheckbox,H as WithDescription,U as WithIcon,K as WithRadio,me as __namedExportsOrder,pe as default};