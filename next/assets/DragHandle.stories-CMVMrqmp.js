import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./react-DlPsW1c0.js";import{a as n,i as r,r as i}from"./iframe-BYVa2_rL.js";import{n as a,r as o,t as s}from"./DragHandle-Do1srpq2.js";var c,l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D;function O(){return(O=e((()=>{c=t(),r(),o(),l=n(),{expect:u,userEvent:d,waitFor:f,within:p}=__STORYBOOK_MODULE_TEST__,m=160,h=e=>Object.entries(e).filter(([e])=>e!==`displayName`&&e!==`__docgenInfo`).map(([,e])=>e),g={parameters:{chromatic:{disableSnapshot:!0}},title:`Components/Inputs/DragHandle`,component:s,tags:[`autodocs`],args:{"aria-label":`Resize panel`,min:200,max:600,defaultValue:320},argTypes:{panelSide:{control:`select`,options:h(a)}}},_={},v={render:e=>(0,l.jsx)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`calc(var(--padding-md) * 4)`},children:h(a).map(t=>(0,l.jsx)(s,{...e,panelSide:t,"aria-label":`Resize panel on the ${t}`},t))})},y={args:{disabled:!0}},b=[`default`,`hover`,`focus`,`active`],x={render:e=>(0,l.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`calc(var(--padding-md) * 2)`},children:[b.map(t=>(0,l.jsx)(s,{...e,"data-state":t,"aria-label":`Resize panel, ${t}`},t)),(0,l.jsx)(s,{...e,disabled:!0,"aria-label":`Resize panel, disabled`})]})},S=e=>{let[t,n]=(0,c.useState)(e.defaultValue??e.min);return(0,l.jsxs)(`div`,{style:{display:`flex`,alignItems:`stretch`,blockSize:m,fontFamily:`var(--font-family)`},children:[(0,l.jsxs)(`aside`,{id:`drag-handle-panel`,style:{inlineSize:t,background:`var(--color-background-secondary)`,color:`var(--color-text-primary)`,padding:`var(--padding-md)`,boxSizing:`border-box`},children:[`Panel, `,t,`px`]}),(0,l.jsx)(`div`,{style:{display:`flex`,alignItems:`center`},children:(0,l.jsx)(s,{...e,"aria-controls":`drag-handle-panel`,value:t,onValueChange:n})})]})},C={render:e=>(0,l.jsx)(S,{...e}),play:async({canvasElement:e})=>{let t=e.firstElementChild;if(!t||(await f(()=>u(t.shadowRoot??t.firstElementChild).not.toBeNull(),{timeout:1e3}).catch(()=>void 0),!t.shadowRoot&&!t.firstElementChild))return;let n=t.shadowRoot??t,r=await p(n).findByRole(`separator`,{name:`Resize panel`});r.focus(),await d.keyboard(`{ArrowRight}`),await u(r).toHaveAttribute(`aria-valuenow`,`336`),await d.keyboard(`{End}`),await u(r).toHaveAttribute(`aria-valuenow`,`600`),await d.keyboard(`{Enter}`),await u(r).toHaveAttribute(`aria-valuenow`,`200`)}},w=()=>(0,l.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`calc(var(--padding-md) * 2)`},children:[(0,l.jsx)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`calc(var(--padding-md) * 2)`},children:b.map(e=>(0,l.jsx)(s,{"aria-label":`Resize ${e}`,min:200,max:600,"data-state":e},e))}),h(a).map(e=>(0,l.jsx)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`calc(var(--padding-md) * 2)`},children:[!1,!0].map(t=>(0,l.jsx)(s,{"aria-label":`Resize ${e} ${t?`disabled`:`enabled`}`,min:200,max:600,defaultValue:320,panelSide:e,disabled:t},String(t)))},e))]}),T={parameters:{chromatic:{disableSnapshot:!1}},name:`AllVariants-Light`,tags:[`visual`],globals:{theme:i.Light},render:()=>(0,l.jsx)(w,{})},E={parameters:{chromatic:{disableSnapshot:!1}},name:`AllVariants-Dark`,tags:[`visual`],globals:{theme:i.Dark},render:()=>(0,l.jsx)(w,{})},D=[`Default`,`PanelSides`,`Disabled`,`States`,`ResizingAPanel`,`AllVariantsLight`,`AllVariantsDark`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{}`,..._.parameters?.docs?.source},description:{story:`The grip on a panel divider. Hover, press and tab to it to see the hover, active and focus looks.`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: args => <div style={{
    display: 'flex',
    alignItems: 'center',
    gap: 'calc(var(--padding-md) * 4)'
  }}>
      {getEnumValues(DragHandlePanelSide).map(side => <DragHandle key={side} {...args} panelSide={side} aria-label={\`Resize panel on the \${side}\`} />)}
    </div>
}`,...v.parameters?.docs?.source},description:{story:"`panelSide` says which side the panel is on, so a drag toward the panel shrinks it and away grows it.",...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true
  }
}`,...y.parameters?.docs?.source},description:{story:`Dims the grip and turns off dragging and keys. The handle leaves the tab order.`,...y.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: args => <div style={{
    display: 'flex',
    alignItems: 'center',
    gap: 'calc(var(--padding-md) * 2)'
  }}>
      {forcedStates.map(state => <DragHandle key={state} {...args} data-state={state} aria-label={\`Resize panel, \${state}\`} />)}
      <DragHandle {...args} disabled aria-label="Resize panel, disabled" />
    </div>
}`,...x.parameters?.docs?.source},description:{story:"The look of each Figma state, enabled and disabled. `data-state` forces the hover, focus and\nactive looks here only so they can be reviewed side by side; in use they come from the pointer and keyboard.",...x.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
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
}`,...C.parameters?.docs?.source},description:{story:"Resizes a panel from the keyboard and by drag. Arrow keys change the size by `step`, `Home` and\n`End` go to the limits, `Enter` collapses or restores, and a double-click returns to `defaultValue`.",...C.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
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
}`,...T.parameters?.docs?.source},description:{story:`Every state and panel side, enabled and disabled, in the light theme, for visual regression review.`,...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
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
}`,...E.parameters?.docs?.source},description:{story:`Every state and panel side, enabled and disabled, in the dark theme, for visual regression review.`,...E.parameters?.docs?.description}}}})))()}O();export{E as AllVariantsDark,T as AllVariantsLight,_ as Default,y as Disabled,v as PanelSides,C as ResizingAPanel,x as States,D as __namedExportsOrder,g as default};