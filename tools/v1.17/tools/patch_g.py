# one paint engine
r('try{return glcFadeWrap(t,u1(t)+r(t,e)+glcFxOver(t),e)}','try{return glcFadeWrap(t,u1(t)+glcBoxDraw(t,r,e)+glcFxOver(t),e)}')
r('const sp=ps(i.props,i.w*e,i.h*e)','const sp=ps({...i.props,frameRadius:(i.props.frameRadius??4)*e},i.w*e,i.h*e)')
r('d.style.background=glcMapBg(i);','{const q2=glcBoxCss(i);d._bg!==q2&&(d._bg=q2,d.style.background=q2)}')
r('(e.export||d)&&(h+=`<rect width="${n}" height="${i}" fill="${O(glcMapBg(t))}"/>`)','(e.export||d)&&(h+=glcBoxUnder(t)??`<rect width="${n}" height="${i}" fill="${O(glcMapBg(t))}"/>`)')
r('if(t.props.frameShape==="rounded")return Wc(t);','if(t.props.frameShape==="rounded"&&!(t.props.frameRadius>8))return Wc(t);')
r('let i=n?`<rect width="${r.width}" height="${r.height}" fill="${O(n)}"/>`:"";','let i=n?(e!=="white"&&glcPageFill())||`<rect width="${r.width}" height="${r.height}" fill="${O(n)}"/>`:"";')
r('k("Paper color",rt(t,"background"))])','null]),glcPagePaint()')
r('_a(t);return r.push(x0(t)[1]),r}function Yl(','_a(t);const z0=glcBoxTidy(t,r);return z0.push(...glcBoxSecs(t),x0(t)[1]),z0}function Yl(')
r('a=`imgclip-${t.id}`,o=zc(t,i)','a=`imgclip-${t.id}`,o=t.box?`<path d="${glcBoxD(t)}"/>`:zc(t,i)')
# color bars
i=t.index('const GLC_CBS = ['); j=t.index('\n',i)
t=t[:i]+"""const GLC_CBS = [["bar", "Standard"], ["pointed", "Pointed"], ["scale", "Direction"], ["line", "Line"], ["pill", "Pill"], ["blocks", "Blocks"], ["split", "Separated"], ["dots", "Dots"], ["hex", "Hexagons"], ["chev", "Chevrons"], ["wedge", "Wedge"], ["bow", "Diverging"], ["steps", "Steps"], ["column", "Column"], ["list", "List"], ["arc", "Arc"], ["gauge", "Gauge"], ["ring", "Ring"]].map(([id, name]) => ({ id, name }));"""+t[j:]
i=t.index('const GLC_CBSET = {'); j=t.index('const glcCbList =',i)
t=t[:i]+"""const GLC_CB0 = { inLab: "none", outLab: "value", radius: 0, ring: !1, lowText: "", highText: "", outline: !1, cell: "rect", prof: "flat", blockGap: 0, extend: "neither", orientation: "horizontal", tickDir: "out", tickLen: 1.2, titleAlign: "center", titlePos: "before" };
const GLC_CBSET = {
  bar: { thickness: 3.5, outline: !0, size: [70, 16] }, pointed: { look: "bar", thickness: 3.5, outline: !0, extend: "both", size: [75, 16] }, line: { thickness: 1.2, tickLen: 1.8, size: [70, 13] },
  scale: { lowText: "\\u2190 Lower", highText: "Higher \\u2192", thickness: 3.5, size: [80, 14] }, pill: { inLab: "ends", outLab: "none", radius: 20, ring: !0, thickness: 6, size: [90, 14] },
  blocks: { inLab: "number", outLab: "group", thickness: 6, cls: 5, size: [95, 17] }, split: { thickness: 4, blockGap: 1, radius: 0.6, cls: 5, outLab: "range", size: [95, 16] },
  dots: { thickness: 7, cell: "dot", cls: 5, outLab: "range", size: [80, 18] }, hex: { thickness: 8, cell: "hex", cls: 5, outLab: "range", size: [80, 19] }, chev: { thickness: 6, cell: "chev", cls: 5, outLab: "range", size: [95, 17] },
  wedge: { thickness: 6, prof: "wedge", size: [75, 18] }, bow: { thickness: 6, prof: "bow", size: [75, 18] }, steps: { thickness: 9, prof: "steps", cls: 5, size: [75, 21] },
  column: { look: "bar", orientation: "vertical", thickness: 4, outline: !0, titlePos: "side", size: [22, 60] }, list: { orientation: "vertical", thickness: 7, blockGap: 1, cls: 5, outLab: "range", tickDir: "none", titleAlign: "left", size: [38, 40] },
  arc: { thickness: 5, arcSweep: 180, size: [70, 38] }, gauge: { look: "arc", thickness: 4, arcSweep: 240, size: [50, 46] }, ring: { look: "arc", thickness: 6, arcSweep: 330, cls: 6, tickDir: "none", outLab: "range", size: [54, 54] }
};
function glcCbStyle(e, id2, resize) {
  const c = GLC_CBSET[id2];
  if (!c) return;
  const { size, cls, look, ...r } = c, b = e.props;
  Object.assign(b, GLC_CB0, r, { look: look || id2, kind: id2 });
  cls && !(b.bins >= 2) && (b.bins = cls);
  cls && b.outLab === "range" && b.classNames && (b.outLab = "name");
  b.orientation === "vertical" && b.look !== "bar" && b.titlePos === "side" && (b.titlePos = "before");
  b.widths || (b.widths = "equal");
  resize && (e.w = size[0], e.h = size[1]);
}
"""+t[j:]
r('const e = { id: "th" + a.id + (stacked ? 1 : 0), type: "colorbar", x: 0, y: 0, w: 44, h: a.id === "arc" ? 24 : 15, props: Pt.colorbar.defaults() }, b = e.props;','const up = /column|list/.test(a.id), rd = /arc|gauge|ring/.test(a.id), e = { id: "th" + a.id + (stacked ? 1 : 0), type: "colorbar", x: 0, y: 0, w: up ? 26 : 44, h: up || rd ? 24 : 15, props: Pt.colorbar.defaults() }, b = e.props;')
i=t.index('  Object.assign(b, { colormap: "magma"'); j=t.index('</svg>`;\n}',i)
t=t[:i]+"""  Object.assign(b, { colormap: "custom", customColors: GLC_CBGR, vmin: 0, vmax: 100, title: "", tickMode: "linear", tickCount: 3, padding: 0.5, outlineColor: "#8d8d8d", outlineWidth: 0.35, outline: !0, tickColor: "#010203", tickFont: Gt({ size: 8, color: "#010203" }), lowText: a.id === "scale" ? "Low" : "", highText: a.id === "scale" ? "High" : "", groups: a.id === "blocks" ? "Low:2, Mid:1, High:2" : "", outLab: a.id === "blocks" ? "group" : /pill|ring|gauge|dots|hex|chev|split/.test(a.id) ? "none" : a.id === "list" ? "range" : "value", ring: a.id === "pill", inLab: a.id === "blocks" ? "number" : a.id === "pill" ? "ends" : "none" });
  a.id === "list" && (b.bins = 3, b.vmax = 30), stacked && !(b.bins >= 2) && (b.bins = 5), b.thickness = { bar: 4, pointed: 4, scale: 4, line: 1.2, list: 6, column: 5, arc: 6, gauge: 5, ring: 5 }[a.id] || 7;
  return `<svg width="66" height="34" viewBox="0 0 ${e.w} ${e.h}">${Yt.colorbar(e).split("#010203").join("currentColor")}"""+t[j:]
