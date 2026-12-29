
// ---------------------------------------------------------------- Data View / Layout View: two icons, nothing else
const GLC_VSW = { data: '<path d="M9 4 3 6.4v13.2L9 17.2l6 2.4 6-2.4V4l-6 2.4z"/><path d="M9 4v13.2M15 6.4v13.2"/>', layout: '<path d="M6 3h9l4 4v14H6z" /><path d="M15 3v4h4"/><path d="M9 11h7v6H9z"/>' };
function glcSwitchEl(main) {
  const w = u("div", { class: `${s}-vsw${main ? ` ${s}-vsw-main` : ""}`, role: "group", "aria-label": "View" }), b = (ico, l, on, f) => {
    const e = u("button", { type: "button", title: l, "aria-label": l, "aria-pressed": on ? "true" : "false", class: main ? on ? "bg-accent text-accent-foreground on" : "text-muted-foreground hover:bg-accent/50 hover:text-foreground" : on ? "on" : "", html: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ico}</svg>` });
    e.addEventListener("click", f);
    return e;
  };
  w.append(b(GLC_VSW.data, "Data View", main, () => { p.open && en(); }), b(GLC_VSW.layout, "Layout View", !main, () => { p.open || Ji(); }));
  return w;
}
function glcVswCss() {
  if (document.getElementById(`${s}-ui17css`)) return;
  const c = document.createElement("style");
  c.id = `${s}-ui17css`, c.textContent = `
.${s}-vsw{display:flex;gap:2px;flex:none}
.${s}-vsw button{display:inline-flex;align-items:center;justify-content:center;width:32px;height:32px;padding:0;border:0;border-radius:3px;cursor:pointer;background:transparent;color:inherit}
.${s}-vsw button svg{fill:none;stroke:currentColor;flex:none}
.${s}-vsw button:focus-visible{outline:2px solid currentColor;outline-offset:-2px}
.${s}-vsw-main{align-items:center}
.${s}-vsw-main button:not(.on){background:transparent}
.${s}-vsw-col{flex-direction:column;margin-top:auto;padding-top:6px}
.${s}-vsw-row{flex-direction:row;margin-inline-start:auto}
.${s}-vsw-float{position:absolute;left:10px;bottom:38px;z-index:5;flex-direction:column;padding:3px;border-radius:4px;background:#fff;color:#334155;border:1px solid rgba(100,116,139,.35);box-shadow:0 1px 4px rgba(15,23,42,.18)}
.${s}-vsw-float button.on{background:#e8ecf1;color:#0f172a}
.${s}-vsw-float.dark{background:#1b222c;color:#cbd5e1;border-color:#3b4656}
.${s}-vsw-float.dark button.on{background:#37414f;color:#fff}
.${s}-status>.${s}-vsw{margin-inline-end:8px;color:var(--glc-muted-fg,#6b7280)}
.${s}-status>.${s}-vsw button{width:28px;height:24px;border-radius:3px}
.${s}-status>.${s}-vsw button svg{width:17px;height:17px}
.${s}-status>.${s}-vsw button:hover{color:var(--glc-fg,#111827)}
.${s}-status>.${s}-vsw button.on{color:var(--glc-fg,#111827);background:color-mix(in srgb,currentColor 13%,transparent)}
.${s}-x17p{border:1px solid var(--glc-border,#d6dbe1);border-radius:3px;background:var(--glc-muted,#f3f4f6);min-height:150px;display:flex;align-items:center;justify-content:center;padding:8px;font-size:12px}
.${s}-x17p svg{max-width:100%;max-height:240px;background:#fff}
.${s}-x17e{color:#b42318;font-size:12px;min-height:16px}
.${s}-ck{display:flex;gap:10px;padding:10px 2px;border-bottom:1px solid var(--glc-border,#e3e6ea);align-items:flex-start}
.${s}-ck>svg{flex:none;margin-top:1px}
.${s}-ck b{display:block;font-size:13px;font-weight:600}
.${s}-ck span{font-size:12px;line-height:1.45;color:var(--glc-muted-fg,#6b7280)}
.${s}-ck>div{flex:1;min-width:0}
.${s}-ck button{flex:none}
.${s}-xwarn{font-size:12px;line-height:1.45;margin-top:6px}
.${s}-xwarn.bad{color:#b42318}
`, document.head.appendChild(c);
}
// GeoLibre's slim rail on the left edge (Browser, Layers).
function glcRail17() {
  for (const a of document.querySelectorAll("aside")) {
    if (p.ui?.root?.contains(a)) continue;
    const r = a.getBoundingClientRect(), col = getComputedStyle(a).flexDirection === "column";
    if (col && r.left < 8 && r.width > 20 && r.width <= 64 && r.height > 160) return a;
  }
  return null;
}
function glcSwitchStep(on, emb) {
  glcVswCss();
  let x = document.querySelector(`.${s}-vsw-main`);
  if (on || emb) return void x?.remove();
  const rail = glcRail17(), host = rail || Ct?.()?.getContainer?.()?.parentElement;
  if (!host) return void x?.remove();
  if (!x || x.parentElement !== host || rail && host.lastElementChild !== x) {
    x?.remove(), x = glcSwitchEl(!0), x.classList.add(rail ? `${s}-vsw-col` : `${s}-vsw-float`);
    !rail && getComputedStyle(host).position === "static" && (host.style.position = "relative"), host.appendChild(x);
  }
  rail || x.classList.toggle("dark", glcIsDarkBg(host.parentElement || host));
}

// ---------------------------------------------------------------- extent by coordinates
const GLC_CH = {
  forward(x, y) { const f = (y * 3600 - 169028.66) / 1e4, l = (x * 3600 - 26782.5) / 1e4; return [2600072.37 + 211455.93 * l - 10938.51 * l * f - 0.36 * l * f * f - 44.54 * l ** 3, 1200147.07 + 308807.95 * f + 3745.25 * l * l + 76.63 * f * f - 194.56 * l * l * f + 119.79 * f ** 3]; },
  inverse(e, n) { const y = (e - 26e5) / 1e6, x = (n - 12e5) / 1e6; return [(2.6779094 + 4.728982 * y + 0.791484 * y * x + 0.1306 * y * x * x - 0.0436 * y ** 3) * 100 / 36, (16.9023892 + 3.238272 * x - 0.270978 * y * y - 0.002528 * x * x - 0.0447 * y * y * x - 0.014 * x ** 3) * 100 / 36]; }
};
async function glcCrs(id2, def) {
  if (id2 === "4326") return { deg: !0, f: (x, y) => [x, y], i: (x, y) => [x, y] };
  if (id2 === "3857") return { f: (x, y) => [x * Math.PI / 180 * 6378137, 6378137 * Math.log(Math.tan(Math.PI / 4 + X(y, -85.0511, 85.0511) * Math.PI / 360))], i: (x, y) => [x / 6378137 * 180 / Math.PI, (2 * Math.atan(Math.exp(y / 6378137)) - Math.PI / 2) * 180 / Math.PI] };
  if (id2 === "2056") return { f: GLC_CH.forward, i: GLC_CH.inverse, box: [5.5, 45.4, 11, 48.2] };
  const m = /^32([67])(\d\d)$/.exec(id2);
  if (m && +m[2] >= 1 && +m[2] <= 60) { const z = +m[2], so = m[1] === "7"; return { f: (x, y) => ce.forward(x, y, z, so), i: (x, y) => ce.inverse(x, y, z, so), utm: z }; }
  const lib = await p.app?.getProj4?.().catch(() => null), P4 = lib?.default || lib;
  if (typeof P4 !== "function") throw new Error("This GeoLibre version has no projection library. Use WGS 84, Web Mercator, UTM or LV95.");
  const src = def?.trim() || (P4.defs?.(`EPSG:${id2}`) ? `EPSG:${id2}` : "");
  if (!src) throw new Error(`EPSG:${id2} is not loaded in GeoLibre. Paste its proj4 definition below.`);
  const c = P4("EPSG:4326", src);
  return { deg: /longlat/.test(def || ""), f: (x, y) => c.forward([x, y]), i: (x, y) => c.inverse([x, y]) };
}
// Box of a box after a coordinate change: edges are sampled because they bend.
function glcBoxTo(b, f) {
  const o = [1 / 0, 1 / 0, -1 / 0, -1 / 0], put = (x, y) => { const q2 = f(x, y); if (!q2 || !Number.isFinite(q2[0]) || !Number.isFinite(q2[1])) return; o[0] = Math.min(o[0], q2[0]), o[1] = Math.min(o[1], q2[1]), o[2] = Math.max(o[2], q2[0]), o[3] = Math.max(o[3], q2[1]); };
  for (let i = 0; i <= 16; i++) { const x = b[0] + (b[2] - b[0]) * i / 16, y = b[1] + (b[3] - b[1]) * i / 16; put(x, b[1]), put(x, b[3]), put(b[0], y), put(b[2], y); }
  return Number.isFinite(o[0]) ? o : null;
}
function glcExtNow(t) { const b = t.props.view.fit && !t.props.scaleLock ? t.props.view.fit.b : null, c = b || cn(t).bounds(); return [c.west, Math.max(-90, c.south), c.east, Math.min(90, c.north)]; }
function glcExtRatio(t, b) { const v = { ...t, props: { ...t.props, view: glcFitView(t, b) } }, c = cn(v), l0 = v.props.view.center[0], o = glcBoxTo([b.west, b.south, b.east, b.north], (x, y) => glcIsProj(t) ? c.raw(X(x - c.lon0 - 360 * Math.round((x - c.lon0) / 720), -180, 180), y) : c.project(x - 360 * Math.round((x - l0) / 360 / 1.0001), X(y, -85, 85))); return o ? (o[3] - o[1]) / Math.max(1e-6, o[2] - o[0]) : t.h / t.w; }
async function glcFrameSvg(t, dpi) {
  const im = new Map(), v = await Na(t, dpi);
  v && im.set(t.id, v);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${T(t.w, 3)} ${T(t.h, 3)}" width="${T(t.w * 3)}" height="${T(t.h * 3)}">${hi(t, { export: !0, mapImages: im })}`;
}
function glcExtDlg(t) {
  if (t.props.source === "snapshot") return it("Captured frames have a fixed extent.", "warn");
  const now = glcExtNow(t), mid = [glcWrap((now[0] + now[2]) / 2), (now[1] + now[3]) / 2], z0 = ce.zoneOf(mid[0]), sel = re([["4326", "WGS 84, degrees (EPSG:4326)"], ["3857", "Web Mercator, metres (EPSG:3857)"], ["utm", "UTM on WGS 84, metres"], ["2056", "Swiss LV95, metres (EPSG:2056)"], ["other", "Other EPSG code\u2026"]], p._glcCrs || "4326");
  const zone = Vt(String(z0), { type: "number", min: 1, max: 60, step: 1 }), hem = re([["7", "South"], ["6", "North"]], mid[1] < 0 ? "7" : "6"), code = Vt(p._glcCrsCode || "", { placeholder: "25832" }), def = Vt("", { placeholder: "+proj=utm +zone=32 +ellps=GRS80 +units=m" }), utm = u("div", { class: `${s}-grid2` }, ft("Zone", zone), ft("Hemisphere", hem)), oth = u("div", { class: `${s}-grid2` }, ft("EPSG code", code), ft("proj4 definition (only if the code is unknown)", def));
  const I = ["X min (west)", "Y min (south)", "X max (east)", "Y max (north)"].map((l) => [l, Vt("", { inputmode: "decimal" })]), fit = re([["keep", "Keep the frame size: the whole extent fits inside"], ["h", "Change the frame height to match the extent"], ["w", "Change the frame width to match the extent"]], "keep"), err = u("div", { class: `${s}-x17e`, role: "alert" }), pv = u("div", { class: `${s}-x17p` }, "Preview");
  const id2 = () => sel.value === "utm" ? `32${hem.value}${String(parseInt(zone.value, 10) || 0).padStart(2, "0")}` : sel.value === "other" ? code.value.replace(/\D/g, "") : sel.value;
  const num = (x) => { const v = String(x).trim().replace(/\s|'|\u2019/g, ""); return v === "" ? NaN : Number(/^-?\d+,\d+$/.test(v) ? v.replace(",", ".") : v); };
  let tok = 0, tm = 0;
  const show = () => { utm.style.display = sel.value === "utm" ? "" : "none", oth.style.display = sel.value === "other" ? "" : "none"; };
  const fill = async () => {
    show(), err.textContent = "";
    try { const c = await glcCrs(id2(), def.value), b = glcBoxTo(now, c.f); if (!b) throw new Error("This CRS does not cover the current map."); I.forEach(([, e], i) => { e.value = c.deg ? T(b[i], 6) : T(b[i], 1); }), later(); } catch (z) { err.textContent = z.message; }
  };
  const read = async () => {
    const v = I.map(([, e]) => num(e.value)), bad = v.findIndex((x) => !Number.isFinite(x));
    if (bad >= 0) throw new Error(`${I[bad][0]} is not a number.`);
    if (v[2] <= v[0]) throw new Error("X max must be larger than X min.");
    if (v[3] <= v[1]) throw new Error("Y max must be larger than Y min.");
    const c = await glcCrs(id2(), def.value);
    if (c.deg && (v[1] < -90 || v[3] > 90 || v[0] < -360 || v[2] > 360 || v[2] - v[0] > 360)) throw new Error("Degrees are out of range: X from -180 to 180, Y from -90 to 90.");
    const b = c.deg ? v : glcBoxTo(v, c.i);
    if (!b || b[1] < -90 || b[3] > 90 || b[2] - b[0] > 360.01) throw new Error("These coordinates are outside this CRS. Check the zone and the order of X and Y.");
    if (c.box && (b[2] < c.box[0] || b[0] > c.box[2] || b[3] < c.box[1] || b[1] > c.box[3])) throw new Error("These coordinates are outside Switzerland, where LV95 is valid.");
    const o = { west: b[0], south: b[1], east: b[2], north: b[3] }, f = { ...t, id: `${t.id}-pv`, props: Ut({ ...t.props, snapshot: null }) }, r = glcExtRatio(t, o), g = p.doc.page;
    fit.value === "h" ? f.h = T(X(t.w * r, 5, g.height), 2) : fit.value === "w" && (f.w = T(X(t.h / r, 5, g.width), 2));
    f.props.scaleLock = 0, f.props.view = { ...glcFitView(f, o, fit.value === "keep" ? 0.01 : 0) };
    return { o, f };
  };
  const draw = async () => {
    const k2 = ++tok;
    try {
      const { o, f } = await read();
      if (k2 !== tok) return;
      err.textContent = "", pv.textContent = "Drawing the preview\u2026";
      const svg = await glcFrameSvg(f, 60);
      if (k2 !== tok) return;
      const c = cn(f), l0 = f.props.view.center[0], P2 = [], put = (x, y) => { const q2 = glcIsProj(f) ? c.project(x, y) : c.project(x - 360 * Math.round((x - l0) / 360 / 1.0001), X(y, -85, 85)); P2.push(`${T(q2[0], 2)},${T(q2[1], 2)}`); };
      for (let i = 0; i <= 12; i++) put(o.west + (o.east - o.west) * i / 12, o.south);
      for (let i = 0; i <= 12; i++) put(o.east - 1e-6, o.south + (o.north - o.south) * i / 12);
      for (let i = 12; i >= 0; i--) put(o.west + (o.east - o.west) * i / 12 - (i === 12 ? 1e-6 : 0), o.north);
      for (let i = 12; i >= 0; i--) put(o.west, o.south + (o.north - o.south) * i / 12);
      pv.innerHTML = `${svg}<polygon points="${P2.join(" ")}" fill="none" stroke="#111111" stroke-width="${T(Math.max(f.w, f.h) / 220, 2)}" stroke-dasharray="${T(f.w / 60, 2)}"/></svg>`;
    } catch (z) { k2 === tok && (err.textContent = z.message, pv.textContent = "Nothing to preview yet"); }
  }, later = () => { clearTimeout(tm), tm = setTimeout(draw, 450); };
  sel.addEventListener("change", () => { p._glcCrs = sel.value, fill(); }), [zone, hem, code, def].forEach((e) => e.addEventListener("change", () => { p._glcCrsCode = code.value, fill(); })), I.forEach(([, e]) => e.addEventListener("input", later)), fit.addEventListener("change", later);
  ge({ title: "Extent by coordinates", sub: `${t.name} \xB7 ${glcProjName(t)}`, wide: !0, body: [ft("Coordinate system", sel), utm, oth, u("div", { class: `${s}-grid2` }, ...I.map(([l, e]) => ft(l, e))), u("div", { class: `${s}-btnrow` }, Ot("Use the current extent", fill, { iconName: "sync" }), Ot("Copy", async () => { const x = `${I.map(([, e]) => e.value).join(", ")} (EPSG:${id2()})`; try { await navigator.clipboard.writeText(x), it("Extent copied"); } catch { it(x); } }, { iconName: "copy" })), ft("Frame", fit), err, pv], ok: "Apply extent", onOk: async () => {
    const { o, f } = await read();
    D(() => { t.w = f.w, t.h = f.h; }), glcZoomTo(t, o, fit.value === "keep" ? 0.01 : 0), gt(), jt();
  } });
  fill();
}

// ---------------------------------------------------------------- frame ribbon: projection and extent
function glcRibbonExt(t) {
  if (t.props.source === "snapshot") return null;
  const row = (...x) => u("div", { class: `${s}-rrow` }, ...x);
  return u("div", { class: `${s}-rgroup` }, u("div", { class: `${s}-rrows` }, row(glcProjSel(t), q("globe", "Whole world in the frame", () => D(() => { delete t.props.view.world, delete t.props.view.fit, glcFitWorld(t); }), `${s}-qbtn`)), row(Ot("Extent by coordinates", () => glcExtDlg(t), { iconName: "goto", title: "Type the extent in WGS 84, UTM, LV95 or another CRS" }))), u("div", { class: `${s}-rcap` }, "Projection and extent"));
}

// ---------------------------------------------------------------- export: pixels, quality, size estimate
const glcQ = () => X(Number(p.exportQ) || 0.92, 0.3, 1);
const glcMB = (n) => n > 1e9 ? `${T(n / 1e9, 2)} GB` : n > 1e6 ? `${T(n / 1e6, 1)} MB` : `${Math.max(1, Math.round(n / 1e3))} KB`;
const GLC_CVMAX = 16384;
function glcXpCtl(dpi, pg, changed) {
  const w = u("input", { type: "number", class: `${s}-input`, min: 16, max: GLC_CVMAX, step: 1 }), h = u("input", { type: "number", class: `${s}-input`, min: 16, max: GLC_CVMAX, step: 1 }), ql2 = u("input", { type: "range", class: `${s}-range`, min: 0.3, max: 1, step: 0.05, value: glcQ() }), qv = u("span", { class: `${s}-rangeval` }), p8 = u("input", { type: "checkbox", checked: !!p.exportPng8 }), size = u("div", { class: `${s}-xwarn` }), fld = (l, c) => u("label", { class: `${s}-dlgfield` }, u("span", {}, l), c), qf = fld("Image quality", u("span", { class: `${s}-rangewrap` }, ql2, qv)), pf = u("label", { class: `${s}-check` }, p8, u("span", {}, "Smaller file: 256 colours")), pxw = u("div", { class: `${s}-dlggrid` }, fld("Width (px)", w), fld("Height (px)", h));
  let cv = null, svgN = 0, tok = 0;
  const setPx = (mm, v) => { if (!(v > 0)) return; p.exportDpi = X(v / (mm / 25.4), 10, 2400), opt(), changed(); }, opt = () => {
    dpi.querySelector("[data-c]")?.remove();
    const v = p.exportDpi; [...dpi.options].some((o2) => Number(o2.value) === v) || dpi.append(u("option", { value: v, "data-c": "1" }, `${T(v, 1)} dpi (custom)`)), dpi.value = String(v);
  };
  w.addEventListener("change", () => setPx(pg.width, +w.value)), h.addEventListener("change", () => setPx(pg.height, +h.value)), ql2.addEventListener("input", () => { p.exportQ = +ql2.value, o.sync(); }), p8.addEventListener("change", () => { p.exportPng8 = p8.checked, o.sync(); });
  const o = {
    el: u("div", {}, pxw, qf, pf, size), opt,
    preview(c, svg) { cv = c, svgN = svg?.length || 0, o.sync(); },
    async sync() {
      const f = p.exportFmt, r = p.exportDpi, W = Math.round(pg.width / 25.4 * r), H = Math.round(pg.height / 25.4 * r), img = !["svg", "vpdf"].includes(f), k2 = ++tok;
      document.activeElement !== w && (w.value = W), document.activeElement !== h && (h.value = H), pxw.style.display = f === "svg" ? "none" : "", qf.style.display = ["jpg", "pdf", "geopdf"].includes(f) ? "" : "none", pf.style.display = f === "png" ? "" : "none", qv.textContent = `${Math.round(glcQ() * 100)}%`;
      const L = [], big = f !== "svg" && Math.max(W, H) > GLC_CVMAX, mp = W * H / 1e6;
      let est = 0;
      if (cv) { const g = r / 90; if (f === "svg") est = svgN * (200 / 90) ** 1.6; else { const b = await new Promise((ok) => cv.toBlob(ok, ["jpg", "pdf", "geopdf"].includes(f) ? "image/jpeg" : "image/png", glcQ())); if (k2 !== tok) return; est = (b?.size || 0) * g ** (f === "png" || f === "vpdf" ? 1.55 : 1.7) * (f === "png" && p.exportPng8 ? 0.35 : 1); } }
      L.push(est ? `About ${glcMB(est)} (estimate).` : "Estimating the file size\u2026");
      big ? L.push(`One side is over ${GLC_CVMAX.toLocaleString("en-US")} px, the most this window can draw. Use ${Math.floor(GLC_CVMAX / Math.max(pg.width, pg.height) * 25.4)} dpi or less, or Vector PDF.`) : img && mp > 90 && L.push(`Large image: ${Math.round(mp)} megapixels need about ${glcMB(mp * 1e6 * 12)} of memory while exporting.`);
      size.textContent = L.join(" "), size.classList.toggle("bad", big), o.bad = big && img;
    }, bad: !1
  };
  return o;
}
// PNG with a palette of 256 colours, for flat map colours.
async function glcPng8(cv, dpi) {
  const w = cv.width, h = cv.height, g = cv.getContext("2d"), hist = new Uint32Array(32768), rs = new Float64Array(98304), ST = 512;
  for (let y = 0; y < h; y += ST) { const d = g.getImageData(0, y, w, Math.min(ST, h - y)).data; for (let i = 0; i < d.length; i += 4) { const k2 = d[i] >> 3 << 10 | d[i + 1] >> 3 << 5 | d[i + 2] >> 3; hist[k2]++, rs[k2 * 3] += d[i], rs[k2 * 3 + 1] += d[i + 1], rs[k2 * 3 + 2] += d[i + 2]; } }
  const C = [];
  for (let i = 0; i < 32768; i++) hist[i] && C.push([rs[i * 3] / hist[i], rs[i * 3 + 1] / hist[i], rs[i * 3 + 2] / hist[i], hist[i], i]);
  const mk = (L) => { let n = 0; const lo = [255, 255, 255], hi2 = [0, 0, 0]; for (const c of L) { n += c[3]; for (let j = 0; j < 3; j++) c[j] < lo[j] && (lo[j] = c[j]), c[j] > hi2[j] && (hi2[j] = c[j]); } const r = [0, 1, 2].map((j) => hi2[j] - lo[j]), a = r.indexOf(Math.max(...r)); return { L, n, a, s: L.length > 1 ? r[a] * Math.sqrt(n) : 0 }; };
  let B = [mk(C)];
  while (B.length < 256) { let bi = 0; B.forEach((b, i) => { b.s > B[bi].s && (bi = i); }); const b = B[bi]; if (!b.s) break; b.L.sort((x, y) => x[b.a] - y[b.a]); let k2 = 0, i = 0; for (; i < b.L.length - 1 && k2 < b.n / 2; i++) k2 += b.L[i][3]; i = X(i, 1, b.L.length - 1), B.splice(bi, 1, mk(b.L.slice(0, i)), mk(b.L.slice(i))); }
  const pal = new Uint8Array(B.length * 3), lut = new Uint8Array(32768);
  B.forEach((b, i) => { for (let j = 0; j < 3; j++) pal[i * 3 + j] = Math.round(b.L.reduce((a, c) => a + c[j] * c[3], 0) / b.n); for (const c of b.L) lut[c[4]] = i; });
  const raw = new Uint8Array((w + 1) * h);
  for (let y = 0; y < h; y += ST) { const m = Math.min(ST, h - y), d = g.getImageData(0, y, w, m).data; for (let yy = 0; yy < m; yy++) { let o = (y + yy) * (w + 1) + 1, i = yy * w * 4; for (let x = 0; x < w; x++, i += 4) raw[o++] = lut[d[i] >> 3 << 10 | d[i + 1] >> 3 << 5 | d[i + 2] >> 3]; } }
  const z = new Uint8Array(await new Response(new Blob([raw]).stream().pipeThrough(new CompressionStream("deflate"))).arrayBuffer()), crcT = Array.from({ length: 256 }, (_, n) => { let c = n; for (let k2 = 0; k2 < 8; k2++) c = c & 1 ? 3988292384 ^ c >>> 1 : c >>> 1; return c >>> 0; }), ch = (ty, d) => { const o = new Uint8Array(d.length + 12), v = new DataView(o.buffer); v.setUint32(0, d.length); for (let i = 0; i < 4; i++) o[4 + i] = ty.charCodeAt(i); o.set(d, 8); let c = 4294967295; for (let i = 4; i < d.length + 8; i++) c = crcT[(c ^ o[i]) & 255] ^ c >>> 8; v.setUint32(d.length + 8, (c ^ 4294967295) >>> 0); return o; }, hd = new Uint8Array(13), hv = new DataView(hd.buffer), ph = new Uint8Array(9), pv = new DataView(ph.buffer), ppm = Math.round(dpi / 0.0254);
  hv.setUint32(0, w), hv.setUint32(4, h), hd[8] = 8, hd[9] = 3, pv.setUint32(0, ppm), pv.setUint32(4, ppm), ph[8] = 1;
  return new Blob([new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10]), ch("IHDR", hd), ch("pHYs", ph), ch("PLTE", pal), ch("IDAT", z), ch("IEND", new Uint8Array(0))], { type: "image/png" });
}
