import{a as e,n as t}from"./rolldown-runtime-sJBDdmOt.js";import{t as n}from"./react-DlPsW1c0.js";import{c as r,l as i,o as a}from"./iframe-BqfjpJ2i.js";import{n as o,t as s}from"./cn-CRapKfbA.js";import{r as c,t as l}from"./useRenderElement-CbT1BmIH.js";import{a as u,i as d,n as f,t as p}from"./Button-Dea_iprx.js";import{n as m,t as h}from"./withBothDirections-jmakN43U.js";import{n as g,r as _}from"./ToolbarRootContext-Dlo0RdJj.js";import{a as ee,i as v,n as y,o as te,r as b,t as x}from"./ToolbarButton-B4HKFmlw.js";import{i as ne,t as re}from"./ToggleButton-C_9VVGbn.js";import{n as ie,t as S}from"./add-BwC7IKRm.js";import{n as C,t as ae}from"./ToolbarGroupContext-BeBDGFOb.js";import{r as oe,t as se}from"./ToggleButtonGroup-CZ_B5zyw.js";var w,T,E;function D(){return(D=t((()=>{w=e(n(),1),l(),g(),C(),T=i(),E=w.forwardRef(function(e,t){let{className:n,disabled:r=!1,render:i,style:a,...o}=e,{orientation:s,disabled:l}=_(),u=l||r,d=w.useMemo(()=>({disabled:u}),[u]),f=c(`div`,e,{state:{disabled:u,orientation:s},ref:t,props:[{role:`group`},o]});return(0,T.jsx)(ae.Provider,{value:d,children:f})})})))()}var O,k,A,j,M,N;function P(){return(P=t((()=>{v(),D(),y(),te(),o(),O=i(),k={Medium:`medium`,Small:`small`},A=({size:e=k.Medium,className:t,children:n,...r})=>(0,O.jsx)(b,{orientation:`horizontal`,...r,part:`root`,className:typeof t==`function`?e=>s(`toolbarRoot`,t(e)):s(`toolbarRoot`,t),"data-size":e,children:(0,O.jsx)(`div`,{className:`toolbarItems`,children:n})}),j=e=>(0,O.jsx)(E,{...e}),M=e=>(0,O.jsx)(x,{...e}),N=({className:e,...t})=>(0,O.jsx)(ee,{...t,className:typeof e==`function`?t=>s(`toolbarSeparator`,e(t)):s(`toolbarSeparator`,e)});try{k.displayName=`ToolbarSize`,k.__docgenInfo={description:"Size of a {@link Toolbar}. Maps to the Figma `size` property.",displayName:`ToolbarSize`,filePath:`/home/runner/work/enchanted-react-components/enchanted-react-components/src/components/Toolbar/Toolbar.tsx`,methods:[],props:{},tags:{}}}catch{}try{A.displayName=`Toolbar`,A.__docgenInfo={description:"Groups related controls, such as text formatting or the actions for a selection, into one bar\nthat is a single tab stop; the arrow keys move between the controls. Horizontal only.\n\nIt builds on the Base UI `Toolbar.Root`, which receives all other props. Fill it with\n{@link ToolbarButton}, {@link ToolbarGroup} and {@link ToolbarSeparator}. Styles live in the\n`ThemeProvider` boundary; override with tokens or `::part(root)`.",displayName:`Toolbar`,filePath:`/home/runner/work/enchanted-react-components/enchanted-react-components/src/components/Toolbar/Toolbar.tsx`,methods:[],props:{size:{defaultValue:{value:`medium`},declarations:[{fileName:`enchanted-react-components/src/components/Toolbar/Toolbar.tsx`,name:`ToolbarProps`}],description:"Size of the toolbar. Figma `size`. It sets the corner radius and the divider height only: set\nthe same `size` on the Buttons inside, because the toolbar does not pass it down.",name:`size`,parent:{fileName:`enchanted-react-components/src/components/Toolbar/Toolbar.tsx`,name:`ToolbarProps`},required:!1,tags:{default:`ToolbarSize.Medium`},type:{name:`enum`,raw:`ToolbarSizeType`,value:[{value:`"small"`},{value:`"medium"`}]}},className:{defaultValue:null,declarations:[{fileName:`enchanted-react-components/node_modules/@base-ui/react/internals/types.d.mts`,name:`TypeLiteral`}],description:`CSS class applied to the element, or a function that
returns a class based on the component's state.`,name:`className`,required:!1,tags:{},type:{name:`string | ((state: ToolbarRootState) => string)`}},style:{defaultValue:null,declarations:[{fileName:`enchanted-react-components/node_modules/@base-ui/react/internals/types.d.mts`,name:`TypeLiteral`}],description:`Style applied to the element, or a function that
returns a style object based on the component's state.`,name:`style`,required:!1,tags:{},type:{name:`CSSProperties | ((state: ToolbarRootState) => CSSProperties)`}},render:{defaultValue:null,declarations:[{fileName:`enchanted-react-components/node_modules/@base-ui/react/internals/types.d.mts`,name:`TypeLiteral`}],description:`Allows you to replace the component's HTML element
with a different tag, or compose it with another component.

Accepts a \`ReactElement\` or a function that returns the element to render.`,name:`render`,required:!1,tags:{},type:{name:`ReactElement<unknown, string | JSXElementConstructor<any>> | ComponentRenderFn<HTMLProps, ToolbarRootState>`}}},tags:{example:`\`\`\`tsx
<Toolbar aria-label="Text formatting">
  <ToolbarButton render={<Button variant="text" color="neutral" iconButton icon={<BoldIcon />} aria-label="Bold" />} />
  <ToolbarSeparator />
  <ToolbarButton render={<Button variant="text" color="neutral">Action</Button>} />
</Toolbar>
\`\`\``}}}catch{}try{j.displayName=`ToolbarGroup`,j.__docgenInfo={description:"Keeps related controls together inside a {@link Toolbar}, for example a group of toggle buttons.\nAdds no styling. It builds on the Base UI `Toolbar.Group`, which receives all props.",displayName:`ToolbarGroup`,filePath:`/home/runner/work/enchanted-react-components/enchanted-react-components/src/components/Toolbar/Toolbar.tsx`,methods:[],props:{className:{defaultValue:null,declarations:[{fileName:`enchanted-react-components/node_modules/@base-ui/react/internals/types.d.mts`,name:`TypeLiteral`}],description:`CSS class applied to the element, or a function that
returns a class based on the component's state.`,name:`className`,required:!1,tags:{},type:{name:`string | ((state: ToolbarGroupState) => string)`}},style:{defaultValue:null,declarations:[{fileName:`enchanted-react-components/node_modules/@base-ui/react/internals/types.d.mts`,name:`TypeLiteral`}],description:`Style applied to the element, or a function that
returns a style object based on the component's state.`,name:`style`,required:!1,tags:{},type:{name:`CSSProperties | ((state: ToolbarGroupState) => CSSProperties)`}},render:{defaultValue:null,declarations:[{fileName:`enchanted-react-components/node_modules/@base-ui/react/internals/types.d.mts`,name:`TypeLiteral`}],description:`Allows you to replace the component's HTML element
with a different tag, or compose it with another component.

Accepts a \`ReactElement\` or a function that returns the element to render.`,name:`render`,required:!1,tags:{},type:{name:`ReactElement<unknown, string | JSXElementConstructor<any>> | ComponentRenderFn<HTMLProps, ToolbarGroupState>`}}},tags:{}}}catch{}try{M.displayName=`ToolbarButton`,M.__docgenInfo={description:"Makes a control a roving-focus item of a {@link Toolbar}. Render a {@link Button } through\n`render`. A disabled item stays focusable (`focusableWhenDisabled`), so set `disabled` here, not\non the nested button. It builds on the Base UI `Toolbar.Button`, which receives all props.",displayName:`ToolbarButton`,filePath:`/home/runner/work/enchanted-react-components/enchanted-react-components/src/components/Toolbar/Toolbar.tsx`,methods:[],props:{className:{defaultValue:null,declarations:[{fileName:`enchanted-react-components/node_modules/@base-ui/react/internals/types.d.mts`,name:`TypeLiteral`}],description:`CSS class applied to the element, or a function that
returns a class based on the component's state.`,name:`className`,required:!1,tags:{},type:{name:`string | ((state: ToolbarButtonState) => string)`}},style:{defaultValue:null,declarations:[{fileName:`enchanted-react-components/node_modules/@base-ui/react/internals/types.d.mts`,name:`TypeLiteral`}],description:`Style applied to the element, or a function that
returns a style object based on the component's state.`,name:`style`,required:!1,tags:{},type:{name:`CSSProperties | ((state: ToolbarButtonState) => CSSProperties)`}},render:{defaultValue:null,declarations:[{fileName:`enchanted-react-components/node_modules/@base-ui/react/internals/types.d.mts`,name:`TypeLiteral`}],description:`Allows you to replace the component's HTML element
with a different tag, or compose it with another component.

Accepts a \`ReactElement\` or a function that returns the element to render.`,name:`render`,required:!1,tags:{},type:{name:`ReactElement<unknown, string | JSXElementConstructor<any>> | ComponentRenderFn<HTMLProps, ToolbarButtonState>`}}},tags:{example:'```tsx\n<ToolbarButton render={<Button variant="text" color="neutral">Action</Button>} />\n```'}}}catch{}try{N.displayName=`ToolbarSeparator`,N.__docgenInfo={description:"A vertical line between groups of controls in a {@link Toolbar} (the Figma Divider). Its height\nfollows the toolbar `size`.",displayName:`ToolbarSeparator`,filePath:`/home/runner/work/enchanted-react-components/enchanted-react-components/src/components/Toolbar/Toolbar.tsx`,methods:[],props:{className:{defaultValue:null,declarations:[{fileName:`enchanted-react-components/node_modules/@base-ui/react/internals/types.d.mts`,name:`TypeLiteral`}],description:`CSS class applied to the element, or a function that
returns a class based on the component's state.`,name:`className`,required:!1,tags:{},type:{name:`string | ((state: SeparatorState) => string)`}},style:{defaultValue:null,declarations:[{fileName:`enchanted-react-components/node_modules/@base-ui/react/internals/types.d.mts`,name:`TypeLiteral`}],description:`Style applied to the element, or a function that
returns a style object based on the component's state.`,name:`style`,required:!1,tags:{},type:{name:`CSSProperties | ((state: SeparatorState) => CSSProperties)`}},render:{defaultValue:null,declarations:[{fileName:`enchanted-react-components/node_modules/@base-ui/react/internals/types.d.mts`,name:`TypeLiteral`}],description:`Allows you to replace the component's HTML element
with a different tag, or compose it with another component.

Accepts a \`ReactElement\` or a function that returns the element to render.`,name:`render`,required:!1,tags:{},type:{name:`ReactElement<unknown, string | JSXElementConstructor<any>> | ComponentRenderFn<HTMLProps, SeparatorState>`}}},tags:{}}}catch{}})))()}var F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=t((()=>{ie(),r(),m(),u(),ne(),oe(),P(),F=i(),{expect:I,userEvent:L,waitFor:R,within:z}=__STORYBOOK_MODULE_TEST__,B=e=>Object.entries(e).filter(([e])=>e!==`displayName`&&e!==`__docgenInfo`).map(([,e])=>e),V=(e,t,n)=>(0,F.jsx)(M,{render:(0,F.jsx)(p,{variant:d.Text,color:f.Neutral,size:e,iconButton:!0,icon:(0,F.jsx)(S,{}),"aria-label":t,pressed:n})}),H=(e,t)=>(0,F.jsx)(M,{render:(0,F.jsx)(re,{value:t,icon:(0,F.jsx)(S,{}),"aria-label":e})}),U=e=>(0,F.jsxs)(F.Fragment,{children:[(0,F.jsxs)(se,{"aria-label":`Group`,size:e,multiple:!0,children:[H(`First`,`first`),H(`Second`,`second`),H(`Third`,`third`)]}),(0,F.jsx)(N,{}),V(e,`Fourth`),V(e,`Fifth`),(0,F.jsx)(N,{}),(0,F.jsx)(M,{render:(0,F.jsx)(p,{variant:d.Text,color:f.Neutral,size:e,children:`Action`})})]}),W={parameters:{chromatic:{disableSnapshot:!0}},title:`Components/Navigation/Toolbar`,component:A,tags:[`autodocs`],args:{"aria-label":`Toolbar`},argTypes:{size:{control:`select`,options:B(k)}},render:e=>(0,F.jsx)(A,{...e,children:U(e.size??k.Medium)}),decorators:[e=>(0,F.jsx)(`div`,{style:{fontFamily:`var(--font-family)`,padding:`var(--padding-lg)`},children:(0,F.jsx)(e,{})})]},G={},K={render:e=>(0,F.jsx)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`var(--padding-xl)`,alignItems:`flex-start`},children:B(k).map(t=>(0,F.jsx)(A,{...e,size:t,"aria-label":`${t} toolbar`,children:U(t)},t))})},q={play:async({canvasElement:e})=>{let t=e.firstElementChild;if(!t||(await R(()=>I(t.shadowRoot??t.firstElementChild).not.toBeNull(),{timeout:1e3}).catch(()=>void 0),!t.shadowRoot&&!t.firstElementChild))return;let n=z(t.shadowRoot??t),r=await n.findByRole(`button`,{name:`First`});r.focus();let i=()=>(t.shadowRoot??document).activeElement;await R(()=>I(i()).toBe(r)),await L.keyboard(`{ArrowRight}`),await R(()=>I(i()).toBe(n.getByRole(`button`,{name:`Second`})))}},J={render:e=>(0,F.jsxs)(A,{...e,children:[V(`medium`,`Enabled`),(0,F.jsx)(M,{disabled:!0,render:(0,F.jsx)(p,{variant:d.Text,color:f.Neutral,iconButton:!0,icon:(0,F.jsx)(S,{}),"aria-label":`Disabled`})})]})},Y=()=>(0,F.jsx)(`div`,{style:{fontFamily:`var(--font-family)`,display:`flex`,flexDirection:`column`,gap:`var(--padding-xl)`,padding:`var(--padding-lg)`},children:B(k).map(e=>(0,F.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`var(--gap-md)`,alignItems:`flex-start`},children:[(0,F.jsx)(A,{size:e,"aria-label":`${e} toolbar`,children:U(e)}),(0,F.jsxs)(A,{size:e,"aria-label":`${e} toolbar with pressed and disabled items`,children:[V(e,`Pressed`,!0),(0,F.jsx)(M,{disabled:!0,render:(0,F.jsx)(p,{variant:d.Text,color:f.Neutral,size:e,iconButton:!0,icon:(0,F.jsx)(S,{}),"aria-label":`Disabled`})})]})]},e))}),X={parameters:{...h.parameters,chromatic:{disableSnapshot:!1}},tags:[`visual`],decorators:h.decorators,globals:{theme:a.Light},render:()=>(0,F.jsx)(Y,{})},Z={parameters:{...h.parameters,chromatic:{disableSnapshot:!1}},tags:[`visual`],decorators:h.decorators,globals:{theme:a.Dark},render:()=>(0,F.jsx)(Y,{})},Q=[`Default`,`Sizes`,`KeyboardNavigation`,`WithDisabledItem`,`AllVariantsLight`,`AllVariantsDark`],G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{}`,...G.parameters?.docs?.source},description:{story:`A medium toolbar with a group of buttons, single buttons and a labelled button. Start here.`,...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: args => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: 'var(--padding-xl)',
    alignItems: 'flex-start'
  }}>
      {getEnumValues(ToolbarSize).map(size => <Toolbar key={size} {...args} size={size} aria-label={\`\${size} toolbar\`}>
          {sampleItems(size)}
        </Toolbar>)}
    </div>
}`,...K.parameters?.docs?.source},description:{story:"`medium` pairs with medium Buttons and `small` with small ones, for dense layouts. Set the same\nsize on the Buttons inside, because the toolbar does not pass it down.",...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    // Stories render inside the ThemeProvider boundary: with an open shadow root the toolbar lives
    // under \`host.shadowRoot\`, with \`none\` directly under the host. A closed root cannot be queried,
    // so the check is skipped in that mode.
    const host = canvasElement.firstElementChild as HTMLElement | null;
    if (!host) return;
    await waitFor(() => expect(host.shadowRoot ?? host.firstElementChild).not.toBeNull(), {
      timeout: 1000
    }).catch(() => undefined);
    if (!host.shadowRoot && !host.firstElementChild) return;
    const canvas = within((host.shadowRoot ?? host) as unknown as HTMLElement);
    // Focus the first item directly: a Tab from the document start can land elsewhere in Chromatic's
    // browser, and roving focus is what is under test, not the page tab order.
    const first = await canvas.findByRole('button', {
      name: 'First'
    });
    first.focus();
    // \`toHaveFocus\` reads \`document.activeElement\`, which is the shadow host for an element inside an
    // open shadow root, so the focused element is read from the root that contains it.
    const focused = () => (host.shadowRoot ?? document).activeElement;
    await waitFor(() => expect(focused()).toBe(first));
    await userEvent.keyboard('{ArrowRight}');
    await waitFor(() => expect(focused()).toBe(canvas.getByRole('button', {
      name: 'Second'
    })));
  }
}`,...q.parameters?.docs?.source},description:{story:`A toolbar is one tab stop and the arrow keys move between its items. Use it when a bar holds
many controls, so keyboard users do not tab through every one.`,...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: args => <Toolbar {...args}>
      {iconItem('medium', 'Enabled')}
      <ToolbarButton disabled render={<Button variant={ButtonVariant.Text} color={ButtonColor.Neutral} iconButton icon={<AddIcon />} aria-label="Disabled" />} />
    </Toolbar>
}`,...J.parameters?.docs?.source},description:{story:`A disabled item stays focusable, so keyboard users can still reach it and read its label.`,...J.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  parameters: {
    ...bothDirections.parameters,
    chromatic: {
      disableSnapshot: false
    }
  },
  tags: ['visual'],
  decorators: bothDirections.decorators,
  globals: {
    theme: ThemeMode.Light
  },
  render: () => <AllVariantsMatrix />
}`,...X.parameters?.docs?.source},description:{story:`Visual regression snapshot of every toolbar size with pressed and disabled items in the light theme. Shown in both text directions: left-to-right, then right-to-left.`,...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  parameters: {
    ...bothDirections.parameters,
    chromatic: {
      disableSnapshot: false
    }
  },
  tags: ['visual'],
  decorators: bothDirections.decorators,
  globals: {
    theme: ThemeMode.Dark
  },
  render: () => <AllVariantsMatrix />
}`,...Z.parameters?.docs?.source},description:{story:`Visual regression snapshot of every toolbar size with pressed and disabled items in the dark theme. Shown in both text directions: left-to-right, then right-to-left.`,...Z.parameters?.docs?.description}}}})))()}$();export{Z as AllVariantsDark,X as AllVariantsLight,G as Default,q as KeyboardNavigation,K as Sizes,J as WithDisabledItem,Q as __namedExportsOrder,W as default};