r('if(LK==="arc")return glcCbArc(e);if(LK!=="bar")return glcCbStrip(e);','if(LK==="arc")return glcCbArc(e);if(LK!=="bar")return e.props.orientation==="vertical"?glcCbTall(e):glcCbStrip(e);')
r('if(glcCbWide(e.props))return glcCbStrip({','if(glcCbWide(e.props))return(e.props.orientation==="vertical"?glcCbTall:glcCbStrip)({')
r('i=zr(r),a=Zc(r),o=Yc(r,a),l=r._lab||a.map(Y=>Xc(Y,o,r)),c=r.tickFont,h=c.size*ct,d=r.titleFont,','i=zr(r),a=glcCbTicks(r,(n?e.w:e.h)*.9-2*(r.padding||0)),o=Yc(r,a),l=glcCbFit(r._lab||a.map(Y=>Xc(Y,o,r)),a.map(Y=>(Y-gs(r)[0])/(gs(r)[1]-gs(r)[0]||1)*((n?e.w:e.h)*.92-2*(r.padding||0))),r.tickFont,n),c=r.tickFont,h=c.size*ct,d=r.titlePos==="side"?r.titleFont:glcCbTitleF(r,r.titleFont,e.w-2*(r.padding||0)),')
r('const v = cl ? cl.ed : Zc(b), [lo, hi2] = gs(b)','const v = cl ? cl.ed : glcCbTicks(b, b._len || 60), [lo, hi2] = gs(b)')
r('function glcCbStrip(e) {\n  const b = e.props,','function glcCbStrip(e) {\n  const b = { ...e.props, _len: e.w * 0.92 - 2 * (e.props.padding || 0) },')
r('tf = b.titleFont, th0 = tf.size * ct, pad = b.padding || 0, id2 = "cbs-"','tf = glcCbTitleF(b, b.titleFont, e.w - 2 * (b.padding || 0)), th0 = tf.size * ct, pad = b.padding || 0, id2 = "cbs-"')
i=t.index('  if (cl) {\n    const gap = Math.max(0, b.blockGap || 0)'); j=t.index('  b.ring && (h += `<rect x="${P(x0 - 0.65)}"',i)
t=t[:i]+'  h += glcCbBar(e, cl, W, H, (u2, v) => [x0 + u2, y0 + v * H], id2);\n'+t[j:]
r('const fi = b.inFont || { ...f, bold: !0 }, iy = y0','const nmI = inn !== "none" && inn !== "ends" && cl ? glcCbNames(b, cl, inn) : [], fi = glcCbShrink(b.inFont || { ...f, bold: !0 }, Math.max(0, ...nmI.map((n, i) => Mt(n, b.inFont || { ...f, bold: !0 }) / Math.max(0.01, (cl.pos[i + 1] - cl.pos[i]) * cl.n))), W / (cl?.n || 1) - 0.8, 0.35), iy = y0')
i=t.index('  const shown = []; let lastR = -1e9;'); j=t.index('  if (outv) for (const [x, n] of shown)',i)
t=t[:i]+'  const shown = outv ? glcCbFit(vals.map((v) => v[1]), vals.map((v) => v[0] * W), f, !0).map((n, i) => [vals[i][0], n]) : [];\n'+t[j:]
r('''else if ((out === "range" || out === "name") && cl) glcCbNames(b, cl, out).forEach((n, i) => { h += glcCbTxt(x0 + (cl.pos[i] + cl.pos[i + 1]) / 2 * W, yb + 1.1 + fh * 0.76, n, f, "middle"); });''','''else if ((out === "range" || out === "name") && cl) { const L = glcCbNames(b, cl, out), f2 = glcCbShrink(f, Math.max(...L.map((n) => Mt(n, f))) + fh * 0.62, W / cl.n), at = L.map((_, i) => (cl.pos[i] + cl.pos[i + 1]) / 2 * W); glcCbFit(L, at, { ...f2, size: f2.size * 0.98 }, !0).forEach((n, i) => { n && (h += glcCbTxt(x0 + at[i], yb + 1.1 + fh * 0.76, n, f2, "middle")); }); }''')
r('const b = t.props, i = (z) => `props.${z}`, look = b.look || "bar", st = b.bins >= 2,','const b = t.props, i = (z) => `props.${z}`, look = b.look || "bar", kd = b.kind || look, st = b.bins >= 2,')
r('class: `${s}-gitem ${a.id === look ? "active" : ""}`, title: a.name, html: `${glcCbThumb(a, st)}<small>${a.name}</small>`, onclick: () => { D(() => glcCbStyle(t, a.id, a.id !== look))','class: `${s}-gitem ${a.id === kd ? "active" : ""}`, title: a.name, html: `${glcCbThumb(a, st)}<small>${a.name}</small>`, onclick: () => { D(() => glcCbStyle(t, a.id, a.id !== kd))')
r('look === "arc" ? L.push(k("Sweep"','look !== "arc" && L.push(k("Direction", At(t, i("orientation"), [["horizontal", "Horizontal"], ["vertical", "Vertical"]], { after: () => { const [w, h] = [t.w, t.h]; b.orientation === "vertical" === w > h && Object.assign(t, { w: h, h: w }), re2(), ee(); } })), k("Side", At(t, i("tickSide"), b.orientation === "vertical" ? [["after", "Right"], ["before", "Left"]] : [["after", "Below"]])));\n    look === "arc" ? L.push(k("Sweep"')
r('(n.props.look||"bar")!=="bar"&&glcCbNew(n.props)}','n.props.source&&(glcCbFollow(n.props),r&&glcCbStyle(n,r,!e.w)),n.props.tickMode="auto"}')
r('try{Ta(t.props)}catch(e){console.warn("[Layout Composer] color bar"','try{glcCbFollow(t.props)}catch(e){console.warn("[Layout Composer] color bar"')
r('o=()=>D(()=>{const c=Ta(e);','o=()=>D(()=>{const c=glcCbFollow(e);')
r('At(t,i("tickMode"),[["linear","Even"],["nice","Rounded"],["custom","Custom"]])),e.tickMode!=="custom"?','At(t,i("tickMode"),[["auto","Auto"],["linear","Even"],["nice","Rounded"],["custom","Custom"]],{after:()=>{K(),gt()}})),e.tickMode!=="custom"&&e.tickMode!=="auto"?')
i=t.index('u("p",{class:`${s}-muted`},e.tickMode==="linear"?"Even:'); j=t.index('u("div"',i); t=t[:i]+t[j:]
r('u("p",{class:`${s}-muted`},"Classes 0 = continuous gradient; 2 or more = discrete steps.")','null')
r('()=>{R.classList.toggle(s+"-focus")}','()=>glcFocus()')
i=t.index('const GLC_TABS=['); t=t[:i]+"""Object.assign(GLC_RAILICONS,{item:'<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',page:'<rect x="5" y="3.5" width="14" height="17"/><path d="M8.5 7h7v10h-7z" stroke-dasharray="1.6 1.8"/>',vars:'<path d="M9 4.5c-2.5 0-2.5 1.5-2.5 3.5S6.500 11.500 4.500 12c2 .5 2 2 2 4s0 3.500 2.500 3.500M15 4.500c2.500 0 2.500 1.500 2.500 3.500s0 3.500 2 4c-2 .5-2 2-2 4s0 3.500-2.500 3.500"/>'});
"""+t[i:]
r('function glcCbDec(b, v) {','function glcCbDec(b, v) { if (!(b.decimals >= 0) && v.length > 1) { const q2 = [...v].sort((x, y) => x - y), st = q2.slice(1).reduce((a, x, i) => x - q2[i] > 1e-12 ? Math.min(a, x - q2[i]) : a, Infinity); let ex = 5; for (let d = 0; d < 5; d++) if (v.every((x) => Math.abs(x - T(x, d)) < 1e-9 * Math.max(1, Math.abs(x)))) { ex = d; break; } if (Number.isFinite(st)) return Math.min(ex, st >= 20 ? 0 : X(Math.ceil(-Math.log10(st)) + 1, 0, 5)); }')
r('function Xc(t,e,r){','function Xc(t,e,r){if(r.short??(r.tickMode==="auto"&&Math.max(Math.abs(r.vmin),Math.abs(r.vmax))>=1e6))return`${r.prefix||""}${glcCbShort(Number(t))}${r.suffix||""}`;')
r('${n==="-0"?"0":n}','${/^-0([.,]0+)?$/.test(n)?n.slice(1):n}')
r('Yt.colorbar=function(e){','Yt.colorbar=function(e){return e.props.tickMode==="auto"?glcCbAuto(e,glcCbDraw):glcCbDraw(e)};function glcCbDraw(e){')
r('(r||n)&&t.push([e.id,`${e.name||e.id}${r?" (raster)":" (graduated)"}`])','(r||n||glcCbPainted(e.id))&&t.push([e.id,`${e.name||e.id}${r?" (raster)":" (classes)"}`])')
r('tf = glcCbTitleF(b, b.titleFont, e.w - 2 * (b.padding || 0)), th0','tf = glcCbTitleF(b, b.titleFont, e.w - 2 * (b.padding || 0) - (b.lowText || b.highText ? Math.max(Mt(b.lowText || "", b.tickFont), Mt(b.highText || "", b.tickFont)) * 2 + 5 : 0)), th0')
i=t.index('h += Ae(b.title, cx, sw >= 150'); j=t.index(';\n',i); t=t[:i]+'h += sw >= 300 ? Ae(b.title, cx, pad + th0 * 0.9, glcCbTitleF(b, tf, e.w - pad * 2), "middle").svg : glcCbMid(b, cx, sw >= 250 ? cy + th0 * 0.6 : sw >= 150 ? Math.min(cy - R * 0.08, e.h - pad - 0.4) : cy - r * Math.cos(half * 0.3) + th0 * 1.6, tf, r * (sw >= 250 ? 1.5 : 1.55), sw >= 150 ? r * 0.75 : th0 * 2.6)'+t[j:]
r('Z(t,i("thousands"),"1,000 separator")','Z(t,i("thousands"),"1,000 separator")),k("",Z(e,"short","Short numbers (12K, 3.4M)",{after:()=>{K(),gt()}})')
r('inn === "ends" ? [vals[0], vals[vals.length - 1]] : vals;','inn === "ends" ? glcCbEnds(b, cl) : vals;')
r('if (b.inLab === "ends") h += bub(0, vals[0][1]) + bub(1, vals[vals.length - 1][1]);','if (b.inLab === "ends") { const E2 = glcCbEnds(b, cl); h += bub(0, E2[0][1]) + bub(1, E2[1][1]); }')
r('`${Xc(cl.ed[i], d, b)}\\u2013${Xc(cl.ed[i + 1], d, b)}`','`${Xc(cl.ed[i], d, b)}${cl.ed[0] < 0 ? " to " : "\\u2013"}${Xc(cl.ed[i + 1], d, b)}`')
r('mt = Math.max(my, mk.length ? fh * 1.2 + 2 : 0);','mt = Math.max(my, mk.length ? fh * 1.2 + 2 : 0) + (sw >= 300 && String(b.title || "").trim() ? th0 * 1.4 : 0);')
r('try{await n(o.firstElementChild,a,','try{await glcPdfFlat(o.firstElementChild,p.exportDpi||300);await n(o.firstElementChild,a,')
r('Text, lines and symbols stay vector; maps are images at the chosen resolution.','Lines, symbols and text in Arial, Times or Courier stay vector; maps, effects and other fonts are images at the chosen resolution.',2)
r('placeholder:"Template name, e.g. Peta Zonasi A3"','placeholder:"Template name, e.g. Zoning map A3"')
r('(k==="Mix"?"🎲 ":"")+k','k')
r('o===0?l=`< ${Lt(n[0],2)}`:o===i.length-1?l=`\\u2265 ${Lt(n[o-1],2)}`:l=`${Lt(n[o-1],2)} \\u2013 ${Lt(n[o],2)}`,typeof a=="string"&&r.push({label:l,color:a})','{const G2=(q)=>o===0?`< ${q(n[0])}`:o===i.length-1?`\\u2265 ${q(n[o-1])}`:`${q(n[o-1])} \\u2013 ${q(n[o])}`;l=G2(x=>glcLegN(x,n));typeof a=="string"&&r.push({label:l,color:a,kl:G2(x=>Lt(x,2))})}')
r('r.push({label:Lt(t[n],2),color:t[n+1]})','r.push({label:glcLegN(t[n],t.filter((x,i)=>i>2&&i%2)),color:t[n+1],kl:Lt(t[n],2)})')
r('`${i.id}::${L}::${C.label}`','`${i.id}::${L}::${C.kl??C.label}`')
r('hits.push(z)}for','hits.push(z)}for') if False else None
r('const z=Gc(v.pts[q],v.pts[q+1],poly[k2],poly[k2+1]);z&&','const A2=v.pts[q],B2=v.pts[q+1],C2=poly[k2],D2=poly[k2+1],z=Gc(A2,B2,C2,D2);z&&Math.abs((B2[0]-A2[0])*(D2[1]-C2[1])-(B2[1]-A2[1])*(D2[0]-C2[0]))>.3*Math.hypot(B2[0]-A2[0],B2[1]-A2[1])*Math.hypot(D2[0]-C2[0],D2[1]-C2[1])&&')
r('u("div",{class:`${s}-emptycard`},u("p",{},"Drag to move them together. Align, distribute and match sizes with the bar above; group them from the right-click menu.")),','')
r('u("p",{},"Add items from the top bar; they appear in the middle of the view. Select an item to edit it here. Paper size, margins and guides are on the Page tab.")','u("p",{},"Select an item to edit it.")')

