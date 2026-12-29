
/* 1.17: more world projections, warped basemaps, exact fits, view switch in the rail, extents by CRS, thematic symbols, map check. */

// ---------------------------------------------------------------- projections
Object.assign(GLC_PROJ, { mollweide: "Mollweide", eckert4: "Eckert IV", wagner6: "Wagner VI", sinusoidal: "Sinusoidal", equirect: "Plate Carr\u00e9e", miller: "Miller", gallpeters: "Gall-Peters", behrmann: "Behrmann" });
const GLC_EQAREA = new Set(["equalearth", "mollweide", "eckert4", "sinusoidal", "gallpeters", "behrmann"]);
const glcNewt = (f, df, x) => { for (let i = 0; i < 30; i++) { const d = f(x) / df(x); if (!Number.isFinite(d)) break; x -= d; if (Math.abs(d) < 1e-9) break; } return x; };
Object.assign(GLC_FWD, {
  mollweide(f) { if (Math.abs(f) > 1.5706) return [0, Math.sign(f) * Math.PI / 2]; const k2 = Math.PI * Math.sin(f), h = glcNewt((x) => 2 * x + Math.sin(2 * x) - k2, (x) => 2 + 2 * Math.cos(2 * x), f * 0.8); return [Math.cos(h), Math.PI / 2 * Math.sin(h)]; },
  eckert4(f) { const k2 = (2 + Math.PI / 2) * Math.sin(f), h = glcNewt((x) => x + Math.sin(x) * Math.cos(x) + 2 * Math.sin(x) - k2, (x) => 1 + Math.cos(2 * x) + 2 * Math.cos(x), f / 2); return [(1 + Math.cos(h)) / 2, Math.PI / 2 * Math.sin(h)]; },
  wagner6: (f) => [Math.sqrt(Math.max(0, 1 - 3 * f * f / (Math.PI * Math.PI))), f],
  sinusoidal: (f) => [Math.max(0, Math.cos(f)), f],
  equirect: (f) => [1, f],
  miller: (f) => [1, 1.25 * Math.log(Math.tan(Math.PI / 4 + 0.4 * f))],
  gallpeters: (f) => [1, 2 * Math.sin(f)],
  behrmann: (f) => [1, Math.sin(f) / 0.75]
});
const GLC_PGROUPS = [["Map engine", [["mercator", "Flat map (Web Mercator)"], ["globe", "Globe 3D"]]], ["Equal area: best for shaded and thematic maps", ["equalearth", "mollweide", "eckert4", "sinusoidal", "gallpeters", "behrmann"]], ["Compromise: best for reference world maps", ["robinson", "naturalearth", "wagner6", "miller", "equirect"]]];
const glcProjName = (t) => glcIsGlobe(t) ? "Globe" : glcIsProj(t) ? GLC_PROJ[t.props.projection] : "Web Mercator";
function glcProjSel(t) {
  const c = t.props.projection || "mercator", a = u("select", { class: `${s}-input`, title: "How the earth is drawn in this frame" });
  for (const [g, L] of GLC_PGROUPS) a.append(u("optgroup", { label: g }, ...L.map((x) => { const [v, l] = Array.isArray(x) ? x : [x, GLC_PROJ[x]]; return u("option", { value: v, selected: c === v }, l); })));
  a.addEventListener("change", () => glcSetProj(t, a.value));
  return a;
}
// True scale of a projected frame is along the equator.
const glcScLat = (t) => glcIsProj(t) ? 0 : t.props.view.center[1];

