import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{a as t,i as n,r}from"./iframe-BYVa2_rL.js";import{n as i,t as a}from"./settings-tzLteX8o.js";import{a as o,i as s,n as c,o as l,r as u,s as d,t as f}from"./TabsDynamic-BB3Lm4cQ.js";var p,m,h,g,_,v,y,b,x,S,C,w,T,E,D;function O(){return(O=e((()=>{a(),n(),c(),o(),d(),p=t(),m=e=>Object.entries(e).filter(([e])=>e!==`displayName`&&e!==`__docgenInfo`).map(([,e])=>e),h={parameters:{chromatic:{disableSnapshot:!0}},title:`Components/Navigation/TabDynamic`,component:u,tags:[`autodocs`],args:{value:`tab`,children:`Tab`},argTypes:{width:{control:`select`,options:m(s)},surface:{control:`select`,options:m(l)},startIcon:{control:!1}},render:e=>(0,p.jsx)(f,{defaultValue:e.value,showAddButton:!1,children:(0,p.jsx)(u,{...e})})},g={},_={render:e=>(0,p.jsx)(`div`,{style:{display:`grid`,gap:`var(--padding-lg)`,justifyItems:`start`},children:m(s).map(t=>(0,p.jsx)(f,{defaultValue:`tab`,showAddButton:!1,children:(0,p.jsx)(u,{...e,width:t,children:t})},t))})},v={render:e=>(0,p.jsx)(`div`,{style:{display:`grid`,gap:`var(--padding-lg)`,justifyItems:`start`},children:m(l).map(t=>(0,p.jsx)(`div`,{style:{padding:`var(--padding-sm)`,background:t===l.Canvas?`var(--color-background-canvas)`:`var(--color-background-primary)`},children:(0,p.jsx)(f,{defaultValue:`tab`,showAddButton:!1,children:(0,p.jsx)(u,{...e,surface:t,children:t})})},t))})},y={args:{startIcon:(0,p.jsx)(i,{})}},b={args:{showClose:!1}},x={render:e=>(0,p.jsxs)(f,{defaultValue:`b`,showAddButton:!1,children:[(0,p.jsx)(u,{...e,value:`a`,showDivider:!0,children:`First`}),(0,p.jsx)(u,{...e,value:`b`,showDivider:!0,children:`Second`}),(0,p.jsx)(u,{...e,value:`c`,showDivider:!0,children:`Third`})]})},S={args:{children:`A document with a very long name that does not fit`}},C={args:{disabled:!0}},w=e=>(0,p.jsx)(`div`,{style:{display:`grid`,gap:`var(--padding-sm)`,justifyItems:`start`,fontFamily:`var(--font-family)`},children:m(l).flatMap(t=>m(s).flatMap(n=>[!0,!1].flatMap(r=>[!1,!0].flatMap(a=>[!1,!0].map(o=>(0,p.jsx)(`div`,{style:{padding:`var(--padding-sm)`,background:t===l.Canvas?`var(--color-background-canvas)`:`var(--color-background-primary)`},children:(0,p.jsx)(f,{defaultValue:`selected`,showAddButton:!1,children:[`selected`,`unselected`].map(s=>(0,p.jsx)(u,{...e,value:s,surface:t,width:n,showClose:r,startIcon:a?(0,p.jsx)(i,{}):void 0,disabled:o,showDivider:!0,children:s},s))})},`${t}-${n}-${String(r)}-${String(a)}-${String(o)}`))))))}),T={parameters:{chromatic:{disableSnapshot:!1}},name:`AllVariants-Light`,tags:[`visual`],globals:{theme:r.Light},render:w},E={parameters:{chromatic:{disableSnapshot:!1}},name:`AllVariants-Dark`,tags:[`visual`],globals:{theme:r.Dark},render:w},D=[`Default`,`Widths`,`Surfaces`,`WithStartIcon`,`WithoutClose`,`WithDivider`,`LongLabel`,`Disabled`,`AllVariantsLight`,`AllVariantsDark`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{}`,...g.parameters?.docs?.source},description:{story:`A selected, closable tab. Hover it to see the close button. Start here: every other story changes one thing.`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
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
}`,..._.parameters?.docs?.source},description:{story:"`contentBased` fits the label, from 80px to 200px, and fades a longer label out. `consistentWidth`\nis a fixed 160px, so every tab in a strip lines up.",..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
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
}`,...v.parameters?.docs?.source},description:{story:"Set `surface` to the background the tab sits on. On `canvas` the selected tab is white; on\n`primary` it is tinted and its close button is brand. Use the same surface for every tab in a strip.",...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    startIcon: <SettingsIcon />
  }
}`,...y.parameters?.docs?.source},description:{story:"Use `startIcon` to mark the kind of document a tab holds. Icons are 20px.",...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    showClose: false
  }
}`,...b.parameters?.docs?.source},description:{story:"Set `showClose={false}` for a tab that cannot be closed, such as a pinned view.",...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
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
}`,...x.parameters?.docs?.source},description:{story:"`showDivider` draws a line at the end of the tab. It hides itself next to the selected or hovered tab.",...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    children: 'A document with a very long name that does not fit'
  }
}`,...S.parameters?.docs?.source},description:{story:`A label longer than 200px fades out at the end instead of changing the tab's width.`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true
  }
}`,...C.parameters?.docs?.source},description:{story:`A disabled tab cannot be selected or closed.`,...C.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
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
  render: renderAllVariants
}`,...T.parameters?.docs?.source},description:{story:`Review every TabDynamic variant (surface, width, close, icon, selected, disabled) against the light theme during visual regression checks.`,...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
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
  render: renderAllVariants
}`,...E.parameters?.docs?.source},description:{story:`Review every TabDynamic variant (surface, width, close, icon, selected, disabled) against the dark theme during visual regression checks.`,...E.parameters?.docs?.description}}}})))()}O();export{E as AllVariantsDark,T as AllVariantsLight,g as Default,C as Disabled,S as LongLabel,v as Surfaces,_ as Widths,x as WithDivider,y as WithStartIcon,b as WithoutClose,D as __namedExportsOrder,h as default};