
// ---------------------------------------------------------------- one paint engine for the paper and every item
// t.box holds a fill and a stroke like those of a shape. The older plain settings are kept in step with it.
const glcBoxPrev = (t) => { const e = t.props; return t.type === "map" ? { bg: e.background, bo: e.frame } : { bg: e.background, bo: e.border, op: e.bgOpacity }; };
const glcBoxSig = (t) => { const a = glcBoxPrev(t), b = a.bo || {}; return [a.bg ?? "", a.op ?? 1, !!b.show, b.color ?? "", b.width ?? 0, b.radius ?? 0, b.style ?? ""]; };
function glcBoxMake(t) {
  if (t.box) return glcBoxSync(t), t.box;
  const [bg, op, sh, c, w, r, y] = glcBoxSig(t);
  return t.box = { shape: "rect", fillType: "solid", fill: bg, fillOpacity: op, stroke: c || "#000000", strokeWidth: sh ? w || 0.2 : 0, strokeOpacity: 1, strokeStyle: y || "solid", cr: r, _k: glcBoxSig(t) }, t.box;
}
const glcBoxPlain = (b) => !b.fillOff && (!b.fillType || b.fillType === "solid") && !(b.fills || []).some((f) => !f.off);
function glcBoxSync(t) {
  const b = t.box, n = glcBoxSig(t), k0 = b._k || n, e = t.props, df = (i) => n[i] !== k0[i];
  df(0) && (b.fill = n[0], b.fillType = "solid", delete b.stops, delete b.gp, delete b.fillOff), df(1) && (b.fillOpacity = n[1]);
  df(2) && (b.strokeWidth = n[2] ? n[4] || 0.2 : 0, delete b.strokeOff), df(3) && (b.stroke = n[3], delete b.strokeKind), df(4) && n[2] && (b.strokeWidth = n[4]), df(5) && (b.cr = n[5], delete b.corners), df(6) && (b.strokeStyle = n[6] || "solid");
  const solid = !b.fillOff && (!b.fillType || b.fillType === "solid"), bo = t.type === "map" ? e.frame : e.border;
  if (e.background !== void 0) { const v = solid ? b.fill || "" : t.type === "page" ? glcFpGrad(b.fillType) ? b.stops?.[0]?.c || "#ffffff" : b.fill || "#ffffff" : ""; e.background = v || (t.type === "map" ? "transparent" : t.type === "page" ? "#ffffff" : ""); }
  e.bgOpacity !== void 0 && (e.bgOpacity = b.fillOpacity ?? 1);
  if (bo && t.type !== "page") { bo.show = b.strokeWidth > 0 && !!b.stroke && !b.strokeOff, b.stroke && (bo.color = b.stroke), b.strokeWidth > 0 && (bo.width = b.strokeWidth), t.type !== "map" && (bo.radius = b.corners ? b.corners[0] : b.cr || 0), bo.style !== void 0 && (bo.style = b.strokeStyle || "solid"); }
  b._k = glcBoxSig(t);
}
// The box as a shape: its outline follows the frame of a map and the mask of an image.
function glcBoxP(t, tag = "") {
  const P = { id: t.id + tag, type: "shape", x: t.x, y: t.y, w: t.w, h: t.h, rot: t.rot, flipX: t.flipX, flipY: t.flipY, props: t.box }, m = t.type === "image" && t.props.mask;
  let d = t.type === "map" ? ps(t.props, t.w, t.h) || `M0,0H${t.w}V${t.h}H0Z` : null;
  if (m && m !== "none") { const z = zc(t, 0), q2 = / d="([^"]+)"/.exec(z); d = q2 ? q2[1] : `M0,${t.h / 2}A${t.w / 2},${t.h / 2} 0 1 1 ${t.w},${t.h / 2}A${t.w / 2},${t.h / 2} 0 1 1 0,${t.h / 2}Z`; }
  return d && (P._L = glcParseD(d)), P;
}
const glcBoxD = (t) => glcSubD(glcSub(glcBoxP(t, "b")));
function glcBoxFill(t) { const P = glcBoxP(t, "b"), b = t.box, d = glcSubD(glcSub(P)), id = `dz${P.id.replace(/[^\w]/g, "")}`; return glcFillEl(P, { ...b, off: b.fillOff }, `${id}f`, d) + (b.fills || []).map((f, i) => glcFillEl(P, f, `${id}f${i}`, d)).join(""); }
function glcBoxLine(t) { const P = glcBoxP(t, "b"), b = t.box, L = glcSub(P), id = `dz${P.id.replace(/[^\w]/g, "")}`; return (b.strokes || []).map((v, i) => glcStrokeEl(P, L, v, `${id}s${i}`, !1)).join("") + glcStrokeEl(P, L, { ...b, off: b.strokeOff }, `${id}s`, !0); }
function glcBoxDraw(t, r, o) {
  if (!t.box || glcDrawn(t)) return r(t, o);
  glcBoxSync(t);
  const e = t.props, mp = t.type === "map", bo = mp ? e.frame : e.border, bg = e.background, sh = bo?.show, mask = mp && ci(e);
  let c;
  !mp && bg !== void 0 && (e.background = ""), bo && !mask && (bo.show = !1);
  const pd = t.type === "scalebar" && e.style !== "numeric" && (t.box.strokeWidth > 0 && t.box.stroke && !t.box.strokeOff || t.box.fill && !t.box.fillOff || !glcBoxPlain(t.box)) ? 1.2 + (t.box.strokeWidth || 0) : 0, lx = pd ? pd + Mt("10,000", e.font) / 2 : 0;
  try { c = pd ? `<g transform="translate(${T(lx, 3)} ${T(pd, 3)})">${r({ ...t, w: Math.max(8, t.w - lx - pd), h: Math.max(2, t.h - 2 * pd) }, o)}</g>` : r(t, o); } finally { !mp && bg !== void 0 && (e.background = bg), bo && (bo.show = sh); }
  /table$/.test(t.type) && (t.box.cr > 0 || t.box.corners) && (c = `<defs><clipPath id="tc${t.id.replace(/[^\w]/g, "")}"><path d="${glcBoxD(t)}"/></clipPath></defs><g clip-path="url(#tc${t.id.replace(/[^\w]/g, "")})">${c}</g>`);
  return (mp ? "" : glcBoxFill(t)) + c + (mask ? "" : glcBoxLine(t));
}
// Under a live map: the paint as a picture behind the map canvas.
function glcBoxCss(t) { return t.box && !glcBoxPlain(t.box) && !glcCurved(t) ? `center/100% 100% url("data:image/svg+xml;charset=utf-8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${t.w} ${t.h}" preserveAspectRatio="none">${glcBoxFill(t)}</svg>`)}")` : glcMapBg(t); }
const glcBoxUnder = (t) => t.box && !glcBoxPlain(t.box) && !glcCurved(t) ? glcBoxFill(t) : null;
// ---- the paper
const glcPageItem = () => { const g = p.doc.page; return { id: "page", type: "page", x: 0, y: 0, w: g.width, h: g.height, props: g, get box() { return g.box; }, set box(v) { g.box = v; } }; };
function glcPageFill() { const t = glcPageItem(); return t.box ? (glcBoxSync(t), `<rect width="${t.w}" height="${t.h}" fill="#ffffff"/>${glcBoxFill(t)}`) : null; }
function glcPagePaint() { const t = glcPageItem(); return glcBoxMake(t), glcFpFill(glcBoxP(t), "Paper color"); }

