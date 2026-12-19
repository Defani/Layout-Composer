// Patch Layout Composer bundle: circle inset clip, all basemaps, item + layer effects.
const fs = require('fs');
const FILE = process.argv[3];
const BAK = process.argv[2];
if (!fs.existsSync(BAK)) fs.copyFileSync(FILE, BAK);
let src = fs.readFileSync(BAK, 'utf8');
const APP_START = src.indexOf('oa="layout-composer"');
if (APP_START < 0) throw new Error('app start not found');

function rep(oldS, newS, label) {
  const first = src.indexOf(oldS, APP_START);
  if (first < 0) throw new Error('NOT FOUND: ' + label);
  if (src.indexOf(oldS, first + 1) >= 0) throw new Error('NOT UNIQUE: ' + label);
  src = src.slice(0, first) + newS + src.slice(first + oldS.length);
  console.log('ok', label);
}

// ---------- new helper functions (inserted before hi()) ----------
const HELPERS = String.raw`
function glcFxDefaults(){return{glow:{on:!1,color:"#ffffff",opacity:.9,blur:2},long:{on:!1,color:"#000000",opacity:.35,length:3,angle:45},inner:{on:!1,mode:"shadow",color:"#000000",opacity:.55,blur:2.5,dx:.6,dy:.8},grain:{on:!1,color:"paper",opacity:.25,scale:.9},blend:{mode:"normal"},tone:{on:!1,grayscale:0,sepia:0,saturation:0,brightness:0,contrast:0,hue:0,tint:"",tintOpacity:.25},fade:{on:!1,shape:"frame",size:8},eblur:{on:!1,shape:"frame",size:12,amount:2}}}
function glcFxOps(t,ed){const r=t.fx,o=[];if(!r)return o;const L=r.long;if(L?.on&&L.length>0){const N=Math.min(ed?6:24,Math.max(2,Math.ceil(L.length/.25))),st=L.length/N,a=(L.angle||0)*Math.PI/180;for(let k=0;k<N;k++)o.push({dx:Math.cos(a)*st,dy:Math.sin(a)*st,blur:ed?st:0,color:L.color,opacity:L.opacity})}const S=r.shadow;S?.on&&o.push({dx:S.dx,dy:S.dy,blur:S.blur,color:S.color,opacity:S.opacity});const g=r.glow;g?.on&&o.push({dx:0,dy:0,blur:g.blur,color:g.color,opacity:g.opacity},{dx:0,dy:0,blur:g.blur*.5,color:g.color,opacity:g.opacity});return o}
function glcFxCss(t,z){return glcFxOps(t,1).map(q=>"drop-shadow("+T(q.dx*z,2)+"px "+T(q.dy*z,2)+"px "+T(q.blur*z,2)+"px "+h1(q.color,q.opacity)+")").join(" ")}
function glcFxSvgFilter(t,id,ops){let P=2;for(const q of ops)P+=Math.abs(q.dx)+Math.abs(q.dy)+q.blur*2;t.rot&&(P+=Math.max(t.w,t.h)*.25);let f='<filter id="'+id+'" filterUnits="userSpaceOnUse" x="'+T(t.x-P,3)+'" y="'+T(t.y-P,3)+'" width="'+T(t.w+P*2,3)+'" height="'+T(t.h+P*2,3)+'" color-interpolation-filters="sRGB">',prev="SourceGraphic";ops.forEach((q,k)=>{const b=q.blur>0?'<feGaussianBlur in="'+prev+'" stdDeviation="'+T(q.blur/2,3)+'" result="b'+k+'"/>':"";f+=b+'<feOffset in="'+(b?"b"+k:prev)+'" dx="'+T(q.dx,4)+'" dy="'+T(q.dy,4)+'" result="o'+k+'"/><feFlood flood-color="'+O(q.color)+'" flood-opacity="'+q.opacity+'"/><feComposite in2="o'+k+'" operator="in" result="s'+k+'"/><feMerge result="a'+k+'"><feMergeNode in="s'+k+'"/><feMergeNode in="'+prev+'"/></feMerge>',prev="a"+k});return f+"</filter>"}
function glcFxShape(t){if(t.type==="map")return ci(t.props)?null:(()=>{const d=ps(t.props,t.w,t.h);return d?'<path d="'+d+'"/>':'<rect width="'+t.w+'" height="'+t.h+'"/>'})();if(t.type==="image")return zc(t,t.props.border?.radius||0);const rr=t.props?.radius||t.props?.border?.radius||0;return'<rect width="'+t.w+'" height="'+t.h+'" rx="'+rr+'"/>'}
function glcFxOver(t){const f=t.fx;if(!f||!(f.inner?.on||f.grain?.on))return"";const sh=glcFxShape(t);if(!sh)return"";const id=String(t.id).replace(/[^\w]/g,"");let d='<clipPath id="fxo-'+id+'">'+sh+"</clipPath>",b="";if(f.inner?.on){const c=f.inner,g=c.mode==="glow";d+='<filter id="fxi-'+id+'" x="-25%" y="-25%" width="150%" height="150%" color-interpolation-filters="sRGB"><feFlood flood-color="'+O(c.color)+'" flood-opacity="'+c.opacity+'" result="f"/><feComposite in="f" in2="SourceAlpha" operator="out" result="o"/><feGaussianBlur in="o" stdDeviation="'+T(Math.max(0,c.blur)/2,3)+'"/><feOffset dx="'+(g?0:c.dx)+'" dy="'+(g?0:c.dy)+'" result="b"/><feComposite in="b" in2="SourceAlpha" operator="in"/></filter>';b+=sh.replace(/\/>$/,' fill="#000" filter="url(#fxi-'+id+')"/>')}if(f.grain?.on){const c=f.grain,cl={paper:[.36,.26,.13],dark:[0,0,0],light:[1,1,1]}[c.color]||[.36,.26,.13];d+='<filter id="fxg-'+id+'" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="'+T(Math.max(.05,c.scale),3)+'" numOctaves="3" seed="7" stitchTiles="stitch"/><feColorMatrix type="matrix" values="0 0 0 0 '+cl[0]+" 0 0 0 0 "+cl[1]+" 0 0 0 0 "+cl[2]+' 1.6 0 0 0 -0.55"/></filter>';b+='<rect width="'+t.w+'" height="'+t.h+'" filter="url(#fxg-'+id+')" opacity="'+c.opacity+'"/>'}return"<defs>"+d+'</defs><g clip-path="url(#fxo-'+id+')" pointer-events="none">'+b+"</g>"}
function glcTone(t){const m=t.fx?.tone;if(!m?.on)return"";const a=[];m.grayscale&&a.push("grayscale("+m.grayscale+"%)");m.sepia&&a.push("sepia("+m.sepia+"%)");m.saturation&&a.push("saturate("+T(Math.max(0,1+m.saturation/100),3)+")");m.hue&&a.push("hue-rotate("+m.hue+"deg)");m.brightness&&a.push("brightness("+T(Math.max(0,1+m.brightness/100),3)+")");m.contrast&&a.push("contrast("+T(Math.max(0,1+m.contrast/100),3)+")");return a.join(" ")}
function glcToneAttr(t){const c=glcTone(t);return c?' style="filter:'+c+'"':""}
function glcTint(t){const m=t.fx?.tone;return m?.on&&m.tint&&m.tintOpacity>0?'<rect width="'+t.w+'" height="'+t.h+'" fill="'+O(m.tint)+'" opacity="'+m.tintOpacity+'" pointer-events="none"/>':""}
`.replace(/\n/g, '') + '\n' + fs.readFileSync(__dirname + '/lfx.js', 'utf8') + '\n' + fs.readFileSync(__dirname + '/lfx2.js', 'utf8') + '\n' + fs.readFileSync(__dirname + '/lfx3.js', 'utf8') + '\n' + fs.readFileSync(__dirname + '/lfx4.js', 'utf8') + '\n' + fs.readFileSync(__dirname + '/lfx5.js', 'utf8') + '\n' + fs.readFileSync(__dirname + '/lfx6.js', 'utf8') + '\n' + fs.readFileSync(__dirname + '/lfx7.js', 'utf8') + '\n' + fs.readFileSync(__dirname + '/lfx8.js', 'utf8') + '\n' + fs.readFileSync(__dirname + '/lfx9.js', 'utf8') + '\n' + fs.readFileSync(__dirname + '/lfx10.js', 'utf8') + '\n' + fs.readFileSync(__dirname + '/lfx11.js', 'utf8') + '\n' + fs.readFileSync(__dirname + '/lfx12.js', 'utf8') + '\n' + fs.readFileSync(__dirname + '/lfx13.js', 'utf8') + '\n';

