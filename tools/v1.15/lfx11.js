function glcEqV(a,b){if(typeof a=="number"&&typeof b=="number")return Math.abs(a-b)<1e-6;if(a&&b&&typeof a=="object")return Object.keys(a).every(k=>glcEqV(a[k],b[k]));return a===b}
function glcFxProbe(t,nm){const f={type:t.type,w:t.w,h:t.h,props:JSON.parse(JSON.stringify(t.props||{})),fx:{}},it=glcFxPresetList(f).find(x=>x[0]===nm);if(!it)return null;it[1]();return f.fx}
function glcFxIsOn(t,nm){const pr=glcFxProbe(t,nm);if(!pr)return!1;const ks=Object.keys(pr).filter(k=>k!=="blend");return ks.length>0&&ks.every(k=>t.fx?.[k]?.on&&glcEqV(pr[k],t.fx[k]))}
function glcFxOff(t,nm){const pr=glcFxProbe(t,nm)||{};t.fx=t.fx||{};for(const k in pr){if(k==="blend"){t.fx.blend={mode:"normal"};continue}t.fx[k]={...(t.fx[k]||{}),on:!1}}}
function glcFxToggle(t,it){glcFxIsOn(t,it[0])?glcFxOff(t,it[0]):it[4]()}
function glcLfxPresetOn(c,cf){const ks=Object.keys(cf||{});return ks.length>0&&ks.every(q=>c?.[q]?.on&&glcEqV(cf[q],c[q]))}
function glcCreated(f){const d=p.doc;if(!d)return"";d.created||(d.created=d.updated||Date.now());const dt=new Date(d.created),m=String(f||"").toLowerCase();if(m==="iso")return dt.toISOString().slice(0,10);if(m==="year"||m==="tahun")return String(dt.getFullYear());return dt.toLocaleDateString(m==="id"?"id-ID":"en-GB",{day:"numeric",month:"long",year:"numeric"})}
