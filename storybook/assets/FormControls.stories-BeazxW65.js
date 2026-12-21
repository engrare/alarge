import{j as e}from"./jsx-runtime-DFAAy_2V.js";import{R as x,r as c}from"./index-Bc2G9s8g.js";import{c as p}from"./utils-2dOUpm6k.js";const d=({label:a,htmlFor:s,required:l=!1,hint:r,error:o,className:n,children:t})=>e.jsxs("div",{className:p("al-field",n),children:[a&&e.jsxs("label",{className:"al-field__label",htmlFor:s,children:[a,l&&e.jsx("span",{className:"al-field__required","aria-hidden":"true",children:"*"})]}),t,o?e.jsx("span",{className:"al-field__error",role:"alert",children:o}):r&&e.jsx("span",{className:"al-field__hint",children:r})]}),u=x.forwardRef(({hasError:a=!1,className:s,...l},r)=>e.jsx("input",{ref:r,"aria-invalid":a||void 0,className:p("al-input",a&&"al-input--error",s),...l}));u.displayName="TextInput";const m=x.forwardRef(({options:a,hasError:s=!1,className:l,children:r,...o},n)=>e.jsx("select",{ref:n,"aria-invalid":s||void 0,className:p("al-select",s&&"al-select--error",l),...o,children:a?a.map(t=>e.jsx("option",{value:t.value,disabled:t.disabled,children:t.label},t.value)):r}));m.displayName="SelectInput";const b=({checked:a,onChange:s,label:l,disabled:r=!1,id:o,className:n})=>e.jsxs("label",{className:p("al-toggle",r&&"al-toggle--disabled",n),children:[e.jsx("input",{id:o,type:"checkbox",role:"switch",className:"al-toggle__input",checked:a,disabled:r,onChange:t=>s(t.target.checked)}),e.jsx("span",{className:"al-toggle__track","aria-hidden":"true",children:e.jsx("span",{className:"al-toggle__thumb"})}),l!==void 0&&e.jsx("span",{children:l})]});d.__docgenInfo={description:"",methods:[],displayName:"FormField",props:{label:{required:!1,tsType:{name:"string"},description:""},htmlFor:{required:!1,tsType:{name:"string"},description:""},required:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},hint:{required:!1,tsType:{name:"string"},description:""},error:{required:!1,tsType:{name:"string"},description:""},className:{required:!1,tsType:{name:"string"},description:""},children:{required:!0,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""}}};u.__docgenInfo={description:"",methods:[],displayName:"TextInput",props:{hasError:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}}}};m.__docgenInfo={description:"",methods:[],displayName:"SelectInput",props:{options:{required:!1,tsType:{name:"Array",elements:[{name:"SelectOption"}],raw:"SelectOption[]"},description:""},hasError:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}}}};b.__docgenInfo={description:"",methods:[],displayName:"ToggleSwitch",props:{checked:{required:!0,tsType:{name:"boolean"},description:""},onChange:{required:!0,tsType:{name:"signature",type:"function",raw:"(checked: boolean) => void",signature:{arguments:[{type:{name:"boolean"},name:"checked"}],return:{name:"void"}}},description:""},label:{required:!1,tsType:{name:"string"},description:""},disabled:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},id:{required:!1,tsType:{name:"string"},description:""},className:{required:!1,tsType:{name:"string"},description:""}}};const T={title:"Inputs/FormControls",tags:["autodocs"]},i={render:()=>{const[a,s]=c.useState(!0),[l,r]=c.useState("1.00"),[o,n]=c.useState("iso-9261");return e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"var(--space-4)",maxWidth:400},children:[e.jsx(d,{label:"Target Pressure (bar)",htmlFor:"p-input",required:!0,hint:"Allowed range: 0.2 – 4.0 bar",children:e.jsx(u,{id:"p-input",type:"number",step:"0.05",value:l,onChange:t=>r(t.target.value)})}),e.jsx(d,{label:"Test Standard",htmlFor:"std-select",children:e.jsx(m,{id:"std-select",value:o,onChange:t=>n(t.target.value),options:[{value:"iso-9261",label:"ISO 9261 — Dripper Uniformity"},{value:"ts-en",label:"TS EN ISO 9261 — Pressure Flow"},{value:"custom",label:"Custom Profile"}]})}),e.jsx(d,{label:"Sample Name",htmlFor:"err-input",error:"Sample code is required before starting a run.",children:e.jsx(u,{id:"err-input",placeholder:"e.g. BATCH-2026-01",hasError:!0})}),e.jsx(b,{id:"auto-stop",checked:a,onChange:s,label:"Auto-stop valve when duration completes"})]})}};var h,f,g;i.parameters={...i.parameters,docs:{...(h=i.parameters)==null?void 0:h.docs,source:{originalSource:`{
  render: () => {
    const [autoStop, setAutoStop] = useState(true);
    const [pressure, setPressure] = useState('1.00');
    const [standard, setStandard] = useState('iso-9261');
    return <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-4)',
      maxWidth: 400
    }}>
        <FormField label="Target Pressure (bar)" htmlFor="p-input" required hint="Allowed range: 0.2 – 4.0 bar">
          <TextInput id="p-input" type="number" step="0.05" value={pressure} onChange={e => setPressure(e.target.value)} />
        </FormField>

        <FormField label="Test Standard" htmlFor="std-select">
          <SelectInput id="std-select" value={standard} onChange={e => setStandard(e.target.value)} options={[{
          value: 'iso-9261',
          label: 'ISO 9261 — Dripper Uniformity'
        }, {
          value: 'ts-en',
          label: 'TS EN ISO 9261 — Pressure Flow'
        }, {
          value: 'custom',
          label: 'Custom Profile'
        }]} />
        </FormField>

        <FormField label="Sample Name" htmlFor="err-input" error="Sample code is required before starting a run.">
          <TextInput id="err-input" placeholder="e.g. BATCH-2026-01" hasError />
        </FormField>

        <ToggleSwitch id="auto-stop" checked={autoStop} onChange={setAutoStop} label="Auto-stop valve when duration completes" />
      </div>;
  }
}`,...(g=(f=i.parameters)==null?void 0:f.docs)==null?void 0:g.source}}};const F=["AllControls"];export{i as AllControls,F as __namedExportsOrder,T as default};
