import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./react-DlPsW1c0.js";import{c as n,l as r,o as i}from"./iframe-BqfjpJ2i.js";import{n as a,t as o}from"./utils-BfqG1nHg.js";import{n as s,t as c}from"./cn-CRapKfbA.js";import{a as l,t as u}from"./Button-Dea_iprx.js";import{n as d,t as f}from"./withBothDirections-jmakN43U.js";import{r as p,t as m}from"./Menu-CA6Maa43.js";import{n as h,t as g}from"./MenuItem-BZVFi56Y.js";import{i as _,n as v,r as y,t as ee}from"./caret--up-BQGba52O.js";var b,x;function S(){return(S=e((()=>{a(),b=[{elem:`path`,attrs:{d:`M27.71,9.29l-5-5A1,1,0,0,0,22,4H6A2,2,0,0,0,4,6V26a2,2,0,0,0,2,2H26a2,2,0,0,0,2-2V10A1,1,0,0,0,27.71,9.29ZM12,6h8v4H12Zm8,20H12V18h8Zm2,0V18a2,2,0,0,0-2-2H12a2,2,0,0,0-2,2v8H6V6h4v4a2,2,0,0,0,2,2h8a2,2,0,0,0,2-2V6.41l4,4V26Z`}}],x=o(`save`,`0 0 32 32`,b)})))()}var C,w,T,E,D,O;function k(){return(k=e((()=>{C=t(),_(),v(),l(),p(),s(),w=r(),T={Contained:`contained`,Outlined:`outlined`},E={Brand:`brand`,Neutral:`neutral`,Error:`error`},D={Medium:`medium`,Small:`small`},O=({variant:e=T.Contained,color:t=E.Brand,size:n=D.Medium,inverse:r=!1,disabled:i=!1,children:a,onClick:o,startIcon:s,endIcon:l,buttonProps:d,triggerLabel:f=`More options`,triggerIcon:p,menuItems:h,menuProps:g,className:_,...v})=>{let{open:b,defaultOpen:x=!1,onOpenChange:S,...O}=g??{},[k,A]=(0,C.useState)(x),j=b??k,M=(...e)=>{A(e[0]),S?.(...e)},N={variant:e,color:t,size:n,inverse:r},{className:P,disabled:F,...I}=d??{};return(0,w.jsxs)(`div`,{...v,role:`group`,part:`root`,className:c(`splitButtonRoot`,_),"data-variant":e,"data-color":t,"data-size":n,"data-inverse":r||void 0,"data-disabled":i||void 0,children:[(0,w.jsx)(u,{...I,...N,className:typeof P==`function`?e=>c(`splitButtonButton`,P(e)):c(`splitButtonButton`,P),disabled:i||F,startIcon:s,endIcon:l,onClick:o,children:a}),(0,w.jsx)(m,{...O,open:j,onOpenChange:M,trigger:(0,w.jsx)(u,{...N,className:`splitButtonTrigger`,"aria-label":f,disabled:i,"data-active":j||void 0,startIcon:p??(j?(0,w.jsx)(ee,{}):(0,w.jsx)(y,{}))}),children:h})]})};try{T.displayName=`SplitButtonVariant`,T.__docgenInfo={description:"Visual emphasis of a {@link SplitButton}. Maps to the Figma `variant` property.",displayName:`SplitButtonVariant`,filePath:`/home/runner/work/enchanted-react-components/enchanted-react-components/src/components/SplitButton/SplitButton.tsx`,methods:[],props:{},tags:{}}}catch{}try{E.displayName=`SplitButtonColor`,E.__docgenInfo={description:"Color role of a {@link SplitButton}. Maps to the Figma `color` property.",displayName:`SplitButtonColor`,filePath:`/home/runner/work/enchanted-react-components/enchanted-react-components/src/components/SplitButton/SplitButton.tsx`,methods:[],props:{},tags:{}}}catch{}try{D.displayName=`SplitButtonSize`,D.__docgenInfo={description:"Size of a {@link SplitButton}. Maps to the Figma `size` property.",displayName:`SplitButtonSize`,filePath:`/home/runner/work/enchanted-react-components/enchanted-react-components/src/components/SplitButton/SplitButton.tsx`,methods:[],props:{},tags:{}}}catch{}try{O.displayName=`SplitButton`,O.__docgenInfo={description:"Pairs a primary action with a menu of related actions, such as Save with Save as draft in the\nmenu. Use it when one action is clearly the most common and the others are close alternatives.\nFor unrelated actions use a group of `Button`s; for a button that only opens a menu use a `Menu`\nwith a `Button` trigger.\n\nThere is no Base UI split button: it composes the library `Button` for the main action and a\n`Menu` whose trigger is an icon-only `Button`. Restyle it with design tokens, the `style` prop, or\n`::part(root)` on the `ThemeProvider` host.",displayName:`SplitButton`,filePath:`/home/runner/work/enchanted-react-components/enchanted-react-components/src/components/SplitButton/SplitButton.tsx`,methods:[],props:{variant:{defaultValue:{value:`contained`},declarations:[{fileName:`enchanted-react-components/src/components/SplitButton/SplitButton.tsx`,name:`SplitButtonProps`}],description:"How strongly the button stands out: `contained` (filled, with a divider between the segments)\nor `outlined` (border only).",name:`variant`,parent:{fileName:`enchanted-react-components/src/components/SplitButton/SplitButton.tsx`,name:`SplitButtonProps`},required:!1,tags:{default:`SplitButtonVariant.Contained`},type:{name:`enum`,raw:`SplitButtonVariantType`,value:[{value:`"contained"`},{value:`"outlined"`}]}},color:{defaultValue:{value:`brand`},declarations:[{fileName:`enchanted-react-components/src/components/SplitButton/SplitButton.tsx`,name:`SplitButtonProps`}],description:"Color of both segments: `brand` for normal actions, `neutral` for quiet ones, `error` for\ndestructive ones.",name:`color`,parent:{fileName:`enchanted-react-components/src/components/SplitButton/SplitButton.tsx`,name:`SplitButtonProps`},required:!1,tags:{default:`SplitButtonColor.Brand`},type:{name:`enum`,raw:`SplitButtonColorType`,value:[{value:`"error"`},{value:`"neutral"`},{value:`"brand"`}]}},size:{defaultValue:{value:`medium`},declarations:[{fileName:`enchanted-react-components/src/components/SplitButton/SplitButton.tsx`,name:`SplitButtonProps`}],description:"Height of the button: `medium` (36px) or `small` (24px).",name:`size`,parent:{fileName:`enchanted-react-components/src/components/SplitButton/SplitButton.tsx`,name:`SplitButtonProps`},required:!1,tags:{default:`SplitButtonSize.Medium`},type:{name:`enum`,raw:`SplitButtonSizeType`,value:[{value:`"small"`},{value:`"medium"`}]}},inverse:{defaultValue:{value:`false`},declarations:[{fileName:`enchanted-react-components/src/components/SplitButton/SplitButton.tsx`,name:`SplitButtonProps`}],description:`Uses light colors so the button stays readable on a dark or colored background.`,name:`inverse`,parent:{fileName:`enchanted-react-components/src/components/SplitButton/SplitButton.tsx`,name:`SplitButtonProps`},required:!1,tags:{default:`false`},type:{name:`boolean`}},disabled:{defaultValue:{value:`false`},declarations:[{fileName:`enchanted-react-components/src/components/SplitButton/SplitButton.tsx`,name:`SplitButtonProps`}],description:"Disables both segments. To disable only the main action, for example while it is loading, pass\n`buttonProps={{ disabled: true, focusableWhenDisabled: true }}` instead and keep the menu usable.",name:`disabled`,parent:{fileName:`enchanted-react-components/src/components/SplitButton/SplitButton.tsx`,name:`SplitButtonProps`},required:!1,tags:{default:`false`},type:{name:`boolean`}},children:{defaultValue:null,declarations:[{fileName:`enchanted-react-components/src/components/SplitButton/SplitButton.tsx`,name:`SplitButtonProps`}],description:"Label of the main action. Figma: the `label` of the nested `button` instance.",name:`children`,parent:{fileName:`enchanted-react-components/src/components/SplitButton/SplitButton.tsx`,name:`SplitButtonProps`},required:!1,tags:{},type:{name:`ReactNode`}},onClick:{defaultValue:null,declarations:[{fileName:`enchanted-react-components/src/components/SplitButton/SplitButton.tsx`,name:`SplitButtonProps`}],description:`Called when the main action is clicked.`,name:`onClick`,parent:{fileName:`enchanted-react-components/src/components/SplitButton/SplitButton.tsx`,name:`SplitButtonProps`},required:!1,tags:{},type:{name:`((event: BaseUIEvent<MouseEvent<HTMLButtonElement, MouseEvent>>) => void)`}},startIcon:{defaultValue:null,declarations:[{fileName:`enchanted-react-components/src/components/SplitButton/SplitButton.tsx`,name:`SplitButtonProps`}],description:"Icon shown before the label of the main action. Figma: `startIcon` of the nested `button`.",name:`startIcon`,parent:{fileName:`enchanted-react-components/src/components/SplitButton/SplitButton.tsx`,name:`SplitButtonProps`},required:!1,tags:{},type:{name:`ReactNode`}},endIcon:{defaultValue:null,declarations:[{fileName:`enchanted-react-components/src/components/SplitButton/SplitButton.tsx`,name:`SplitButtonProps`}],description:"Icon shown after the label of the main action. Figma: `endIcon` of the nested `button`.",name:`endIcon`,parent:{fileName:`enchanted-react-components/src/components/SplitButton/SplitButton.tsx`,name:`SplitButtonProps`},required:!1,tags:{},type:{name:`ReactNode`}},buttonProps:{defaultValue:null,declarations:[{fileName:`enchanted-react-components/src/components/SplitButton/SplitButton.tsx`,name:`SplitButtonProps`}],description:"Other props of the main action's `Button`, such as `type`, `disabled` or `focusableWhenDisabled`.",name:`buttonProps`,parent:{fileName:`enchanted-react-components/src/components/SplitButton/SplitButton.tsx`,name:`SplitButtonProps`},required:!1,tags:{},type:{name:`SplitButtonButtonProps`}},triggerLabel:{defaultValue:{value:`More options`},declarations:[{fileName:`enchanted-react-components/src/components/SplitButton/SplitButton.tsx`,name:`SplitButtonProps`}],description:`Accessible name of the menu trigger, which shows only an icon. Name the related actions, for
example "More save options".`,name:`triggerLabel`,parent:{fileName:`enchanted-react-components/src/components/SplitButton/SplitButton.tsx`,name:`SplitButtonProps`},required:!1,tags:{default:`'More options'`},type:{name:`string`}},triggerIcon:{defaultValue:{value:`<CaretDownIcon /> while closed, <CaretUpIcon /> while open`},declarations:[{fileName:`enchanted-react-components/src/components/SplitButton/SplitButton.tsx`,name:`SplitButtonProps`}],description:"Icon of the menu trigger. Figma: `startIcon` of the nested `trigger`. A custom icon is shown\nwhether the menu is open or closed.",name:`triggerIcon`,parent:{fileName:`enchanted-react-components/src/components/SplitButton/SplitButton.tsx`,name:`SplitButtonProps`},required:!1,tags:{default:`<CaretDownIcon /> while closed, <CaretUpIcon /> while open`},type:{name:`ReactNode`}},menuItems:{defaultValue:null,declarations:[{fileName:`enchanted-react-components/src/components/SplitButton/SplitButton.tsx`,name:`SplitButtonProps`}],description:"The related actions: `MenuItem`s and separators. Do not repeat the main action.",name:`menuItems`,parent:{fileName:`enchanted-react-components/src/components/SplitButton/SplitButton.tsx`,name:`SplitButtonProps`},required:!1,tags:{},type:{name:`ReactNode`}},menuProps:{defaultValue:null,declarations:[{fileName:`enchanted-react-components/src/components/SplitButton/SplitButton.tsx`,name:`SplitButtonProps`}],description:"Other props of the `Menu`, such as `open`, `defaultOpen`, `onOpenChange`, `size` or `align`.",name:`menuProps`,parent:{fileName:`enchanted-react-components/src/components/SplitButton/SplitButton.tsx`,name:`SplitButtonProps`},required:!1,tags:{},type:{name:`SplitButtonMenuProps`}}},tags:{example:`\`\`\`tsx
<SplitButton
  onClick={save}
  triggerLabel="More save options"
  menuItems={<MenuItem onClick={saveDraft}>Save as draft</MenuItem>}
>
  Save
</SplitButton>
\`\`\``}}}catch{}})))()}var A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{A=t(),S(),k(),h(),n(),d(),j=r(),{expect:M,userEvent:N,waitFor:P,within:F}=__STORYBOOK_MODULE_TEST__,I=e=>Object.entries(e).filter(([e])=>e!==`displayName`&&e!==`__docgenInfo`).map(([,e])=>e),L={display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`calc(var(--padding-sm) * 2)`},R=async e=>{let t=e.firstElementChild;return!t||(await P(()=>M(t.shadowRoot??t.firstElementChild).not.toBeNull(),{timeout:1e3}).catch(()=>void 0),!t.shadowRoot&&!t.firstElementChild)?null:t.shadowRoot??t},z={parameters:{chromatic:{disableSnapshot:!0}},title:`Components/Inputs/SplitButton`,component:O,tags:[`autodocs`],args:{children:`Save`,triggerLabel:`More save options`,menuItems:(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(g,{children:`Save as draft`}),(0,j.jsx)(g,{children:`Save as template`})]})},argTypes:{variant:{control:`select`,options:I(T)},color:{control:`select`,options:I(E)},size:{control:`select`,options:I(D)},startIcon:{control:!1},endIcon:{control:!1},triggerIcon:{control:!1},menuItems:{control:!1},menuProps:{control:!1},buttonProps:{control:!1}}},B={},V={render:e=>(0,j.jsx)(`div`,{style:L,children:I(T).map(t=>(0,j.jsx)(O,{...e,variant:t,children:t},t))})},H={render:e=>(0,j.jsx)(`div`,{style:L,children:I(E).map(t=>(0,j.jsx)(O,{...e,color:t,children:t},t))})},U={render:e=>(0,j.jsx)(`div`,{style:L,children:I(D).map(t=>(0,j.jsx)(O,{...e,size:t,children:t},t))})},W={args:{startIcon:(0,j.jsx)(x,{})}},G={args:{disabled:!0}},K={args:{buttonProps:{disabled:!0,focusableWhenDisabled:!0}}},q={play:async({canvasElement:e})=>{let t=await R(e);if(!t)return;let n=await F(t).findByRole(`button`,{name:`More save options`}),{left:r,top:i,width:a,height:o}=n.getBoundingClientRect();await N.pointer({keys:`[MouseLeft]`,target:n,coords:{clientX:r+a/2,clientY:i+o/2}}),await P(()=>M(n).toHaveAttribute(`aria-expanded`,`true`)),await M(n).toHaveAttribute(`data-active`),await M(n).not.toHaveAttribute(`aria-pressed`)}},J={args:{children:`Save and publish to every connected workspace`},render:e=>(0,j.jsx)(`div`,{style:{maxInlineSize:`calc(var(--padding-sm) * 24)`},children:(0,j.jsx)(O,{...e})})},Y=e=>{let t=I(D);return(0,j.jsx)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`calc(var(--padding-sm) * 4)`},children:I(T).map(n=>(0,j.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`max-content repeat(${t.length*2}, max-content)`,alignItems:`center`,justifyItems:`start`,gap:`calc(var(--padding-sm) * 2) calc(var(--padding-sm) * 3)`},children:[(0,j.jsx)(`strong`,{children:n}),t.map(e=>(0,j.jsxs)(A.Fragment,{children:[(0,j.jsx)(`span`,{children:e}),(0,j.jsxs)(`span`,{children:[e,` disabled`]})]},e)),I(E).map(r=>(0,j.jsxs)(A.Fragment,{children:[(0,j.jsx)(`span`,{children:r}),t.map(t=>(0,j.jsxs)(A.Fragment,{children:[(0,j.jsx)(O,{...e,variant:n,color:r,size:t,children:`Button`}),(0,j.jsx)(O,{...e,variant:n,color:r,size:t,disabled:!0,children:`Button`})]},t))]},r))]},n))})},X={parameters:{...f.parameters,chromatic:{disableSnapshot:!1}},name:`AllVariants-Light`,tags:[`visual`],decorators:f.decorators,globals:{theme:i.Light},render:e=>Y(e)},Z={parameters:{...f.parameters,chromatic:{disableSnapshot:!1}},name:`AllVariants-Dark`,tags:[`visual`],decorators:f.decorators,globals:{theme:i.Dark},render:e=>Y(e)},Q=[`Default`,`Variants`,`Colors`,`Sizes`,`WithStartIcon`,`Disabled`,`MainActionDisabled`,`OpenMenu`,`LongLabel`,`AllVariantsLight`,`AllVariantsDark`],B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{}`,...B.parameters?.docs?.source},description:{story:`A filled brand split button. Start here: the main action is the common one, the menu holds close alternatives.`,...B.parameters?.docs?.description}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  render: args => <div style={row}>
      {getEnumValues(SplitButtonVariant).map(variant => <SplitButton key={variant} {...args} variant={variant}>
          {variant}
        </SplitButton>)}
    </div>
}`,...V.parameters?.docs?.source},description:{story:"`contained` for the primary action of a view, `outlined` for secondary actions.",...V.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  render: args => <div style={row}>
      {getEnumValues(SplitButtonColor).map(color => <SplitButton key={color} {...args} color={color}>
          {color}
        </SplitButton>)}
    </div>
}`,...H.parameters?.docs?.source},description:{story:"`brand` for normal actions, `neutral` for quiet ones, `error` for destructive ones.",...H.parameters?.docs?.description}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  render: args => <div style={row}>
      {getEnumValues(SplitButtonSize).map(size => <SplitButton key={size} {...args} size={size}>
          {size}
        </SplitButton>)}
    </div>
}`,...U.parameters?.docs?.source},description:{story:"`medium` is the default; `small` suits dense layouts such as toolbars and table rows.",...U.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  args: {
    startIcon: <SaveIcon />
  }
}`,...W.parameters?.docs?.source},description:{story:"Use `startIcon` when an icon makes the main action quicker to recognize.",...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true
  }
}`,...G.parameters?.docs?.source},description:{story:"Use `disabled` when neither the action nor its alternatives are available. Both segments are disabled.",...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  args: {
    buttonProps: {
      disabled: true,
      focusableWhenDisabled: true
    }
  }
}`,...K.parameters?.docs?.source},description:{story:"Disable only the main action, for example while it is saving, and keep the alternatives\nreachable. `focusableWhenDisabled` keeps the main action in the tab order.",...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const root = await findRoot(canvasElement);
    if (!root) return;
    const trigger = await within(root).findByRole('button', {
      name: 'More save options'
    });
    // Base UI opens the menu on mousedown and closes it again if the matching document mouseup lands
    // outside the trigger. Across the shadow boundary that mouseup is retargeted to the host, so Base UI
    // falls back to the pointer coordinates, which \`userEvent.click\` leaves at (0, 0). Press at the
    // trigger's centre, as a real mouse would, so the menu stays open.
    const {
      left,
      top,
      width,
      height
    } = trigger.getBoundingClientRect();
    await userEvent.pointer({
      keys: '[MouseLeft]',
      target: trigger,
      coords: {
        clientX: left + width / 2,
        clientY: top + height / 2
      }
    });
    await waitFor(() => expect(trigger).toHaveAttribute('aria-expanded', 'true'));
    await expect(trigger).toHaveAttribute('data-active');
    // The trigger opens a menu and is not a toggle, so it is never pressed.
    await expect(trigger).not.toHaveAttribute('aria-pressed');
  }
}`,...q.parameters?.docs?.source},description:{story:`Clicking the trigger opens the menu of related actions; while it is open the trigger keeps its active look and shows a caret up.`,...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  args: {
    children: 'Save and publish to every connected workspace'
  },
  render: args => <div style={{
    maxInlineSize: 'calc(var(--padding-sm) * 24)'
  }}>
      <SplitButton {...args} />
    </div>
}`,...J.parameters?.docs?.source},description:{story:`A long label wraps and the trigger grows with it, as in Figma.`,...J.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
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
}`,...X.parameters?.docs?.source},description:{story:`Visual regression matrix for Chromatic in the light theme. Not documentation: use the axis stories
above. One table per variant, with colors as rows and sizes (rest and disabled) as columns.
Shown in both text directions: left-to-right, then right-to-left.`,...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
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
}`,...Z.parameters?.docs?.source},description:{story:`Visual regression matrix for Chromatic in the dark theme. Not documentation: use the axis stories
above. One table per variant, with colors as rows and sizes (rest and disabled) as columns.
Shown in both text directions: left-to-right, then right-to-left.`,...Z.parameters?.docs?.description}}}})))()}$();export{Z as AllVariantsDark,X as AllVariantsLight,H as Colors,B as Default,G as Disabled,J as LongLabel,K as MainActionDisabled,q as OpenMenu,U as Sizes,V as Variants,W as WithStartIcon,Q as __namedExportsOrder,z as default};