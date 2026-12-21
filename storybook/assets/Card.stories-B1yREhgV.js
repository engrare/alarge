import{j as e}from"./jsx-runtime-DFAAy_2V.js";import{c as b}from"./utils-2dOUpm6k.js";import{B as x}from"./Button-BCobMMaF.js";import{B as R}from"./Badge-CanAsqWG.js";import"./index-Bc2G9s8g.js";const m=({title:t,subtitle:s,actions:i,flush:f=!1,interactive:h=!1,onClick:v,className:g,children:o})=>{const y=t!==void 0||s!==void 0||i!==void 0;return e.jsxs("section",{className:b("al-card",f&&"al-card--flush",h&&"al-card--interactive",g),onClick:v,children:[y&&e.jsxs("header",{className:"al-card__header",children:[e.jsxs("div",{className:"al-card__titles",children:[t!==void 0&&e.jsx("h3",{className:"al-card__title",children:t}),s!==void 0&&e.jsx("p",{className:"al-card__subtitle",children:s})]}),i!==void 0&&e.jsx("div",{className:"al-card__actions",children:i})]}),o!==void 0&&e.jsx("div",{className:"al-card__body",children:o})]})};m.__docgenInfo={description:"",methods:[],displayName:"Card",props:{title:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""},subtitle:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""},actions:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""},flush:{required:!1,tsType:{name:"boolean"},description:"Remove default body padding (useful for tables/charts).",defaultValue:{value:"false",computed:!1}},interactive:{required:!1,tsType:{name:"boolean"},description:"Enable hover lift/border highlight.",defaultValue:{value:"false",computed:!1}},onClick:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},className:{required:!1,tsType:{name:"string"},description:""},children:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""}}};const w={title:"Containers/Card",component:m,tags:["autodocs"]},a={args:{title:"Emitter Uniformity Test",subtitle:"ISO 9261 · 25 emitters · 1.0 bar nominal",actions:e.jsxs(e.Fragment,{children:[e.jsx(R,{variant:"success",children:"PASS"}),e.jsx(x,{size:"sm",variant:"secondary",children:"Export"})]}),children:e.jsx("p",{style:{margin:0,color:"var(--ink-secondary)"},children:"Coefficient of variation (CV) measured at 2.1%, well within the 5% threshold."})}},r={args:{title:"Interactive Flush Card",subtitle:"Click to inspect run details",flush:!0,interactive:!0,children:e.jsx("div",{style:{padding:"var(--space-4) var(--space-5)",borderTop:"1px solid var(--border)",color:"var(--ink-muted)"},children:"Zero body padding applied to support full-bleed tables or charts."})}};var d,n,c;a.parameters={...a.parameters,docs:{...(d=a.parameters)==null?void 0:d.docs,source:{originalSource:`{
  args: {
    title: 'Emitter Uniformity Test',
    subtitle: 'ISO 9261 · 25 emitters · 1.0 bar nominal',
    actions: <>
        <Badge variant="success">PASS</Badge>
        <Button size="sm" variant="secondary">Export</Button>
      </>,
    children: <p style={{
      margin: 0,
      color: 'var(--ink-secondary)'
    }}>
        Coefficient of variation (CV) measured at 2.1%, well within the 5% threshold.
      </p>
  }
}`,...(c=(n=a.parameters)==null?void 0:n.docs)==null?void 0:c.source}}};var l,p,u;r.parameters={...r.parameters,docs:{...(l=r.parameters)==null?void 0:l.docs,source:{originalSource:`{
  args: {
    title: 'Interactive Flush Card',
    subtitle: 'Click to inspect run details',
    flush: true,
    interactive: true,
    children: <div style={{
      padding: 'var(--space-4) var(--space-5)',
      borderTop: '1px solid var(--border)',
      color: 'var(--ink-muted)'
    }}>
        Zero body padding applied to support full-bleed tables or charts.
      </div>
  }
}`,...(u=(p=r.parameters)==null?void 0:p.docs)==null?void 0:u.source}}};const q=["Default","FlushInteractive"];export{a as Default,r as FlushInteractive,q as __namedExportsOrder,w as default};
