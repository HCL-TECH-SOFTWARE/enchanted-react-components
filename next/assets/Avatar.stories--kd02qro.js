import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./react-DlPsW1c0.js";import{c as n,l as r,o as i}from"./iframe-DL16QmS5.js";import{n as a,t as o}from"./withBothDirections-CcFACDvk.js";import{a as s,i as c,n as l,o as u,r as d,t as f}from"./Avatar-CALTclyo.js";import{i as p,n as m,r as h}from"./PresenceBadge-DHLtEqeN.js";import{n as g,t as _}from"./document-CJac5ta9.js";var v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L;function R(){return(R=e((()=>{v=t(),g(),u(),p(),n(),a(),y=r(),b=e=>Object.entries(e).filter(([e])=>e!==`displayName`&&e!==`__docgenInfo`).map(([,e])=>e),x={parameters:{chromatic:{disableSnapshot:!0}},title:`Components/Data display/Avatar`,component:f,tags:[`autodocs`],argTypes:{badgeStatus:{control:`select`,options:b(h)},badgeBackground:{control:`select`,options:b(m)},variant:{control:`select`,options:b(s)},size:{control:`select`,options:b(c)},color:{control:`select`,options:b(l)},emphasis:{control:`select`,options:b(d)},icon:{control:!1}}},S={},C={display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`calc(var(--padding-sm) * 2)`},w=`data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22120%22%20height%3D%22120%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%236fa7fe%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23c094fe%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22120%22%20height%3D%22120%22%20fill%3D%22url(%23g)%22%2F%3E%3C%2Fsvg%3E`,T={render:e=>(0,y.jsx)(`div`,{style:C,children:b(s).map(t=>(0,y.jsx)(f,{...e,variant:t},t))})},E={render:e=>(0,y.jsx)(`div`,{style:C,children:b(c).map(t=>(0,y.jsx)(f,{...e,size:t},t))})},D={render:e=>(0,y.jsx)(`div`,{style:C,children:b(l).map(t=>(0,y.jsx)(f,{...e,color:t,children:`AB`},t))})},O={render:e=>(0,y.jsx)(`div`,{style:C,children:b(d).map(t=>(0,y.jsx)(f,{...e,emphasis:t,color:l.Blue,children:`AB`},t))})},k={args:{children:`AB`}},A={args:{icon:(0,y.jsx)(_,{}),variant:s.Rounded,color:l.Blue}},j={args:{src:w,alt:`Sample`,size:c.Size56}},M={args:{border:!1}},N={args:{showBadge:!0,children:`AB`}},P=e=>{let t=b(c).filter(e=>e!==c.Thumbnail);return(0,y.jsx)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`calc(var(--padding-sm) * 4)`},children:b(s).flatMap(n=>b(d).map(r=>(0,y.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`max-content repeat(${t.length}, max-content)`,alignItems:`center`,justifyItems:`start`,gap:`calc(var(--padding-sm) * 2) calc(var(--padding-sm) * 3)`},children:[(0,y.jsx)(`strong`,{children:`${n} / ${r}`}),t.map(e=>(0,y.jsx)(`span`,{children:e},e)),b(l).map(i=>(0,y.jsxs)(v.Fragment,{children:[(0,y.jsx)(`span`,{children:i}),t.map(t=>(0,y.jsx)(f,{...e,variant:n,emphasis:r,color:i,size:t,showBadge:n===s.Circular},t))]},i))]},`${n}-${r}`)))})},F={parameters:{...o.parameters,chromatic:{disableSnapshot:!1}},name:`AllVariants-Light`,tags:[`visual`],decorators:o.decorators,globals:{theme:i.Light},render:e=>P(e)},I={parameters:{...o.parameters,chromatic:{disableSnapshot:!1}},name:`AllVariants-Dark`,tags:[`visual`],decorators:o.decorators,globals:{theme:i.Dark},render:e=>P(e)},L=[`Default`,`Variants`,`Sizes`,`Colors`,`Emphasis`,`WithLetters`,`WithIcon`,`WithImage`,`WithoutBorder`,`WithBadge`,`AllVariantsLight`,`AllVariantsDark`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{}`,...S.parameters?.docs?.source},description:{story:`A circular, subtle avatar with the default user icon. Start here: it stands for a person with no image.`,...S.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: args => <div style={row}>
      {getEnumValues(AvatarVariant).map(variant => <Avatar key={variant} {...args} variant={variant} />)}
    </div>
}`,...T.parameters?.docs?.source},description:{story:"`circular` for people, `rounded` for assets such as files and content types.",...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: args => <div style={row}>
      {getEnumValues(AvatarSize).map(size => <Avatar key={size} {...args} size={size} />)}
    </div>
}`,...E.parameters?.docs?.source},description:{story:"Absolute pixel sizes from 16px to 72px, plus `thumbnail`, the 240 × 188px placeholder for asset previews.",...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: args => <div style={row}>
      {getEnumValues(AvatarColor).map(color => <Avatar key={color} {...args} color={color}>
          AB
        </Avatar>)}
    </div>
}`,...D.parameters?.docs?.source},description:{story:"Eleven colors. Use `default` (grey) unless the color carries meaning, such as a content type.",...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: args => <div style={row}>
      {getEnumValues(AvatarEmphasis).map(emphasis => <Avatar key={emphasis} {...args} emphasis={emphasis} color={AvatarColor.Blue}>
          AB
        </Avatar>)}
    </div>
}`,...O.parameters?.docs?.source},description:{story:"`subtle` is a light background with a dark icon or letters, `bold` a solid one with white.",...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    children: 'AB'
  }
}`,...k.parameters?.docs?.source},description:{story:`Use letters, usually initials, when a person has no photo. Keep to one or two letters.`,...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: {
    icon: <DocumentIcon />,
    variant: AvatarVariant.Rounded,
    color: AvatarColor.Blue
  }
}`,...A.parameters?.docs?.source},description:{story:"Use `icon` to show what an asset is, such as a document. Pair a `rounded` avatar with the color of its content type.",...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    src: SAMPLE_IMAGE,
    alt: 'Sample',
    size: AvatarSize.Size56
  }
}`,...j.parameters?.docs?.source},description:{story:"Use `src` for a photo or preview. The letters or the icon show while it loads and if it fails.",...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  args: {
    border: false
  }
}`,...M.parameters?.docs?.source},description:{story:"Turn `border` off for an avatar on a surface that already separates it. A `bold` avatar has no border either way.",...M.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  args: {
    showBadge: true,
    children: 'AB'
  }
}`,...N.parameters?.docs?.source},description:{story:"Use `showBadge` to add a presence badge to a circular avatar from 24px to 72px, `badgeStatus` to pick its status and `badgeBackground` to match its ring to the surface.",...N.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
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
  render: args => matrix(args)
}`,...F.parameters?.docs?.source},description:{story:`Every variant, emphasis, color and size (the thumbnail excepted) with a badge on circular avatars,
in the light theme, for visual regression review. Not documentation: learn from the axis stories above.
Shown in both text directions: left-to-right, then right-to-left.`,...F.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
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
  render: args => matrix(args)
}`,...I.parameters?.docs?.source},description:{story:`Every variant, emphasis, color and size (the thumbnail excepted) with a badge on circular avatars,
in the dark theme, for visual regression review. Not documentation: learn from the axis stories above.
Shown in both text directions: left-to-right, then right-to-left.`,...I.parameters?.docs?.description}}}})))()}R();export{I as AllVariantsDark,F as AllVariantsLight,D as Colors,S as Default,O as Emphasis,E as Sizes,T as Variants,N as WithBadge,A as WithIcon,j as WithImage,k as WithLetters,M as WithoutBorder,L as __namedExportsOrder,x as default};