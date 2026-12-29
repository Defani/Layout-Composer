import re,sys,json
import os
R=os.path.dirname(os.path.abspath(__file__)).replace('\\','/')+'/'
t=open(R+'base-1.16.2.js',encoding='utf8',newline='').read()
def r(a,b,n=1,label=''):
    global t
    c=t.count(a)
    if c!=n: print('!!',c,'x',(label or a)[:110].encode('ascii','replace').decode()); sys.exit(1)
    t=t.replace(a,b)
VER='1.17.0'
r('qo="1.16.2"',f'qo="{VER}"')
# blocks
m='// ---------------------------------------------------------------- lens (magnifier frame)\n'
r(m,''.join(open(R+'src117/'+f,encoding='utf8').read() for f in ('a_proj.js','b_ui.js','c_them.js','d_ruler.js','e_draw.js','f_paint.js','g_image.js','h_box.js','i_cbar.js','j_out.js'))+'\n'+m)
# switch
i=t.index('function glcSwitchEl(main){const w=u("div",{class:s+"-dvswitch"'); j=t.index('\n',i); t=t[:i]+t[j+1:]
r('const L=R.querySelector("."+s+"-left");L&&!L.querySelector(":scope>."+s+"-dvswitch")&&L.prepend(glcSwitchEl(!1));const st=R.querySelector("."+s+"-status");','const st=R.querySelector("."+s+"-status");st&&!st.querySelector("."+s+"-vsw")&&st.prepend(glcSwitchEl(!1));')
i=t.index('if(!glcUiEmb){const m=Ct?.()'); j=t.index('}catch(e){}}',i); t=t[:i]+'glcSwitchStep(on,glcUiEmb)'+t[j:]
r('document.querySelectorAll("."+s+"-dvswitch-main").forEach(e=>e.remove())','document.querySelectorAll("."+s+"-vsw-main").forEach(e=>e.remove())')
i=t.index('const r=e.embedded?null:t.registerToolbarMenu?.({'); j=t.index('let n=0;const i=()=>',i); t=t[:i]+t[j:]
# projection
r('k("View as", glcProjSeg(t))','k("Projection", glcProjSel(t))')
r('Drawn as vectors from your GeoLibre layers (fills, lines, circles). Basemaps and rasters have no curved version, so they are left out. The grid is drawn as a graticule.','Layers stay vector. The basemap and rasters are bent to the projection. The grid is drawn as a graticule.')
r('g.rim ? u("div", { class: `${s}-grid2` }, k("Color", rt(t, i("rimColor"))), k("Width", G(t, i("rimWidth"), { min: 0.05, step: 0.05, unit: "mm" }))) : null, u("p", { class: `${s}-muted` }, "Layers stay','g.rim ? u("div", { class: `${s}-grid2` }, k("Color", rt(t, i("rimColor"))), k("Width", G(t, i("rimWidth"), { min: 0.05, step: 0.05, unit: "mm" }))) : null, Z(t, "props.baseLabels", "Basemap labels"), u("p", { class: `${s}-muted` }, "Layers stay')
r('[glcWrap(X(x / F(a)[0] / d,','[glcWrap(X(x / Math.max(1e-6, F(a)[0]) / d,')
r("function glcWorldSyncAll() { for (const t of p.doc?.items || []) if (t.type === \"map\" && t.props.view?.world)","function glcWorldSyncAll() { for (const t of p.doc?.items || []) if (t.type === \"map\" && t.props.view?.fit) try { glcFitSync(t); } catch (z) { console.warn(\"[Layout Composer] fit\", z); } for (const t of p.doc?.items || []) if (t.type === \"map\" && t.props.view?.world)")
r('const e = t.props, w = !!e.view.world, c = e.view.center;','const e = t.props, w = !!e.view.world, c = e.view.center, kf = e.view.fit, keep = w || e.source === "snapshot" ? null : e.view.fit?.b || (() => { try { const b = cn(t).bounds(); return b.east - b.west < 170 && b.east > b.west ? b : null; } catch { return null; } })();')
r('zoom: 0, bearing: 0 }, glcFitWorld(t);\n  });','zoom: 0, bearing: 0 }, glcFitWorld(t);\n    if (keep) { const f = glcFitView(t, keep, kf ? kf.pad : 0), n = { ...f }; kf && (n.fit = { ...kf, w: t.w, h: t.h, c: [...n.center], z: n.zoom, p: v }), delete e.view.world, e.view = n; e.scaleLock = 0; }\n  });')
r('if (!["fill", "fill-extrusion", "line", "circle"].includes(l.type)) continue;','if (!["fill", "fill-extrusion", "line", "circle"].includes(l.type)) continue;\n    if (id2 !== gid) { h += gid ? "</g>" : ""; const fx = glcProjFx(fxs[id2], `pfx-${String(t.id).replace(/[^\\w]/g, "")}-${gn2++}`); h += `${fx[0]}<g${fx[1]}>`, gid = id2; }')
r('let h = `<path d="${sp}" fill="${g.ocean ? O(g.ocean) : "none"}"/>`;','const sea = `<path d="${sp}" fill="${g.ocean ? O(g.ocean) : "none"}"/>`;\n  let h = "", gid = "", gn2 = 0;')
r('  g.rim && (h += `<path d="${sp}" fill="none" stroke="${O(g.rimColor)}" stroke-width="${g.rimWidth}"/>`);\n  glcProjCache.set(t.id, { key, svg: h }), glcProjCache.size > 12 && glcProjCache.delete(glcProjCache.keys().next().value);\n  return h;','  gid && (h += "</g>"), h += glcProjLabels(t, c, L, F);\n  g.rim && (h += `<path d="${sp}" fill="none" stroke="${O(g.rimColor)}" stroke-width="${g.rimWidth}"/>`);\n  glcProjCache.set(t.id, { key, sea, svg: h }), glcProjCache.size > 12 && glcProjCache.delete(glcProjCache.keys().next().value);\n  return sea + glcPBImg(t, hi3) + h;')
r('if (hit?.key === key) return hit.svg;','if (hit?.key === key) return hit.sea + glcPBImg(t, hi3) + hit.svg;')
r('function glcProjLayers(t) {','function glcProjLayers(t, hi3) {')
r('let L = glcDataLayers().filter(([, i]) => !hid.has(i));','let L = t.props.noLayers ? [] : glcDataLayers().filter(([l, i]) => !hid.has(i) && !l.metadata?.["glc:fx"]);')
r('L.map(([l, i]) => [i, l.id, l.type, l.paint, l.filter, F.get(i).length','fxs, L.map(([l, i]) => [i, l.id, l.type, l.paint, l.type === "symbol" ? l.layout : 0, l.filter, F.get(i).length')
r('h+=glcProjLayers(t)+glcTint(t)+glcGlobeOver(t);','h+=glcProjLayers(t,e.export?e.mapImages?.get(t.id):null)+glcTint(t)+glcGlobeOver(t)+glcThemDraw(t);')
r('const f=e.mapImages?.get(t.id);f&&(h+=`<image','const f=e.mapImages?.get(t.id);f&&!glcIsProj(t)&&(h+=`<image')
r('${glcProjLayers(d)}</svg>','${glcProjLayers(d,r?.get(d.id))}</svg>')
r('async function Na(t,e,r){if(glcIsProj(t))return null;','async function Na(t,e,r){if(glcIsProj(t))return glcPBRender(t,e);')
r('async function Na(t,e,r){','async function Na(t,e,r){if(t.type==="map"&&glcIsProj(t)&&!_n())return"none";')
# mercator scale helpers
r('function hn(t){const e=t.props.view;return Yn*Math.cos(e.center[1]*Math.PI/180)','function hn(t){const e=t.props.view;return Yn*Math.cos(glcScLat(t)*Math.PI/180)')
r('Le(t,{zoom:Ce(v,t.props.view.center[1])','Le(t,{zoom:Ce(v,glcScLat(t))')
r('r.props.view.zoom=Ce(r.props.scaleLock,r.props.view.center[1])','r.props.view.zoom=Ce(r.props.scaleLock,glcScLat(r))')
r('Le(t,{zoom:Ce(o,t.props.view.center[1])','Le(t,{zoom:Ce(o,glcScLat(t))')
r('Le(t,{zoom:Ce(V,r.view.center[1])','Le(t,{zoom:Ce(V,glcScLat(t))',2)
r('Le(r,{zoom:Ce(e,r.props.view.center[1])','Le(r,{zoom:Ce(e,glcScLat(r))')
# fits
i=t.index('function Ne(t){try{const e=p.app?.getLayerFeatures?.(t)||[];let r=1/0'); j=t.index('function kh(t,e){',i); t=t[:i]+'function Ne(t){try{return glcFeatExt(Ue(t))}catch{return null}}'+t[j:]
i=t.index('function kh(t,e){const r=Ne(e);'); j=t.index('const yl="glc:local-fonts"',i); t=t[:i]+'function kh(t,e){const r=Ne(e);if(!r)return it("That layer has no readable features (rasters and tile layers can\'t be measured).","warn");glcZoomTo(t,r)}'+t[j:]
i=t.index('function vo(t){let e=null;for(const a of de())'); j=t.index('function eu(t){',i); t=t[:i]+'function vo(t){const e=glcJoinExt(de().filter(a=>a.visible!==!1).map(a=>Ne(a.id)));if(!e)return it("No layer extents available: use Match GeoLibre view instead.","warn");glcZoomTo(t,e)}'+t[j:]
i=t.index('function vd(t,e){const r=Ne(e);if(!r)return it("That layer has no extent.","warn")'); j=t.index('function _u(t,e,r){',i); t=t[:i]+'function vd(t,e){glcZoomTo(t,Ne(e))}'+t[j:]
# inset: layers off
r('const r=e.props.hiddenLayers||[];for(const n of r)','const r=e.props.noLayers?de().map(n=>n.id):e.props.hiddenLayers||[];for(const n of r)')
r('${(t.props.hiddenLayers||[]).join(",")}|${(t.props.layerOrder','${t.props.noLayers?"x":""}${(t.props.hiddenLayers||[]).join(",")}|${(t.props.layerOrder')
r('return nt("Layers",[n.length?a:','return nt("Layers",[Z(t,"props.noLayers","Location only: hide all layers",{onSet:o=>{D(()=>{e.noLayers=o}),gt()}}),e.noLayers?null:n.length?a:')
r('u("div",{class:`${s}-grid2`},Ot("Show all",()=>D(()=>e.hiddenLayers=[]),{})','e.noLayers?null:u("div",{class:`${s}-grid2`},Ot("Show all",()=>D(()=>e.hiddenLayers=[]),{})')
r('[u("p",{class:`${s}-muted`},"For inset maps: show another map\'s extent on this map."),','[u("p",{class:`${s}-muted`},"For inset maps: show another map\'s extent on this map."),Z(t,"props.noLayers","Location only: hide all layers",{onSet:o=>{D(()=>{t.props.noLayers=o}),gt()}}),')
# panels / ribbon
r('glcVlabPanel(t),Td(t),','glcThemPanel(t),glcVlabPanel(t),Td(t),')
r('...glcProjCtl(t),k("Background"','Ot("Extent by coordinates\\u2026",()=>glcExtDlg(t),{iconName:"goto",title:"Type the extent in WGS 84, UTM, LV95 or another CRS"}),...glcProjCtl(t),k("Background"')
r('t.append(...$0(r,c==="layout2"?"grid":"frame"),...c==="layout2"?[]:[Rd()],...Ui(r));return','{const g=$0(r,c==="layout2"?"grid":"frame"),e=c==="layout2"?null:glcRibbonExt(r);e&&g.splice(1,0,e);t.append(...g,...Ui(r))}return')
r('y(ql(t),glcGlobeBtn(t))','y(ql(t))')
r('return[grp("Show",tg("Rulers"','return[grp("Quality",tg("Map check",\'<path d="M9 4h6v3H9z"/><path d="M15 5h4v16H5V5h4"/><path d="m8.5 14 2.5 2.5 4.5-5"/>\',!1,()=>glcCheckWin(),"Check the layout against common map design rules, and preview colour-blind vision")),grp("Show",tg("Rulers"')
# map series removed from the interface
r('u("span",{class:`${s}-seriesnav`}),','')
r('["Page Up / Page Down","Previous / next map series page"],','')
# classes
r('b=[];if(st.method==="equal"){const a=v[0],z=v[v.length-1];for(let i=0;i<n;i++)b.push(a+(z-a)*i/n)}else for(let i=0;i<n;i++)b.push(v[Math.floor(i*v.length/n)]);','b=glcBreaks(v,n,st.method);')
r('const f=st.field,v=fe.map(x=>Number(x?.properties?.[f])).filter(Number.isFinite)','const f=st.field,nb=st.norm&&fe.some(x=>x?.properties&&st.norm in x.properties)&&st.norm!==f?st.norm:"",v=fe.map(x=>nb?glcRatio(x,f,nb):x?.properties?.[f]==null||x.properties[f]===""?NaN:Number(x.properties[f])).filter(Number.isFinite)')
r('ex=["step",["to-number",["get",f],b[0]],c[0]]','ex=["step",nb?["/",["to-number",["get",f],0],["max",["to-number",["get",nb],0],1e-9]]:["to-number",["get",f],b[0]],c[0]]')
r('for(let i=1;i<n;i++)ex.push(T(b[i],6),c[i]);','for(let i=1;i<n;i++)ex.push(Number(b[i].toPrecision(7)),c[i]);')
r('info=n+" classes of "+f}else{','info=n+" classes of "+f+(nb?" / "+nb:"")}else{')
r('sel([["quantile","Quantile"],["equal","Equal interval"]],st.method,v=>st.method=v))):null,','sel([["quantile","Quantile"],["jenks","Natural breaks"],["equal","Equal interval"],["std","Standard deviation"]],st.method,v=>st.method=v))):null,st.mode==="grad"?u("label",{class:s+"-flyfield"},u("span",{title:"Turns totals into rates or densities, so areas can be compared"},"Divide by"),sel([["","Nothing (already a rate)"],...fs.filter(f=>f.numeric&&f.name!==st.field).map(f=>[f.name,f.name])],st.norm||"",v=>st.norm=v)):null,')
# export
r('fld("Resolution",dpi),fld("Background",bg)),u("div",{class:s+"-xsec"},"File")','fld("Resolution",dpi),fld("Background",bg)),xp.el,u("div",{class:s+"-xsec"},"File")')
r('const nm=u("input",{class:s+"-input",value:p.exportName||er(p.doc.name)}),ext=','const xp=glcXpCtl(dpi,pg,()=>sync());xp.opt();const nm=u("input",{class:s+"-input",value:p.exportName||er(p.doc.name)}),ext=')
r('pinfo.textContent=info.textContent};dpi.addEventListener("change",()=>{p.exportDpi=parseInt(dpi.value,10),sync()})','pinfo.textContent=info.textContent;xp.sync()};dpi.addEventListener("change",()=>{p.exportDpi=parseFloat(dpi.value),sync()})')
r('" px at "+p.exportDpi+" dpi.";pinfo','" px at "+T(p.exportDpi,1)+" dpi.";pinfo')
r('img.src=cv.toDataURL("image/png");prevBox','img.src=cv.toDataURL("image/png");xp.preview(cv,svg);prevBox')
r('go.addEventListener("click",async()=>{if(busy)return;p.exportBg=bg.value;','go.addEventListener("click",async()=>{if(busy)return;await xp.sync();if(xp.bad)return it("The image is too large for this resolution. Lower the dpi or the pixel size.","warn");p.exportBg=bg.value;')
r('.toDataURL("image/jpeg",.95),"JPEG",0,0,n.width','.toDataURL("image/jpeg",glcQ()),"JPEG",0,0,n.width',2)
r('const v=await new Promise(b=>m.toBlob(b,t==="jpg"?"image/jpeg":"image/png",.95));','const v=t==="png"&&p.exportPng8&&l!=="transparent"&&window.CompressionStream?await glcPng8(m,r):await new Promise(b=>m.toBlob(b,t==="jpg"?"image/jpeg":"image/png",glcQ()));')
r('dpi is very large (${Math.round(i/1e6)} megapixels)','dpi is very large (${Math.round(i/1e6)} megapixels)')
# interface feedback
r('["insert","Add"]','["insert","Insert"]')
r('dockright:"M3 4h18','folder:"M3 6h6l2 2h10v11H3z",goto:"M12 3v4M12 17v4M3 12h4M17 12h4M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z",dockright:"M3 4h18')
r('function glcBmPicker(t){','function glcBmPicker(t,ico){')
r('r.innerHTML=glcBmThumb(v)+"<span>"+O(glcBmName(v))+"</span>"}','r.innerHTML=ico?glcIco(\'<path d="M12 3 3 8l9 5 9-5z"/><path d="m3 12 9 5 9-5"/><path d="m3 16 9 5 9-5"/>\',18)+glcIco(\'<path d="m7 10 5 5 5-5"/>\',11):glcBmThumb(v)+"<span>"+O(glcBmName(v))+"</span>";r.title="Basemap: "+glcBmName(v);r.setAttribute("aria-label",r.title);r.classList.toggle(s+"-bmico",!!ico)}')
r('y(ql(t))','y(glcBmPicker(t,!0))')
r('if(!e.length){t.append(...M0("text"));return}','if(!e.length){if(p.tool==="text"||p.tool==="textbox")t.append(...M0("text"));else if(p.tool==="shape"||p.tool==="path")t.append(M0("shape"));else t.append(u("div",{class:`${s}-rempty`},u("b",{},"Nothing selected"),u("span",{},"Click an item on the page to see its style.")));return}')
r('(p.ribbonTab==="insert"||p.ribbonTab==="maptools")&&e.length','(p.ribbonTab==="insert"||p.ribbonTab==="maptools"||p.ribbonTab==="draw"&&p.tool==="select")&&e.length')
r('p.selection.length&&(p.tab="item"),ee()','p.selection.length&&(p.tab="item",p._glcRail?.tab==="layer"&&p.selection.every(e=>!["map","legend","colorbar"].includes(Wt(e)?.type))&&glcRailOpen(null)),ee()')
r('t.props.text=title;font(t,{family:"Georgia"','t.props.text=title;font(t,{family:"Arial"')
r('t.props.text=tx;font(t,{family:"Georgia"','t.props.text=tx;font(t,{family:"Arial"')
r('font: F(20, { family: "Georgia", bold: !0 })','font: F(20, { bold: !0 })')
r('titleFont: F(8, { family: "Georgia", bold: !0 })','titleFont: F(8, { bold: !0 })')
r('P.xbtn==="neutral"','!0')
TL='<svg width="8" height="12" viewBox="0 0 8 12" aria-hidden="true"><path d="M7.5 .5v11L.5 6z" fill="currentColor" stroke="none"/></svg>'
r('l&&(l.innerHTML=glcIco(tri,13)',"l&&(l.innerHTML='"+TL+"'")
r('title:"Show / hide the right panel",html:glcIco(tri,13)','title:"Show / hide the right panel",html:\''+TL+"'")
r('html:\'<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M15 6l-6 6 6 6"/></svg>\'',"html:'"+TL+"'")
r(',row("Export button",sel(P.xbtn,[["accent","Accent (blue)"],["neutral","Neutral"]],pref("xbtn")))','')
# rulers
i=t.index('function Ee(){if(!p.ui.rTop||!p.doc)return;'); j=t.index('function _i(t){',i); t=t[:i]+'function Ee(){glcRulerDraw()}'+t[j:]
i=t.index('function Th(){p.ui.rTop.addEventListener'); j=t.index('function Ga(t){',i); t=t[:i]+'function Th(){glcRulerInit()}'+t[j:]
r('function Pe(){const t=p.ui.uguides;','function Pe(){requestAnimationFrame(()=>{try{Ee()}catch{}});const t=p.ui.uguides;')
r('t.guideColor||"#00c2ff")}','t.guideColor&&t.guideColor!=="#00c2ff"?t.guideColor:"#e03131")}')
r('je(t.gridColor||"#0d99ff")','je(t.gridColor&&t.gridColor!=="#0d99ff"?t.gridColor:"#e03131")')
r('t.gridColor="#0d99ff"','t.gridColor="#e03131"')
r('"Redraws vector layers and the basemap at print resolution. Raster (COG) layers drawn by GeoLibre are not included: use \\u201CGeoLibre capture\\u201D for those."','"Drawn at print resolution. For COG rasters use Capture."') if t.count('"Redraws vector layers and the basemap at print resolution. Raster (COG) layers drawn by GeoLibre are not included: use \\u201CGeoLibre capture\\u201D for those."')==1 else print('no redraws text')
r('mm: drag back to the ruler to remove`','mm. Right-click to delete`',2)
r('marginC:"#38bdf8",marginW:.2','marginC:"#9aa3af",marginW:.08')
r('return p._glcPrefs={...GLC_PREFDEF,...o}}','o.marginW===.2&&delete o.marginW;o.marginC==="#38bdf8"&&delete o.marginC;return p._glcPrefs={...GLC_PREFDEF,...o}}')
r('"Symbol shape (all entries; click a swatch below for one entry)"','"Symbol shape"')
r(',u("span",{class:s+"-muted"},"Layer styling: colours, custom palettes, standard symbology and effects")','')
r('id==="geolibre"?"Same as the GeoLibre map"','id==="geolibre"?"GeoLibre map"')
r('card("geolibre","Same as the GeoLibre map"','card("geolibre","GeoLibre map"')
i=t.index('function glcFrameThumb(',9850000,None) ; t=t[:i]+'function glcFrameThumb0('+t[i+len('function glcFrameThumb('):]
r('"#a7cf8e",sh=','"#b4bcc7",sh=')
r('(cf.ingrad?"#6b3fa0":"#5a7d4b")','(cf.ingrad?"#6b3fa0":"#7b8794")')
r('<span style="font-weight:700;color:#2563eb;-webkit-text-stroke:0.4px #1e3a8a">A</span>','<span style="font-weight:700;color:transparent;-webkit-text-stroke:1px var(--glc-fg)">A</span>')
for c in ('#1F3864','#2F5496','#1F3763'): t=t[:10000000]+t[10000000:].replace(c,'#1f2937')
# drawing tools
def cut(a,b,new):
    global t
    i=t.index(a,9850000); assert t.count(a)==1,a
    j=t.index(b,i); t=t[:i]+new+t[j:]
