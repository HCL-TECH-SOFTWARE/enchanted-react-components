import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./react-DlPsW1c0.js";import{a as n,i as r,r as i}from"./iframe-CcCLA2gH.js";import{a,i as o,t as s}from"./Button-DSOQDfDU.js";import{n as c,r as l,t as u}from"./Menu-C_Px95ZR.js";import{i as d,n as f,r as p,t as m}from"./MenuItem-BSUYer8m.js";import{r as h,t as g}from"./ListItem-CT244mk4.js";import{n as _,t as v}from"./edit-fVjHP5Yh.js";var y,b,x,S,C,w,T,E,D,O,k,A,j,M;function N(){return(N=e((()=>{y=t(),_(),d(),a(),h(),l(),f(),r(),b=n(),x=e=>Object.entries(e).filter(([e])=>e!==`displayName`&&e!==`__docgenInfo`).map(([,e])=>e),S={parameters:{chromatic:{disableSnapshot:!0}},title:`Components/Navigation/Menu`,component:u,tags:[`autodocs`],args:{trigger:(0,b.jsx)(s,{variant:o.Outlined,children:`Open menu`}),defaultOpen:!0,modal:!1,children:(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(m,{children:`Item 1`}),(0,b.jsx)(m,{children:`Item 2`}),(0,b.jsx)(m,{children:`Item 3`}),(0,b.jsx)(m,{children:`Item 4`})]})},argTypes:{size:{control:`select`,options:x(c)},trigger:{control:!1},children:{control:!1},footerAction:{control:!1},actionsRef:{control:!1},onOpenChange:{control:!1},onOpenChangeComplete:{control:!1}},decorators:[e=>(0,b.jsx)(`div`,{style:{minHeight:`calc(var(--padding-md) * 20)`},children:e()})]},C={},w={args:{size:c.Small}},T={args:{showFooterAction:!0,footerAction:(0,b.jsx)(p,{nativeButton:!0,render:(0,b.jsx)(s,{variant:o.Text}),children:`Button`})}},E={args:{children:(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(m,{showIcon:!0,icon:(0,b.jsx)(v,{}),showEndActions:!0,showShortcut:!0,shortcut:`F2`,children:`Rename`}),(0,b.jsx)(m,{showDescription:!0,description:`Optional`,children:`Duplicate`}),(0,b.jsx)(m,{showEndActions:!0,showSubmenuIndicator:!0,showDivider:!0,children:`Move to`}),(0,b.jsx)(m,{disabled:!0,children:`Delete`})]})}},D={render:e=>{let[t,n]=(0,y.useState)({grid:!0,ruler:!1});return(0,b.jsxs)(u,{...e,children:[(0,b.jsx)(m,{showCheckbox:!0,checked:t.grid,closeOnClick:!1,onCheckedChange:e=>n(t=>({...t,grid:e})),children:`Show grid`}),(0,b.jsx)(m,{showCheckbox:!0,checked:t.ruler,closeOnClick:!1,onCheckedChange:e=>n(t=>({...t,ruler:e})),children:`Show ruler`})]})}},O={render:e=>{let[t,n]=(0,y.useState)(!1);return(0,b.jsx)(u,{...e,defaultOpen:void 0,open:t,onOpenChange:n})}},k=()=>(0,b.jsx)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`flex-start`,gap:`calc(var(--padding-sm) * 2)`},children:x(c).flatMap(e=>[!1,!0].map(t=>(0,b.jsxs)(`div`,{className:`menuPopup`,"data-size":e,children:[(0,b.jsxs)(`div`,{className:`menuList`,children:[(0,b.jsx)(g,{size:e,label:`Item 1`}),(0,b.jsx)(g,{size:e,label:`Item 2 (highlighted)`,"data-highlighted":``}),(0,b.jsx)(g,{size:e,label:`Item 3`,showEndActions:!0,showShortcut:!0,shortcut:`⇧⌘K`,showSubmenuIndicator:!0,showDivider:!0}),(0,b.jsx)(g,{size:e,label:`Item 4 (disabled)`,disabled:!0})]}),t&&(0,b.jsxs)(`div`,{className:`menuFooter`,children:[(0,b.jsx)(`div`,{role:`separator`,className:`menuFooterDivider`}),(0,b.jsx)(s,{variant:o.Text,size:e,children:`Button`})]})]},`${e}-${t}`)))}),A={parameters:{chromatic:{disableSnapshot:!1}},name:`AllVariants-Light`,tags:[`visual`],globals:{theme:i.Light},render:()=>(0,b.jsx)(k,{})},j={parameters:{chromatic:{disableSnapshot:!1}},name:`AllVariants-Dark`,tags:[`visual`],globals:{theme:i.Dark},render:()=>(0,b.jsx)(k,{})},M=[`Default`,`Small`,`WithFooterAction`,`RichItems`,`WithCheckboxItems`,`Controlled`,`AllVariantsLight`,`AllVariantsDark`],C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{}`,...C.parameters?.docs?.source},description:{story:`An open menu of four items. Start here: every other story changes one thing about it.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    size: MenuSize.Small
  }
}`,...w.parameters?.docs?.source},description:{story:"`medium` (36px rows) is the default; `small` (30px rows, 12px text) suits dense menus. Figma `size`.",...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    showFooterAction: true,
    footerAction: <BaseMenu.Item nativeButton render={<Button variant={ButtonVariant.Text} />}>Button</BaseMenu.Item>
  }
}`,...T.parameters?.docs?.source},description:{story:"`showFooterAction` adds a divider and the `footerAction` content under the items. Figma `showFooterAction`.",...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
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
}`,...E.parameters?.docs?.source},description:{story:"Items can carry an icon, a description, a shortcut and a submenu arrow. Figma `ListItem` properties.",...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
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
}`,...D.parameters?.docs?.source},description:{story:"`showCheckbox` makes an item a checkbox item: it shows the Enchanted Checkbox, follows `checked` and\nreports toggles through `onCheckedChange`. The menu stays open while items are toggled.",...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: args => {
    const [open, setOpen] = useState(false);
    return <Menu {...args} defaultOpen={undefined} open={open} onOpenChange={setOpen} />;
  }
}`,...O.parameters?.docs?.source},description:{story:"Controlled use: the parent owns `open` and updates it from `onOpenChange`.",...O.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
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
  render: () => <MenuSurfaces />
}`,...A.parameters?.docs?.source},description:{story:`Every size, with and without the footer action, in the light theme, for visual regression review. Not documentation.`,...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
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
  render: () => <MenuSurfaces />
}`,...j.parameters?.docs?.source},description:{story:`Every size, with and without the footer action, in the dark theme, for visual regression review. Not documentation.`,...j.parameters?.docs?.description}}}})))()}N();export{j as AllVariantsDark,A as AllVariantsLight,O as Controlled,C as Default,E as RichItems,w as Small,D as WithCheckboxItems,T as WithFooterAction,M as __namedExportsOrder,S as default};