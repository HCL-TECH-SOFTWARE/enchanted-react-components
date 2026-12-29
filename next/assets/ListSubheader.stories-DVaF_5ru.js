import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{c as t,l as n,o as r}from"./iframe-BqfjpJ2i.js";import{n as i,t as a}from"./cn-CRapKfbA.js";import{n as o,t as s}from"./withBothDirections-jmakN43U.js";import{n as c,t as l}from"./useRender-D0tx5581.js";var u,d;function f(){return(f=e((()=>{l(),i(),u={Medium:`medium`,Small:`small`},d=({size:e=u.Medium,render:t,className:n,children:r,ref:i,...o})=>c({render:t,ref:i,defaultTagName:`div`,props:{...o,className:a(`listSubheaderRoot`,n),part:`root`,"data-size":e,children:r}});try{u.displayName=`ListSubheaderSize`,u.__docgenInfo={description:"Size of a {@link ListSubheader}. Maps to the Figma `size` property.",displayName:`ListSubheaderSize`,filePath:`/home/runner/work/enchanted-react-components/enchanted-react-components/src/components/ListSubheader/ListSubheader.tsx`,methods:[],props:{},tags:{}}}catch{}try{d.displayName=`ListSubheader`,d.__docgenInfo={description:"Label for a group of related items inside a list or menu. It is a text label only: it has no\nhover, focus or press state and is not interactive.\n\nOn its own it renders a `div`. Inside a Base UI group, render it as the group label through\n`render` so the group is named for assistive technology (`Menu.GroupLabel`, `Select.GroupLabel`\nor `Combobox.GroupLabel`). Styles live in the `ThemeProvider` boundary; override with tokens or\n`::part(root)`.",displayName:`ListSubheader`,filePath:`/home/runner/work/enchanted-react-components/enchanted-react-components/src/components/ListSubheader/ListSubheader.tsx`,methods:[],props:{size:{defaultValue:{value:`medium`},declarations:[{fileName:`enchanted-react-components/src/components/ListSubheader/ListSubheader.tsx`,name:`ListSubheaderProps`}],description:"Padding of the subheader. Use the same size as the list or menu it sits in. Figma `size`.",name:`size`,parent:{fileName:`enchanted-react-components/src/components/ListSubheader/ListSubheader.tsx`,name:`ListSubheaderProps`},required:!1,tags:{default:`ListSubheaderSize.Medium`},type:{name:`enum`,raw:`ListSubheaderSizeType`,value:[{value:`"small"`},{value:`"medium"`}]}},render:{defaultValue:null,declarations:[{fileName:`enchanted-react-components/node_modules/@base-ui/react/use-render/useRender.d.mts`,name:`TypeLiteral`}],description:`Allows you to replace the component's HTML element
with a different tag, or compose it with another component.

Accepts a \`ReactElement\` or a function that returns the element to render.`,name:`render`,required:!1,tags:{},type:{name:`ReactElement<unknown, string | JSXElementConstructor<any>> | ComponentRenderFn<HTMLProps, {}>`}}},tags:{example:"```tsx\n<Menu.Group>\n  <ListSubheader render={<Menu.GroupLabel />}>Recent</ListSubheader>\n  <MenuItem>Report.pdf</MenuItem>\n</Menu.Group>\n```"}}}catch{}})))()}var p,m,h,g,_,v,y,b,x,S;function C(){return(C=e((()=>{t(),o(),f(),p=n(),m=240,h=e=>Object.entries(e).filter(([e])=>e!==`displayName`&&e!==`__docgenInfo`).map(([,e])=>e),g={parameters:{chromatic:{disableSnapshot:!0}},title:`Components/Data display/ListSubheader`,component:d,tags:[`autodocs`],args:{children:`Subheader label`},argTypes:{size:{control:`select`,options:h(u)},render:{control:!1}},decorators:[e=>(0,p.jsx)(`div`,{style:{inlineSize:m},children:(0,p.jsx)(e,{})})]},_={},v={render:e=>(0,p.jsx)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`var(--padding-sm)`},children:h(u).map(t=>(0,p.jsx)(d,{...e,size:t,children:t},t))})},y=()=>(0,p.jsx)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`var(--padding-sm)`,inlineSize:m},children:h(u).map(e=>(0,p.jsx)(d,{size:e,children:`Subheader label`},e))}),b={parameters:{...s.parameters,chromatic:{disableSnapshot:!1}},name:`AllVariants-Light`,decorators:s.decorators,tags:[`visual`],globals:{theme:r.Light},render:()=>(0,p.jsx)(y,{})},x={parameters:{...s.parameters,chromatic:{disableSnapshot:!1}},name:`AllVariants-Dark`,decorators:s.decorators,tags:[`visual`],globals:{theme:r.Dark},render:()=>(0,p.jsx)(y,{})},S=[`Default`,`Sizes`,`AllVariantsLight`,`AllVariantsDark`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{}`,..._.parameters?.docs?.source},description:{story:`A medium subheader labelling a group of items in a list or menu.`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: args => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: 'var(--padding-sm)'
  }}>
      {getEnumValues(ListSubheaderSize).map(size => <ListSubheader key={size} {...args} size={size}>
          {size}
        </ListSubheader>)}
    </div>
}`,...v.parameters?.docs?.source},description:{story:"`medium` for a medium list or menu, `small` for a small, dense one. Use the same size as the\nlist it labels so the label lines up with the rows.",...v.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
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
  render: () => <AllVariantsMatrix />
}`,...b.parameters?.docs?.source},description:{story:"Every size in the light theme, for visual regression review. Not documentation: learn from `Sizes`. Shown in both text directions: left-to-right, then right-to-left.",...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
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
  render: () => <AllVariantsMatrix />
}`,...x.parameters?.docs?.source},description:{story:"Every size in the dark theme, for visual regression review. Not documentation: learn from `Sizes`. Shown in both text directions: left-to-right, then right-to-left.",...x.parameters?.docs?.description}}}})))()}C();export{x as AllVariantsDark,b as AllVariantsLight,_ as Default,v as Sizes,S as __namedExportsOrder,g as default};