// ---------------------------------------------------------------- exact fits
const glcMercMid = (a, b) => Pc((li(a, 0) + li(b, 0)) / 2, 0);
// Shortest longitude range that holds the data, so layers across the date line are not read as the whole world.
const glcExtC = new WeakMap();
function glcFeatExt(F) {
  if (!F?.length) return null;
  const k2 = F[0], hit = glcExtC.get(k2);
  if (hit && hit.n === F.length) return hit.b;
  const bin = new Uint8Array(720);
  let s0 = 1 / 0, n0 = -1 / 0, w = 1 / 0, e = -1 / 0;
  const at = (x) => X(Math.floor(((x + 180) % 360 + 360) % 360 * 2), 0, 719), one = (c) => { w = Math.min(w, c[0]), e = Math.max(e, c[0]), s0 = Math.min(s0, c[1]), n0 = Math.max(n0, c[1]), bin[at(c[0])] = 1; };
  const line = (r) => { let pv = null; for (const c of r) { one(c); if (pv && Math.abs(c[0] - pv[0]) < 180) for (let x = Math.min(c[0], pv[0]); x < Math.max(c[0], pv[0]); x += 0.5) bin[at(x)] = 1; pv = c; } };
  const walk = (c, d) => { if (!Array.isArray(c) || !c.length) return; typeof c[0] === "number" ? one(c) : typeof c[0]?.[0] === "number" ? line(c) : c.forEach((x) => walk(x)); };
  const geo = (g) => g && (g.type === "GeometryCollection" ? g.geometries.forEach(geo) : walk(g.coordinates));
  F.forEach((f) => geo(f?.geometry));
  if (!Number.isFinite(w)) return null;
  let best = 0, bs = -1, run = 0;
  for (let i = 0; i < 1440; i++) bin[i % 720] ? run = 0 : ++run > best && (best = Math.min(run, 720), bs = i);
  const b = { west: w, east: e, south: Math.max(-90, s0), north: Math.min(90, n0) };
  if (e - w > 180 && best / 2 > 360 - (e - w) + 1) { const a = (bs + 1) / 2 - 180, z = a + 360 - best / 2; b.west = (a + 540) % 360 - 180, b.east = b.west + (z - a); }
  glcExtC.set(k2, { n: F.length, b });
  return b;
}
function glcJoinExt(L) {
  const B = L.filter(Boolean);
  if (!B.length) return null;
  return B.slice(1).reduce((a, b) => {
    const sh = [-360, 0, 360].map((d) => { const w = Math.min(a.west, b.west + d), e = Math.max(a.east, b.east + d); return [e - w, w, e]; }).sort((x, y) => x[0] - y[0])[0];
    return { west: sh[1], east: sh[2], south: Math.min(a.south, b.south), north: Math.max(a.north, b.north) };
  }, { ...B[0] });
}
// Centre and zoom that show the bounds edge to edge in any projection. pad = share of the frame left free.
function glcFitView(t, b, pad = 0.04) {
  const W = t.w * (1 - 2 * pad), H = t.h * (1 - 2 * pad), cx = glcWrap((b.west + b.east) / 2);
  if (glcIsGlobe(t)) {
    const d = Math.PI / 180, cy = X((b.south + b.north) / 2, -80, 80), half = Math.min(90, Math.max((b.north - b.south) / 2, (b.east - b.west) / 2 * Math.cos(cy * d)));
    let z = glcGlobeZoomFor(t, 0.47 * Math.min(t.w, t.h) * yt, cy);
    const top = (z2) => { const c = glcGlobeCn({ ...t, props: { ...t.props, view: { center: [cx, cy], zoom: z2, bearing: 0 } } }), q2 = [[b.west, cy], [b.east, cy], [cx, b.north], [cx, b.south]].map((q3) => c.project(X(q3[0], cx - 89, cx + 89), q3[1])); return Math.max(...q2.map((q3) => Math.max(Math.abs(q3[0] - t.w / 2) / (W / 2), Math.abs(q3[1] - t.h / 2) / (H / 2)))); };
    if (half < 80) { let a = z, e = z + 18; for (let i = 0; i < 30; i++) { const m = (a + e) / 2; top(m) > 1 ? e = m : a = m; } z = a; }
    return { center: [T(cx, 6), T(cy, 6)], zoom: z, bearing: 0 };
  }
  if (glcIsProj(t)) {
    const F = GLC_FWD[t.props.projection], d = Math.PI / 180, l0 = glcLon0(t);
    let a = b.west - l0, z = b.east - l0;
    while (a > 180) a -= 360, z -= 360;
    while (a < -180.001) a += 360, z += 360;
    z > 180.001 && (z - a >= 180 || z > 200) && (a = -180, z = 180), z = Math.min(z, 180);
    let x0 = 1 / 0, x1 = -1 / 0;
    for (let i = 0; i <= 24; i++) { const f = F(X(b.south + (b.north - b.south) * i / 24, -90, 90) * d)[0]; x0 = Math.min(x0, f * a * d, f * z * d), x1 = Math.max(x1, f * a * d, f * z * d); }
    const y0 = F(b.south * d)[1], y1 = F(b.north * d)[1], my = (y0 + y1) / 2, mx = (x0 + x1) / 2, S = Math.min(W / Math.max(1e-9, x1 - x0), H / Math.max(1e-9, y1 - y0));
    let lo = -Math.PI / 2, hi2 = Math.PI / 2;
    for (let i = 0; i < 50; i++) { const m = (lo + hi2) / 2; F(m)[1] < my ? lo = m : hi2 = m; }
    return { center: [glcWrap(X(mx / Math.max(1e-6, F(lo)[0]) / d, -180, 180) + l0), lo / d], zoom: Math.log2(S * yt * 2 * Math.PI / Ve), bearing: 0 };
  }
  return { center: [cx, glcMercMid(b.south, b.north)], zoom: rr(b, W, H), bearing: 0 };
}
// Shows bounds and remembers them: the frame keeps showing the same place when it is resized.
function glcZoomTo(t, b, pad = 0.04, rec = !0) {
  if (!b) return it("That layer has no extent to zoom to.", "warn"), !1;
  if (t.props.source === "snapshot") return it("Captured frames have a fixed extent.", "warn"), !1;
  if (b.east - b.west < 1e-6) b = { ...b, west: b.west - 0.01, east: b.east + 0.01 };
  if (b.north - b.south < 1e-6) b = { ...b, south: b.south - 0.01, north: b.north + 0.01 };
  t.props.scaleLock = 0;
  if (b.east - b.west >= 340 && b.north - b.south >= 90) return D(() => { delete t.props.view.fit, glcFitWorld(t); }), Ze(), !0;
  const v = glcFitView(t, b, pad);
  Le(t, { ...v, world: void 0, fit: { w: t.w, h: t.h, b, pad, c: [...v.center], z: v.zoom, p: t.props.projection || "mercator" } }, { record: rec });
  return !0;
}
function glcFitSync(t) {
  const v = t.props.view, m = v?.fit;
  if (!m) return;
  const same = Math.abs(v.zoom - m.z) < 1e-4 && Math.abs(v.center[0] - m.c[0]) < 1e-6 && Math.abs(v.center[1] - m.c[1]) < 1e-6 && !v.bearing && !t.props.scaleLock;
  if (!same) return void delete v.fit;
  if (Math.abs(m.w - t.w) < 1e-6 && Math.abs(m.h - t.h) < 1e-6 && m.p === (t.props.projection || "mercator")) return;
  const n = glcFitView(t, m.b, m.pad);
  Object.assign(v, n, { fit: { ...m, w: t.w, h: t.h, c: [...n.center], z: n.zoom, p: t.props.projection || "mercator" } });
}