rep('function hi(t,e={}){', HELPERS + 'function hi(t,e={}){', 'insert helpers');

// ---------- 1. circle / shaped map frame: clip the frame background too ----------
rep('d.style.background=i.props.background||"#fff";',
  'd.style.background=i.props.background||"#fff";{const sp=ps(i.props,i.w*e,i.h*e),mk=ci(i.props)?`url("${i.props.frameImage}")`:"";d.style.clipPath=sp&&!mk?`path("${sp}")`:"";if(d._mk!==mk){d._mk=mk;for(const f of["maskImage","webkitMaskImage"])d.style[f]=mk;for(const f of["maskSize","webkitMaskSize"])d.style[f]=mk?"100% 100%":"";for(const f of["maskRepeat","webkitMaskRepeat"])d.style[f]=mk?"no-repeat":""}d.style.filter=glcTone(i)}',
  'clip map frame background');

// ---------- 2. basemaps: load the full GeoLibre catalog before resolving / listing ----------
rep('const i=V1(r);let a;if(n==="klhk"', 'const i=V1(r);let a;String(n).startsWith("ctrl:")&&await os().catch(()=>{});if(n==="klhk"', 'ctrl basemap lazy load in Oa');
rep('r.addEventListener("click",()=>{const n=u("div",{class:`${s}-bmlist`})',
  'String(e.basemap||"").startsWith("ctrl:")&&!ni&&os().then(()=>{r.innerHTML=`${Gl(e.basemap)}<span>${O(f0(e.basemap))}</span>`}).catch(()=>{}),r.addEventListener("click",async()=>{await os().catch(z=>console.warn("[Layout Composer] basemap catalog",z));const n=u("div",{class:`${s}-bmlist`})',
  'picker waits for catalog');
