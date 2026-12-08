import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./react-DlPsW1c0.js";import{a as n,i as r,o as i}from"./iframe-CifS0uDu.js";import{n as a,t as o}from"./information-CEulb-zu.js";import{a as s,t as c}from"./Button-C2IfBAl3.js";import{n as l,r as u,t as d}from"./Dialog-CLBmb9Tm.js";var f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L;function R(){return(R=e((()=>{f=t(),a(),s(),n(),u(),p=r(),{expect:m,waitFor:h,within:g}=__STORYBOOK_MODULE_TEST__,_=e=>Object.entries(e).filter(([e])=>e!==`displayName`&&e!==`__docgenInfo`).map(([,e])=>e),v=({children:e})=>(0,p.jsx)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`calc(var(--padding-sm) * 2)`},children:e}),y=({triggerLabel:e=`Open dialog`,autoOpen:t=!1,...n})=>{let r=i(),[a,o]=(0,f.useState)(!1);return(0,f.useEffect)(()=>{t&&r&&o(!0)},[t,r]),(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(c,{onClick:()=>o(!0),children:e}),(0,p.jsx)(d,{...n,open:a,onOpenChange:o})]})},b=({scrollTo:e})=>{let t=(0,f.useRef)(null);return(0,f.useEffect)(()=>{if(!e)return;let n=t.current?.parentElement??null;for(;n&&n.scrollHeight<=n.clientHeight;)n=n.parentElement;if(!n)return;let r=n.scrollHeight-n.clientHeight;n.scrollTop=e===`bottom`?r:r/2},[e]),(0,p.jsxs)(p.Fragment,{children:[Array.from({length:14},(e,t)=>(0,p.jsx)(`p`,{style:{margin:0},children:`Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore.`},t)),(0,p.jsx)(`span`,{ref:t})]})},x={title:`Components/Feedback/Dialog`,component:d,tags:[`autodocs`],args:{title:`Title`,children:`This is a copy text.`},argTypes:{size:{control:`select`,options:_(l)},footer:{control:!1},headerActions:{control:!1},icon:{control:!1},open:{control:!1},defaultOpen:{control:!1}},render:e=>(0,p.jsx)(y,{...e})},S={},C={render:e=>(0,p.jsx)(v,{children:_(l).map(t=>(0,p.jsx)(y,{...e,size:t,triggerLabel:t,title:t},t))})},w={args:{showIcon:!0,icon:(0,p.jsx)(o,{})}},T={args:{children:(0,p.jsx)(b,{})}},E={parameters:{chromatic:{disableSnapshot:!0}},args:{autoOpen:!0,children:(0,p.jsx)(b,{})},play:async({canvasElement:e})=>{let t=e.firstElementChild;if(!t||(await h(()=>m(t.shadowRoot??t.firstElementChild).not.toBeNull(),{timeout:1e3}).catch(()=>void 0),!t.shadowRoot&&!t.firstElementChild))return;let n=t.shadowRoot??t,r=await g(n).findByRole(`dialog`),i=r.querySelector(`.dialogViewport`),a=r.querySelectorAll(`p`),o=a[a.length-1];if(!i||!o)throw Error(`Dialog body not found`);let s=document.createElement(`div`);s.style.blockSize=`5000px`,document.body.append(s);try{await h(()=>m(i.scrollHeight).toBeGreaterThan(i.clientHeight));let e=window.scrollY;o.scrollIntoView({block:`end`}),await h(()=>m(i.scrollTop).toBeGreaterThan(0)),await m(window.scrollY).toBe(e)}finally{s.remove()}}},D={tags:[`visual`,`!autodocs`]},O={...D,args:{autoOpen:!0,size:l.ExtraSmall}},k={...D,args:{autoOpen:!0,size:l.Small}},A={...D,args:{autoOpen:!0,size:l.Medium}},j={...D,args:{autoOpen:!0,size:l.Large}},M={...D,args:{autoOpen:!0,size:l.ExtraLarge}},N={...D,args:{autoOpen:!0}},P={...D,args:{autoOpen:!0,children:(0,p.jsx)(b,{})}},F={...D,args:{autoOpen:!0,children:(0,p.jsx)(b,{scrollTo:`middle`})}},I={...D,args:{autoOpen:!0,children:(0,p.jsx)(b,{scrollTo:`bottom`})}},L=[`Default`,`Sizes`,`WithIcon`,`LongContent`,`ScrollIntoViewKeepsPageStill`,`SizeExtraSmallOpen`,`SizeSmallOpen`,`SizeMediumOpen`,`SizeLargeOpen`,`SizeExtraLargeOpen`,`ScrollNoneOpen`,`ScrollTopOpen`,`ScrollMiddleOpen`,`ScrollBottomOpen`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{}`,...S.parameters?.docs?.source},description:{story:`A dialog with a title, a line of content and the default Cancel and OK buttons. Start here: it is
the smallest use. Users close it with the close button, Esc or a click outside.`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: args => <Row>
      {values(DialogSize).map(size => <Demo key={size} {...args} size={size} triggerLabel={size} title={size} />)}
    </Row>
}`,...C.parameters?.docs?.source},description:{story:"`extraSmall` suits short confirmations, `small` simple forms, `medium` and `large` richer content,\nand `extraLarge` fills the screen. Each button opens a dialog of that size.",...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    showIcon: true,
    icon: <InformationIcon />
  }
}`,...w.parameters?.docs?.source},description:{story:"Use `showIcon` with `icon` to mark the kind of task or message, such as information.",...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    children: <Paragraphs />
  }
}`,...T.parameters?.docs?.source},description:{story:`Content that is taller than the dialog scrolls inside it. A divider appears at the top while content
is hidden above and at the bottom while content is hidden below.`,...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  parameters: {
    chromatic: {
      disableSnapshot: true
    }
  },
  args: {
    autoOpen: true,
    children: <Paragraphs />
  } as DialogProps,
  play: async ({
    canvasElement
  }) => {
    // The popup is portalled into the ThemeProvider boundary, so it is not under \`document.body\`
    // as far as queries go: with an open shadow root it lives under \`host.shadowRoot\`.
    // A closed root cannot be queried, so the check is skipped in that mode.
    const host = canvasElement.firstElementChild as HTMLElement | null;
    if (!host) return;
    await waitFor(() => expect(host.shadowRoot ?? host.firstElementChild).not.toBeNull(), {
      timeout: 1000
    }).catch(() => undefined);
    if (!host.shadowRoot && !host.firstElementChild) return;
    const root = (host.shadowRoot ?? host) as unknown as HTMLElement;
    const dialog = await within(root).findByRole('dialog');
    // The scroll container has no role or name of its own, so it is found by its class.
    const viewport = dialog.querySelector<HTMLElement>('.dialogViewport');
    const paragraphs = dialog.querySelectorAll('p');
    const last = paragraphs[paragraphs.length - 1];
    if (!viewport || !last) throw new Error('Dialog body not found');
    const spacer = document.createElement('div');
    spacer.style.blockSize = '5000px';
    document.body.append(spacer);
    try {
      await waitFor(() => expect(viewport.scrollHeight).toBeGreaterThan(viewport.clientHeight));
      const pageBefore = window.scrollY;
      last.scrollIntoView({
        block: 'end'
      });
      await waitFor(() => expect(viewport.scrollTop).toBeGreaterThan(0));
      await expect(window.scrollY).toBe(pageBefore);
    } finally {
      spacer.remove();
    }
  }
}`,...E.parameters?.docs?.source},description:{story:"Browser check for `scrollIntoView`: it must scroll only the dialog body, never the page. jsdom has\nno layout, so this runs in the Storybook UI, not in `npm test`. A temporary tall spacer makes the\npage scrollable, so a stray page scroll would show. It is excluded from Chromatic snapshots: the\nplay function scrolls the dialog and mutates the page, so the captured frame differed from run to\nrun (an unstable build). `ScrollBottomOpen` already covers the scrolled look.",...E.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  ...visual,
  args: {
    autoOpen: true,
    size: DialogSize.ExtraSmall
  } as DialogProps
}`,...O.parameters?.docs?.source},description:{story:"Visual review: `extraSmall`, open.",...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  ...visual,
  args: {
    autoOpen: true,
    size: DialogSize.Small
  } as DialogProps
}`,...k.parameters?.docs?.source},description:{story:"Visual review: `small`, open.",...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  ...visual,
  args: {
    autoOpen: true,
    size: DialogSize.Medium
  } as DialogProps
}`,...A.parameters?.docs?.source},description:{story:"Visual review: `medium`, open.",...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  ...visual,
  args: {
    autoOpen: true,
    size: DialogSize.Large
  } as DialogProps
}`,...j.parameters?.docs?.source},description:{story:"Visual review: `large`, open.",...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  ...visual,
  args: {
    autoOpen: true,
    size: DialogSize.ExtraLarge
  } as DialogProps
}`,...M.parameters?.docs?.source},description:{story:"Visual review: `extraLarge`, open.",...M.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  ...visual,
  args: {
    autoOpen: true
  } as DialogProps
}`,...N.parameters?.docs?.source},description:{story:"Visual review: content that fits, so no divider shows (Figma `scrollPosition=none`).",...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  ...visual,
  args: {
    autoOpen: true,
    children: <Paragraphs />
  } as DialogProps
}`,...P.parameters?.docs?.source},description:{story:"Visual review: scrolled to the top, bottom divider only (Figma `scrollPosition=top`).",...P.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  ...visual,
  args: {
    autoOpen: true,
    children: <Paragraphs scrollTo="middle" />
  } as DialogProps
}`,...F.parameters?.docs?.source},description:{story:"Visual review: scrolled to the middle, both dividers (Figma `scrollPosition=middle`).",...F.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  ...visual,
  args: {
    autoOpen: true,
    children: <Paragraphs scrollTo="bottom" />
  } as DialogProps
}`,...I.parameters?.docs?.source},description:{story:"Visual review: scrolled to the bottom, top divider only (Figma `scrollPosition=bottom`).",...I.parameters?.docs?.description}}}})))()}R();export{S as Default,T as LongContent,I as ScrollBottomOpen,E as ScrollIntoViewKeepsPageStill,F as ScrollMiddleOpen,N as ScrollNoneOpen,P as ScrollTopOpen,M as SizeExtraLargeOpen,O as SizeExtraSmallOpen,j as SizeLargeOpen,A as SizeMediumOpen,k as SizeSmallOpen,C as Sizes,w as WithIcon,L as __namedExportsOrder,x as default};