// ---------------------------------------------------------------- basemap and rasters in curved frames
// A flat map is drawn off screen and bent row by row: in these projections one row of the frame is one latitude.
const glcPB = new Map();
function glcPBKey(t) { return `${t.props.basemap}|${p.styleEpoch || 0}|${(t.props.hiddenLayers || []).join(",")}|${t.props.noLayers ? 1 : 0}|${t.props.baseLabels ? 1 : 0}`; }
async function glcPBStyle(t) {
  const st = await Oa({ ...t, props: { ...t.props, layerFx: null } }), vec = new Set();
  for (const l of de()) for (const x of Se(st, l.id)) x.type !== "raster" && x.type !== "hillshade" && x.type !== "color-relief" && vec.add(x.id);
  st.layers = (st.layers || []).filter((l) => !vec.has(l.id) && l.layout?.visibility !== "none" && !(l.metadata?.["glc:fx"]) && (l.type !== "symbol" || t.props.baseLabels));
  delete st.sky, delete st.terrain, st.projection = { type: "mercator" };
  return st.layers.some((l) => l.type !== "background") ? st : null;
}
async function glcPBRender(t, dpi) {
  const C = _n(), st = C && await glcPBStyle(t);
  if (!st) return "none";
  const c = glcProjCn(t), F = GLC_FWD[t.props.projection], d = Math.PI / 180, l0 = c.lon0, v = t.props.view, S = Ve * 2 ** v.zoom / (2 * Math.PI) / yt, rad = Math.hypot(t.w, t.h) / 2, bear = (v.bearing || 0) * d, hw = bear ? rad : t.w / 2, hh = bear ? rad : t.h / 2;
  const cr = (() => { const r = v.center[0] - l0, q2 = F(X(v.center[1], -90, 90) * d); return [q2[0] * (r > 180 || r < -180 ? glcWrap(r) : r) * d, q2[1]]; })(), ymax = F(Math.PI / 2)[1];
  const latAt = (y) => { let a = -Math.PI / 2, z = Math.PI / 2; for (let i = 0; i < 40; i++) { const m = (a + z) / 2; F(m)[1] < y ? a = m : z = m; } return a; };
  const yt0 = Math.min(ymax, cr[1] + hh / S), yb0 = Math.max(-ymax, cr[1] - hh / S);
  if (yt0 <= yb0) return "none";
  const nT = latAt(yt0) / d, nB = latAt(yb0) / d;
  let r0 = 180, r1 = -180;
  for (let i = 0; i <= 40; i++) { const f = Math.max(1e-6, F(latAt(yb0 + (yt0 - yb0) * i / 40))[0]) * d; r0 = Math.min(r0, X((cr[0] - hw / S) / f, -180, 180)), r1 = Math.max(r1, X((cr[0] + hw / S) / f, -180, 180)); }
  if (r1 <= r0) return "none";
  const zc = v.zoom, world = Ve * 2 ** zc, yN = li(nT, zc), yS = li(nB, zc), cw = Math.max(2, Math.ceil((r1 - r0) / 360 * world)), ch = Math.max(2, Math.ceil(yS - yN));
  let ratio = Math.min(dpi / 96, 8192 / cw, 8192 / ch, Math.sqrt(4e7 / (cw * ch)));
  // very small frames ask MapLibre for less than its smallest map: draw larger and shrink
  const up = Math.max(1, 256 / cw), ucw = Math.ceil(cw * up), uch = Math.ceil(ch * up);
  const box = u("div", { style: { position: "fixed", left: "-20000px", top: "0", width: `${ucw}px`, height: `${uch}px`, pointerEvents: "none" } });
  document.body.appendChild(box);
  let m = null;
  try {
    m = new C({ container: box, style: st, center: [glcWrap((r0 + r1) / 2 + l0), Pc((yN + yS) / 2, zc)], zoom: zc + Math.log2(up), bearing: 0, interactive: !1, renderWorldCopies: !0, transformConstrain: glcConstrain, attributionControl: !1, fadeDuration: 0, pixelRatio: ratio / up, preserveDrawingBuffer: !0, canvasContextAttributes: { preserveDrawingBuffer: !0 }, maxCanvasSize: [8192, 8192] });
    await new Promise((ok) => { let f = !1; const g = () => { f || (f = !0, ok()); }; m.once("idle", g), setTimeout(g, dpi > 120 ? 45e3 : 15e3); });
    const src = m.getCanvas(), sw = src.width, sh = src.height, W = Math.max(1, Math.round(t.w / 25.4 * dpi)), H = Math.max(1, Math.round(t.h / 25.4 * dpi)), k2 = W / t.w, out = document.createElement("canvas");
    out.width = W, out.height = H;
    const g = out.getContext("2d");
    g.imageSmoothingEnabled = !0, g.imageSmoothingQuality = "high", g.translate(W / 2, H / 2), bear && g.rotate(-bear);
    const HH = Math.ceil(hh * k2), Sk = S * k2;
    for (let j = -HH; j < HH; j++) {
      const y = cr[1] - (j + 0.5) / Sk;
      if (y > ymax || y < -ymax) continue;
      const la2 = latAt(y), f = F(la2)[0] * d, sy = X((li(la2 / d, zc) - yN) / (yS - yN) * sh, 0, sh - 1), xa = Math.max(-180 * f, cr[0] - hw / S), xb = Math.min(180 * f, cr[0] + hw / S);
      if (xb <= xa || f < 1e-7) continue;
      const sa = (xa / f - r0) / (r1 - r0) * sw, sb = (xb / f - r0) / (r1 - r0) * sw;
      g.drawImage(src, sa, sy, Math.max(1, sb - sa), 1, (xa - cr[0]) * Sk, j, (xb - xa) * Sk, bear ? 1.7 : 1);
    }
    return out.toDataURL(dpi > 120 ? "image/png" : "image/webp", 0.92);
  } catch (z) { console.error("[Layout Composer] curved basemap", z); return "none"; } finally { try { m?.remove(); } catch {} box.remove(); }
}
// The last drawn basemap, moved to where the view is now, while a sharp one is on its way.
function glcPBImg(t, hi3) {
  if (hi3) return hi3 === "none" ? "" : `<image href="${hi3}" x="0" y="0" width="${T(t.w, 3)}" height="${T(t.h, 3)}" preserveAspectRatio="none"${glcToneAttr(t)}/>`;
  const v = t.props.view, dp = X(Math.round(96 * (window.devicePixelRatio || 1) * X(p.zoom / yt, 0.6, 2.5) / 24) * 24, 72, 220), pj = `${t.props.projection}|${glcLon0(t)}`, key = [glcPBKey(t), pj, T(t.w, 2), T(t.h, 2), v.center.map((x) => T(x, 5)), T(v.zoom, 4), v.bearing || 0, dp].join("~"), e = glcPB.get(t.id) || {};
  glcPB.set(t.id, e);
  if (e.key !== key && e.want !== key) {
    e.want = key, clearTimeout(e.tm), e.tm = setTimeout(async () => {
      if (!p.open || !Wt(t.id)) return;
      if (e.busy) return void (e.want = "");
      e.busy = !0;
      const snap = { ...t, props: { ...t.props, view: Ut(t.props.view) } }, src = await glcPBRender(snap, dp).catch(() => "none");
      e.busy = !1;
      Object.assign(e, { src, key, pj, bk: glcPBKey(snap), w: snap.w, h: snap.h, v: snap.props.view });
      const now = Wt(t.id);
      if (now) { e.want !== key && (e.want = ""); Te([t.id]), K(); }
    }, e.src ? 260 : 30);
  }
  if (!e.src || e.src === "none" || e.pj !== pj || (e.v.bearing || 0) !== (v.bearing || 0)) return "";
  if (e.bk.split("|")[0] !== String(t.props.basemap)) return "";
  const a = glcProjCn(t), o = glcProjCn({ ...t, w: e.w, h: e.h, props: { ...t.props, view: e.v } }), q2 = a.raw(glcWrap(e.v.center[0] - glcLon0(t)), e.v.center[1]), k2 = 2 ** (v.zoom - e.v.zoom), b = o ? [q2[0] - e.w * k2 / 2, q2[1] - e.h * k2 / 2] : [0, 0];
  return `<image href="${e.src}" x="${T(b[0], 3)}" y="${T(b[1], 3)}" width="${T(e.w * k2, 3)}" height="${T(e.h * k2, 3)}" preserveAspectRatio="none"${glcToneAttr(t)}/>`;
}