rep('...a.length?a:as.map(d=>[`cat:${d[0]}`,d[1],d[2]])]',
  '...glcSortBm([...a,...as.filter(d=>!a.some(([x])=>x===`ctrl:${d[0]}`)).map(d=>[`cat:${d[0]}`,d[1],d[2]])])]',
  'merge catalogs');
rep('function Ec(){return(ni?.DEFAULT_BASEMAPS||[]).map(t=>[`ctrl:${t.id}`,t.name,t.category||t.provider||"Basemaps"])}',
  'function Ec(){return(ni?.DEFAULT_BASEMAPS||[]).map(t=>{const pv=String(t.provider||""),nm=String(t.name||t.id),P=pv?pv.charAt(0).toUpperCase()+pv.slice(1):"";const nk=["mapbox","maptiler","amazon","protomaps","tomtom","here"].includes(pv)&&!ha()[pv];return[`ctrl:${t.id}`,(P&&!nm.toLowerCase().includes(pv.toLowerCase().split(/[-_]/)[0])?`${nm} · ${P}`:nm)+(nk?" (API key)":""),t.category||P||"Basemaps"]})}function glcSortBm(l){const ord=["Street","Light","Dark","Imagery","Terrain","Outdoor","Marine","Regional","Artistic","Vector","3D","Cycling","Transport","Navigation","Labels","Traffic"],r=c=>{const i=ord.indexOf(c);return i<0?ord.length:i};return l.map((x,i)=>[x,i]).sort((a,b)=>r(a[0][2])-r(b[0][2])||String(a[0][2]).localeCompare(String(b[0][2]))||String(a[0][1]).localeCompare(String(b[0][1]))||a[1]-b[1]).map(x=>x[0])}',
  'basemap names + sort');
rep('if(d&&!`${m} ${v}`.toLowerCase().includes(d))continue;',
  'if(d&&!d.split(/\\s+/).every(w=>`${m} ${v} ${y}`.toLowerCase().includes(w)))continue;',
  'search by words + id');

// ---------- 3. item effects ----------
rep('function _a(t){return t.fx||(t.fx=l1()),t.fx}',
  'function _a(t){t.fx||(t.fx=l1());const d={...l1(),...glcFxDefaults()};for(const k in d)t.fx[k]||(t.fx[k]=d[k]);return t.fx}',
  'fx defaults');
rep('t.style.filter=i?.on?`drop-shadow(${T(i.dx*n,2)}px ${T(i.dy*n,2)}px ${T(i.blur*n,2)}px ${h1(i.color,i.opacity)})`:"";',
  't.style.filter=glcFxCss(e,n);{const bm=r?.blend?.mode;t.style.mixBlendMode=bm&&bm!=="normal"?bm:""}try{glcFadeCss(t,e)}catch(z){console.warn("[Layout Composer] fade",z)}',
  'editor css effects');
rep('if(n?.shadow?.on){const c=n.shadow;a+=`<filter id="fxs-${i}" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="${c.dx}" dy="${c.dy}" stdDeviation="${T(c.blur/2,3)}" flood-color="${O(c.color)}" flood-opacity="${c.opacity}"/></filter>`,o=` filter="url(#fxs-${i})"`}',
  '{const fo=glcFxOps(t);fo.length&&(a+=glcFxSvgFilter(t,`fxs-${i}`,fo),o=` filter="url(#fxs-${i})"`);const bm=n?.blend?.mode;bm&&bm!=="normal"&&(o+=` style="mix-blend-mode:${bm}"`)}',
  'export svg effects');
rep('return u1(t)+r(t,e)}catch(n){', 'return glcFadeWrap(t,u1(t)+r(t,e)+glcFxOver(t),e)}catch(n){', 'inner/grain overlay + fade mask');

// map tone on exported/snapshot image + tint overlay
rep('f&&(h+=`<image href="${f}" x="0" y="0" width="${n}" height="${i}" preserveAspectRatio="none"/>`)',
  'f&&(h+=`<image href="${f}" x="0" y="0" width="${n}" height="${i}" preserveAspectRatio="none"${glcToneAttr(t)}/>`+glcEblurImg(t,f,0,0,n,i))',
  'tone on export image');
rep('h+=`<image href="${d.src}" x="${T(d.x,3)}" y="${T(d.y,3)}" width="${T(d.w,3)}" height="${T(d.h,3)}" preserveAspectRatio="none"/>`',
  'h+=`<image href="${d.src}" x="${T(d.x,3)}" y="${T(d.y,3)}" width="${T(d.w,3)}" height="${T(d.h,3)}" preserveAspectRatio="none"${glcToneAttr(t)}/>`+glcEblurImg(t,d.src,d.x,d.y,d.w,d.h)',
  'tone on snapshot image');
