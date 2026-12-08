import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./react-DlPsW1c0.js";import{i as n,n as r,r as i}from"./iframe-CifS0uDu.js";import{n as a,t as o}from"./warning-Grp5VWgk.js";import{n as s,t as c}from"./cn-CRapKfbA.js";var l,u,d,f;function p(){return(p=e((()=>{s(),l=n(),u={Warning:`warning`,Success:`success`,Error:`error`,Info:`info`,Neutral:`neutral`,Discovery:`discovery`},d={Subtle:`subtle`,Bold:`bold`},f=({type:e=u.Warning,emphasis:t=d.Subtle,icon:n,count:r,children:i,className:a,...o})=>(0,l.jsxs)(`span`,{...o,part:`root`,className:c(`tagRoot`,a),"data-type":e,"data-emphasis":t,children:[n&&(0,l.jsx)(`span`,{className:`tagIcon`,"aria-hidden":`true`,children:n}),i&&(0,l.jsx)(`span`,{className:`tagLabel`,children:i}),r&&(0,l.jsx)(`span`,{className:`tagCount`,children:r})]});try{u.displayName=`TagType`,u.__docgenInfo={description:"Meaning of a {@link Tag}. Maps to the Figma `type` property.",displayName:`TagType`,filePath:`/home/runner/work/enchanted-react-components/enchanted-react-components/src/components/Tag/Tag.tsx`,methods:[],props:{},tags:{}}}catch{}try{d.displayName=`TagEmphasis`,d.__docgenInfo={description:"Visual weight of a {@link Tag}. Maps to the Figma `emphasis` property.",displayName:`TagEmphasis`,filePath:`/home/runner/work/enchanted-react-components/enchanted-react-components/src/components/Tag/Tag.tsx`,methods:[],props:{},tags:{}}}catch{}try{f.displayName=`Tag`,f.__docgenInfo={description:"A compact, inline label that categorizes or annotates content with short text, such as a status\nnext to a name. It is not interactive; for dismissible or actionable elements, use a chip.\n\nColor alone must not carry the meaning: the text, or the icon together with the text, has to say\nit. There is no Base UI primitive for a tag, so it renders a `span` and passes all other props to\nit. Restyle it with design tokens, the `style` prop, or `::part(root)` on the `ThemeProvider`\nhost.",displayName:`Tag`,filePath:`/home/runner/work/enchanted-react-components/enchanted-react-components/src/components/Tag/Tag.tsx`,methods:[],props:{type:{defaultValue:{value:`warning`},declarations:[{fileName:`enchanted-react-components/src/components/Tag/Tag.tsx`,name:`TagProps`}],description:"What the tag means: `warning`, `success`, `error`, `info`, `neutral` or `discovery`. It sets the\ncolor, so also say it in the text or the icon.",name:`type`,parent:{fileName:`enchanted-react-components/src/components/Tag/Tag.tsx`,name:`TagProps`},required:!1,tags:{default:`TagType.Warning`},type:{name:`enum`,raw:`TagTypeType`,value:[{value:`"neutral"`},{value:`"error"`},{value:`"warning"`},{value:`"success"`},{value:`"info"`},{value:`"discovery"`}]}},emphasis:{defaultValue:{value:`subtle`},declarations:[{fileName:`enchanted-react-components/src/components/Tag/Tag.tsx`,name:`TagProps`}],description:"How strongly the tag stands out: `subtle` (light fill with a border) or `bold` (solid fill).",name:`emphasis`,parent:{fileName:`enchanted-react-components/src/components/Tag/Tag.tsx`,name:`TagProps`},required:!1,tags:{default:`TagEmphasis.Subtle`},type:{name:`enum`,raw:`TagEmphasisType`,value:[{value:`"subtle"`},{value:`"bold"`}]}},icon:{defaultValue:null,declarations:[{fileName:`enchanted-react-components/src/components/Tag/Tag.tsx`,name:`TagProps`}],description:"Icon shown before the text. Omit it to show none. Figma `icon` and `showIcon`: the icon is\nvisible when this prop is set. The icon is decorative, so it is hidden from assistive technology.",name:`icon`,parent:{fileName:`enchanted-react-components/src/components/Tag/Tag.tsx`,name:`TagProps`},required:!1,tags:{},type:{name:`ReactNode`}},count:{defaultValue:null,declarations:[{fileName:`enchanted-react-components/src/components/Tag/Tag.tsx`,name:`TagProps`}],description:"Count shown after the text, such as the number of items. Omit it to show none. Figma `count`\nand `showCount`: the count is visible when this prop is set.",name:`count`,parent:{fileName:`enchanted-react-components/src/components/Tag/Tag.tsx`,name:`TagProps`},required:!1,tags:{},type:{name:`string`}},children:{defaultValue:null,declarations:[{fileName:`enchanted-react-components/src/components/Tag/Tag.tsx`,name:`TagProps`}],description:"Text of the tag. Keep it short. Figma `text`.",name:`children`,parent:{fileName:`enchanted-react-components/src/components/Tag/Tag.tsx`,name:`TagProps`},required:!1,tags:{},type:{name:`ReactNode`}}},tags:{example:'```tsx\n<Tag type={TagType.Success} icon={<CheckmarkIcon />}>Published</Tag>\n```\n```tsx\n<Tag type={TagType.Info} emphasis={TagEmphasis.Bold} count="2">Drafts</Tag>\n```'}}}catch{}})))()}var m,h,g,_,v,y,b,x,S,C,w,T,E;function D(){return(D=e((()=>{m=t(),o(),p(),i(),h=n(),g=e=>Object.entries(e).filter(([e])=>e!==`displayName`&&e!==`__docgenInfo`).map(([,e])=>e),_={title:`Components/Data Display/Tag`,component:f,tags:[`autodocs`],args:{children:`Tag`,icon:(0,h.jsx)(a,{})},argTypes:{type:{control:`select`,options:g(u)},emphasis:{control:`select`,options:g(d)},icon:{control:!1}}},v={},y={render:e=>(0,h.jsx)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`calc(var(--padding-sm) * 2)`},children:g(u).map(t=>(0,h.jsx)(f,{...e,type:t,children:t},t))})},b={render:e=>(0,h.jsx)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`calc(var(--padding-sm) * 2)`},children:g(d).map(t=>(0,h.jsx)(f,{...e,emphasis:t,children:t},t))})},x={args:{icon:(0,h.jsx)(a,{})}},S={args:{icon:void 0,count:`2`}},C={args:{icon:void 0}},w={name:`AllVariants-Light`,tags:[`visual`],globals:{theme:r.Light},render:e=>{let t=g(d);return(0,h.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`max-content repeat(${t.length}, max-content)`,alignItems:`center`,justifyItems:`start`,gap:`calc(var(--padding-sm) * 2) calc(var(--padding-sm) * 3)`},children:[(0,h.jsx)(`span`,{}),t.map(e=>(0,h.jsx)(`strong`,{children:e},e)),g(u).map(n=>(0,h.jsxs)(m.Fragment,{children:[(0,h.jsx)(`span`,{children:n}),t.map(t=>(0,h.jsx)(f,{...e,type:n,emphasis:t,children:`Tag`},t))]},n))]})}},T={name:`AllVariants-Dark`,tags:[`visual`],globals:{theme:r.Dark},render:e=>{let t=g(d);return(0,h.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`max-content repeat(${t.length}, max-content)`,alignItems:`center`,justifyItems:`start`,gap:`calc(var(--padding-sm) * 2) calc(var(--padding-sm) * 3)`},children:[(0,h.jsx)(`span`,{}),t.map(e=>(0,h.jsx)(`strong`,{children:e},e)),g(u).map(n=>(0,h.jsxs)(m.Fragment,{children:[(0,h.jsx)(`span`,{children:n}),t.map(t=>(0,h.jsx)(f,{...e,type:n,emphasis:t,children:`Tag`},t))]},n))]})}},E=[`Default`,`Types`,`Emphasis`,`WithIcon`,`WithCount`,`TextOnly`,`AllVariantsLight`,`AllVariantsDark`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{}`,...v.parameters?.docs?.source},description:{story:`A subtle warning tag with an icon and a short text. Start here: it is the default tag.`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: args => <div style={{
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 'calc(var(--padding-sm) * 2)'
  }}>
      {getEnumValues(TagType).map(type => <Tag key={type} {...args} type={type}>
          {type}
        </Tag>)}
    </div>
}`,...y.parameters?.docs?.source},description:{story:"`warning` for things that need attention, `success` for completed states, `error` for failures, `info` for neutral information, `neutral` for plain categories, and `discovery` for something new. The color is not enough: say the meaning in the text too.",...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: args => <div style={{
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 'calc(var(--padding-sm) * 2)'
  }}>
      {getEnumValues(TagEmphasis).map(emphasis => <Tag key={emphasis} {...args} emphasis={emphasis}>
          {emphasis}
        </Tag>)}
    </div>
}`,...b.parameters?.docs?.source},description:{story:"`subtle` (light fill with a border) suits most tags; `bold` (solid fill) draws attention.",...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    icon: <WarningIcon />
  }
}`,...x.parameters?.docs?.source},description:{story:"Use `icon` to back up the meaning with a symbol before the text. Omit it for a text-only tag.",...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    icon: undefined,
    count: '2'
  }
}`,...S.parameters?.docs?.source},description:{story:"Use `count` to show a number after the text, such as the number of items behind the tag.",...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    icon: undefined
  }
}`,...C.parameters?.docs?.source},description:{story:`A tag with only text, the simplest form.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  name: 'AllVariants-Light',
  tags: ['visual'],
  globals: {
    theme: ThemeMode.Light
  },
  render: args => {
    const emphases = getEnumValues(TagEmphasis);
    return <div style={{
      display: 'grid',
      gridTemplateColumns: \`max-content repeat(\${emphases.length}, max-content)\`,
      alignItems: 'center',
      justifyItems: 'start',
      gap: 'calc(var(--padding-sm) * 2) calc(var(--padding-sm) * 3)'
    }}>
        <span />
        {emphases.map(emphasis => <strong key={emphasis}>{emphasis}</strong>)}
        {getEnumValues(TagType).map(type => <Fragment key={type}>
            <span>{type}</span>
            {emphases.map(emphasis => <Tag key={emphasis} {...args} type={type} emphasis={emphasis}>
                Tag
              </Tag>)}
          </Fragment>)}
      </div>;
  }
}`,...w.parameters?.docs?.source},description:{story:`Every type and emphasis combination, in the light theme, for visual regression review. Not documentation: learn
from the axis stories above. Types are rows and emphasis levels are columns.`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  name: 'AllVariants-Dark',
  tags: ['visual'],
  globals: {
    theme: ThemeMode.Dark
  },
  render: args => {
    const emphases = getEnumValues(TagEmphasis);
    return <div style={{
      display: 'grid',
      gridTemplateColumns: \`max-content repeat(\${emphases.length}, max-content)\`,
      alignItems: 'center',
      justifyItems: 'start',
      gap: 'calc(var(--padding-sm) * 2) calc(var(--padding-sm) * 3)'
    }}>
        <span />
        {emphases.map(emphasis => <strong key={emphasis}>{emphasis}</strong>)}
        {getEnumValues(TagType).map(type => <Fragment key={type}>
            <span>{type}</span>
            {emphases.map(emphasis => <Tag key={emphasis} {...args} type={type} emphasis={emphasis}>
                Tag
              </Tag>)}
          </Fragment>)}
      </div>;
  }
}`,...T.parameters?.docs?.source},description:{story:`Every type and emphasis combination, in the dark theme, for visual regression review. Not documentation: learn
from the axis stories above. Types are rows and emphasis levels are columns.`,...T.parameters?.docs?.description}}}})))()}D();export{T as AllVariantsDark,w as AllVariantsLight,v as Default,b as Emphasis,C as TextOnly,y as Types,S as WithCount,x as WithIcon,E as __namedExportsOrder,_ as default};