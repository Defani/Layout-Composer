
// ---------------------------------------------------------------- one home for every setting
// The tab beside View appears only for items with tools that the dock does not have.
function glcCtx(S) { return S.length > 1 ? "Arrange" : { text: "Text", table: "Table", html: "HTML", mermaid: "Diagram", latex: "Formula" }[S[0]?.type] || null; }
function glcCtxTab(S) { if (glcCtx(S)) return; ["insert", "draw", "view", "maptools"].includes(p.ribbonTab) || (p.ribbonTab = p._glcLastTab || "insert"); }
function glcFxBlock(t) { return x0(t)[0]; }
const glcOnlyFor = (L, drop) => L.filter((q2) => !(q2?.nodeType && [...q2.querySelectorAll?.(`.${s}-plabel`) || []].some((a) => drop.includes(a.textContent))));

// ---------------------------------------------------------------- image: crop
const glcCropOf = (e) => e.crop || { x: 0, y: 0, w: 1, h: 1 };
function glcImgNat(src) { return new Promise((ok) => { const i = new Image(); i.onload = () => ok([i.naturalWidth || 1, i.naturalHeight || 1]), i.onerror = () => ok([1, 1]), i.src = src; }); }
async function glcCropStart(t) {
  if (!t?.props.src) return;
  const e = t.props;
  if (!e.crop) {
    const [w, h] = await glcImgNat(e.src), a = w / h, b = t.w / t.h;
    D(() => {
      if (e.fit === "cover") { const cw = Math.min(1, b / a), ch = Math.min(1, a / b); e.crop = { x: (1 - cw) / 2, y: (1 - ch) / 2, w: cw, h: ch }; }
      else { if (e.fit !== "fill") { const nw = Math.min(t.w, t.h * a), nh = nw / a; t.x = T(t.x + (t.w - nw) / 2, 3), t.y = T(t.y + (t.h - nh) / 2, 3), t.w = T(nw, 3), t.h = T(nh, 3); } e.crop = { x: 0, y: 0, w: 1, h: 1 }; }
    });
  }
  p._glcCrop = t.id, p.ui.root.classList.add(`${s}-cropping`), ee(), gt();
}
function glcCropStop() { if (!p._glcCrop) return; const t = Wt(p._glcCrop), c = t?.props.crop; p._glcCrop = null, p.ui.root.classList.remove(`${s}-cropping`), c && c.w > 0.9999 && c.h > 0.9999 && (delete t.props.crop, t.props.fit = "fill", Ft()), K(), gt(); }
// Keep the picture still on the page and move the edges of the box.
function glcCropTo(t, F, L) { const a = (t.rot || 0) * Math.PI / 180, cx = t.x + t.w / 2, cy = t.y + t.h / 2, dx = L.x + L.w / 2 - t.w / 2, dy = L.y + L.h / 2 - t.h / 2, nx = cx + dx * Math.cos(a) - dy * Math.sin(a), ny = cy + dx * Math.sin(a) + dy * Math.cos(a), r = (v) => T(v, 5); t.props.crop = { x: r((L.x - F.x) / F.w), y: r((L.y - F.y) / F.h), w: r(L.w / F.w), h: r(L.h / F.h) }, Object.assign(t, { w: T(L.w, 3), h: T(L.h, 3), x: T(nx - L.w / 2, 3), y: T(ny - L.h / 2, 3) }); }
const glcCropFull = (t) => { const c = glcCropOf(t.props), w = t.w / c.w, h = t.h / c.h; return { x: -c.x * w, y: -c.y * h, w, h }; };
function glcCropEdges(ev, t, hd) {
  const o = { w: t.w, h: t.h, x: t.x, y: t.y }, F = glcCropFull(t), fx2 = t.flipX, fy2 = t.flipY, hx = fx2 ? hd.replace(/[ew]/, (q2) => (q2 === "e" ? "w" : "e")) : hd, h2 = fy2 ? hx.replace(/[ns]/, (q2) => (q2 === "n" ? "s" : "n")) : hx, c0 = { ...glcCropOf(t.props) };
  glcFpDrag(ev, null, (d) => {
    Object.assign(t, o), t.props.crop = { ...c0 };
    let [x, y] = glcFpLocal(d, t);
    fx2 && (x = o.w - x), fy2 && (y = o.h - y), x = X(x, F.x, F.x + F.w), y = X(y, F.y, F.y + F.h);
    let l = 0, tp = 0, r = o.w, b = o.h;
    h2.includes("w") && (l = Math.min(x, r - 1)), h2.includes("e") && (r = Math.max(x, l + 1)), h2.includes("n") && (tp = Math.min(y, b - 1)), h2.includes("s") && (b = Math.max(y, tp + 1));
    if (p._glcCropR && h2.length === 2) { const q2 = p._glcCropR; let w = r - l, h = b - tp; w / h > q2 ? w = h * q2 : h = w / q2, h2.includes("w") ? l = r - w : r = l + w, h2.includes("n") ? tp = b - h : b = tp + h; }
    const M2 = { x: fx2 ? o.w - r : l, y: fy2 ? o.h - b : tp, w: r - l, h: b - tp }, c = { x: (l - F.x) / F.w, y: (tp - F.y) / F.h, w: (r - l) / F.w, h: (b - tp) / F.h };
    glcFpLive(() => { glcCropTo(t, F, M2), t.props.crop = Object.fromEntries(Object.entries(c).map(([q2, v]) => [q2, T(v, 5)])); });
  }, () => { ee(), gt(); });
}
function glcCropOver(box, t) {
  const z = p.zoom, e = t.props, F = glcCropFull(t), W2 = t.w * z, H2 = t.h * z, sx = t.flipX ? W2 - (F.x + F.w) * z : F.x * z, sy = t.flipY ? H2 - (F.y + F.h) * z : F.y * z;
  const ov = u("div", { class: `${s}-fpov ${s}-crop`, title: "Drag to move the picture" }, u("img", { src: e.src, draggable: "false", style: { left: `${sx}px`, top: `${sy}px`, width: `${F.w * z}px`, height: `${F.h * z}px`, transform: `scale(${t.flipX ? -1 : 1},${t.flipY ? -1 : 1})` } }), u("div", { class: `${s}-cropw` }), ...["nw", "n", "ne", "e", "se", "s", "sw", "w"].map((h) => { const b = u("b", { class: `c-${h}` }); return b.addEventListener("pointerdown", (ev) => glcCropEdges(ev, t, h)), b; }));
  ov.querySelector(`.${s}-cropw`).addEventListener("pointerdown", (ev) => { const c0 = { ...glcCropOf(e) }, [x0b, y0b] = glcFpLocal(ev, t); glcFpDrag(ev, null, (d) => { const [x, y] = glcFpLocal(d, t), dx = (x - x0b) * (t.flipX ? -1 : 1), dy = (y - y0b) * (t.flipY ? -1 : 1); glcFpLive(() => { e.crop = { ...c0, x: T(X(c0.x - dx / F.w, 0, 1 - c0.w), 5), y: T(X(c0.y - dy / F.h, 0, 1 - c0.h), 5) }; }); }); });
  box.append(ov);
}
async function glcCropRatio(t, r) {
  p._glcCropR = r || 0;
  if (!r) return gt();
  D(() => { const F = glcCropFull(t); let w = t.w, h = t.w / r; h > t.h && (h = t.h, w = h * r), glcCropTo(t, F, { x: (t.w - w) / 2, y: (t.h - h) / 2, w, h }); });
}