cut('case"shape":r.push(nt("Shape",[_r(','case"latex":{const a=ho(','case"shape":r.push(...glcDrawSecs(t));break;')
cut('case"path":r.push(nt("Drawing",[','case"table":{const a=u("textarea"','case"path":r.push(...glcDrawSecs(t));break;')
r('case"text":r.push(nt("Text",[p.ui.textArea=','case"text":r.push(...glcTextSecs(t).reverse().filter(()=>0),nt("Text",[p.ui.textArea=')
r('k("Radius",G(t,i("border.radius"),{min:0,step:.5,unit:"mm"})))],!1));break;case"image"','k("Radius",G(t,i("border.radius"),{min:0,step:.5,unit:"mm"})))],!1),...glcTextSecs(t));break;case"image"')
r('group them from the right-click menu."))):(','group them from the right-click menu.")),...glcMultiSecs(r)):(')
r('"content","Content",/^(content|','"content","Content",/^(text settings|text on|combine|mask|content|')
r('/^(style|frame|fill|','/^(style|frame|fill|selection colours|')
r('function glcDrawPick(tool,v,b){','function glcDrawPick(tool,v,b){if(tool==="act")return glcAct(v);')
r('t.smallCaps?\'font-variant="small-caps"\':"",`fill=','t.smallCaps?\'font-variant="small-caps"\':"",glcOtAttr(t),`fill=')
r('const _=x.map(z=>z.t),Q=r.size*ct*(e.lineHeight||1.2)','glcTrunc(x,e.maxLines,r,b);const _=x.map(z=>z.t),Q=r.size*ct*(e.lineHeight||1.2)')
r('C=w-(x.length&&x[x.length-1].end?I:0);','C=w-(x.length&&x[x.length-1].end?I:0)-(e.vtrim?Q-r.size*ct*.716:0);')
r('const L=r.size*ct*.8;let E=','const L=e.vtrim?r.size*ct*.716-(Q-r.size*ct)/2:r.size*ct*.8;let E=')
r('if(t.type==="image")return zc(t,t.props.border?.radius||0);','if(t.type==="image")return zc(t,t.props.border?.radius||0);if(t.type==="shape"||t.type==="path"){const q=glcSub(t).filter(a=>a.closed);if(q.length)return\'<path d="\'+glcSubD(q)+\'"/>\'}')
r('return c};function Nh(){','return c};glcDrawBoot();function Nh(){')
# ribbon without what the dock already has
r('return[r,o,h,d,f]}','return[o,h,f]}')
r('l("up","Bring forward",()=>pe("up")),l("flipH","Flip horizontally",()=>D(()=>t.flipX=!t.flipX))]','l("up","Bring forward",()=>pe("up"))]')
r('l("down","Send backward",()=>pe("down")),l("flipV","Flip vertically",()=>D(()=>t.flipY=!t.flipY))]','l("down","Send backward",()=>pe("down"))]')
r('u("div",{class:`${s}-rrow`},u("span",{class:`${s}-qtag`},"Opacity"),u("span",{class:`${s}-unitwrap ${s}-runit`},i,u("span",{class:`${s}-unit`},"%"))),','')
r('function Ui(t){return[...id(t),...sd(t),...ad(t)]}','function Ui(t){return glcDrawn(t)?ad(t):[...id(t),...sd(t),...ad(t)]}')
# pictures of the earth: globe with land, map sheet with the world, world without a sheet
i=t.index('sr.globe="'); j=t.index('"',i+10); t=t[:i]+'sr.globe="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM4.2 8.4l2.6-.2 1.6 1.4 1.8.2 1.4 2-1.8 2.2-.4 2.6-1.8-1.4-.6-2.6-2-1.4-1.9.2M10.6 3.2l-.4 2 2 1.4 2.2-1 .8-1.8M20.4 9l-3-.4-2.6 1.4.2 2.6 2.4.8.6 3.4"'+t[j+1:]
i=t.index(',map:"M3 6l6-3',10800000); j=t.index('"',i+7); t=t[:i]+',map:"M2 4.5h20v15H2zM3.6 8.2 5 6.4l4.6-.4.6 1.2-2.4 1.6-.6 2.2-1.8.8zM7.6 13.2l2.2.8.2 1.4-1.8 3-1-2.6zM12.2 9.8l.4-2 2.2-1.6 5.4.4-.4 1.8-1.6.4-.8 2.4-1.2-1.6-1.4.6zM12 11.6l2.8.2.6 1.2-1.6 3.6-.8-2.8-1.2-.8zM17.4 14.4l1.8-.4.8 1.6-1.6.6z"'+t[j+1:]
import json as _j; _ic=_j.load(open(R+'tools/icons.json')); r('sr.globe="','Object.assign(Ys,'+_j.dumps(_ic)+'),sr.globe="')
# pen: round white handles
r('fill="#0d99ff"/><circle cx="${d[0]-c[0]}" cy="${d[1]-c[1]}" r="${2.5/n}" fill="#0d99ff"/>`','fill="#fff" stroke="#0d99ff" stroke-width="${o*.8}"/><circle cx="${d[0]-c[0]}" cy="${d[1]-c[1]}" r="${2.5/n}" fill="#fff" stroke="#0d99ff" stroke-width="${o*.8}"/>`')
# one home for every setting
r('d.dataset.rtab==="format"&&(d.textContent=o?"Table":l?"Frame":"Style"),d.dataset.rtab==="layout2"&&(d.hidden=!o&&!l,d.textContent=l?"Grid":"Table Layout")','d.dataset.rtab==="format"&&(d.hidden=!glcCtx(e),d.textContent=glcCtx(e)||"Style"),d.dataset.rtab==="layout2"&&(d.hidden=!o)')
r('&&e.length&&p.ribbonSel!==a&&(p.ribbonTab="format");','&&e.length&&p.ribbonSel!==a&&glcCtx(e)&&!(e.length>1&&p.ribbonTab==="draw")&&(p.ribbonTab="format");glcCtxTab(e);')
r('p.ribbonTab==="layout2"&&!o&&!l&&(','p.ribbonTab==="layout2"&&!o&&(')
r('function yo(t){p.ribbonTab=t,','function yo(t){["insert","draw","view"].includes(t)&&(p._glcLastTab=t),p.ribbonTab=t,')
r('return[o,h,f]}','return[]}')
r('function Ui(t){return glcDrawn(t)?ad(t):[...id(t),...sd(t),...ad(t)]}','function Ui(t){return["latex","html"].includes(t.type)?sd(t):[]}')
r('t.append(...xo(r,i),...au(r,"layout"),...Ui(r))','t.append(...au(r,"layout"))')
r('if(!i){(r.type==="html"','if(r.type!=="text"){(r.type==="html"')
r('r.type==="image"&&t.append(...Y0(r)),','')
r('u("div",{class:s+"-railgrp"},t[1])','u("div",{class:s+"-railgrp"})')
i=t.index('const GLC_TABS=['); j=t.index(';\n',i); t=t[:i]+'const GLC_TABS=[["item","Item","Settings of the selected item"],["@"],["page","Page","Paper, margins and guides"],["tpl","Templates","Ready-made and your own map layouts"],["vars","Variables","Values used in texts"],["@"],["layer","Layer","Layer styling: color, symbology, labels and effects"],["fx","Effects","Shadow, glow, vignette and texture of an item"],["icons","Icons","Your icon library"]]'+t[j:]
r('if(k==="props"){if(st.tab){glcRailOpen(null),glcShowRight(!0)}else glcShowRight(!vis);glcRailMark();return}','if(k==="item"||k==="page"||k==="vars"){if(!st.tab&&vis&&p.tab===k){glcShowRight(!1)}else{p.tab=k;glcRailOpen(null);glcShowRight(!0);gt()}glcRailMark();return}')
r('(k==="props"?!st.tab:st.tab===k)','(k==="item"||k==="page"||k==="vars"?!st.tab&&p.tab===k:st.tab===k)')
r('lr(t){p.tab=t,gt()}','lr(t){p.tab=t,p._glcRail?.tab&&glcRailOpen(null),gt(),glcRailMark()}')
r('p.selection.length&&(p.tab="item",','p.selection.length&&(p.tab="item",setTimeout(glcRailMark,0),')
r('glcRailOpen("legend")','glcRailOpen(null),lr("item")')
r('return r.push(...x0(t)),r}function Yl(','_a(t);return r.push(x0(t)[1]),r}function Yl(')
i=t.index('out.push(u("div",{class:s+"-btnrow"},Ot("Clear all effects"'); j=t.index('return out}',i); t=t[:i]+'out.push(glcFxBlock(t),u("div",{class:s+"-btnrow"},Ot("Clear all effects",()=>{D(clr[1]),K(),gt()},{})));'+t[j:]
r('nt("Effects",[glcFxCatBtn(t,glcFxPresetList(t)),Z(r,"shadow.on"','nt("Settings",[Z(r,"shadow.on"')
r(',a("Graphics",i("draw"),i("shape"),i("image"),i("symbols"))]}',',a("Picture",i("image"))]}')
r('glcWorldBtn(t),Ot(p.contentMode===t.id?"Done panning":"Pan map content",()=>p.contentMode===t.id?Ye():wi(t.id),{iconName:"pan",primary:p.contentMode===t.id})','glcWorldBtn(t)')
r('on this map."),Z(t,"props.noLayers","Location only: hide all layers",{onSet:o=>{D(()=>{t.props.noLayers=o}),gt()}}),','on this map."),')
r(',grp("Zoom",...[["Fit page"',',...glcNone([["Fit page"')
i=t.index('grp("Panels",tg("Contents"'); j=t.index('tg("Focus"',i); t=t[:i]+'grp("Focus",'+t[j:]
i=t.index(',grp("Options",(()=>{const b=u("button",{type:"button",class:s+"-rbig"'); j=t.index(')())]}',i); t=t[:i]+t[j+len(')())'):]
r('const GLC_DRAWT=[["Select",[["select","","Select","V"','const GLC_DRAWT0=[["Select",[["select","","Select","V"')
i=t.index('function glcDrawRibbon('); t=t[:i]+'const GLC_DRAWT=GLC_DRAWT0.slice(1,3);\n'+t[i:]
# text: type in the ribbon, box in the dock
r('...d0(t,"props.font",{text:!0}),Ot("Fit height to text"','...glcOnlyFor(d0(t,"props.font",{text:!0}),["Font","Style"]).map(q2=>{q2.querySelectorAll?.(".glc-prow").forEach(a=>["Size","Color"].includes(a.querySelector(".glc-plabel")?.textContent)&&a.remove());return q2}),Ot("Fit height to text"')
r('nt("Text",[p.ui.textArea','nt("Text",[p.ui.textArea',1)
# picture
i=t.index('case"image":r.push(nt("Image",['); j=t.index('case"__image_adjust__":break;',i); t=t[:i]+'case"image":r.push(...glcImgSecs(t));break;'+t[j:]
r('preserveAspectRatio="${n}" opacity="${r.opacity??1}" clip-path="url(#${a})"${l.attr}/>`,r.border','preserveAspectRatio="${n}" opacity="${r.opacity??1}" clip-path="url(#${a})"${l.attr}/>`,r.crop&&(c=`<defs><clipPath id="${a}">${o}</clipPath>${l.defs}</defs><g clip-path="url(#${a})"><g${l.attr}><image href="${O(r.src)}" x="${T(-r.crop.x*t.w/r.crop.w,3)}" y="${T(-r.crop.y*t.h/r.crop.h,3)}" width="${T(t.w/r.crop.w,3)}" height="${T(t.h/r.crop.h,3)}" preserveAspectRatio="none" opacity="${r.opacity??1}"/></g></g>`),r.border')
r('l=(e.sepia||0)/100;if(!r&&n===1&&i===1&&!a&&!o&&!l)return','l=(e.sepia||0)/100,more=glcAdjMore(e);if(!r&&n===1&&i===1&&!a&&!o&&!l&&!more)return')
r('/>`:"")+f+(o?`<feGaussianBlur stdDeviation="${T(o,3)}"/>`:"")+"</filter>"','/>`:"")+f+more+(o?`<feGaussianBlur stdDeviation="${T(o,3)}"/>`:"")+"</filter>"')
r('Object.entries({brightness:0,contrast:0,saturation:0,grayscale:0,sepia:0,hue:0,blur:0}))','Object.entries({brightness:0,contrast:0,saturation:0,temp:0,tint:0,high:0,shad:0,grayscale:0,sepia:0,hue:0,blur:0}))')
r('n("saturation","Saturation",-100,100),n("grayscale"','n("saturation","Saturation",-100,100),n("temp","Temperature",-100,100),n("tint","Tint",-100,100),n("high","Highlights",-100,100),n("shad","Shadows",-100,100),n("grayscale"')
r('n("brightness","Brightness"','n("brightness","Exposure"')
r('t.props.src=src;const a=i.natural','delete t.props.crop,delete t.props.svgSrc,delete t.props.svgMap,t.props.src=src;const a=i.natural')
r('r.type==="image"&&Qi(r)}function Gr','r.type==="image"&&(xt([r.id]),r.props.src?glcCropStart(r):Qi(r))}function Gr')
exec(compile(open(R+"tools/patch_g.py",encoding="utf8").read(),"patch_g","exec"))
# colour window, one list for drawings, canvas handles
r('function Cr(t,e,r){const i=window.devicePixelRatio||1;','function Cr(t,e,r){if(glcFpOpen)return glcFpOpen(t,{color:e,on:r});const i=window.devicePixelRatio||1;')
r('return;p.ui.propGroup=p.ui.propGroup||{};','return;if(glcDrawn(e))return;p.ui.propGroup=p.ui.propGroup||{};')
r('p.ui.selInfo.textContent=n}function al(){','p.ui.selInfo.textContent=n;p._glcFp&&p._glcFp.id!=="page"&&p._glcFp.id!==r[0]?.id&&Qt();glcFpOver()}function al(){')
r('["arrange","Arrange",/^(position|effects)/i]','["arrange","Arrange",/^(position|object|effects)/i]')
# sizes and rotation
r('return hh(t,a.dataset.handle)','return glcResize(t,a.dataset.handle)')
r('a.appendChild(u("div",{class:`${s}-rothandle`,title:"Rotate (Shift = 15\\xB0 steps)"}))','["nw","ne","se","sw"].forEach(o=>a.prepend(u("div",{class:`${s}-rothandle r-${o}`,title:"Rotate (Shift = 15\\xB0 steps)"})))')
i=t.index('nt("Position & Size",[...b0(t),'); j=t.index('function _0(t)',i); t=t[:i]+'glcFpItem(t)]}'+t[j:]
r('r.push(n);const i=a=>`props.${a}`;switch(t.type){case"map":','r.push(n,glcFpHead(t));const i=a=>`props.${a}`;switch(t.type){case"map":')
r('t.h=Math.max(.5,c),t.lockRatio','glcFixHeight(t),t.h=Math.max(.2,c),t.lockRatio')
r('t.w=Math.max(.5,c),t.lockRatio','t.w=Math.max(.2,c),t.lockRatio')
r('t.x=T(h-t.w*r,4),t.y=T(d-t.h*n,4)}),{min:.5})','t.x=T(h-t.w*r,4),t.y=T(d-t.h*n,4)}),{min:.2})',2)
i=t.index('r=ko(t,"Position & Size",'); j=t.index(',n=_a(t)',i); t=t[:i]+'r=null'+t[j:]
for a,b2,n in ((',min:1,max:8,title:"Columns"',',min:1,max:30,title:"Columns"',1),('step:1,min:1,max:12,title:"Segments"','step:1,min:1,max:60,title:"Segments"',1),('step:.1,min:.5,max:2.5','step:.1,min:.1,max:20',2),('step:1,min:0,max:20,title:"Classes','step:1,min:0,max:60,title:"Classes',1),('min:2,max:15,title:"Tick count"','min:2,max:100,title:"Tick count"',1),('min:.5,max:5,step:.05','min:.1,max:20,step:.05',1),('min:0,max:50,step:.25,unit:"mm"','min:0,step:.25,unit:"mm"',1),('min:0,max:30,step:.2,unit:"mm",after:K','min:0,step:.2,unit:"mm",after:K',1),('min:0,max:300,step:.5,unit:"mm",after:K','min:0,step:.5,unit:"mm",after:K',2),('min:0,max:20,step:.25,unit:"mm",after:K','min:0,step:.25,unit:"mm",after:K',1),('min:.05,max:4,step:.05,after:K','min:.05,max:40,step:.05,after:K',1),('min:4,max:200,step:1,unit:"pt"','min:1,step:1,unit:"pt"',1),('i("columns"),{min:1,max:8,','i("columns"),{min:1,max:30,',1),('i("segments"),{min:1,max:12,','i("segments"),{min:1,max:60,',1),('i("tickCount"),{min:2,max:30,','i("tickCount"),{min:2,max:100,',1),('min:1,max:999,step:.5,title:"Size (pt)"','min:.5,step:.5,title:"Size (pt)"',1),('-olw",min:.1,max:10,step:.1','-olw",min:0,step:.1',1)): 
    if t.count(a)!=n: print('limit?',a,t.count(a))
    t=t.replace(a,b2)
