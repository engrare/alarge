import{j as e}from"./jsx-runtime-DFAAy_2V.js";import{S as t}from"./StatusLed-C9Zvp5w8.js";import"./index-Bc2G9s8g.js";import"./utils-2dOUpm6k.js";const f={title:"Feedback/StatusLed",component:t,tags:["autodocs"],args:{state:"connected",label:"PLC Connected"}},a={},s={render:()=>e.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:"var(--space-5)",alignItems:"center"},children:[e.jsx(t,{state:"connected",label:"Connected"}),e.jsx(t,{state:"running",label:"Running Test"}),e.jsx(t,{state:"warning",label:"Pressure Drift"}),e.jsx(t,{state:"error",label:"Fault Detected"}),e.jsx(t,{state:"offline",label:"Offline"})]})};var r,n,l;a.parameters={...a.parameters,docs:{...(r=a.parameters)==null?void 0:r.docs,source:{originalSource:"{}",...(l=(n=a.parameters)==null?void 0:n.docs)==null?void 0:l.source}}};var o,c,d;s.parameters={...s.parameters,docs:{...(o=s.parameters)==null?void 0:o.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    flexWrap: 'wrap',
    gap: 'var(--space-5)',
    alignItems: 'center'
  }}>
      <StatusLed state="connected" label="Connected" />
      <StatusLed state="running" label="Running Test" />
      <StatusLed state="warning" label="Pressure Drift" />
      <StatusLed state="error" label="Fault Detected" />
      <StatusLed state="offline" label="Offline" />
    </div>
}`,...(d=(c=s.parameters)==null?void 0:c.docs)==null?void 0:d.source}}};const g=["Single","AllStates"];export{s as AllStates,a as Single,g as __namedExportsOrder,f as default};
