import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./react-DlPsW1c0.js";import{a as n,i as r,r as i}from"./iframe-BYVa2_rL.js";import{a,i as o,n as s,o as c,r as l,t as u}from"./Avatar-DtNxPdNO.js";import{i as d,n as f,r as p}from"./PresenceBadge-CoelZ7ww.js";import{n as m,t as h}from"./document-C7wmRW7S.js";var g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F;function I(){return(I=e((()=>{g=t(),m(),c(),d(),r(),_=n(),v=e=>Object.entries(e).filter(([e])=>e!==`displayName`&&e!==`__docgenInfo`).map(([,e])=>e),y={parameters:{chromatic:{disableSnapshot:!0}},title:`Components/Data display/Avatar`,component:u,tags:[`autodocs`],argTypes:{badgeStatus:{control:`select`,options:v(p)},badgeBackground:{control:`select`,options:v(f)},variant:{control:`select`,options:v(a)},size:{control:`select`,options:v(o)},color:{control:`select`,options:v(s)},emphasis:{control:`select`,options:v(l)},icon:{control:!1}}},b={},x={display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`calc(var(--padding-sm) * 2)`},S=`data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22120%22%20height%3D%22120%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%236fa7fe%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23c094fe%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22120%22%20height%3D%22120%22%20fill%3D%22url(%23g)%22%2F%3E%3C%2Fsvg%3E`,C={render:e=>(0,_.jsx)(`div`,{style:x,children:v(a).map(t=>(0,_.jsx)(u,{...e,variant:t},t))})},w={render:e=>(0,_.jsx)(`div`,{style:x,children:v(o).map(t=>(0,_.jsx)(u,{...e,size:t},t))})},T={render:e=>(0,_.jsx)(`div`,{style:x,children:v(s).map(t=>(0,_.jsx)(u,{...e,color:t,children:`AB`},t))})},E={render:e=>(0,_.jsx)(`div`,{style:x,children:v(l).map(t=>(0,_.jsx)(u,{...e,emphasis:t,color:s.Blue,children:`AB`},t))})},D={args:{children:`AB`}},O={args:{icon:(0,_.jsx)(h,{}),variant:a.Rounded,color:s.Blue}},k={args:{src:S,alt:`Sample`,size:o.Size56}},A={args:{border:!1}},j={args:{showBadge:!0,children:`AB`}},M=e=>{let t=v(o).filter(e=>e!==o.Thumbnail);return(0,_.jsx)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`calc(var(--padding-sm) * 4)`},children:v(a).flatMap(n=>v(l).map(r=>(0,_.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`max-content repeat(${t.length}, max-content)`,alignItems:`center`,justifyItems:`start`,gap:`calc(var(--padding-sm) * 2) calc(var(--padding-sm) * 3)`},children:[(0,_.jsx)(`strong`,{children:`${n} / ${r}`}),t.map(e=>(0,_.jsx)(`span`,{children:e},e)),v(s).map(i=>(0,_.jsxs)(g.Fragment,{children:[(0,_.jsx)(`span`,{children:i}),t.map(t=>(0,_.jsx)(u,{...e,variant:n,emphasis:r,color:i,size:t,showBadge:n===a.Circular},t))]},i))]},`${n}-${r}`)))})},N={parameters:{chromatic:{disableSnapshot:!1}},name:`AllVariants-Light`,tags:[`visual`],globals:{theme:i.Light},render:e=>M(e)},P={parameters:{chromatic:{disableSnapshot:!1}},name:`AllVariants-Dark`,tags:[`visual`],globals:{theme:i.Dark},render:e=>M(e)},F=[`Default`,`Variants`,`Sizes`,`Colors`,`Emphasis`,`WithLetters`,`WithIcon`,`WithImage`,`WithoutBorder`,`WithBadge`,`AllVariantsLight`,`AllVariantsDark`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{}`,...b.parameters?.docs?.source},description:{story:`A circular, subtle avatar with the default user icon. Start here: it stands for a person with no image.`,...b.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: args => <div style={row}>
      {getEnumValues(AvatarVariant).map(variant => <Avatar key={variant} {...args} variant={variant} />)}
    </div>
}`,...C.parameters?.docs?.source},description:{story:"`circular` for people, `rounded` for assets such as files and content types.",...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: args => <div style={row}>
      {getEnumValues(AvatarSize).map(size => <Avatar key={size} {...args} size={size} />)}
    </div>
}`,...w.parameters?.docs?.source},description:{story:"Absolute pixel sizes from 16px to 72px, plus `thumbnail`, the 240 × 188px placeholder for asset previews.",...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: args => <div style={row}>
      {getEnumValues(AvatarColor).map(color => <Avatar key={color} {...args} color={color}>
          AB
        </Avatar>)}
    </div>
}`,...T.parameters?.docs?.source},description:{story:"Eleven colors. Use `default` (grey) unless the color carries meaning, such as a content type.",...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: args => <div style={row}>
      {getEnumValues(AvatarEmphasis).map(emphasis => <Avatar key={emphasis} {...args} emphasis={emphasis} color={AvatarColor.Blue}>
          AB
        </Avatar>)}
    </div>
}`,...E.parameters?.docs?.source},description:{story:"`subtle` is a light background with a dark icon or letters, `bold` a solid one with white.",...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    children: 'AB'
  }
}`,...D.parameters?.docs?.source},description:{story:`Use letters, usually initials, when a person has no photo. Keep to one or two letters.`,...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    icon: <DocumentIcon />,
    variant: AvatarVariant.Rounded,
    color: AvatarColor.Blue
  }
}`,...O.parameters?.docs?.source},description:{story:"Use `icon` to show what an asset is, such as a document. Pair a `rounded` avatar with the color of its content type.",...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    src: SAMPLE_IMAGE,
    alt: 'Sample',
    size: AvatarSize.Size56
  }
}`,...k.parameters?.docs?.source},description:{story:"Use `src` for a photo or preview. The letters or the icon show while it loads and if it fails.",...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: {
    border: false
  }
}`,...A.parameters?.docs?.source},description:{story:"Turn `border` off for an avatar on a surface that already separates it. A `bold` avatar has no border either way.",...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    showBadge: true,
    children: 'AB'
  }
}`,...j.parameters?.docs?.source},description:{story:"Use `showBadge` to add a presence badge to a circular avatar from 24px to 72px, `badgeStatus` to pick its status and `badgeBackground` to match its ring to the surface.",...j.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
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
  render: args => matrix(args)
}`,...N.parameters?.docs?.source},description:{story:`Every variant, emphasis, color and size (the thumbnail excepted) with a badge on circular avatars,
in the light theme, for visual regression review. Not documentation: learn from the axis stories above.`,...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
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
  render: args => matrix(args)
}`,...P.parameters?.docs?.source},description:{story:`Every variant, emphasis, color and size (the thumbnail excepted) with a badge on circular avatars,
in the dark theme, for visual regression review. Not documentation: learn from the axis stories above.`,...P.parameters?.docs?.description}}}})))()}I();export{P as AllVariantsDark,N as AllVariantsLight,T as Colors,b as Default,E as Emphasis,w as Sizes,C as Variants,j as WithBadge,O as WithIcon,k as WithImage,D as WithLetters,A as WithoutBorder,F as __namedExportsOrder,y as default};