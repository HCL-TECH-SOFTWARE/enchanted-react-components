import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./react-DlPsW1c0.js";import{c as n,l as r,o as i}from"./iframe-DL16QmS5.js";import{n as a,t as o}from"./warning-CTeYWB0o.js";import{n as s,t as c}from"./withBothDirections-CcFACDvk.js";import{i as l,n as u,r as d,t as f}from"./Tag-RIaZAHqH.js";var p,m,h,g,_,v,y,b,x,S,C,w,T;function E(){return(E=e((()=>{p=t(),o(),l(),n(),s(),m=r(),h=e=>Object.entries(e).filter(([e])=>e!==`displayName`&&e!==`__docgenInfo`).map(([,e])=>e),g={parameters:{chromatic:{disableSnapshot:!0}},title:`Components/Data Display/Tag`,component:f,tags:[`autodocs`],args:{children:`Tag`,icon:(0,m.jsx)(a,{})},argTypes:{type:{control:`select`,options:h(d)},emphasis:{control:`select`,options:h(u)},icon:{control:!1}}},_={},v={render:e=>(0,m.jsx)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`calc(var(--padding-sm) * 2)`},children:h(d).map(t=>(0,m.jsx)(f,{...e,type:t,children:t},t))})},y={render:e=>(0,m.jsx)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`calc(var(--padding-sm) * 2)`},children:h(u).map(t=>(0,m.jsx)(f,{...e,emphasis:t,children:t},t))})},b={args:{icon:(0,m.jsx)(a,{})}},x={args:{icon:void 0,count:`2`}},S={args:{icon:void 0}},C={parameters:{...c.parameters,chromatic:{disableSnapshot:!1}},name:`AllVariants-Light`,tags:[`visual`],decorators:c.decorators,globals:{theme:i.Light},render:e=>{let t=h(u);return(0,m.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`max-content repeat(${t.length}, max-content)`,alignItems:`center`,justifyItems:`start`,gap:`calc(var(--padding-sm) * 2) calc(var(--padding-sm) * 3)`},children:[(0,m.jsx)(`span`,{}),t.map(e=>(0,m.jsx)(`strong`,{children:e},e)),h(d).map(n=>(0,m.jsxs)(p.Fragment,{children:[(0,m.jsx)(`span`,{children:n}),t.map(t=>(0,m.jsx)(f,{...e,type:n,emphasis:t,children:`Tag`},t))]},n))]})}},w={parameters:{...c.parameters,chromatic:{disableSnapshot:!1}},name:`AllVariants-Dark`,tags:[`visual`],decorators:c.decorators,globals:{theme:i.Dark},render:e=>{let t=h(u);return(0,m.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`max-content repeat(${t.length}, max-content)`,alignItems:`center`,justifyItems:`start`,gap:`calc(var(--padding-sm) * 2) calc(var(--padding-sm) * 3)`},children:[(0,m.jsx)(`span`,{}),t.map(e=>(0,m.jsx)(`strong`,{children:e},e)),h(d).map(n=>(0,m.jsxs)(p.Fragment,{children:[(0,m.jsx)(`span`,{children:n}),t.map(t=>(0,m.jsx)(f,{...e,type:n,emphasis:t,children:`Tag`},t))]},n))]})}},T=[`Default`,`Types`,`Emphasis`,`WithIcon`,`WithCount`,`TextOnly`,`AllVariantsLight`,`AllVariantsDark`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{}`,..._.parameters?.docs?.source},description:{story:`A subtle warning tag with an icon and a short text. Start here: it is the default tag.`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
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
}`,...v.parameters?.docs?.source},description:{story:"`warning` for things that need attention, `success` for completed states, `error` for failures, `info` for neutral information, `neutral` for plain categories, and `discovery` for something new. The color is not enough: say the meaning in the text too.",...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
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
}`,...y.parameters?.docs?.source},description:{story:"`subtle` (light fill with a border) suits most tags; `bold` (solid fill) draws attention.",...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    icon: <WarningIcon />
  }
}`,...b.parameters?.docs?.source},description:{story:"Use `icon` to back up the meaning with a symbol before the text. Omit it for a text-only tag.",...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    icon: undefined,
    count: '2'
  }
}`,...x.parameters?.docs?.source},description:{story:"Use `count` to show a number after the text, such as the number of items behind the tag.",...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    icon: undefined
  }
}`,...S.parameters?.docs?.source},description:{story:`A tag with only text, the simplest form.`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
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
}`,...C.parameters?.docs?.source},description:{story:`Every type and emphasis combination, in the light theme, for visual regression review. Not documentation: learn
from the axis stories above. Types are rows and emphasis levels are columns.
Shown in both text directions: left-to-right, then right-to-left.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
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
}`,...w.parameters?.docs?.source},description:{story:`Every type and emphasis combination, in the dark theme, for visual regression review. Not documentation: learn
from the axis stories above. Types are rows and emphasis levels are columns.
Shown in both text directions: left-to-right, then right-to-left.`,...w.parameters?.docs?.description}}}})))()}E();export{w as AllVariantsDark,C as AllVariantsLight,_ as Default,y as Emphasis,S as TextOnly,v as Types,x as WithCount,b as WithIcon,T as __namedExportsOrder,g as default};