rep('if(r.overview?.source){const f=Wt(r.overview.source);f&&f.type==="map"&&(h+=$c(t,f,r.overview))}',
  'h+=glcTint(t);if(r.overview?.source){const f=Wt(r.overview.source);f&&f.type==="map"&&(h+=$c(t,f,r.overview))}',
  'tint overlay');

// effects panel
const FXUI = String.raw`,Z(r,"glow.on","Outer glow / halo",{after:n}),r.glow.on?u("div",{class:${'`${s}-grid3`'}},k("Color",rt(r,"glow.color",{after:K})),k("Opacity",se(r,"glow.opacity",0,1,.05,{after:K})),k("Blur",G(r,"glow.blur",{min:0,step:.2,unit:"mm",after:K}))):null,Z(r,"long.on","Long shadow (raised / pseudo-3D)",{after:n}),r.long.on?u("div",{},u("div",{class:${'`${s}-grid2`'}},k("Color",rt(r,"long.color",{after:K})),k("Opacity",se(r,"long.opacity",0,1,.05,{after:K}))),u("div",{class:${'`${s}-grid2`'}},k("Length",G(r,"long.length",{min:0,max:30,step:.2,unit:"mm",after:K})),k("Angle",G(r,"long.angle",{min:-180,max:360,step:5,unit:"\xB0",after:K})))):null,Z(r,"inner.on","Inner shadow / inner glow / vignette",{after:n}),r.inner.on?u("div",{},k("Type",vt(r,"inner.mode",[["shadow","Inner shadow (depressed area)"],["glow","Inner glow / vignette (feathered edge)"]],{after:n})),u("div",{class:${'`${s}-grid2`'}},k("Color",rt(r,"inner.color",{after:K})),k("Opacity",se(r,"inner.opacity",0,1,.05,{after:K}))),r.inner.mode==="glow"?k("Size",G(r,"inner.blur",{min:0,step:.5,unit:"mm",after:K})):u("div",{class:${'`${s}-grid3`'}},k("Blur",G(r,"inner.blur",{min:0,step:.2,unit:"mm",after:K})),k("X",G(r,"inner.dx",{step:.2,unit:"mm",after:K})),k("Y",G(r,"inner.dy",{step:.2,unit:"mm",after:K})))):null,Z(r,"grain.on","Paper texture / grain",{after:n}),r.grain.on?u("div",{class:${'`${s}-grid3`'}},k("Tone",vt(r,"grain.color",[["paper","Paper"],["dark","Dark"],["light","Light"]],{after:K})),k("Opacity",se(r,"grain.opacity",0,1,.05,{after:K})),k("Scale",G(r,"grain.scale",{min:.05,max:4,step:.05,after:K}))):null,Z(r,"fade.on","Fade edges / vignette to the page (soft white edges)",{after:n}),r.fade.on?u("div",{class:${'`${s}-grid2`'}},k("Shape",vt(r,"fade.shape",[["frame","Frame shape"],["rect","Rectangle"],["ellipse","Round / ellipse"]],{after:K})),k("Width",G(r,"fade.size",{min:0,max:300,step:.5,unit:"mm",after:K}))):null,Z(r,"eblur.on","Blur the edges (tilt-shift / depth of field)",{after:n}),r.eblur.on?u("div",{class:${'`${s}-grid3`'}},k("Shape",vt(r,"eblur.shape",[["frame","Frame shape"],["rect","Rectangle"],["ellipse","Round / ellipse"]],{after:K})),k("Width",G(r,"eblur.size",{min:0,max:300,step:.5,unit:"mm",after:K})),k("Blur",G(r,"eblur.amount",{min:0,max:20,step:.25,unit:"mm",after:K}))):null,k("Blend mode",vt(r,"blend.mode",[["normal","Normal"],["multiply","Multiply"],["screen","Screen"],["overlay","Overlay"],["darken","Darken"],["lighten","Lighten"],["color-burn","Color burn"],["color-dodge","Color dodge"],["soft-light","Soft light"],["hard-light","Hard light"],["difference","Difference"],["luminosity","Luminosity"]],{after:K})),t.type==="map"?Z(r,"tone.on","Map color effects (grayscale, sepia, tint\u2026)",{after:n}):null,t.type==="map"&&r.tone.on?u("div",{},k("Grayscale",se(r,"tone.grayscale",0,100,5,{after:K})),k("Sepia",se(r,"tone.sepia",0,100,5,{after:K})),k("Saturation",se(r,"tone.saturation",-100,100,5,{after:K})),k("Brightness",se(r,"tone.brightness",-100,100,5,{after:K})),k("Contrast",se(r,"tone.contrast",-100,100,5,{after:K})),k("Hue",se(r,"tone.hue",-180,180,5,{after:K})),u("div",{class:${'`${s}-grid2`'}},k("Tint",rt(r,"tone.tint",{allowNone:!0,after:K})),k("Tint opacity",se(r,"tone.tintOpacity",0,1,.05,{after:K})))):null`;
const PRESETS = String.raw`glcFxCatBtn(t,glcFxPresetList(t)),`;
rep('return[nt("Effects",[Z(r,"shadow.on","Drop shadow",{after:n}),', 'return[nt("Effects",[' + PRESETS + 'Z(r,"shadow.on","Drop shadow",{after:n}),', 'effect presets');
rep(',r.glass.on?Z(r,"glass.border","Light edge",{after:K}):null],r.shadow.on||r.glass.on)',
  ',r.glass.on?Z(r,"glass.border","Light edge",{after:K}):null' + FXUI + '],r.shadow.on||r.glass.on||r.glow.on||r.long.on||r.inner.on||r.grain.on||r.fade?.on||r.eblur?.on||r.tone?.on||r.blend?.mode!=="normal")',
  'effects panel controls');

