import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{a as t,i as n,r}from"./iframe-DF1DqmO8.js";import{n as i,t as a}from"./cn-CRapKfbA.js";import{n as o,t as s}from"./useRender-D0tx5581.js";var c,l;function u(){return(u=e((()=>{s(),i(),c={Medium:`medium`,Small:`small`},l=({size:e=c.Medium,render:t,className:n,children:r,ref:i,...s})=>o({render:t,ref:i,defaultTagName:`div`,props:{...s,className:a(`listSubheaderRoot`,n),part:`root`,"data-size":e,children:r}});try{c.displayName=`ListSubheaderSize`,c.__docgenInfo={description:"Size of a {@link ListSubheader}. Maps to the Figma `size` property.",displayName:`ListSubheaderSize`,filePath:`/home/runner/work/enchanted-react-components/enchanted-react-components/src/components/ListSubheader/ListSubheader.tsx`,methods:[],props:{},tags:{}}}catch{}try{l.displayName=`ListSubheader`,l.__docgenInfo={description:"Label for a group of related items inside a list or menu. It is a text label only: it has no\nhover, focus or press state and is not interactive.\n\nOn its own it renders a `div`. Inside a Base UI group, render it as the group label through\n`render` so the group is named for assistive technology (`Menu.GroupLabel`, `Select.GroupLabel`\nor `Combobox.GroupLabel`). Styles live in the `ThemeProvider` boundary; override with tokens or\n`::part(root)`.",displayName:`ListSubheader`,filePath:`/home/runner/work/enchanted-react-components/enchanted-react-components/src/components/ListSubheader/ListSubheader.tsx`,methods:[],props:{size:{defaultValue:{value:`medium`},declarations:[{fileName:`enchanted-react-components/src/components/ListSubheader/ListSubheader.tsx`,name:`ListSubheaderProps`}],description:"Padding of the subheader. Use the same size as the list or menu it sits in. Figma `size`.",name:`size`,parent:{fileName:`enchanted-react-components/src/components/ListSubheader/ListSubheader.tsx`,name:`ListSubheaderProps`},required:!1,tags:{default:`ListSubheaderSize.Medium`},type:{name:`enum`,raw:`ListSubheaderSizeType`,value:[{value:`"small"`},{value:`"medium"`}]}},render:{defaultValue:null,declarations:[{fileName:`enchanted-react-components/node_modules/@base-ui/react/use-render/useRender.d.mts`,name:`TypeLiteral`}],description:`Allows you to replace the component's HTML element
with a different tag, or compose it with another component.

Accepts a \`ReactElement\` or a function that returns the element to render.`,name:`render`,required:!1,tags:{},type:{name:`ReactElement<unknown, string | JSXElementConstructor<any>> | ComponentRenderFn<HTMLProps, {}>`}}},tags:{example:"```tsx\n<Menu.Group>\n  <ListSubheader render={<Menu.GroupLabel />}>Recent</ListSubheader>\n  <MenuItem>Report.pdf</MenuItem>\n</Menu.Group>\n```"}}}catch{}})))()}var d,f,p,m,h,g,_,v,y,b;function x(){return(x=e((()=>{n(),u(),d=t(),f=240,p=e=>Object.entries(e).filter(([e])=>e!==`displayName`&&e!==`__docgenInfo`).map(([,e])=>e),m={parameters:{chromatic:{disableSnapshot:!0}},title:`Components/Data display/ListSubheader`,component:l,tags:[`autodocs`],args:{children:`Subheader label`},argTypes:{size:{control:`select`,options:p(c)},render:{control:!1}},decorators:[e=>(0,d.jsx)(`div`,{style:{inlineSize:f},children:(0,d.jsx)(e,{})})]},h={},g={render:e=>(0,d.jsx)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`var(--padding-sm)`},children:p(c).map(t=>(0,d.jsx)(l,{...e,size:t,children:t},t))})},_=()=>(0,d.jsx)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`var(--padding-sm)`,inlineSize:f},children:p(c).map(e=>(0,d.jsx)(l,{size:e,children:`Subheader label`},e))}),v={parameters:{chromatic:{disableSnapshot:!1}},name:`AllVariants-Light`,tags:[`visual`],globals:{theme:r.Light},render:()=>(0,d.jsx)(_,{})},y={parameters:{chromatic:{disableSnapshot:!1}},name:`AllVariants-Dark`,tags:[`visual`],globals:{theme:r.Dark},render:()=>(0,d.jsx)(_,{})},b=[`Default`,`Sizes`,`AllVariantsLight`,`AllVariantsDark`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{}`,...h.parameters?.docs?.source},description:{story:`A medium subheader labelling a group of items in a list or menu.`,...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: args => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: 'var(--padding-sm)'
  }}>
      {getEnumValues(ListSubheaderSize).map(size => <ListSubheader key={size} {...args} size={size}>
          {size}
        </ListSubheader>)}
    </div>
}`,...g.parameters?.docs?.source},description:{story:"`medium` for a medium list or menu, `small` for a small, dense one. Use the same size as the\nlist it labels so the label lines up with the rows.",...g.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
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
  render: () => <AllVariantsMatrix />
}`,...v.parameters?.docs?.source},description:{story:"Every size in the light theme, for visual regression review. Not documentation: learn from `Sizes`.",...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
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
  render: () => <AllVariantsMatrix />
}`,...y.parameters?.docs?.source},description:{story:"Every size in the dark theme, for visual regression review. Not documentation: learn from `Sizes`.",...y.parameters?.docs?.description}}}})))()}x();export{y as AllVariantsDark,v as AllVariantsLight,h as Default,g as Sizes,b as __namedExportsOrder,m as default};