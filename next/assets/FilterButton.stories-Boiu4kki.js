import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./react-DlPsW1c0.js";import{a as n,i as r,r as i}from"./iframe-BYVa2_rL.js";import{n as a,t as o}from"./utils-CCf8FG6h.js";import{a as s,i as c,n as l,t as u}from"./Button-DOlhoFY2.js";import{r as d,t as f}from"./Menu-D1K6Z37D.js";import{n as p,t as m}from"./MenuItem-CYeHtIRT.js";import{i as h,n as g,r as _,t as v}from"./caret--up-q_wZaFui.js";import{n as y,t as b}from"./mergeClassName-M_DrddiB.js";var x,S;function C(){return(C=e((()=>{a(),x=[{elem:`path`,attrs:{d:`M18,28H14a2,2,0,0,1-2-2V18.41L4.59,11A2,2,0,0,1,4,9.59V6A2,2,0,0,1,6,4H26a2,2,0,0,1,2,2V9.59A2,2,0,0,1,27.41,11L20,18.41V26A2,2,0,0,1,18,28ZM6,6V9.59l8,8V26h4V17.59l8-8V6Z`}}],S=o(`filter`,`0 0 32 32`,x)})))()}var w,T,E;function D(){return(D=e((()=>{h(),g(),s(),b(),w=n(),T={Medium:`medium`,Small:`small`},E=({size:e=T.Medium,pressed:t=!1,children:n,count:r,endIcon:i,showEndIcon:a=!0,className:o,...s})=>{let d=s[`data-popup-open`]!==void 0;return(0,w.jsx)(u,{...s,variant:c.Outlined,color:l.Neutral,size:e,pressed:t||void 0,"data-active":d||void 0,endIcon:a?i??(d?(0,w.jsx)(v,{}):(0,w.jsx)(_,{})):void 0,className:y(`filterButtonRoot`,o),children:(n||r)&&(0,w.jsxs)(w.Fragment,{children:[n&&(0,w.jsx)(`span`,{className:`filterButtonLabel`,children:n}),r&&(0,w.jsx)(`span`,{className:`filterButtonCount`,children:r})]})})};try{T.displayName=`FilterButtonSize`,T.__docgenInfo={description:"Size of a {@link FilterButton}. Maps to the Figma `size` property.",displayName:`FilterButtonSize`,filePath:`/home/runner/work/enchanted-react-components/enchanted-react-components/src/components/FilterButton/FilterButton.tsx`,methods:[],props:{},tags:{}}}catch{}try{E.displayName=`FilterButton`,E.__docgenInfo={description:"Opens a panel of filter options and shows how many filters are active. Use one per filter\ncategory in a toolbar above a table or list, such as Status or Owner. For a single on/off filter\nuse `ToggleButton`; for choosing one value use `Select`.\n\nIt is an outlined, neutral {@link Button} with a count, which receives all other props. Pass it\nas the `trigger` of a `Menu` (a list of checkbox items) or a `Popover` (a form-like panel); the\nopen panel gives it the pressed look. Restyle it with design tokens, the `style` prop, or\n`::part(root)` on the `ThemeProvider` host.",displayName:`FilterButton`,filePath:`/home/runner/work/enchanted-react-components/enchanted-react-components/src/components/FilterButton/FilterButton.tsx`,methods:[],props:{size:{defaultValue:{value:`medium`},declarations:[{fileName:`enchanted-react-components/src/components/FilterButton/FilterButton.tsx`,name:`FilterButtonProps`}],description:"Height of the button: `medium` (36px) or `small` (24px).",name:`size`,parent:{fileName:`enchanted-react-components/src/components/FilterButton/FilterButton.tsx`,name:`FilterButtonProps`},required:!1,tags:{default:`FilterButtonSize.Medium`},type:{name:`enum`,raw:`FilterButtonSizeType`,value:[{value:`"small"`},{value:`"medium"`}]}},pressed:{defaultValue:{value:`false`},declarations:[{fileName:`enchanted-react-components/src/components/FilterButton/FilterButton.tsx`,name:`FilterButtonProps`}],description:"Shows the Selected look (light-blue tint, blue outline and text) for an applied filter. While\nthe panel of a `Menu` or `Popover` trigger is open, the button shows the active state of the\nlook it has: the Selected active look (darker blue) when this is set, and the neutral active\nlook (grey) when it is not. Like on `Button`, it sets `aria-pressed`.",name:`pressed`,parent:{fileName:`enchanted-react-components/src/components/FilterButton/FilterButton.tsx`,name:`FilterButtonProps`},required:!1,tags:{default:`false`},type:{name:`boolean`}},children:{defaultValue:null,declarations:[{fileName:`enchanted-react-components/src/components/FilterButton/FilterButton.tsx`,name:`FilterButtonProps`}],description:"Label of the button, usually the filter category, such as Status or Owner. Figma `label`.",name:`children`,parent:{fileName:`enchanted-react-components/src/components/FilterButton/FilterButton.tsx`,name:`FilterButtonProps`},required:!1,tags:{},type:{name:`ReactNode`}},count:{defaultValue:null,declarations:[{fileName:`enchanted-react-components/src/components/FilterButton/FilterButton.tsx`,name:`FilterButtonProps`}],description:'Number of active filters, shown after the label. Omit it to show no count; show it only when at\nleast one filter is active. Figma `count`, shown with `showCount`. The count is part of the\naccessible name only as bare text, so pass an `aria-label` such as "Status, 2 filters applied".',name:`count`,parent:{fileName:`enchanted-react-components/src/components/FilterButton/FilterButton.tsx`,name:`FilterButtonProps`},required:!1,tags:{},type:{name:`string`}},endIcon:{defaultValue:{value:`<CaretDownIcon />`},declarations:[{fileName:`enchanted-react-components/src/components/FilterButton/FilterButton.tsx`,name:`FilterButtonProps`}],description:`Icon shown after the count, which tells users the button opens a panel. Figma \`endIcon\`. The
default caret points up while the panel is open and down when it closes; a custom icon does not
change.`,name:`endIcon`,parent:{fileName:`enchanted-react-components/src/components/FilterButton/FilterButton.tsx`,name:`FilterButtonProps`},required:!1,tags:{default:`<CaretDownIcon />`},type:{name:`ReactNode`}},showEndIcon:{defaultValue:{value:`true`},declarations:[{fileName:`enchanted-react-components/src/components/FilterButton/FilterButton.tsx`,name:`FilterButtonProps`}],description:"Shows `endIcon`. Figma `showEndIcon`.",name:`showEndIcon`,parent:{fileName:`enchanted-react-components/src/components/FilterButton/FilterButton.tsx`,name:`FilterButtonProps`},required:!1,tags:{default:`true`},type:{name:`boolean`}},className:{defaultValue:null,declarations:[{fileName:`enchanted-react-components/node_modules/@base-ui/react/internals/types.d.mts`,name:`TypeLiteral`}],description:`CSS class applied to the element, or a function that
returns a class based on the component's state.`,name:`className`,required:!1,tags:{},type:{name:`string | ((state: ButtonState) => string)`}},style:{defaultValue:null,declarations:[{fileName:`enchanted-react-components/node_modules/@base-ui/react/internals/types.d.mts`,name:`TypeLiteral`}],description:`Style applied to the element, or a function that
returns a style object based on the component's state.`,name:`style`,required:!1,tags:{},type:{name:`CSSProperties | ((state: ButtonState) => CSSProperties)`}},render:{defaultValue:null,declarations:[{fileName:`enchanted-react-components/node_modules/@base-ui/react/internals/types.d.mts`,name:`TypeLiteral`}],description:`Allows you to replace the component's HTML element
with a different tag, or compose it with another component.