# ribbon: on/off choices are ticked text, not icons
r('tg=(lab,ic,on,fn,tip)=>{const b=u("button",{type:"button",class:s+"-rbig "+s+"-vtog"+(on?" on":""),title:tip||lab,html:glcIco(ic,22)+"<span>"+O(lab)+"</span>"});b.addEventListener("click",()=>{fn();setTimeout(()=>jt(),0)});return b}','tg=(lab,ic,on,fn,tip)=>glcTick(lab,on,()=>{fn();setTimeout(()=>jt(),0)},tip)')
i=t.index('tg("Map check",'); j=t.index("!1,()=>glcCheckWin(),",i); t=t[:i]+'glcBig("Map check",'+t[i+len('tg("Map check",'):j]+'()=>glcCheckWin(),'+t[j+len("!1,()=>glcCheckWin(),"):]
r('a("Shadow",n.shadow.on,','glcTick("Shadow",n.shadow.on,')
r('a("Glass",n.glass.on,','glcTick("Glass",n.glass.on,')
i=t.index('function glcDrawRibbon('); j=t.index('const sel=Rt();',i)
t=t[:j]+'glcSmallTools(out);'+t[j:]
# every zoom-to-layer control uses the same fit
r('const l=Ne(o.value),c=(l.east-l.west)*.06||.01,h=(l.north-l.south)*.06||.01,d={west:l.west-c,east:l.east+c,south:l.south-h,north:l.north+h};t.props.scaleLock=0,Le(t,{center:[(d.west+d.east)/2,(d.south+d.north)/2],zoom:rr(d,t.w,t.h),bearing:0})})','glcZoomTo(t,Ne(o.value))})')
i=t.index('const i=(n.east-n.west)*.06||.01,a=(n.north-n.south)*.06||.01,o={west:n.west-i'); j=t.index('break}case"scale"',i); t=t[:i]+'glcZoomTo(r,n);'+t[j:]
# flat world tool
r('{id:"lens",icon:"lens",short:"Lens"','{id:"world",icon:"world",short:"World",label:"Add a flat map of the whole earth, without a background"},{id:"lens",icon:"lens",short:"Lens"')
r('n("globe"),n("lens")','n("world"),n("globe"),n("lens")')
r('n==="globe"||n==="lens"?"map"','n==="globe"||n==="world"||n==="lens"?"map"')
r('t==="globe"||t==="lens"?"map"','t==="globe"||t==="world"||t==="lens"?"map"')
r('(t==="globe"?glcInitGlobe(n,e):','(t==="globe"?glcInitGlobe(n,e):t==="world"?glcInitWorld(n,e):')
r('t!=="inset"&&t!=="lens"&&(n.props.grid.show=!0)','t!=="inset"&&t!=="lens"&&t!=="world"&&(n.props.grid.show=!0)')
r('dockright:"M3 4h18','world:"M3.6 8.2 5 6.4l4.6-.4.6 1.2-2.4 1.6-.6 2.2-1.8.8zM7.6 13.2l2.2.8.2 1.4-1.8 3-1-2.6zM12.2 9.8l.4-2 2.2-1.6 5.4.4-.4 1.8-1.6.4-.8 2.4-1.2-1.6-1.4.6zM12 11.6l2.8.2.6 1.2-1.6 3.6-.8-2.8-1.2-.8zM17.4 14.4l1.8-.4.8 1.6-1.6.6z",dockright:"M3 4h18'.replace('.500','.5'))
r('Math.min(t.w * 0.985 / W, Math.max(t.w * 0.6 / W, t.h * 0.985 / H))','Math.min(t.w * 0.985 / W, t.h * 0.985 / H)')
# crisp corners
sq=lambda m: m.group(0) if int(m.group(2))<4 or int(m.group(2))>=90 else m.group(1)+('2px' if int(m.group(2))<6 else '3px')
k=t.index('/* ---------- 1.15: stable Contents'); app=9850000
t=t[:app]+re.sub(r'(border-radius:)(\d+)px(?=[;}!"])',sq,t[app:])
import os
if not os.path.exists(R+'base-style.css'): open(R+'base-style.css','w',encoding='utf8',newline='').write(open(R+'plugin/style.css',encoding='utf8',newline='').read())
c=open(R+'base-style.css',encoding='utf8',newline='').read()
c=re.sub(r'(border-radius:\s*)(\d+)px(?=[;}!])',sq,c)
c=re.sub(r'(--glc-radius:\s*)\d+px',r'\g<1>3px',c)
c=re.sub(r'border-radius:(0 )?\d+px( \d+px)?( 0)?( 0)?( \d+px)?(?=[;}])',lambda m: re.sub(r'\d{1,2}px',lambda n:'3px' if int(n.group(0)[:-2])>3 else n.group(0),m.group(0)),c)
CV=re.compile(r'glc-(item:hover|selbox|handle|rothandle|sizebadge|guide|marquee|inline|drawsize|paper|uguide|root$|root\.glc-embedded$|sortable)')
def neu(m):
    sel,d=m.group(1),m.group(2)
    if CV.search(sel.strip()) or 'basemap-control' in sel: return m.group(0)
    o=d
    d=re.sub(r'linear-gradient\((?:135|90)deg,#0d99ff,#6e56ff\)','var(--glc-ui)',d)
    d=d.replace('--glc-sel-soft)','--glc-ui-soft)').replace('var(--glc-sel)','var(--glc-ui)').replace('var(--glc-primary)','var(--glc-ui)')
    d=re.sub(r'#0d99ff59|#0d99ff55|#0d99ff10|#0d99ff2e','var(--glc-ui-soft)',d); d=re.sub(r'#0d99ff\b|#0b85dd|#1f6feb|#1a5fd0','var(--glc-ui)',d)
    if re.search(r'background(-color)?:var\(--glc-ui\)',d): d=re.sub(r'(?<![-\w])color:(#fff(fff)?|white|var\(--glc-primary-fg\))(?![0-9a-f])','color:var(--glc-ui-fg)',d)
    return m.group(0) if d==o else sel+'{'+d+'}'
