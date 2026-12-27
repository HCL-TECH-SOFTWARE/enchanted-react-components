import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./react-DlPsW1c0.js";import{c as n,l as r,o as i}from"./iframe-DL16QmS5.js";import{n as a,t as o}from"./withBothDirections-CcFACDvk.js";import{n as s,r as c,t as l}from"./DragHandle-nDT5-rtj.js";var u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k;function A(){return(A=e((()=>{u=t(),n(),a(),c(),d=r(),{expect:f,userEvent:p,waitFor:m,within:h}=__STORYBOOK_MODULE_TEST__,g=160,_=e=>Object.entries(e).filter(([e])=>e!==`displayName`&&e!==`__docgenInfo`).map(([,e])=>e),v={parameters:{chromatic:{disableSnapshot:!0}},title:`Components/Inputs/DragHandle`,component:l,tags:[`autodocs`],args:{"aria-label":`Resize panel`,min:200,max:600,defaultValue:320},argTypes:{panelSide:{control:`select`,options:_(s)}}},y={},b={render:e=>(0,d.jsx)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`calc(var(--padding-md) * 4)`},children:_(s).map(t=>(0,d.jsx)(l,{...e,panelSide:t,"aria-label":`Resize panel on the ${t}`},t))})},x={args:{disabled:!0}},S=[`default`,`hover`,`focus`,`active`],C={render:e=>(0,d.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`calc(var(--padding-md) * 2)`},children:[S.map(t=>(0,d.jsx)(l,{...e,"data-state":t,"aria-label":`Resize panel, ${t}`},t)),(0,d.jsx)(l,{...e,disabled:!0,"aria-label":`Resize panel, disabled`})]})},w=e=>{let[t,n]=(0,u.useState)(e.defaultValue??e.min);return(0,d.jsxs)(`div`,{style:{display:`flex`,alignItems:`stretch`,blockSize:g,fontFamily:`var(--font-family)`},children:[(0,d.jsxs)(`aside`,{id:`drag-handle-panel`,style:{inlineSize:t,background:`var(--color-background-secondary)`,color:`var(--color-text-primary)`,padding:`var(--padding-md)`,boxSizing:`border-box`},children:[`Panel, `,t,`px`]}),(0,d.jsx)(`div`,{style:{display:`flex`,alignItems:`center`},children:(0,d.jsx)(l,{...e,"aria-controls":`drag-handle-panel`,value:t,onValueChange:n})})]})},T={render:e=>(0,d.jsx)(w,{...e}),play:async({canvasElement:e})=>{let t=e.firstElementChild;if(!t||(await m(()=>f(t.shadowRoot??t.firstElementChild).not.toBeNull(),{timeout:1e3}).catch(()=>void 0),!t.shadowRoot&&!t.firstElementChild))return;let n=t.shadowRoot??t,r=await h(n).findByRole(`separator`,{name:`Resize panel`});r.focus(),await p.keyboard(`{ArrowRight}`),await f(r).toHaveAttribute(`aria-valuenow`,`336`),await p.keyboard(`{End}`),await f(r).toHaveAttribute(`aria-valuenow`,`600`),await p.keyboard(`{Enter}`),await f(r).toHaveAttribute(`aria-valuenow`,`200`)}},E=()=>(0,d.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`calc(var(--padding-md) * 2)`},children:[(0,d.jsx)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`calc(var(--padding-md) * 2)`},children:S.map(e=>(0,d.jsx)(l,{"aria-label":`Resize ${e}`,min:200,max:600,"data-state":e},e))}),_(s).map(e=>(0,d.jsx)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`calc(var(--padding-md) * 2)`},children:[!1,!0].map(t=>(0,d.jsx)(l,{"aria-label":`Resize ${e} ${t?`disabled`:`enabled`}`,min:200,max:600,defaultValue:320,panelSide:e,disabled:t},String(t)))},e))]}),D={parameters:{...o.parameters,chromatic:{disableSnapshot:!1}},name:`AllVariants-Light`,decorators:o.decorators,tags:[`visual`],globals:{theme:i.Light},render:()=>(0,d.jsx)(E,{})},O={parameters:{...o.parameters,chromatic:{disableSnapshot:!1}},name:`AllVariants-Dark`,decorators:o.decorators,tags:[`visual`],globals:{theme:i.Dark},render:()=>(0,d.jsx)(E,{})},k=[`Default`,`PanelSides`,`Disabled`,`States`,`ResizingAPanel`,`AllVariantsLight`,`AllVariantsDark`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{}`,...y.parameters?.docs?.source},description:{story:`The grip on a panel divider. Hover, press and tab to it to see the hover, active and focus looks.`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: args => <div style={{
    display: 'flex',
    alignItems: 'center',
    gap: 'calc(var(--padding-md) * 4)'
  }}>
      {getEnumValues(DragHandlePanelSide).map(side => <DragHandle key={side} {...args} panelSide={side} aria-label={\`Resize panel on the \${side}\`} />)}
    </div>
}`,...b.parameters?.docs?.source},description:{story:"`panelSide` says which side the panel is on, so a drag toward the panel shrinks it and away grows it.",...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true
  }
}`,...x.parameters?.docs?.source},description:{story:`Dims the grip and turns off dragging and keys. The handle leaves the tab order.`,...x.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: args => <div style={{
    display: 'flex',
    alignItems: 'center',
    gap: 'calc(var(--padding-md) * 2)'
  }}>
      {forcedStates.map(state => <DragHandle key={state} {...args} data-state={state} aria-label={\`Resize panel, \${state}\`} />)}
      <DragHandle {...args} disabled aria-label="Resize panel, disabled" />
    </div>
}`,...C.parameters?.docs?.source},description:{story:"The look of each Figma state, enabled and disabled. `data-state` forces the hover, focus and\nactive looks here only so they can be reviewed side by side; in use they come from the pointer and keyboard.",...C.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: args => <ResizablePanel {...args} />,
  play: async ({
    canvasElement
  }) => {
    // Stories render inside the ThemeProvider boundary, so \`within(canvasElement)\` cannot see the handle:
    // with an open shadow root it lives under \`host.shadowRoot\`, and with \`none\` directly under the host.
    const host = canvasElement.firstElementChild as HTMLElement | null;
    if (!host) return;
    await waitFor(() => expect(host.shadowRoot ?? host.firstElementChild).not.toBeNull(), {
      timeout: 1000
    }).catch(() => undefined);
    // A closed shadow root cannot be queried, so skip the checks in that mode.
    if (!host.shadowRoot && !host.firstElementChild) return;
    const root = (host.shadowRoot ?? host) as unknown as HTMLElement;
    const handle = await within(root).findByRole('separator', {
      name: 'Resize panel'
    });
    handle.focus();
    await userEvent.keyboard('{ArrowRight}');
    await expect(handle).toHaveAttribute('aria-valuenow', '336');
    await userEvent.keyboard('{End}');
    await expect(handle).toHaveAttribute('aria-valuenow', '600');
    await userEvent.keyboard('{Enter}');
    await expect(handle).toHaveAttribute('aria-valuenow', '200');
  }
}`,...T.parameters?.docs?.source},description:{story:"Resizes a panel from the keyboard and by drag. Arrow keys change the size by `step`, `Home` and\n`End` go to the limits, `Enter` collapses or restores, and a double-click returns to `defaultValue`.",...T.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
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
}`,...D.parameters?.docs?.source},description:{story:`Every state and panel side, enabled and disabled, in the light theme, for visual regression review. Shown in both text directions: left-to-right, then right-to-left.`,...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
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
}`,...O.parameters?.docs?.source},description:{story:`Every state and panel side, enabled and disabled, in the dark theme, for visual regression review. Shown in both text directions: left-to-right, then right-to-left.`,...O.parameters?.docs?.description}}}})))()}A();export{O as AllVariantsDark,D as AllVariantsLight,y as Default,x as Disabled,b as PanelSides,T as ResizingAPanel,C as States,k as __namedExportsOrder,v as default};