// ---------- 4. per-layer effects in map frames ----------
rep('function js(t,e){t.projection={type:"mercator"};',
  'function js(t,e){t.projection={type:"mercator"};try{glcLayerFx(t,e)}catch(z){console.warn("[Layout Composer] layer effects",z)}', 'layer fx in style');
rep('|${(t.props.layerOrder||[]).join(",")}`}function Us(',
  '|${(t.props.layerOrder||[]).join(",")}|${JSON.stringify(t.props.layerFx||{})}`}function Us(', 'style key includes layer fx');
rep('c,u("span",{class:`${s}-tocname`},l.name||o)', 'c,glcLayerFxBtn(t,o),u("span",{class:`${s}-tocname`},l.name||o)', 'layer fx button (Layers section)');
rep('o,u("span",{class:`${s}-tocname`},a.name||i));', 'o,glcLayerFxBtn(t,i),u("span",{class:`${s}-tocname`},a.name||i));', 'layer fx button (legend/items list)');

// raster basemaps from the catalog failed: setBasemap ran before the hidden map's style loaded
rep('l=new n.BasemapControl(i),l.onAdd(o),await l.setBasemap(t);',
  'await new Promise(z=>{if(o.isStyleLoaded())return z();o.once("load",z),setTimeout(z,5e3)}),l=new n.BasemapControl(i),l.onAdd(o),await Promise.race([l.setBasemap(t),new Promise((z,j)=>setTimeout(()=>j(new Error(`basemap ${t} timed out`)),15e3))]);',
  'wait hidden map load');

// raster catalog basemaps: build the style straight from the catalog entry (no hidden map)
rep('async function Ic(t){const e=ai(t),r=ha(),',
  'function glcRasterStyle(e,r){const k=r[e.provider]||"",S=e.source,fix=x=>k?x.replace(/\\{api-key\\}/g,encodeURIComponent(k)):x.replace(/[?&][\\w-]+=\\{api-key\\}/g,"").replace(/\\{api-key\\}/g,""),src={type:"raster",tiles:S.tiles.map(fix),tileSize:S.tileSize||256,attribution:S.attribution||e.attribution||"",maxzoom:S.maxzoom||e.maxzoom||19};S.minzoom!=null&&(src.minzoom=S.minzoom);S.scheme&&(src.scheme=S.scheme);let sp;try{sp=Ct()?.getStyle()?.sprite}catch{}const st={version:8,sources:{"glc-raster-base":src},layers:[{id:"glc-raster-base",type:"raster",source:"glc-raster-base"}]};sp&&(st.sprite=sp);return st}async function Ic(t){const e=ai(t),r=ha();if(e?.source?.type==="raster"&&Array.isArray(e.source.tiles))return glcRasterStyle(e,r);if(e?.source?.type==="style"&&typeof e.source.url=="string"&&/^https?:/.test(e.source.url)&&!["mapbox","amazon","google"].includes(e.provider)){const k=r[e.provider]||"";if(/\\{api-key\\}/.test(e.source.url)&&!k)return it(`Basemap ${e.name} needs a ${e.provider} API key (Basemap > API keys).`,"warn"),null;try{return await $s(e.source.url.replace(/\\{api-key\\}/g,encodeURIComponent(k)))}catch(z){return console.warn("[Layout Composer] basemap failed to load",z),it(`Basemap ${e.name} could not load.`,"warn"),null}}const ',
  'raster basemaps direct');