r("No items yet. Pick a tool on the left and draw it on the page.","No items yet. Pick a tool in Insert and draw it on the page.")

# item toolbar: never under the ruler
r('t.rot&&(r.style.transform=`translateX(-50%) rotate(${-t.rot}deg)`),r}const Fh=','t.rot?r.style.transform=`translateX(-50%) rotate(${-t.rot}deg)`:setTimeout(()=>{const a=p.ui.root?.querySelector(`.${s}-scroll`);if(!a||!r.isConnected)return;const d=a.getBoundingClientRect().top+6-r.getBoundingClientRect().top;d>0&&(r.style.marginTop=`${Math.round(d)}px`,r.style.marginBottom=`${-Math.round(d)}px`)},0),r}const Fh=')

# export: "Saved" only after the file is really written
r('Qc(t,e).catch(r=>{r?.name!=="AbortError"&&(console.warn("[Layout Composer] save dialog",r),la(t,e))});return}','p._glcSave=Qc(t,e).then(()=>!0,r=>{if(r?.name==="AbortError")return!1;console.warn("[Layout Composer] save dialog",r);la(t,e);return!0});return}')
r('time:Date.now()};glcWriteOut(t,e);return}','time:Date.now()};p._glcSave=glcWriteOut(t,e).then(()=>!0);return}')
r('const l=p.exportBg||"page";try{const c=new Map;let h=0;','const l=p.exportBg||"page";p._glcSave=null;try{const c=new Map;let h=0;')
r('return o.set("Saved",1),n0(g,t),','if(p._glcSave){o.set("Choose where to save\u2026",.96,"save");if(!await p._glcSave)return o.set("Not saved"),!1}return o.set("Saved",1),n0(g,t),')
