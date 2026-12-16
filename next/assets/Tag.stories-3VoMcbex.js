import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./react-DlPsW1c0.js";import{a as n,i as r,r as i}from"./iframe-CcCLA2gH.js";import{n as a,t as o}from"./warning-BpW2n-WV.js";import{i as s,n as c,r as l,t as u}from"./Tag-BGHY4Y_y.js";var d,f,p,m,h,g,_,v,y,b,x,S,C;function w(){return(w=e((()=>{d=t(),o(),s(),r(),f=n(),p=e=>Object.entries(e).filter(([e])=>e!==`displayName`&&e!==`__docgenInfo`).map(([,e])=>e),m={parameters:{chromatic:{disableSnapshot:!0}},title:`Components/Data Display/Tag`,component:u,tags:[`autodocs`],args:{children:`Tag`,icon:(0,f.jsx)(a,{})},argTypes:{type:{control:`select`,options:p(l)},emphasis:{control:`select`,options:p(c)},icon:{control:!1}}},h={},g={render:e=>(0,f.jsx)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`calc(var(--padding-sm) * 2)`},children:p(l).map(t=>(0,f.jsx)(u,{...e,type:t,children:t},t))})},_={render:e=>(0,f.jsx)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`calc(var(--padding-sm) * 2)`},children:p(c).map(t=>(0,f.jsx)(u,{...e,emphasis:t,children:t},t))})},v={args:{icon:(0,f.jsx)(a,{})}},y={args:{icon:void 0,count:`2`}},b={args:{icon:void 0}},x={parameters:{chromatic:{disableSnapshot:!1}},name:`AllVariants-Light`,tags:[`visual`],globals:{theme:i.Light},render:e=>{let t=p(c);return(0,f.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`max-content repeat(${t.length}, max-content)`,alignItems:`center`,justifyItems:`start`,gap:`calc(var(--padding-sm) * 2) calc(var(--padding-sm) * 3)`},children:[(0,f.jsx)(`span`,{}),t.map(e=>(0,f.jsx)(`strong`,{children:e},e)),p(l).map(n=>(0,f.jsxs)(d.Fragment,{children:[(0,f.jsx)(`span`,{children:n}),t.map(t=>(0,f.jsx)(u,{...e,type:n,emphasis:t,children:`Tag`},t))]},n))]})}},S={parameters:{chromatic:{disableSnapshot:!1}},name:`AllVariants-Dark`,tags:[`visual`],globals:{theme:i.Dark},render:e=>{let t=p(c);return(0,f.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`max-content repeat(${t.length}, max-content)`,alignItems:`center`,justifyItems:`start`,gap:`calc(var(--padding-sm) * 2) calc(var(--padding-sm) * 3)`},children:[(0,f.jsx)(`span`,{}),t.map(e=>(0,f.jsx)(`strong`,{children:e},e)),p(l).map(n=>(0,f.jsxs)(d.Fragment,{children:[(0,f.jsx)(`span`,{children:n}),t.map(t=>(0,f.jsx)(u,{...e,type:n,emphasis:t,children:`Tag`},t))]},n))]})}},C=[`Default`,`Types`,`Emphasis`,`WithIcon`,`WithCount`,`TextOnly`,`AllVariantsLight`,`AllVariantsDark`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{}`,...h.parameters?.docs?.source},description:{story:`A subtle warning tag with an icon and a short text. Start here: it is the default tag.`,...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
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
}`,...g.parameters?.docs?.source},description:{story:"`warning` for things that need attention, `success` for completed states, `error` for failures, `info` for neutral information, `neutral` for plain categories, and `discovery` for something new. The color is not enough: say the meaning in the text too.",...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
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
}`,..._.parameters?.docs?.source},description:{story:"`subtle` (light fill with a border) suits most tags; `bold` (solid fill) draws attention.",..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    icon: <WarningIcon />
  }
}`,...v.parameters?.docs?.source},description:{story:"Use `icon` to back up the meaning with a symbol before the text. Omit it for a text-only tag.",...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    icon: undefined,
    count: '2'
  }
}`,...y.parameters?.docs?.source},description:{story:"Use `count` to show a number after the text, such as the number of items behind the tag.",...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    icon: undefined
  }
}`,...b.parameters?.docs?.source},description:{story:`A tag with only text, the simplest form.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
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
}`,...x.parameters?.docs?.source},description:{story:`Every type and emphasis combination, in the light theme, for visual regression review. Not documentation: learn
from the axis stories above. Types are rows and emphasis levels are columns.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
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
}`,...S.parameters?.docs?.source},description:{story:`Every type and emphasis combination, in the dark theme, for visual regression review. Not documentation: learn
from the axis stories above. Types are rows and emphasis levels are columns.`,...S.parameters?.docs?.description}}}})))()}w();export{S as AllVariantsDark,x as AllVariantsLight,h as Default,_ as Emphasis,b as TextOnly,g as Types,y as WithCount,v as WithIcon,C as __namedExportsOrder,m as default};