// ---------------------------------------------------------------- layer effects and labels in curved frames
function glcProjFx(cfg, id2) {
  if (!cfg) return ["", ""];
  const d = glcLfxDef(), c = {}, col = (x, o) => `flood-color="${O(x)}" flood-opacity="${T(o, 3)}"`;
  for (const q2 in d) c[q2] = { ...d[q2], ...cfg[q2] || {} };
  let f = "", under = [], src = "SourceGraphic";
  c.feather.on && (f += `<feGaussianBlur in="${src}" stdDeviation="${T(c.feather.size / 3, 3)}" result="ft"/>`, src = "ft");
  c.shadow.on && (f += `<feGaussianBlur in="SourceAlpha" stdDeviation="${T(c.shadow.blur / 2, 3)}" result="s1"/><feOffset in="s1" dx="${c.shadow.dx}" dy="${c.shadow.dy}" result="s2"/><feFlood ${col(c.shadow.color, c.shadow.opacity)}/><feComposite in2="s2" operator="in" result="s3"/>`, under.push("s3"));
  c.glow.on && (f += `<feMorphology in="SourceAlpha" operator="dilate" radius="${T(c.glow.size * 0.25, 3)}" result="g0"/><feGaussianBlur in="g0" stdDeviation="${T(c.glow.size / 2, 3)}" result="g1"/><feFlood ${col(c.glow.color, c.glow.opacity)}/><feComposite in2="g1" operator="in" result="g2"/>`, under.push("g2", "g2"));
  c.halo.on && (f += `<feMorphology in="SourceAlpha" operator="dilate" radius="${T(c.halo.size, 3)}" result="h1"/><feFlood ${col(c.halo.color, c.halo.opacity)}/><feComposite in2="h1" operator="in" result="h2"/>`, under.push("h2"));
  c.water.on && (f += `<feMorphology in="SourceAlpha" operator="dilate" radius="${T(c.water.count * c.water.spacing * 0.5, 3)}" result="w1"/><feGaussianBlur in="w1" stdDeviation="${T(c.water.count * c.water.spacing * 0.35, 3)}" result="w2"/><feFlood ${col(c.water.color, c.water.opacity * 0.7)}/><feComposite in2="w2" operator="in" result="w3"/>`, under.push("w3"));
  let top = "";
  c.inner.on && (f += `<feGaussianBlur in="SourceAlpha" stdDeviation="${T(c.inner.size / 2, 3)}" result="i1"/><feComposite in="SourceAlpha" in2="i1" operator="out" result="i2"/><feFlood ${col(c.inner.color, c.inner.opacity)}/><feComposite in2="i2" operator="in" result="i3"/>`, top = `<feMergeNode in="i3"/>`);
  if (!f) return ["", ""];
  return [`<filter id="${id2}" filterUnits="userSpaceOnUse" x="-20" y="-20" width="2000" height="2000" color-interpolation-filters="sRGB">${f}<feMerge>${under.map((x) => `<feMergeNode in="${x}"/>`).join("")}<feMergeNode in="${src}"/>${top}</feMerge></filter>`, ` filter="url(#${id2})"`];
}
function glcTextField(e, f, z) {
  if (typeof e === "string") return e.replace(/\{([^}]+)\}/g, (_, k2) => f.properties?.[k2] ?? "");
  if (Array.isArray(e) && e[0] === "format") return e.slice(1).filter((x, i) => i % 2 === 0).map((x) => glcEv(x, f, z, "")).join("");
  if (Array.isArray(e) && e[0] === "number-format") { const n = Number(glcEv(e[1], f, z, NaN)); return Number.isFinite(n) ? n.toLocaleString("en-US", { maximumFractionDigits: e[2]?.["max-fraction-digits"] ?? 2 }) : ""; }
  return String(glcEv(e, f, z, "") ?? "");
}
function glcProjLabels(t, c, L, F) {
  const done = [], z = Math.max(0, t.props.view.zoom);
  let h = "";
  for (const [l, id2] of L) {
    if (l.type !== "symbol" || !l.layout?.["text-field"]) continue;
    const lo = l.layout, pa2 = l.paint || {};
    const A = (F.get(id2) || []).filter((f) => f?.geometry && glcPass(l, f)).map((f) => ({ f, a: glcAnchor(f) })).sort((x, y) => y.a.area - x.a.area);
    for (const { f, a } of A) {
      let tx = glcTextField(lo["text-field"], f, z).trim();
      if (!tx) continue;
      const tr2 = glcEv(lo["text-transform"], f, z, "none"); tr2 === "uppercase" ? tx = tx.toUpperCase() : tr2 === "lowercase" && (tx = tx.toLowerCase());
      const px = Number(glcEv(lo["text-size"], f, z, 16)) || 16, mm = px / yt, fs = Array.isArray(lo["text-font"]) ? String(lo["text-font"][0] || "") : "", font = { family: "Arial", size: mm / ct, bold: /bold/i.test(fs), italic: /italic/i.test(fs), color: glcHexCol(glcEv(pa2["text-color"], f, z, "#000000")) }, [x, y] = c.project(...a.p), w = Mt(tx, font) / 2, off = glcEv(lo["text-offset"], f, z, [0, 0]) || [0, 0], X0 = x + (Number(off[0]) || 0) * mm, Y0 = y + (Number(off[1]) || 0) * mm, b = [X0 - w, Y0 - mm * 0.6, X0 + w, Y0 + mm * 0.6];
      if (b[0] < 0 || b[1] < 0 || b[2] > t.w || b[3] > t.h || !lo["text-allow-overlap"] && done.some((d) => d[0] < b[2] && d[2] > b[0] && d[1] < b[3] && d[3] > b[1])) continue;
      done.push(b);
      const hw = Number(glcEv(pa2["text-halo-width"], f, z, 0)) / yt, at = `x="${T(X0, 3)}" y="${T(Y0 + mm * 0.35, 3)}" text-anchor="middle" ${bt(font)}`;
      hw > 0 && (h += `<text ${at} stroke="${glcHexCol(glcEv(pa2["text-halo-color"], f, z, "#ffffff"))}" stroke-width="${T(hw * 2, 3)}" stroke-linejoin="round">${O(tx)}</text>`), h += `<text ${at}>${O(tx)}</text>`;
    }
  }
  return h;
}