// ---------- 5. live sync with the GeoLibre map + legend symbol shapes ----------
rep('class:`${s}-body`},l,h,d)', 'class:`${s}-body`},l,h,d,glcRail())', 'side rail');
rep('const i=Array.isArray(t[n])?t[n]:[t[n]];typeof t[n+1]=="string"&&r.push({label:i.join(", "),color:t[n+1]})', 'const i=Array.isArray(t[n])?t[n]:[t[n]];typeof t[n+1]=="string"&&r.push({label:(typeof glcSymLabel==="function"&&glcSymLabel(i))||i.join(", "),color:t[n+1]})', 'legend class labels');
rep('...[["insert","Insert"],["format","Format"],["layout2","Table Layout"],["maptools","Map Tools"]].map(', '...[["insert","Add"],["draw","Draw"],["format","Style"],["view","View"],["layout2","Table Layout"]].map(', 'ribbon tabs');
rep('d.dataset.rtab==="format"&&(d.textContent=o?"Table Design":l?"Map Frame":"Format")', 'd.dataset.rtab==="format"&&(d.textContent=o?"Table":l?"Frame":"Style")', 'tab labels');
rep('const c=p.ribbonTab==="maptools"?"maptools":', 'const c=p.ribbonTab==="view"?"view":p.ribbonTab==="draw"?"draw":p.ribbonTab==="maptools"?"maptools":', 'draw tab key');
rep('if(l&&c!=="insert"){t.append(...$0(r,', 'if(c==="view"){t.append(...glcViewRibbon());return}if(c==="draw"){t.append(...glcDrawRibbon());return}if(l&&c!=="insert"){t.append(...$0(r,', 'draw ribbon');
rep('function Qn(){Qt(),p.ui.root.querySelector(', 'function Qn(){if(typeof glcExportWin==="function")return glcExportWin();Qt(),p.ui.root.querySelector(', 'export window');
rep('function Qi(t){const e=u("input",{type:"file",accept:"image/*"});', 'function Qi(t){if(typeof glcImgInto==="function")return glcImgInto(t);const e=u("input",{type:"file",accept:"image/*"});', 'image formats');
rep('function _e(t,e){if(p.lastDownload={blob:t,filename:e,time:Date.now()},', 'function _e(t,e){if(p._glcExporting&&typeof glcWriteOut==="function"){p.lastDownload={blob:t,filename:e,time:Date.now()};glcWriteOut(t,e);return}if(p.lastDownload={blob:t,filename:e,time:Date.now()},', 'export folder');
rep('fill="none" stroke="#38bdf8" stroke-width="${.6/p.zoom}"', 'fill="none" stroke="${typeof glcPrefV==="function"?glcPrefV("marginC"):"#38bdf8"}" stroke-width="${typeof glcPrefV==="function"?glcPrefV("marginW"):.2}"${typeof glcPrefV==="function"&&!glcPrefV("marginDash")?\' data-solid="1"\':""}', 'margin line pref');
rep('if(p.tab==="page")t.append(...w0());', 'if(p.tab==="page")t.append(...(typeof glcPanelPaper==="function"?glcPanelPaper():w0()));', 'page tab merged');
rep('let n=r&&r.items.length?r:Object.values(p.library.layouts).find(a=>!a.items.length);', 'let n=r||Object.values(p.library.layouts).sort((a,b)=>(b.updated||0)-(a.updated||0))[0];', 'reopen last layout');
rep('function gt(){const t=p.ui.props;if(!t||!p.doc)return;', 'function gt(){const t=p.ui.props;if(!t||!p.doc)return;try{glcRailSync()}catch(z){}', 'rail sync');rep('function oe({props:t=!0}={}){!p.open||!p.doc||(', 'function oe({props:t=!0}={}){!p.open||!p.doc||(glcWatchMap(),', 'watch main map styles');
rep('return l?{...o,label:l.userLabel?l.label:o.label,userLabel:l.userLabel,hidden:l.hidden}:o', 'return l?{...o,label:l.userLabel?l.label:o.label,userLabel:l.userLabel,hidden:l.hidden,shape:l.shape,icon:l.icon}:o', 'legend keeps symbol shapes on sync');
rep('v.e.kind!=="group"&&(n+=ma(v.e.patch,x,g+(v.height-e.patchH)/2,e.patchW,e.patchH))', 'v.e.kind!=="group"&&(n+=glcPatch(v.e,x,g+(v.height-e.patchH)/2,e.patchW,e.patchH,e))', 'legend render shapes');
rep('html:`<svg width="22" height="14" viewBox="0 0 ${e.patchW} ${e.patchH}">${ma(d.patch,0,0,e.patchW,e.patchH)}</svg>`}),v=u(', 'html:glcSwatch(d,e)}),v=u(', 'legend list swatch');
rep('m.innerHTML=`<svg width="22" height="14" viewBox="0 0 ${e.patchW} ${e.patchH}">${ma(d.patch,0,0,e.patchW,e.patchH)}</svg>`});const x=q(', 'm.innerHTML=glcSwatch(d,e)});const x=q(', 'legend list swatch on color');
rep('g.append(I,y,m,v,b||u("span"),x,_,Q)', 'd.kind!=="group"&&glcShapeHook(d,m,e),g.append(I,y,m,v,b||u("span"),x,_,Q)', 'legend shape picker');
rep('{title:"Fit the box height to the legend content"})),k("Title",$t(t,i("title"))),', '{title:"Fit the box height to the legend content"})),k("Symbol shape",vt(e,"patchShape",glcShapeList().filter(x=>x[0]!=="image"),{after:()=>{K(),gt()}})),k("Title",$t(t,i("title"))),', 'legend default shape');
// version
rep('if(n==="tanggal"||n==="date")return _c();','if(n==="tanggal"||n==="date")return _c();if(n==="created"||n==="dibuat")return glcCreated(r);','created token');
rep('function yr(t="Layout 1"){return{id:me("lay"),name:t,','function yr(t="Layout 1"){return{id:me("lay"),name:t,created:Date.now(),','created stamp');
rep('Built-in: {date}, {year},','Built-in: {date} (today), {created} (date the layout was made, {created:id} / {created:iso}), {year},','created help');

