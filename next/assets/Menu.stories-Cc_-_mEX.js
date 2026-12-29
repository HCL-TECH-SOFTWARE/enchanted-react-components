import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./react-DlPsW1c0.js";import{c as n,l as r,o as i}from"./iframe-BqfjpJ2i.js";import{a,i as o,t as s}from"./Button-Dea_iprx.js";import{n as c,t as l}from"./withBothDirections-jmakN43U.js";import{n as u,r as d,t as f}from"./Menu-CA6Maa43.js";import{i as p,n as m,r as h,t as g}from"./MenuItem-BZVFi56Y.js";import{r as _,t as v}from"./ListItem-B3hQPCuA.js";import{n as y,t as b}from"./edit-FPGNJ_YW.js";var x,S,C,w,T,E,D,O,k,A,j,M,N,P;function F(){return(F=e((()=>{x=t(),y(),p(),a(),_(),d(),m(),n(),c(),S=r(),C=e=>Object.entries(e).filter(([e])=>e!==`displayName`&&e!==`__docgenInfo`).map(([,e])=>e),w={parameters:{chromatic:{disableSnapshot:!0}},title:`Components/Navigation/Menu`,component:f,tags:[`autodocs`],args:{trigger:(0,S.jsx)(s,{variant:o.Outlined,children:`Open menu`}),defaultOpen:!0,modal:!1,children:(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)(g,{children:`Item 1`}),(0,S.jsx)(g,{children:`Item 2`}),(0,S.jsx)(g,{children:`Item 3`}),(0,S.jsx)(g,{children:`Item 4`})]})},argTypes:{size:{control:`select`,options:C(u)},trigger:{control:!1},children:{control:!1},footerAction:{control:!1},actionsRef:{control:!1},onOpenChange:{control:!1},onOpenChangeComplete:{control:!1}},decorators:[e=>(0,S.jsx)(`div`,{style:{minHeight:`calc(var(--padding-md) * 20)`},children:e()})]},T={},E={args:{size:u.Small}},D={args:{showFooterAction:!0,footerAction:(0,S.jsx)(h,{nativeButton:!0,render:(0,S.jsx)(s,{variant:o.Text}),children:`Button`})}},O={args:{children:(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)(g,{showIcon:!0,icon:(0,S.jsx)(b,{}),showEndActions:!0,showShortcut:!0,shortcut:`F2`,children:`Rename`}),(0,S.jsx)(g,{showDescription:!0,description:`Optional`,children:`Duplicate`}),(0,S.jsx)(g,{showEndActions:!0,showSubmenuIndicator:!0,showDivider:!0,children:`Move to`}),(0,S.jsx)(g,{disabled:!0,children:`Delete`})]})}},k={render:e=>{let[t,n]=(0,x.useState)({grid:!0,ruler:!1});return(0,S.jsxs)(f,{...e,children:[(0,S.jsx)(g,{showCheckbox:!0,checked:t.grid,closeOnClick:!1,onCheckedChange:e=>n(t=>({...t,grid:e})),children:`Show grid`}),(0,S.jsx)(g,{showCheckbox:!0,checked:t.ruler,closeOnClick:!1,onCheckedChange:e=>n(t=>({...t,ruler:e})),children:`Show ruler`})]})}},A={render:e=>{let[t,n]=(0,x.useState)(!1);return(0,S.jsx)(f,{...e,defaultOpen:void 0,open:t,onOpenChange:n})}},j=()=>(0,S.jsx)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`flex-start`,gap:`calc(var(--padding-sm) * 2)`},children:C(u).flatMap(e=>[!1,!0].map(t=>(0,S.jsxs)(`div`,{className:`menuPopup`,"data-size":e,children:[(0,S.jsxs)(`div`,{className:`menuList`,children:[(0,S.jsx)(v,{size:e,label:`Item 1`}),(0,S.jsx)(v,{size:e,label:`Item 2 (highlighted)`,"data-highlighted":``}),(0,S.jsx)(v,{size:e,label:`Item 3`,showEndActions:!0,showShortcut:!0,shortcut:`⇧⌘K`,showSubmenuIndicator:!0,showDivider:!0}),(0,S.jsx)(v,{size:e,label:`Item 4 (disabled)`,disabled:!0})]}),t&&(0,S.jsxs)(`div`,{className:`menuFooter`,children:[(0,S.jsx)(`div`,{role:`separator`,className:`menuFooterDivider`}),(0,S.jsx)(s,{variant:o.Text,size:e,children:`Button`})]})]},`${e}-${t}`)))}),M={parameters:{...l.parameters,chromatic:{disableSnapshot:!1}},name:`AllVariants-Light`,tags:[`visual`],decorators:l.decorators,globals:{theme:i.Light},render:()=>(0,S.jsx)(j,{})},N={parameters:{...l.parameters,chromatic:{disableSnapshot:!1}},name:`AllVariants-Dark`,tags:[`visual`],decorators:l.decorators,globals:{theme:i.Dark},render:()=>(0,S.jsx)(j,{})},P=[`Default`,`Small`,`WithFooterAction`,`RichItems`,`WithCheckboxItems`,`Controlled`,`AllVariantsLight`,`AllVariantsDark`],T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{}`,...T.parameters?.docs?.source},description:{story:`An open menu of four items. Start here: every other story changes one thing about it.`,...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    size: MenuSize.Small
  }
}`,...E.parameters?.docs?.source},description:{story:"`medium` (36px rows) is the default; `small` (30px rows, 12px text) suits dense menus. Figma `size`.",...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    showFooterAction: true,
    footerAction: <BaseMenu.Item nativeButton render={<Button variant={ButtonVariant.Text} />}>Button</BaseMenu.Item>
  }
}`,...D.parameters?.docs?.source},description:{story:"`showFooterAction` adds a divider and the `footerAction` content under the items. Figma `showFooterAction`.",...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    children: <>
        <MenuItem showIcon icon={<EditIcon />} showEndActions showShortcut shortcut="F2">
          Rename
        </MenuItem>
        <MenuItem showDescription description="Optional">
          Duplicate
        </MenuItem>
        <MenuItem showEndActions showSubmenuIndicator showDivider>
          Move to
        </MenuItem>
        <MenuItem disabled>Delete</MenuItem>
      </>
  }
}`,...O.parameters?.docs?.source},description:{story:"Items can carry an icon, a description, a shortcut and a submenu arrow. Figma `ListItem` properties.",...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: args => {
    const [checked, setChecked] = useState({
      grid: true,
      ruler: false
    });
    return <Menu {...args}>
        <MenuItem showCheckbox checked={checked.grid} closeOnClick={false} onCheckedChange={grid => setChecked(state => ({
        ...state,
        grid
      }))}>
          Show grid
        </MenuItem>
        <MenuItem showCheckbox checked={checked.ruler} closeOnClick={false} onCheckedChange={ruler => setChecked(state => ({
        ...state,
        ruler
      }))}>
          Show ruler
        </MenuItem>
      </Menu>;
  }
}`,...k.parameters?.docs?.source},description:{story:"`showCheckbox` makes an item a checkbox item: it shows the Enchanted Checkbox, follows `checked` and\nreports toggles through `onCheckedChange`. The menu stays open while items are toggled.",...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  render: args => {
    const [open, setOpen] = useState(false);
    return <Menu {...args} defaultOpen={undefined} open={open} onOpenChange={setOpen} />;
  }
}`,...A.parameters?.docs?.source},description:{story:"Controlled use: the parent owns `open` and updates it from `onOpenChange`.",...A.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  parameters: {
    ...bothDirections.parameters,
    chromatic: {
      disableSnapshot: false
    }
  },
  name: 'AllVariants-Light',
  tags: ['visual'],
  decorators: bothDirections.decorators,
  globals: {
    theme: ThemeMode.Light
  },
  render: () => <MenuSurfaces />
}`,...M.parameters?.docs?.source},description:{story:`Every size, with and without the footer action, in the light theme, for visual regression review. Not documentation. Shown in both text directions: left-to-right, then right-to-left.`,...M.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  parameters: {
    ...bothDirections.parameters,
    chromatic: {
      disableSnapshot: false
    }
  },
  name: 'AllVariants-Dark',
  tags: ['visual'],
  decorators: bothDirections.decorators,
  globals: {
    theme: ThemeMode.Dark
  },
  render: () => <MenuSurfaces />
}`,...N.parameters?.docs?.source},description:{story:`Every size, with and without the footer action, in the dark theme, for visual regression review. Not documentation. Shown in both text directions: left-to-right, then right-to-left.`,...N.parameters?.docs?.description}}}})))()}F();export{N as AllVariantsDark,M as AllVariantsLight,A as Controlled,T as Default,O as RichItems,E as Small,k as WithCheckboxItems,D as WithFooterAction,P as __namedExportsOrder,w as default};