Accepts a \`ReactElement\` or a function that returns the element to render.`,name:`render`,required:!1,tags:{},type:{name:`ReactElement<unknown, string | JSXElementConstructor<any>> | ComponentRenderFn<HTMLProps, ButtonState>`}},startIcon:{defaultValue:null,declarations:[{fileName:`enchanted-react-components/src/components/Button/Button.tsx`,name:`ButtonProps`}],description:"Icon shown before the label. Omit it to show none. When `iconButton` is `true`, this is ignored\nand `icon` is used instead.",name:`startIcon`,parent:{fileName:`enchanted-react-components/src/components/Button/Button.tsx`,name:`ButtonProps`},required:!1,tags:{},type:{name:`ReactNode`}},inverse:{defaultValue:{value:`false`},declarations:[{fileName:`enchanted-react-components/src/components/Button/Button.tsx`,name:`ButtonProps`}],description:`Uses light colors so the button stays readable on a dark or colored background.`,name:`inverse`,parent:{fileName:`enchanted-react-components/src/components/Button/Button.tsx`,name:`ButtonProps`},required:!1,tags:{default:`false`},type:{name:`boolean`}}},tags:{example:`\`\`\`tsx
<Menu
  trigger={<FilterButton count="2" aria-label="Status, 2 filters applied">Status</FilterButton>}
>
  <MenuItem>Open</MenuItem>
</Menu>
\`\`\``}}}catch{}})))()}var O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X;function Z(){return(Z=e((()=>{O=t(),C(),d(),p(),D(),r(),k=n(),{expect:A,userEvent:j,waitFor:M,within:N}=__STORYBOOK_MODULE_TEST__,P=e=>Object.entries(e).filter(([e])=>e!==`displayName`&&e!==`__docgenInfo`).map(([,e])=>e),F={parameters:{chromatic:{disableSnapshot:!0}},title:`Components/Inputs/FilterButton`,component:E,tags:[`autodocs`],args:{children:`Status`},argTypes:{size:{control:`select`,options:P(T)},startIcon:{control:!1},endIcon:{control:!1}}},I={display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`calc(var(--padding-sm) * 2)`},L=async e=>{let t=e.firstElementChild;return!t||(await M(()=>A(t.shadowRoot??t.firstElementChild).not.toBeNull(),{timeout:1e3}).catch(()=>void 0),!t.shadowRoot&&!t.firstElementChild)?null:t.shadowRoot??t},R={},z={args:{count:`2`},render:e=>(0,k.jsx)(`div`,{style:I,children:P(T).map(t=>(0,k.jsx)(E,{...e,size:t,children:t},t))})},B={args:{count:`2`,"aria-label":`Status, 2 filters applied`}},V={args:{startIcon:(0,k.jsx)(S,{})}},H={args:{showEndIcon:!1}},U={args:{pressed:!0,count:`2`}},W={args:{disabled:!0,count:`2`}},G={args:{children:`Last modified by a member of the team`,count:`12`}},K={render:function(e){let t=[`Open`,`In progress`,`Closed`],[n,r]=(0,O.useState)([`Open`]),i=n.length;return(0,k.jsx)(f,{trigger:(0,k.jsx)(E,{...e,count:i>0?String(i):void 0,pressed:i>0,"aria-label":i>0?`Status, ${i} ${i===1?`filter`:`filters`} applied`:`Status`,children:`Status`}),children:t.map(e=>(0,k.jsx)(m,{showCheckbox:!0,checked:n.includes(e),closeOnClick:!1,onCheckedChange:t=>r(n=>t?[...n,e]:n.filter(t=>t!==e)),children:e},e))})},play:async({canvasElement:e})=>{let t=await L(e);if(!t)return;let n=N(t),r=await n.findByRole(`button`,{name:`Status, 1 filter applied`});await j.click(r),await j.click(await n.findByRole(`menuitemcheckbox`,{name:`Closed`})),await A(r).toHaveAccessibleName(`Status, 2 filters applied`),await A(r).toHaveAttribute(`data-active`),await A(r).toHaveAttribute(`data-pressed`)}},q=e=>{let t=P(T),n=[{name:`default`,props:{}},{name:`pressed`,props:{pressed:!0}},{name:`disabled`,props:{disabled:!0}},{name:`startIcon`,props:{startIcon:(0,k.jsx)(S,{})}},{name:`no count`,props:{count:void 0}}];return(0,k.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`max-content repeat(${t.length}, max-content)`,alignItems:`center`,justifyItems:`start`,gap:`calc(var(--padding-sm) * 2) calc(var(--padding-sm) * 3)`,fontFamily:`var(--font-family)`},children:[(0,k.jsx)(`span`,{}),t.map(e=>(0,k.jsx)(`span`,{children:e},e)),n.map(({name:n,props:r})=>(0,k.jsxs)(O.Fragment,{children:[(0,k.jsx)(`span`,{children:n}),t.map(t=>(0,k.jsx)(E,{...e,count:`2`,...r,size:t,children:`Filter`},t))]},n))]})},J={name:`AllVariants-Light`,tags:[`visual`],parameters:{chromatic:{disableSnapshot:!1}},globals:{theme:i.Light},render:q},Y={name:`AllVariants-Dark`,tags:[`visual`],parameters:{chromatic:{disableSnapshot:!1}},globals:{theme:i.Dark},render:q},X=[`Default`,`Sizes`,`WithCount`,`WithStartIcon`,`WithoutEndIcon`,`Pressed`,`Disabled`,`LongLabel`,`InFilterMenu`,`AllVariantsLight`,`AllVariantsDark`],R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{}`,...R.parameters?.docs?.source},description:{story:`A filter category with no active filter. Start here: every other story changes one thing about it.`,...R.parameters?.docs?.description}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  args: {
    count: '2'
  },
  render: args => <div style={row}>
      {getEnumValues(FilterButtonSize).map(size => <FilterButton key={size} {...args} size={size}>
          {size}
        </FilterButton>)}
    </div>
}`,...z.parameters?.docs?.source},description:{story:"`medium` is the default; `small` suits dense toolbars above a table.",...z.parameters?.docs?.description}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  args: {
    count: '2',
    'aria-label': 'Status, 2 filters applied'
  }
}`,...B.parameters?.docs?.source},description:{story:"Use `count` to show how many filters of the category are active, and only when at least one is.\nName the count in `aria-label`, because the bare number does not say what it counts.",...B.parameters?.docs?.description}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  args: {
    startIcon: <FilterIcon />
  }
}`,...V.parameters?.docs?.source},description:{story:"Use `startIcon` when an icon helps users recognize the category at a glance.",...V.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  args: {
    showEndIcon: false
  }
}`,...H.parameters?.docs?.source},description:{story:"Set `showEndIcon` to `false` to hide the caret, for example in a very tight toolbar.",...H.parameters?.docs?.description}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  args: {
    pressed: true,
    count: '2'
  }
}`,...U.parameters?.docs?.source},description:{story:"`pressed` shows the Selected look (blue outline and count badge) of an applied filter. Inside a\n`Menu` or `Popover` the open panel holds the active state of the look: darker blue here, grey\nwithout `pressed`, with an up caret, as in the `InFilterMenu` story.",...U.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true,
    count: '2'
  }
}`,...W.parameters?.docs?.source},description:{story:"Use `disabled` when the category cannot be filtered right now. The button cannot be focused or clicked.",...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  args: {
    children: 'Last modified by a member of the team',
    count: '12'
  }
}`,...G.parameters?.docs?.source},description:{story:`A long label stays on one line; the button grows to fit it.`,...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: function Render(args: FilterButtonProps) {
    const options = ['Open', 'In progress', 'Closed'];
    const [checked, setChecked] = useState<string[]>(['Open']);
    const count = checked.length;
    return <Menu trigger={<FilterButton {...args} count={count > 0 ? String(count) : undefined} pressed={count > 0} aria-label={count > 0 ? \`Status, \${count} \${count === 1 ? 'filter' : 'filters'} applied\` : 'Status'}>
            Status
          </FilterButton>}>
        {options.map(option => <MenuItem key={option} showCheckbox checked={checked.includes(option)} closeOnClick={false} onCheckedChange={next => setChecked(state => next ? [...state, option] : state.filter(value => value !== option))}>
            {option}
          </MenuItem>)}
      </Menu>;
  },
  play: async ({
    canvasElement
  }) => {
    const root = await findRoot(canvasElement);
    if (!root) return;
    const canvas = within(root);
    const button = await canvas.findByRole('button', {
      name: 'Status, 1 filter applied'
    });
    await userEvent.click(button);
    await userEvent.click(await canvas.findByRole('menuitemcheckbox', {
      name: 'Closed'
    }));
    await expect(button).toHaveAccessibleName('Status, 2 filters applied');
    await expect(button).toHaveAttribute('data-active');
    await expect(button).toHaveAttribute('data-pressed');
  }
}`,...K.parameters?.docs?.source},description:{story:"The common use: the trigger of a `Menu` of checkbox items. The count follows the checked items and\nis hidden while none is checked, the button is selected while a filter is applied, and while the menu is open it shows the active state of its look (selected blue with a filter applied, grey without) with an up caret.",...K.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'AllVariants-Light',
  tags: ['visual'],
  parameters: {
    chromatic: {
      disableSnapshot: false
    }
  },
  globals: {
    theme: ThemeMode.Light
  },
  render: matrix
}`,...J.parameters?.docs?.source},description:{story:`Every size with each state prop, in the light theme, for visual regression review. Not documentation:
learn from the stories above. Hover, focus and active are CSS states and are not shown.`,...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'AllVariants-Dark',
  tags: ['visual'],
  parameters: {
    chromatic: {
      disableSnapshot: false
    }
  },
  globals: {
    theme: ThemeMode.Dark
  },
  render: matrix
}`,...Y.parameters?.docs?.source},description:{story:`Every size with each state prop, in the dark theme, for visual regression review. Not documentation:
learn from the stories above. Hover, focus and active are CSS states and are not shown.`,...Y.parameters?.docs?.description}}}})))()}Z();export{Y as AllVariantsDark,J as AllVariantsLight,R as Default,W as Disabled,K as InFilterMenu,G as LongLabel,U as Pressed,z as Sizes,B as WithCount,V as WithStartIcon,H as WithoutEndIcon,X as __namedExportsOrder,F as default};