// The whole earth as one flat sheet: straight edges, no sea, no outline, no empty polar caps.
// Cut in the Bering Strait, so Russia and Alaska both stay in one piece.
const GLC_FLAT = { west: -169, south: -57, east: 191, north: 84 };
function glcInitWorld(t, e) {
  const g = p.doc.page, m = Math.max(5, g.margin || 0), F = GLC_FWD.miller, d = Math.PI / 180, asp = (F(GLC_FLAT.north * d)[1] - F(GLC_FLAT.south * d)[1]) / (2 * Math.PI), box = e.w ? { w: t.w, h: t.h } : { w: g.width - 2 * m, h: g.height - 2 * m };
  t.name = `World ${p.doc.items.filter((x) => x.type === "map" && glcIsProj(x)).length + 1}`;
  const w = Math.min(box.w, box.h / asp), h = w * asp;
  t.x = T(e.w ? t.x + (box.w - w) / 2 : (g.width - w) / 2, 2), t.y = T(e.w ? t.y + (box.h - h) / 2 : (g.height - h) / 2, 2), t.w = T(w, 2), t.h = T(h, 2);
  const own = glcDataLayers().some(([l]) => l.type === "fill");
  Object.assign(t.props, { projection: "miller", lon0: 11, basemap: own ? "none" : "positron", background: "", scaleLock: 0 }), t.props.frame.show = !1, Object.assign(glcGlobeP(t), { space: "", rimWidth: 0 }), own && (t.props.globe.ocean = "");
  t.props.grid.show = !1;
  const v = glcFitView(t, GLC_FLAT, 0);
  Object.assign(t.props.view, v, { world: void 0, fit: { w: t.w, h: t.h, b: { ...GLC_FLAT }, pad: 0, c: [...v.center], z: v.zoom, p: "miller" } });
  return !0;
}