// ---------- 1.14: legend, grid labels on shaped frames, basemaps, autosave, no map-tools dock ----------
rep('if(!r||!r.isStyleLoaded?.())return null;const n=r.getStyle(),i=new Set,a=new Map;','if(!r||!r.isStyleLoaded?.()||r.loaded&&!r.loaded())return null;const n=r.getStyle(),i=new Set,a=new Map;','legend visible-only waits for the frame');
rep('function Z1(t,e){const r=K1(t);if(!r)return e;','function Z1(t,e){const r=K1(t);if(!r)return e;return glcLegKeep(e,r);','legend visible-only keeps stale colours');
rep('legend:{label:"Legend",icon:"list",size:[60,50],defaults:()=>({title:"LEGEND",','legend:{label:"Legend",icon:"list",size:[60,50],defaults:()=>({visibleOnly:!0,orient:"vertical",textGap:2,title:"LEGEND",','legend defaults');
rep('function ya(t){const e=t.props,r=e.padding;','function ya(t){if(typeof glcLegendSvg==="function")return glcLegendSvg(t);const e=t.props,r=e.padding;','legend renderer');
rep('S=ms(i);','S=(typeof glcDataRange==="function"&&glcDataRange(i))||ms(i);','raster legend actual range');
rep('r.grid?.show&&!o&&!l&&(h+=Wc(t))','r.grid?.show&&!l&&(h+=o?glcShapeGridLabels(t,o):Wc(t))','grid labels on shaped frames');
rep('function ql(t){const e=t.props,','function ql(t){if(typeof glcBmPicker==="function")return glcBmPicker(t);const e=t.props,','GeoLibre basemap picker');
rep('n=t.props.basemap||"geolibre";if(n==="geolibre")return js(r,t);','n=glcBmLegacy(t.props.basemap||"geolibre");if(n==="geolibre")return js(r,t);','legacy basemaps');
rep('it("Autosave failed \\u2014 an image/logo is probably too large. Use Save as JSON instead.","warn")','glcSaveFallback()','silent autosave fallback');
rep('localStorage.setItem(Wo,JSON.stringify(p.library))}','localStorage.setItem(Wo,JSON.stringify(p.library)),glcSaveOk()}','autosave ok stamp');
rep('function Bd(){if(!p.library){if(p.library=Ac()||','function Bd(){if(!p.library){glcIdbRestoreLater();if(p.library=Ac()||','restore backup');
rep('nt("Layout",[u("div",{class:`${s}-grid2`},k("Columns"','nt("Layout",[k("Orientation",At(t,i("orient"),[["vertical","Vertical"],["horizontal","Horizontal"]])),glcLegShapeGrid(t),u("div",{class:`${s}-grid2`},k("Columns"','legend orientation + shapes');
rep('k("Row gap",G(t,i("rowGap"),{min:0,step:.2,unit:"mm"})),','k("Row gap",G(t,i("rowGap"),{min:0,step:.2,unit:"mm"})),k("Symbol to text",G(t,i("textGap"),{min:0,step:.2,unit:"mm"})),','legend text gap');
rep('k("Entry font",he(t,i("itemFont")))],!1),nt("Background & Border"','k("Entry font",he(t,i("itemFont")))],!0),nt("Background & Border"','legend layout open');
rep('k("Symbol shape",vt(e,"patchShape",glcShapeList().filter(x=>x[0]!=="image"),{after:()=>{K(),gt()}})),','','old shape select');
{const i=src.indexOf('{type:"submenu",id:"maptools",'),j=src.indexOf('{type:"separator",id:"s2"},',i);if(i<0||j<0||j-i>500)throw new Error('menu');src=src.slice(0,i)+src.slice(j+'{type:"separator",id:"s2"},'.length);console.log('ok map tools menu')}
rep('Vo(),on(),Wn().open&&!uo("data")&&setTimeout(()=>!p.open&&Xr("data"),1500)','0','no map tools dock');
rep('onSelect:()=>{if(p.open)return Xr("layout",!0);Wn().open||gc(),setTimeout(()=>Xr("data",!0),200)}','onSelect:()=>{p.open?Xr("layout",!0):Ji()}','tour');

