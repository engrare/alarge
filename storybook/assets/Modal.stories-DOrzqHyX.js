import{j as e}from"./jsx-runtime-DFAAy_2V.js";import{r as s}from"./index-Bc2G9s8g.js";import{c as y}from"./utils-2dOUpm6k.js";import{B as o}from"./Button-BCobMMaF.js";const j=()=>e.jsx("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:e.jsx("path",{d:"M18 6L6 18M6 6l12 12"})}),l=({open:a,onClose:t,title:f,footer:i,size:d="md",closeOnBackdrop:v=!0,children:g,className:h})=>{const c=s.useId();return s.useEffect(()=>{if(!a)return;const n=x=>{x.key==="Escape"&&t()};return window.addEventListener("keydown",n),()=>window.removeEventListener("keydown",n)},[a,t]),a?e.jsx("div",{className:"al-modal-backdrop",role:"presentation",onClick:v?t:void 0,children:e.jsxs("div",{className:y("al-modal",d!=="md"&&`al-modal--${d}`,h),role:"dialog","aria-modal":"true","aria-labelledby":c,onClick:n=>n.stopPropagation(),children:[e.jsxs("div",{className:"al-modal__header",children:[e.jsx("h2",{id:c,className:"al-modal__title",children:f}),e.jsx("button",{type:"button",className:"al-modal__close",onClick:t,"aria-label":"Close dialog",children:e.jsx(j,{})})]}),e.jsx("div",{className:"al-modal__body",children:g}),i!==void 0&&e.jsx("div",{className:"al-modal__footer",children:i})]})}):null};l.__docgenInfo={description:"",methods:[],displayName:"Modal",props:{open:{required:!0,tsType:{name:"boolean"},description:""},onClose:{required:!0,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},title:{required:!0,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""},footer:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""},size:{required:!1,tsType:{name:"union",raw:"'sm' | 'md' | 'lg'",elements:[{name:"literal",value:"'sm'"},{name:"literal",value:"'md'"},{name:"literal",value:"'lg'"}]},description:"",defaultValue:{value:"'md'",computed:!1}},closeOnBackdrop:{required:!1,tsType:{name:"boolean"},description:"Close modal when clicking the backdrop overlay. Defaults to true.",defaultValue:{value:"true",computed:!1}},children:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""},className:{required:!1,tsType:{name:"string"},description:""}}};const N={title:"Overlays/Modal",component:l,tags:["autodocs"]},r={render:()=>{const[a,t]=s.useState(!1);return e.jsxs(e.Fragment,{children:[e.jsx(o,{variant:"primary",onClick:()=>t(!0),children:"Open Confirmation Modal"}),e.jsx(l,{open:a,onClose:()=>t(!1),title:"Abort Active Test?",footer:e.jsxs(e.Fragment,{children:[e.jsx(o,{variant:"ghost",onClick:()=>t(!1),children:"Cancel"}),e.jsx(o,{variant:"danger",onClick:()=>t(!1),children:"Abort Test"})]}),children:e.jsxs("p",{style:{margin:0},children:["Aborting run ",e.jsx("strong",{children:"TR-1042"})," will close the solenoid valve and stop data logging immediately."]})})]})}};var m,u,p;r.parameters={...r.parameters,docs:{...(m=r.parameters)==null?void 0:m.docs,source:{originalSource:`{
  render: () => {
    const [open, setOpen] = useState(false);
    return <>
        <Button variant="primary" onClick={() => setOpen(true)}>
          Open Confirmation Modal
        </Button>
        <Modal open={open} onClose={() => setOpen(false)} title="Abort Active Test?" footer={<>
              <Button variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
              <Button variant="danger" onClick={() => setOpen(false)}>Abort Test</Button>
            </>}>
          <p style={{
          margin: 0
        }}>
            Aborting run <strong>TR-1042</strong> will close the solenoid valve and stop data logging immediately.
          </p>
        </Modal>
      </>;
  }
}`,...(p=(u=r.parameters)==null?void 0:u.docs)==null?void 0:p.source}}};const R=["Interactive"];export{r as Interactive,R as __namedExportsOrder,N as default};
