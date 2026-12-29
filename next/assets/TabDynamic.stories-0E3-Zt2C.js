import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{c as t,l as n,o as r}from"./iframe-BqfjpJ2i.js";import{n as i,t as a}from"./withBothDirections-jmakN43U.js";import{n as o,t as s}from"./settings-Cp2ROUkC.js";import{a as c,i as l,n as u,o as d,r as f,s as p,t as m}from"./TabsDynamic-CZaJY08v.js";var h,g,_,v,y,b,x,S,C,w,T,E,D,O,k;function A(){return(A=e((()=>{s(),t(),i(),u(),c(),p(),h=n(),g=e=>Object.entries(e).filter(([e])=>e!==`displayName`&&e!==`__docgenInfo`).map(([,e])=>e),_={parameters:{chromatic:{disableSnapshot:!0}},title:`Components/Navigation/TabDynamic`,component:f,tags:[`autodocs`],args:{value:`tab`,children:`Tab`},argTypes:{width:{control:`select`,options:g(l)},surface:{control:`select`,options:g(d)},startIcon:{control:!1}},render:e=>(0,h.jsx)(m,{defaultValue:e.value,showAddButton:!1,children:(0,h.jsx)(f,{...e})})},v={},y={render:e=>(0,h.jsx)(`div`,{style:{display:`grid`,gap:`var(--padding-lg)`,justifyItems:`start`},children:g(l).map(t=>(0,h.jsx)(m,{defaultValue:`tab`,showAddButton:!1,children:(0,h.jsx)(f,{...e,width:t,children:t})},t))})},b={render:e=>(0,h.jsx)(`div`,{style:{display:`grid`,gap:`var(--padding-lg)`,justifyItems:`start`},children:g(d).map(t=>(0,h.jsx)(`div`,{style:{padding:`var(--padding-sm)`,background:t===d.Canvas?`var(--color-background-canvas)`:`var(--color-background-primary)`},children:(0,h.jsx)(m,{defaultValue:`tab`,showAddButton:!1,children:(0,h.jsx)(f,{...e,surface:t,children:t})})},t))})},x={args:{startIcon:(0,h.jsx)(o,{})}},S={args:{showClose:!1}},C={render:e=>(0,h.jsxs)(m,{defaultValue:`b`,showAddButton:!1,children:[(0,h.jsx)(f,{...e,value:`a`,showDivider:!0,children:`First`}),(0,h.jsx)(f,{...e,value:`b`,showDivider:!0,children:`Second`}),(0,h.jsx)(f,{...e,value:`c`,showDivider:!0,children:`Third`})]})},w={args:{children:`A document with a very long name that does not fit`}},T={args:{disabled:!0}},E=e=>(0,h.jsx)(`div`,{style:{display:`grid`,gap:`var(--padding-sm)`,justifyItems:`start`,fontFamily:`var(--font-family)`},children:g(d).flatMap(t=>g(l).flatMap(n=>[!0,!1].flatMap(r=>[!1,!0].flatMap(i=>[!1,!0].map(a=>(0,h.jsx)(`div`,{style:{padding:`var(--padding-sm)`,background:t===d.Canvas?`var(--color-background-canvas)`:`var(--color-background-primary)`},children:(0,h.jsx)(m,{defaultValue:`selected`,showAddButton:!1,children:[`selected`,`unselected`].map(s=>(0,h.jsx)(f,{...e,value:s,surface:t,width:n,showClose:r,startIcon:i?(0,h.jsx)(o,{}):void 0,disabled:a,showDivider:!0,children:s},s))})},`${t}-${n}-${String(r)}-${String(i)}-${String(a)}`))))))}),D={parameters:{...a.parameters,chromatic:{disableSnapshot:!1}},name:`AllVariants-Light`,decorators:a.decorators,tags:[`visual`],globals:{theme:r.Light},render:E},O={parameters:{...a.parameters,chromatic:{disableSnapshot:!1}},name:`AllVariants-Dark`,decorators:a.decorators,tags:[`visual`],globals:{theme:r.Dark},render:E},k=[`Default`,`Widths`,`Surfaces`,`WithStartIcon`,`WithoutClose`,`WithDivider`,`LongLabel`,`Disabled`,`AllVariantsLight`,`AllVariantsDark`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{}`,...v.parameters?.docs?.source},description:{story:`A selected, closable tab. Hover it to see the close button. Start here: every other story changes one thing.`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: args => <div style={{
    display: 'grid',
    gap: 'var(--padding-lg)',
    justifyItems: 'start'
  }}>
      {values(TabDynamicWidth).map(width => <TabsDynamic key={width} defaultValue="tab" showAddButton={false}>
          <TabDynamic {...args} width={width}>
            {width}
          </TabDynamic>
        </TabsDynamic>)}
    </div>
}`,...y.parameters?.docs?.source},description:{story:"`contentBased` fits the label, from 80px to 200px, and fades a longer label out. `consistentWidth`\nis a fixed 160px, so every tab in a strip lines up.",...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: args => <div style={{
    display: 'grid',
    gap: 'var(--padding-lg)',
    justifyItems: 'start'
  }}>
      {values(TabDynamicSurface).map(surface => <div key={surface} style={{
      padding: 'var(--padding-sm)',
      background: surface === TabDynamicSurface.Canvas ? 'var(--color-background-canvas)' : 'var(--color-background-primary)'
    }}>
          <TabsDynamic defaultValue="tab" showAddButton={false}>
            <TabDynamic {...args} surface={surface}>
              {surface}
            </TabDynamic>
          </TabsDynamic>
        </div>)}
    </div>
}`,...b.parameters?.docs?.source},description:{story:"Set `surface` to the background the tab sits on. On `canvas` the selected tab is white; on\n`primary` it is tinted and its close button is brand. Use the same surface for every tab in a strip.",...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    startIcon: <SettingsIcon />
  }
}`,...x.parameters?.docs?.source},description:{story:"Use `startIcon` to mark the kind of document a tab holds. Icons are 20px.",...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    showClose: false
  }
}`,...S.parameters?.docs?.source},description:{story:"Set `showClose={false}` for a tab that cannot be closed, such as a pinned view.",...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: args => <TabsDynamic defaultValue="b" showAddButton={false}>
      <TabDynamic {...args} value="a" showDivider>
        First
      </TabDynamic>
      <TabDynamic {...args} value="b" showDivider>
        Second
      </TabDynamic>
      <TabDynamic {...args} value="c" showDivider>
        Third
      </TabDynamic>
    </TabsDynamic>
}`,...C.parameters?.docs?.source},description:{story:"`showDivider` draws a line at the end of the tab. It hides itself next to the selected or hovered tab.",...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    children: 'A document with a very long name that does not fit'
  }
}`,...w.parameters?.docs?.source},description:{story:`A label longer than 200px fades out at the end instead of changing the tab's width.`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true
  }
}`,...T.parameters?.docs?.source},description:{story:`A disabled tab cannot be selected or closed.`,...T.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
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
  render: renderAllVariants
}`,...D.parameters?.docs?.source},description:{story:`Review every TabDynamic variant (surface, width, close, icon, selected, disabled) against the light theme during visual regression checks. Shown in both text directions: left-to-right, then right-to-left.`,...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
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
  render: renderAllVariants
}`,...O.parameters?.docs?.source},description:{story:`Review every TabDynamic variant (surface, width, close, icon, selected, disabled) against the dark theme during visual regression checks. Shown in both text directions: left-to-right, then right-to-left.`,...O.parameters?.docs?.description}}}})))()}A();export{O as AllVariantsDark,D as AllVariantsLight,v as Default,T as Disabled,w as LongLabel,b as Surfaces,y as Widths,C as WithDivider,x as WithStartIcon,S as WithoutClose,k as __namedExportsOrder,_ as default};