rep('a.glyphs||(a.glyphs=r.glyphs),Object.assign(a.sources,i.sources),a.layers.push(...i.layers),js(a,t)}','a.glyphs||(a.glyphs=r.glyphs),Object.assign(a.sources,i.sources),a.layers.push(...i.layers),js(glcStyleClean(a),t)}','frame style glyphs');
rep('C.other&&(r[r.length-1].hidden=!0)','C.other&&(r[r.length-1].other=!0)','legend other shown');
rep('function hd(t,e,r,n,i){','function hd(t,e,r,n,i){const W0=t.width,H0=t.height;hd0(t,e,r,n,i);try{glcScaleItems(W0,H0,t)}catch(z){console.warn("[Layout Composer] scale items",z)}}function hd0(t,e,r,n,i){','page size scales items');
rep('fill="currentColor"><path d="M10 4h9v2h-2v14h-2V6h-2v14h-2v-8a4 4 0 1 1 0-8z"/>','fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M17 4v16M13 4v16M19 4h-9a4 4 0 0 0 0 8h3"/>','icon para outline');
rep('north:\'<path d="M12 3l5.5 15L12 14.6z" fill="currentColor"/>','north:\'','icon north outline');
rep('<circle cx="15.5" cy="9" r="1.7" fill="currentColor"/>','<circle cx="15.5" cy="9" r="1.7" fill="none" stroke="currentColor" stroke-width="1.6"/>','icon image outline');
rep('${t.svg("currentColor","currentColor")}','${glcOutlineSvg(t.svg("currentColor","currentColor"))}','marker gallery outline');
rep('fill:"currentColor",fillOpacity:.25,stroke:"currentColor"','fill:"none",fillOpacity:0,stroke:"currentColor"','shape gallery outline');
rep('function Oe(){const t=p.ui.itemList;t.innerHTML="";','function Oe(){const t=p.ui.itemList;if(!t)return;const SG=glcOeSig();if(SG&&SG===p._glcOeSig&&t.childElementCount&&!t.querySelector("input."+s+"-input"))return;p._glcOeSig=SG;const SC=glcScrollSave(t);Oe0();try{glcTocSync();glcTocGroups();glcTocMore()}catch(z){}glcScrollRestore(SC)}function Oe0(){const t=p.ui.itemList;t.innerHTML="";','stable contents');
rep('n.push(u("span",{class:`${s}-qlabel`},"1 :"),a),','','ribbon scale to footer');
rep('return[L,P,N,j,H]}','return[L,N,j,H]}','props scale to footer');
rep('k("Scale  1 :",o,l),Z(t,i("scaleLock"),"Lock scale (zoom stays fixed when panning/resizing)",{onSet:g=>D(()=>e.scaleLock=g?ne(t):0)}),','','props map view scale to footer');
rep('activate(t,e={}){p.app=t;','activate(t,e={}){p.app=t;try{glcUiTick(!!e.embedded)}catch{}','ui tick');
rep('deactivate(t){en();','deactivate(t){en();try{glcUiStop()}catch{}','ui stop');
rep('a.append(c?ht("Rename\\u2026"','a.append(...[c?ht("Rename\\u2026"','ctx menu no null 1');
rep('ht("Delete",cr,{kbd:"Del",iconName:"trash",danger:!0}))}else a.append(','ht("Delete",cr,{kbd:"Del",iconName:"trash",danger:!0})].filter(Boolean))}else a.append(','ctx menu no null 2');
rep('qo="1.11.0"', 'qo="1.15.1"', 'version');

{const a='return typeof t[t.length-1]=="string"&&r.push({label:"Other",color:t[t.length-1],other:!0}),{classes:r}}',b='return typeof t[t.length-1]=="string"&&!/^rgba\\([^)]*,\\s*0\\)$/.test(t[t.length-1])&&r.push({label:"Other",color:t[t.length-1],other:!0}),{classes:r}}';console.log("other x"+(src.split(a).length-1));src=src.split(a).join(b)}
/*NO-EMDASH*/src=src.split(' \u2014 ').join(': ').split('\u2014').join('-').split(' \\u2014 ').join(': ').split('\\u2014').join('-');
/*NO-INSTITUTION*/[['"SK MENLHK No. 399 Tahun 2024 tentang Standar Penyebarluasan IGT LHK, Lampiran II"','"SK No. 399 Tahun 2024, Lampiran II"'],['"KLHK / RBI (SK 399)"','"RBI (SK 399)"'],['"KLHK / RBI + hillshade"','"RBI (SK 399) + hillshade"'],['`No KLHK theme ${e}`','`No SK 399 theme ${e}`'],['"Peta KLHK"','"Peta Tematik"'],['"KLHK (SK 399/2024)"','"SK 399/2024"'],['name:`KLHK 1:','name:`SK 399 1:'],['"cm on paper (KLHK)"','"cm on paper (SK 399)"'],['["KLHK (U)",','["SK 399 (U)",'],['["KLHK 1:','["SK 399 1:'],['Distinct 200, KLHK, Plotly','Distinct 200, SK 399, Plotly'],['"KLHK: official class colours"','"SK 399: standard class colours"'],['matched to KLHK colours','matched to SK 399 colours']].forEach(([a,b])=>{const n=src.split(a).length-1;if(!n)console.log('NOINST miss',a);src=src.split(a).join(b)});{const left=src.match(/[^\w]KLHK[^\w]|MENLHK|IGT LHK/g);console.log('institution left',left?left.length:0)}
fs.writeFileSync(FILE, src);
console.log('written', src.length);