// ---- panel: the older plain rows go, the shape rows come
const GLC_BOXR = /^(Background|Background opacity|Border|Color|Width|Style|Radius|Corner radius)$/;
function glcBoxTidy(t, r) {
  if (glcDrawn(t)) return r;
  for (const d of r) {
    const h = d?.querySelector?.(":scope > summary")?.textContent.trim() || "";
    if (!/^(Halo, )?Background & Border$|^Frame$|^Image$|^Map View$/.test(h)) continue;
    const body = d.querySelector(`.${s}-secbody`);
    for (const q2 of [...body.querySelectorAll("label")]) { const n = (q2.querySelector(`.${s}-plabel`) || q2).textContent.trim(); (h === "Map View" ? n === "Background" : GLC_BOXR.test(n) && !(h === "Frame" && n === "Corner radius") || n === "Show frame") && q2.remove(); }
    for (const g of [...body.querySelectorAll(`.${s}-grid2`)]) g.children.length || g.remove();
    /Background & Border/.test(h) && (d.querySelector("summary").textContent = /^Halo/.test(h) ? "Halo" : "Padding");
    body.querySelector("label,button,input,select,img") || (d._drop = !0);
  }
  return r.filter((d) => !d?._drop);
}
function glcBoxSecs(t) {
  if (glcDrawn(t)) return [];
  glcBoxMake(t);
  const P = glcBoxP(t), L = glcSub(P, !0), rect = glcIsRect(P);
  return [glcFpFill(P, "Background"), glcFpStroke(P, L, rect, "Border"), rect ? glcFpLook(P, L, rect, "Corners") : null].filter(Boolean);
}
// ---- text paint: every fill of a shape also works on letters
const GLC_FPT = { type: "fillType", c: "color", c2: "fill2", op: "opacity", stops: "stops", ang: "gradientAngle", gp: "gp", gx: "gx", gy: "gy", gr: "gr", blend: "blend", types: GLC_FPF.types };
function glcTxPaintRow(t) {
  const f = t.props.font;
  f.opacity ??= 1;
  if (t.props.fontFill2 && !f.fillType) f.fillType = "gradient", f.stops = [{ o: 0, c: f.color, a: 1 }, { o: 100, c: t.props.fontFill2, a: 1 }], f.gradientAngle = (t.props.fontFillAngle || 0) + 90, t.props.fontFill2 = "";
  const r = glcFpColor(t, f, GLC_FPT, [!1, () => {}], () => {});
  return r.querySelectorAll(`.${s}-fpb`).forEach((b) => b.remove()), r;
}
// A pattern as large as the box, painted by the shape engine.
function glcTxPaint(t, id) {
  const f = t.props.font, n = f.fillType || "solid", d = `M0,0H${T(t.w, 3)}V${T(t.h, 3)}H0Z`;
  return n === "solid" ? null : `<pattern id="${id}" patternUnits="userSpaceOnUse" width="${T(t.w, 3)}" height="${T(t.h, 3)}">${glcFillEl({ ...t, type: "shape" }, { ...f, fill: f.color, fillOpacity: 1, blend: "" }, `${id}i`, d)}</pattern>`;
}
// ---- focus: only the page, with a visible way back
function glcFocus(on) {
  const R = p.ui.root, k0 = `${s}-focus`;
  on ??= !R.classList.contains(k0), R.classList.toggle(k0, on), R.querySelector(`.${s}-unfocus`)?.remove(), document.removeEventListener("keydown", glcFocusKey, !0);
  if (on) { const b = u("button", { type: "button", class: `${s}-unfocus`, title: "Show the panels again (Esc)", html: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg><span>Exit focus</span>` }); b.addEventListener("click", () => glcFocus(!1)), R.appendChild(b), document.addEventListener("keydown", glcFocusKey, !0); }
  jt(), glcRulerDraw();
}
function glcFocusKey(ev) { ev.key === "Escape" && p.ui.root?.isConnected && !p.ui.popover && !p.inline && !p._glcCrop && !p._glcPt && (ev.preventDefault(), ev.stopPropagation(), glcFocus(!1)); }