c=re.sub(r'([^{}]+)\{([^{}]*)\}',neu,c)
c=c.replace('--glc-muted-fg:#b0b0b0','--glc-muted-fg:#c2c2c2').replace('--glc-muted-fg:#9a9a9a','--glc-muted-fg:#adadad')
c+="""
.glc-root .glc-topr .glc-xbtn.glc-xbtn{background:transparent!important;color:var(--glc-fg)!important;border:0;box-shadow:none;padding:0 10px}
.glc-root .glc-topr .glc-xbtn.glc-xbtn svg{color:currentColor!important;stroke:currentColor}
.glc-root .glc-topr .glc-xbtn.glc-xbtn:hover{background:var(--glc-muted)!important}
/* 1.17: one neutral theme; blue stays only for the selection drawn on the page */
.glc-root{--glc-ui:var(--glc-fg);--glc-ui-fg:var(--glc-panel);--glc-ui-soft:color-mix(in srgb,var(--glc-fg) 13%,transparent);--glc-text:var(--glc-fg);--glc-hover:var(--glc-muted)}
.glc-root input[type=range],.glc-root input[type=radio],.glc-root progress{accent-color:var(--glc-ui)}
.glc-root .glc-rgroup .glc-bmbtn.glc-bmico{flex:none;width:44px;height:26px;padding:0 6px;gap:3px;justify-content:center;color:var(--glc-fg)}
.glc-rhint{position:absolute;z-index:25;pointer-events:none;color:var(--glc-fg)}
.glc-rhint[hidden]{display:none}
.glc-rhint::before{content:"";position:absolute}
.glc-rhint i{position:absolute}
.glc-rhint.v::before{left:-5px;top:0;border:5px solid transparent;border-top:7px solid currentColor;border-bottom:0}
.glc-rhint.v i{left:0;top:7px;height:3000px;border-left:1px dashed var(--glc-muted-fg)}
.glc-rhint.h::before{top:-5px;left:0;border:5px solid transparent;border-left:7px solid currentColor;border-right:0}
.glc-rhint.h i{top:0;left:7px;width:4000px;border-top:1px dashed var(--glc-muted-fg)}
.glc-rhint b{position:absolute;left:12px;top:13px;padding:2px 6px;border-radius:2px;background:var(--glc-panel);border:1px solid var(--glc-border);color:var(--glc-fg);font-size:11px;font-weight:600;white-space:nowrap}
.glc-stage:has(>.glc-rhint){overflow:hidden}
.glc-uguide:after{background:none!important}
.glc-uguide.v:after{border-left:1px dashed var(--glc-guide-c,#e03131)}
.glc-uguide.h:after{border-top:1px dashed var(--glc-guide-c,#e03131)}
.glc-root{--glc-line:color-mix(in srgb,var(--glc-fg) 24%,transparent)}
/* flat panels: no raised blocks, one thin line around what can be edited */
.glc-root :is(.glc-right,.glc-modal,.glc-swin,.glc-xwin,.glc-dlg) :is(.glc-input,select,.glc-colorwrap,.glc-cmapbtn),.glc-root .glc-ribbon :is(.glc-input,select,.glc-colorwrap,.glc-fontbtn){background-color:var(--glc-panel);border:1px solid var(--glc-line);border-radius:2px;box-shadow:none}
.glc-root :is(.glc-right,.glc-modal,.glc-swin,.glc-xwin,.glc-dlg) .glc-colorwrap :is(.glc-input,input){border:0;background:transparent}
.glc-root :is(.glc-input,select,.glc-colorwrap,.glc-cmapbtn):hover{border-color:color-mix(in srgb,var(--glc-fg) 45%,transparent)}
.glc-root :is(.glc-input,select):focus{border-color:var(--glc-fg);box-shadow:none}
.glc-root .glc-left .glc-input{background:var(--glc-panel);border:1px solid var(--glc-line)}
.glc-root .glc-ptabs{background:transparent;padding:0;gap:0;border-radius:0;border-bottom:1px solid var(--glc-border)}
.glc-root .glc-ptabs button{border-radius:0;padding:6px 6px 7px;border-bottom:2px solid transparent;margin-bottom:-1px}
.glc-root .glc-ptabs button.active{background:transparent;box-shadow:none;border-bottom-color:var(--glc-fg)}
.glc-root .glc-seg{background:transparent;padding:0;gap:0;border:1px solid var(--glc-line);border-radius:2px;overflow:hidden}
.glc-root .glc-seg button{border-radius:0;padding:4px 6px}
.glc-root .glc-seg button+button{border-inline-start:1px solid var(--glc-line)}
.glc-root .glc-seg button.active{background:var(--glc-ui-soft);box-shadow:none}
.glc-root .glc-mapnav{background:transparent;padding:0}
.glc-root .glc-emptycard{background:transparent;padding:4px 2px}
.glc-root .glc-emptycard kbd,.glc-root .glc-emptyicon{box-shadow:none}
.glc-root .glc-right .glc-btn{border-color:var(--glc-line);border-radius:2px;box-shadow:none}
.glc-root .glc-pagesize{border:0!important;background:transparent!important;box-shadow:none!important}
.glc-root .glc-pagesize:hover{color:var(--glc-fg);background:var(--glc-muted)!important}
.glc-root .glc-propshead .glc-selbar{display:none}
.glc-info{display:inline-flex;margin-inline-start:6px;color:var(--glc-muted-fg);cursor:help;vertical-align:-2px}
.glc-info:hover{color:var(--glc-fg)}
.glc-root .glc-sec>summary>.glc-info svg{color:inherit}
.glc-root .glc-top.glc-top{grid-template-columns:auto auto minmax(0,1fr);height:34px;padding:0 8px;column-gap:14px}
.glc-root .glc-top :is(.glc-ibtn,.glc-qbtn,.glc-tool){height:26px;min-height:0;width:28px;padding:0;justify-content:center;align-items:center}
.glc-root .glc-top .glc-layoutpick,.glc-root .glc-top .glc-layoutpick>*{height:26px}
.glc-root .glc-top .glc-topc{justify-content:flex-start}
.glc-root .glc-top .glc-rtab{padding:0 11px;font-size:12.5px;font-weight:500}
.glc-root .glc-top .glc-rtab.active{color:var(--glc-fg)!important;font-weight:600}
.glc-root .glc-top .glc-rtab.active:after{left:11px;right:11px;bottom:0;height:2px;border-radius:0}
.glc-root .glc-topr .glc-xbtn.glc-xbtn{height:26px;font-size:12.5px;margin-inline-start:4px}
.glc-root.glc-root .glc-right .glc-ptabs{border-bottom:0}
.glc-root.glc-root.glc-root .glc-right .glc-ptabs.glc-ptabs button.active.active,.glc-root.glc-root .glc-right .glc-tab.active{background:transparent!important;box-shadow:none!important;border-bottom-color:transparent!important;color:var(--glc-fg)!important;font-weight:700}
.glc-root.glc-root .glc-right .glc-tab.active::after{display:none}
/* active menus follow the colour palette chosen in GeoLibre */
.glc-root.glc-root .glc-top .glc-rtab.active,.glc-root.glc-root.glc-root.glc-root .glc-right .glc-ptabs.glc-ptabs button.active.active,.glc-root.glc-root .glc-right .glc-tab.active.active{color:var(--glc-act)!important}
.glc-root.glc-root .glc-top .glc-rtab.active:after{background:var(--glc-act)}
.glc-root.glc-root .glc-rail .glc-railbtn.active,.glc-root.glc-root .glc-rail .glc-railbtn.active span,.glc-root.glc-root .glc-rail .glc-railbtn.active svg{color:var(--glc-act)!important}
.glc-root.glc-root .glc-rail .glc-railbtn.active::before{display:none!important}
.glc-root.glc-root .glc-status>.glc-vsw button.on{color:var(--glc-act)}
.glc-ptsvg{position:absolute;overflow:visible;z-index:30;transform-origin:50% 50%}
.glc-ptsvg .seg{fill:none;stroke:var(--glc-sel);pointer-events:none}
.glc-ptsvg .hit{fill:none;stroke:transparent;pointer-events:stroke;cursor:copy}
.glc-ptsvg .arm{stroke:var(--glc-sel);pointer-events:none}
.glc-ptsvg .pt,.glc-ptsvg .hd{fill:#fff;stroke:var(--glc-sel);cursor:move;pointer-events:all}
.glc-ptsvg .pt.on{fill:var(--glc-sel)}
.glc-ptmode .glc-selection{visibility:hidden}
.glc-stops{display:flex;flex-direction:column;gap:5px;margin:2px 0 6px}
.glc-stopbar{height:8px;border:1px solid var(--glc-line)}
.glc-stoprow{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(0,1fr) minmax(0,.8fr) 24px;gap:4px;align-items:center}
.glc-dzhead{display:flex;align-items:center;gap:2px;border-top:1px solid var(--glc-border);margin-top:8px;padding-top:6px;font-weight:600;font-size:12px}
.glc-dzhead>span{flex:1}
.glc-selcol{width:28px;height:22px;padding:0;border:1px solid var(--glc-line);background:transparent;cursor:pointer}
/* thin sliders in the accent of the GeoLibre palette */
.glc-root.glc-root input[type=range]{-webkit-appearance:none;appearance:none;height:14px;background:transparent;outline:none;cursor:pointer;--glc-r:100%}
.glc-root.glc-root input[type=range]::-webkit-slider-runnable-track{height:2px;border-radius:1px;background:var(--glc-line)}
.glc-root.glc-root input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:10px;height:10px;margin-top:-4px;border-radius:50%;background:var(--glc-act);border:0;box-shadow:none}
.glc-root.glc-root input[type=range]:focus-visible::-webkit-slider-thumb{outline:2px solid var(--glc-act);outline-offset:2px}
.glc-root.glc-root .glc-top .glc-rtab.active:after{height:1.5px}
.glc-root .glc-rothandle{left:auto;right:auto;top:auto;bottom:auto;width:20px;height:20px;border:0;background:transparent;border-radius:0;cursor:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='22' height='22' viewBox='0 0 24 24' fill='none' stroke-linecap='round' stroke-linejoin='round'%3E%3Cg stroke='%23fff' stroke-width='5'%3E%3Cpath d='M5 15a8 8 0 0 1 10-10M12 2l4 3-3 4M2 12l3 4 4-3'/%3E%3C/g%3E%3Cg stroke='%23111' stroke-width='2'%3E%3Cpath d='M5 15a8 8 0 0 1 10-10M12 2l4 3-3 4M2 12l3 4 4-3'/%3E%3C/g%3E%3C/svg%3E") 11 11,grab}
.glc-root .glc-rothandle:after{display:none}
.glc-root .glc-rothandle.r-nw{left:-20px;top:-20px}.glc-root .glc-rothandle.r-ne{right:-20px;top:-20px}
.glc-root .glc-rothandle.r-se{right:-20px;bottom:-20px}.glc-root .glc-rothandle.r-sw{left:-20px;bottom:-20px}
.glc-root .glc-poshead{padding:6px 12px 10px;border-bottom:1px solid var(--glc-border);display:flex;flex-direction:column;gap:6px}
.glc-root .glc-poshead .glc-plabel{width:auto;min-width:14px;flex:none}
.glc-root .glc-poshead .glc-prow{margin:0;gap:6px}
/* bright blue for what is active */
.glc-root{--glc-act:#0d99ff}
.glc-root.glc-root .glc-status>.glc-vsw button.on{background:transparent}
.glc-root .glc-rtick{display:flex;align-items:center;gap:6px;font-size:12px;line-height:18px;white-space:nowrap;cursor:pointer;color:var(--glc-fg)}
.glc-root .glc-rtick input{width:13px;height:13px;margin:0;accent-color:var(--glc-act)}
.glc-root .glc-rbigrow:has(>.glc-rtick),.glc-root .glc-rbigrow:has(>.glc-rsm){display:grid;grid-auto-flow:column;grid-template-rows:repeat(3,18px);column-gap:14px;row-gap:0;align-content:center;height:56px;padding:0 4px}
.glc-root .glc-rsm.glc-rsm{display:flex;flex-direction:row;align-items:center;gap:6px;height:18px;min-height:0;min-width:0;width:auto;padding:0 5px;border:0;background:transparent;font-size:12px;white-space:nowrap}
.glc-root .glc-rsm.glc-rsm:hover{background:var(--glc-muted)}
.glc-root .glc-rsm svg{width:15px;height:15px}
.glc-root .glc-fpn,.glc-root .glc-fpp{display:flex;align-items:center;gap:6px;flex:1 1 0;min-width:0;height:28px;padding:0 8px;background:var(--glc-muted);border:1px solid transparent;border-radius:3px;box-sizing:border-box}
.glc-root .glc-fpn:hover,.glc-root .glc-fpp:hover{border-color:var(--glc-line)}
.glc-root .glc-fpn:focus-within,.glc-root .glc-fpp:focus-within{border-color:var(--glc-act)}
.glc-root .glc-fpt{color:var(--glc-muted-fg);font-size:11.5px;min-width:12px;display:inline-flex;cursor:ew-resize;user-select:none;touch-action:none}
.glc-root :is(.glc-fpn input,.glc-fph,.glc-fpo){all:unset;box-sizing:border-box;flex:1 1 0;min-width:0;width:0;font:inherit;font-size:12px;color:var(--glc-fg);font-variant-numeric:tabular-nums;cursor:text}
.glc-root .glc-fpo{flex:0 0 38px;text-align:right}
.glc-root button.glc-fph{cursor:pointer}
.glc-root .glc-fpp.off{opacity:.5}
.glc-root .glc-fpr{display:flex;align-items:center;gap:8px;min-width:0}
.glc-root .glc-fpr>select.glc-input{flex:1 1 0;min-width:0;height:28px;background-color:var(--glc-muted);border-color:transparent}
.glc-root .glc-fpr>span:empty{flex:1 1 0}
.glc-root .glc-fpr>.glc-fpsp:empty{flex:0 0 26px}
.glc-root .glc-fpun{flex:0 0 26px;text-align:center;font-size:11px;color:var(--glc-muted-fg)}
.glc-root .glc-fpg{display:flex;flex:1 1 0;justify-content:space-between;height:28px;background:var(--glc-muted);border-radius:3px;padding:0 2px;box-sizing:border-box;align-items:center}
.glc-root .glc-fpb{all:unset;box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;flex:0 0 26px;width:26px;height:24px;border-radius:3px;color:var(--glc-muted-fg);cursor:pointer}
.glc-root .glc-fpb:hover{color:var(--glc-fg);background:var(--glc-accent)}
.glc-root .glc-fpb.on{color:var(--glc-act)}
.glc-root .glc-fpb:focus-visible{outline:1.5px solid var(--glc-act)}
.glc-root .glc-fpc{all:unset;flex:none;width:16px;height:16px;border-radius:2px;cursor:pointer;background:var(--c),repeating-conic-gradient(#c9ced6 0 25%,#fff 0 50%) 0 0/8px 8px;background-size:cover,8px 8px;box-shadow:inset 0 0 0 1px #0003}
.glc-root .glc-poshead{gap:8px;padding:8px 12px 12px}
.glc-root .glc-fps>summary{padding:8px 12px}
.glc-root .glc-fps>summary:after{display:none}
.glc-root .glc-fps.empty>summary{color:var(--glc-muted-fg);font-weight:500}
.glc-root .glc-fps.empty>.glc-secbody{display:none}
.glc-root .glc-fpa{margin-left:auto;display:flex;margin-right:-1px}
.glc-root .glc-fpcap{font-size:11px;color:var(--glc-muted-fg)}
.glc-root .glc-fpw{width:248px;box-sizing:border-box;padding:10px;display:flex;flex-direction:column;gap:9px;overflow:visible;max-height:none;border-radius:4px}
.glc-root .glc-fphd{display:flex;align-items:center;justify-content:space-between;font-size:12px}
.glc-root .glc-fpty{display:flex;gap:1px}.glc-root .glc-fpty .glc-fpb.on{background:var(--glc-muted)}
.glc-root .glc-fpsq{position:relative;height:150px;cursor:crosshair;touch-action:none;background:linear-gradient(0deg,#000,#0000),linear-gradient(90deg,#fff,#fff0),var(--h)}
.glc-root :is(.glc-fphu,.glc-fpal){position:relative;height:10px;touch-action:none;cursor:pointer}
.glc-root .glc-fphu{background:linear-gradient(90deg,red,#ff0 16.7%,#0f0 33.3%,#0ff 50%,#00f 66.7%,#f0f 83.3%,red)}
.glc-root .glc-fpal{margin-top:9px;background:linear-gradient(90deg,transparent,var(--c)),repeating-conic-gradient(#c9ced6 0 25%,#fff 0 50%) 0 0/8px 8px}
.glc-root :is(.glc-fpsq,.glc-fphu,.glc-fpal)>i{position:absolute;width:12px;height:12px;border-radius:50%;border:2px solid #fff;box-shadow:0 0 0 1px #0006;transform:translate(-50%,-50%);box-sizing:border-box;pointer-events:none}
.glc-root :is(.glc-fphu,.glc-fpal)>i{top:50%;width:8px;height:14px;border-radius:1px}
.glc-root .glc-fpgrid{display:grid;grid-template-columns:26px 1fr;gap:8px;align-items:center;padding-right:5px}
.glc-root :is(.glc-fphex,.glc-fppc){all:unset;box-sizing:border-box;height:26px;padding:0 8px;background:var(--glc-muted);border:1px solid transparent;border-radius:3px;font-size:12px;flex:1 1 0;min-width:0;width:0}
.glc-root .glc-fppc{flex:0 0 54px}
.glc-root :is(.glc-fphex,.glc-fppc):focus{border-color:var(--glc-act)}
.glc-root .glc-fpsw{display:grid;grid-template-columns:repeat(9,1fr);gap:5px}
.glc-root .glc-fpsw button{all:unset;aspect-ratio:1;border-radius:2px;cursor:pointer;box-shadow:inset 0 0 0 1px #0003}
.glc-root .glc-fpsw button:hover{outline:1.5px solid var(--glc-act)}
.glc-root .glc-fpbar{position:relative;height:16px;margin:2px 6px;border-radius:2px;cursor:copy;touch-action:none;background:var(--g),repeating-conic-gradient(#c9ced6 0 25%,#fff 0 50%) 0 0/8px 8px}
.glc-root .glc-fpbar button{all:unset;position:absolute;top:50%;width:11px;height:20px;transform:translate(-50%,-50%);border-radius:3px;background:var(--c);box-shadow:0 0 0 2px #fff,0 0 0 3px #0005;cursor:ew-resize;touch-action:none}
.glc-root .glc-fpbar button.on{box-shadow:0 0 0 2px #fff,0 0 0 4px var(--glc-act)}
.glc-root .glc-fplk{all:unset;font-size:11.5px;cursor:pointer;color:var(--glc-fg);padding:2px 0;margin-right:6px}
.glc-root .glc-fplk:hover{color:var(--glc-act)}.glc-root .glc-fplk:disabled{opacity:.4;pointer-events:none}
.glc-root .glc-fpmini{flex:0 0 26px;overflow:hidden}.glc-root .glc-fpmini .glc-hex{display:none}
.glc-root .glc-fprad{position:absolute;width:9px;height:9px;margin:-4.5px;border-radius:50%;box-sizing:border-box;background:#fff;border:1.2px solid var(--glc-frame-color,var(--glc-sel));pointer-events:auto;cursor:default;opacity:0;transition:opacity .12s}
.glc-root .glc-selbox:hover .glc-fprad,.glc-root .glc-stage:hover .glc-fprad{opacity:1}
.glc-root .glc-fprad:hover{transform:scale(1.3)}
.glc-root .glc-fptag{position:absolute;background:var(--glc-sel);color:#fff;font-size:10.5px;font-weight:500;padding:1px 6px;border-radius:2px;white-space:nowrap;pointer-events:none}
.glc-root .glc-fpgr{position:absolute;inset:0;pointer-events:none}
.glc-root .glc-fpgr svg{position:absolute;inset:0;overflow:visible}
.glc-root .glc-fpgr i{position:absolute;width:14px;height:14px;margin:-7px;border-radius:50%;border:2.5px solid #fff;box-shadow:0 0 0 1.5px #0d99ff;box-sizing:border-box;pointer-events:auto;cursor:grab}
/* sides of the frame are dragged on the line itself */
.glc-root .glc-handle.glc-handle:is(.h-n,.h-s){left:8px;right:8px;width:auto!important;height:8px!important;opacity:0}
.glc-root .glc-handle.glc-handle:is(.h-e,.h-w){top:8px;bottom:8px;height:auto!important;width:8px!important;opacity:0}
/* ticks are blue when on */
.glc-root.glc-root.glc-root input[type=checkbox]:checked{background-color:var(--glc-act)!important;border-color:var(--glc-act)!important;accent-color:var(--glc-act)!important}
.glc-root.glc-root.glc-root .glc-left input[type=checkbox]:checked{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 12'%3E%3Cpath d='M2.5 6.2l2.3 2.3 4.7-5' fill='none' stroke='white' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")!important}
.glc-root .glc-rtick input{width:14px;height:14px}
.glc-root .glc-right>.glc-tabs{display:none}
.glc-root .glc-railgrp{height:0;padding:0;margin:4px 10px;border-top:1px solid var(--glc-border);min-height:0}
.glc-root .glc-right .glc-colorwrap{height:28px;box-sizing:border-box;padding:0 0 0 7px;gap:2px;background:var(--glc-muted);border-color:transparent;border-radius:3px}
.glc-root .glc-right .glc-colorwrap .glc-swatch{width:16px;height:16px}
.glc-root .glc-right .glc-colorwrap .glc-hex{font-family:inherit;font-size:12px;padding:0 6px;height:26px;min-width:0;width:0;flex:1 1 0}
.glc-root .glc-right .glc-nonechk{font-size:11px;padding:0 7px;gap:0;cursor:pointer;height:100%;align-items:center}
.glc-root .glc-right .glc-nonechk input{display:none}
.glc-root .glc-right .glc-nonechk:has(input:checked){color:var(--glc-act)}
.glc-root .glc-right .glc-swatch.none{background:linear-gradient(135deg,transparent 46%,var(--glc-muted-fg) 46%,var(--glc-muted-fg) 54%,transparent 54%),var(--glc-panel)}
.glc-root .glc-crop{position:absolute;inset:0}
.glc-root .glc-crop img{position:absolute;opacity:.35;max-width:none;pointer-events:none}
.glc-root .glc-cropw{position:absolute;inset:0;pointer-events:auto;cursor:move;background:linear-gradient(#fff9 0 0) 33.33% 0/1px 100% no-repeat,linear-gradient(#fff9 0 0) 66.66% 0/1px 100% no-repeat,linear-gradient(#fff9 0 0) 0 33.33%/100% 1px no-repeat,linear-gradient(#fff9 0 0) 0 66.66%/100% 1px no-repeat;outline:1px solid var(--glc-act)}
.glc-root .glc-crop b{position:absolute;pointer-events:auto;width:18px;height:18px;box-sizing:border-box;border:0 solid var(--glc-act)}
.glc-root .glc-crop :is(.c-nw,.c-n,.c-ne){top:-3px;border-top-width:3px}.glc-root .glc-crop :is(.c-sw,.c-s,.c-se){bottom:-3px;border-bottom-width:3px}
.glc-root .glc-crop :is(.c-nw,.c-w,.c-sw){left:-3px;border-left-width:3px}.glc-root .glc-crop :is(.c-ne,.c-e,.c-se){right:-3px;border-right-width:3px}
.glc-root .glc-crop :is(.c-n,.c-s){left:calc(50% - 9px);cursor:ns-resize}.glc-root .glc-crop :is(.c-e,.c-w){top:calc(50% - 9px);cursor:ew-resize}
.glc-root .glc-crop :is(.c-nw,.c-se){cursor:nwse-resize}.glc-root .glc-crop :is(.c-ne,.c-sw){cursor:nesw-resize}
.glc-root.glc-cropping :is(.glc-handle,.glc-rothandle,.glc-minibar,.glc-sizebadge){display:none}
.glc-root.glc-root input[type=range]::-webkit-slider-thumb{width:8px;height:12px;margin-top:-5px;border-radius:0}
.glc-root :is(.glc-valslider,.glc-mbrange)::-webkit-slider-thumb{border-radius:0}
.glc-root .glc-gal-colorbar .glc-gitem{color:var(--glc-fg)}
.glc-root.glc-focus.glc-focus.glc-focus.glc-focus.glc-focus.glc-focus :is(.glc-left,.glc-right,.glc-railwrap,.glc-quick,.glc-edgel,.glc-edger){display:none!important}
.glc-root.glc-focus.glc-focus.glc-focus.glc-focus.glc-focus.glc-focus .glc-body{grid-template-columns:0 minmax(0,1fr) 0 0!important}
.glc-root.glc-focus.glc-focus.glc-focus.glc-focus.glc-focus.glc-focus .glc-rtabs{visibility:hidden!important}
.glc-root .glc-unfocus{position:absolute;top:66px;right:20px;z-index:60;display:flex;align-items:center;gap:6px;height:30px;padding:0 12px;border:1px solid var(--glc-line);border-radius:2px;background:var(--glc-panel);color:var(--glc-fg);font:inherit;font-size:12px;cursor:pointer}
.glc-root .glc-unfocus:hover{border-color:var(--glc-act);color:var(--glc-act)}
.glc-root .glc-ribbon .glc-rgroup:last-child{flex:none}
.glc-root .glc-flyout{animation:none}
.glc-root ::-webkit-scrollbar-corner{background:transparent}
.glc-rempty{display:flex;flex-direction:column;justify-content:center;gap:3px;padding:0 16px;color:var(--glc-muted-fg);font-size:12px}
.glc-rempty b{color:var(--glc-fg);font-size:13px}
.glc-root .glc-stylesample{font-family:inherit}
.glc-root .glc-sideclose{color:var(--glc-muted-fg);padding:5px 6px}
.glc-root .glc-sideclose:hover{color:var(--glc-fg);background:var(--glc-muted)}
.glc-root :is(.glc-edgel,.glc-edger){opacity:1;width:20px;height:44px;border:0!important;background:transparent!important;box-shadow:none;color:var(--glc-muted-fg)}
.glc-root :is(.glc-edgel,.glc-edger):hover{color:var(--glc-fg)}
.glc-root .glc-edgel{left:24px!important}
.glc-root.glc-norulers .glc-edgel{left:4px!important}
.glc-root .glc-edger{right:12px}
.glc-root .glc-cglyph{color:var(--glc-fg)}
.glc-root .glc-edgel svg{transform:none}
.glc-root .glc-edger svg{transform:rotate(180deg)}
.glc-root.hide-left .glc-edgel svg{transform:rotate(180deg)}
.glc-root.hide-right .glc-edger svg{transform:none}
"""
open(R+'plugin/style.css','w',encoding='utf8',newline='').write(c)
open(R+'plugin/index.js','w',encoding='utf8',newline='').write(t)
j=json.load(open(R+'plugin/plugin.json',encoding='utf8')); j['version']=VER
j['description']='Print layout and map poster designer. Data View and Layout View, 122 map templates, layer styling written back to the map, live map frames with grids, insets, globe and flat world projections, legends, 18 color bar shapes, scale bars, tables, charts, drawing and pen tools, gradients and hatches for every item and the page, image crop and SVG recoloring, a map design check, and export to PNG, JPG, PDF, vector PDF, GeoPDF and SVG with pixel size, quality and file size.'
json.dump(j,open(R+'plugin/plugin.json','w',encoding='utf8'),indent=2,ensure_ascii=False)
print('built',len(t))