// ---------------------------------------------------------------- image: colours of an SVG
const GLC_SVGN = { black: "#000000", white: "#ffffff", red: "#ff0000", green: "#008000", blue: "#0000ff", yellow: "#ffff00", gray: "#808080", grey: "#808080", orange: "#ffa500", purple: "#800080", silver: "#c0c0c0", navy: "#000080", teal: "#008080", maroon: "#800000", lime: "#00ff00", aqua: "#00ffff", cyan: "#00ffff", magenta: "#ff00ff", fuchsia: "#ff00ff", olive: "#808000", pink: "#ffc0cb", brown: "#a52a2a", currentcolor: "#000000" };
const glcIsSvg = (src) => /^data:image\/svg\+xml/i.test(src || "");
function glcSvgText(src) { try { const i = src.indexOf(","), h = src.slice(0, i), b = src.slice(i + 1); return /;base64/i.test(h) ? new TextDecoder().decode(Uint8Array.from(atob(b), (c) => c.charCodeAt(0))) : decodeURIComponent(b); } catch { return ""; } }
const GLC_SVGC = /((?:fill|stroke|stop-color|flood-color|lighting-color|color)\s*(?:=\s*["']|:)\s*)(#[0-9a-f]{3,8}\b|rgba?\([^)]*\)|[a-z]+)/gi;
const glcSvgKey = (c) => { const v = c.trim().toLowerCase(); return /^#[0-9a-f]{6}$/.test(v) ? v : /^#[0-9a-f]{8}$/.test(v) ? v.slice(0, 7) : /^#[0-9a-f]{3,4}$/.test(v) ? `#${v[1]}${v[1]}${v[2]}${v[2]}${v[3]}${v[3]}` : /^rgb/.test(v) ? fn(v.match(/[\d.]+%?/g).slice(0, 3).map((q2) => q2.endsWith("%") ? parseFloat(q2) * 2.55 : +q2)) : GLC_SVGN[v] || null; };
// Shapes without a fill are black: the root gets that fill, so it can be changed as well.
function glcSvgBase(e) { let x = glcSvgText(e.svgSrc || e.src); const m = /<svg\b[^>]*>/i.exec(x); if (m && !/\sfill\s*=/i.test(m[0]) && /<(path|rect|circle|ellipse|polygon|text|use)\b(?![^>]*\bfill\s*[=:])/i.test(x) && !/<style/i.test(x)) x = x.replace(/<svg\b/i, '<svg fill="#000000"'); return x; }
function glcSvgColors(e) { const n = new Map(); for (const m of glcSvgBase(e).matchAll(GLC_SVGC)) { const c = glcSvgKey(m[2]); c && n.set(c, (n.get(c) || 0) + 1); } return [...n].sort((a, b) => b[1] - a[1]).map((a) => a[0]); }
function glcSvgSet(e, M2) { e.svgSrc ||= e.src; e.svgMap = M2; if (!Object.keys(M2).length) { e.src = e.svgSrc, delete e.svgSrc, delete e.svgMap; return; } e.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(glcSvgBase(e).replace(GLC_SVGC, (a, b, c) => { const v = M2[glcSvgKey(c)]; return v ? b + v : a; }))}`; }
function glcSvgSec(t) {
  const e = t.props;
  if (!glcIsSvg(e.svgSrc || e.src)) return null;
  const M2 = e.svgMap || {}, L = glcSvgColors(e), live = (fn2) => glcFpLive(fn2);
  if (!L.length) return null;
  const row = (c) => { const now = M2[c] || c, sw = u("button", { type: "button", class: `${s}-fpc`, title: "Change this color", "aria-label": "Change this color" }), hx = u("input", { type: "text", class: `${s}-fph`, spellcheck: "false", value: now.slice(1).toUpperCase(), "aria-label": "Hex color" }), put = (v) => { sw.style.setProperty("--c", `linear-gradient(${v} 0 0)`), glcSvgSet(e, { ...(e.svgMap || {}), [c]: v }); }; sw.style.setProperty("--c", `linear-gradient(${now} 0 0)`), sw.addEventListener("click", () => glcFpOpen(sw, { color: (e.svgMap || {})[c] || c, on: (v) => live(() => put(v)) })), hx.addEventListener("change", () => { const v = glcSvgKey(hx.value.replace(/^#?/, "#")); v && D(() => put(v)); }); return glcFpRow(u("div", { class: `${s}-fpp` }, sw, hx), glcFpBtn("undo", "Original color", () => D(() => { const m = { ...(e.svgMap || {}) }; delete m[c], glcSvgSet(e, m); }), !1)); };
  const one = glcFpBtn("alpha", "One color for the whole picture", () => glcFpOpen(one, { color: Object.values(M2)[0] || L[0], on: (v) => live(() => glcSvgSet(e, Object.fromEntries(L.map((c) => [c, v])))) }));
  return glcFpSec("SVG colors", [one, e.svgMap ? glcFpBtn("undo", "All original colors", () => D(() => glcSvgSet(e, {}))) : null].filter(Boolean), L.slice(0, 24).map(row));
}

// ---------------------------------------------------------------- image: panel
function glcImgSecs(t) {
  const e = t.props, i = (q2) => `props.${q2}`, crop = p._glcCrop === t.id, busy = p.rbgBusy === t.id, out = [];
  if (!e.src) return [nt("Image", [u("div", { class: `${s}-btnrow` }, Ot("Choose image", () => Qi(t), { iconName: "image", primary: !0 }), Ot("From link", () => yu(t), { iconName: "link" }))])];
  if (crop) return [nt("Crop", [k("Ratio", vt({ r: String(p._glcCropR || 0) }, "r", [["0", "Free"], ["1", "1 : 1"], ["1.33333", "4 : 3"], ["1.5", "3 : 2"], ["1.77778", "16 : 9"], ["0.75", "3 : 4"], ["0.70711", "A4 portrait"], ["1.41421", "A4 landscape"]], { onSet: (v) => glcCropRatio(t, +v) })), u("div", { class: `${s}-btnrow` }, Ot("Reset", () => { D(() => { const F = glcCropFull(t); glcCropTo(t, F, F), t.props.crop = { x: 0, y: 0, w: 1, h: 1 }; }); }, {}), Ot("Done", glcCropStop, { primary: !0 }))])];
  out.push(nt("Image", [u("img", { src: e.src, class: `${s}-imgprev` }), u("div", { class: `${s}-btnrow` }, Ot("Crop", () => glcCropStart(t), { iconName: "crop" }), Ot("Replace", () => Qi(t), {}), Ot("From link", () => yu(t), {})), u("div", { class: `${s}-btnrow` }, Ot(busy ? "Working" : "Remove background", () => !busy && mu(t), {}), e.srcOriginal ? Ot("Restore", () => D(() => { e.src = e.srcOriginal; }), {}) : null, glcFpBtn("dots", "remove.bg API key", () => gu())),
    e.crop ? null : k("Fit", At(t, i("fit"), [["contain", "Fit"], ["cover", "Fill"], ["fill", "Stretch"]])), k("Mask", vt(t, i("mask"), [["none", "Rectangle"], ["circle", "Circle / ellipse"], ["hexagon", "Hexagon"], ["star", "Star"], ["heart", "Heart"], ["blob", "Blob"]])),
    (e.mask || "none") === "none" ? k("Corner radius", glcFpNum("radius", () => e.border.radius || 0, (v) => { e.border.radius = v; }, { min: 0, step: 0.5, title: "Corner radius (mm)" })) : null, Z(t, i("border.show"), "Border", { after: glcRe }), e.border.show ? u("div", { class: `${s}-grid2` }, k("Color", rt(t, i("border.color"))), k("Width", G(t, i("border.width"), { min: 0, step: 0.05, unit: "mm" }))) : null]));
  return out.push(glcSvgSec(t), y0(t)), out.filter(Boolean);
}
// Temperature, tint, highlights and shadows, after the older picture controls.
function glcAdjMore(a) {
  const f = (v) => (v || 0) / 100, tm = f(a.temp), ti2 = f(a.tint), hi = f(a.high), sh = f(a.shad);
  let o = "";
  (tm || ti2) && (o += `<feColorMatrix type="matrix" values="${T(1 + tm * 0.25 + ti2 * 0.12, 3)} 0 0 0 0 0 ${T(1 - ti2 * 0.2, 3)} 0 0 0 0 0 ${T(1 - tm * 0.3 + ti2 * 0.12, 3)} 0 0 0 0 0 1 0"/>`);
  if (hi || sh) { const L = Array.from({ length: 17 }, (_, i) => { const x = i / 16; return T(X(x + sh * 0.35 * (1 - x) ** 2 * x * 4 * (sh > 0 ? 1 : 0.8) + hi * 0.35 * x ** 2 * (1 - x) * 4 + (hi < 0 ? hi * 0.15 * x ** 4 : 0), 0, 1), 3); }).join(" "); o += `<feComponentTransfer>${["R", "G", "B"].map((c) => `<feFunc${c} type="table" tableValues="${L}"/>`).join("")}</feComponentTransfer>`; }
  return o;
}
