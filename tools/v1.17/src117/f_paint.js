
// ---------------------------------------------------------------- paint: number field, colour window, layer rows, handles on the canvas
const GLC_FPI = {
  solid: '<rect x="5" y="5" width="14" height="14" rx="2" fill="currentColor"/>', gradient: '<rect x="5" y="5" width="14" height="14" rx="2"/><path d="M8.5 5v14M11 5v14M13 5v14" stroke-width="2.4"/>', radial: '<rect x="5" y="5" width="14" height="14" rx="2"/><circle cx="12" cy="12" r="3" fill="currentColor"/>', angular: '<circle cx="12" cy="12" r="7"/><path d="M12 5v7h7" /><path d="M12 5a7 7 0 0 1 7 7h-7z" fill="currentColor"/>', diamond: '<rect x="5" y="5" width="14" height="14" rx="2"/><path d="M12 8l4 4-4 4-4-4z" fill="currentColor"/>', image: '<rect x="4" y="5" width="16" height="14" rx="2"/><path d="M4 16l5-5 4 4 2-2 5 4"/>', pattern: '<rect x="5" y="5" width="14" height="14" rx="2"/><path d="M5 12l7-7M5 19L19 5M12 19l7-7"/>',
  plus: '<path d="M12 5v14M5 12h14"/>', minus: '<path d="M5 12h14"/>', dots: '<path d="M5 12h.01M12 12h.01M19 12h.01" stroke-width="2.6"/>', corners: '<path d="M4 9V6a2 2 0 0 1 2-2h3M15 4h3a2 2 0 0 1 2 2v3M20 15v3a2 2 0 0 1-2 2h-3M9 20H6a2 2 0 0 1-2-2v-3"/>', sides: '<path d="M4 4h16" stroke-width="2.6"/><path d="M4 8v12h16V8" stroke-dasharray="2 2.4"/>', angle: '<path d="M4 19h16M4 19L15 6M12 19a8 8 0 0 0-2.6-6"/>', radius: '<path d="M5 19v-6a8 8 0 0 1 8-8h6"/>', width: '<path d="M4 6h16M4 11.5h16" /><path d="M4 18h16" stroke-width="3"/>', alpha: '<circle cx="12" cy="12" r="7.5"/><path d="M12 4.5a7.5 7.5 0 0 0 0 15z" fill="currentColor"/>', blur: '<circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="7.5" stroke-dasharray="1.6 2.6"/>', turn: '<path d="M19 12a7 7 0 1 1-2-4.9M19 4v4h-4"/>',
};
const glcFpSvg = (k2, z = 15) => `<svg width="${z}" height="${z}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${GLC_FPI[k2]}</svg>`;
function glcFpBtn(k2, title, fn, on) { const b = u("button", { type: "button", class: `${s}-fpb${on ? " on" : ""}`, title, "aria-label": title, html: GLC_FPI[k2] ? glcFpSvg(k2) : ut(k2, 15) }); return b.addEventListener("click", (ev) => { ev.preventDefault(), ev.stopPropagation(), fn(ev); }), b; }
// One undo step for a run of quick changes.
function glcFpLive(fn, after) { p.editing || (Dr(), p.editing = !0), clearTimeout(p.editTimer), p.editTimer = setTimeout(() => p.editing = !1, 800), fn(), Ft(), after ? after() : K(); }
// A number with its letter or icon inside the field. Drag the letter to change the value.
function glcFpNum(tag, get, set, { min = -1e6, max = 1e6, step = 1, unit = "", dec = 2, title = "", after } = {}) {
  const inp = u("input", { type: "text", inputmode: "decimal", value: `${T(get(), dec)}${unit}`, "aria-label": title }), lab = u("span", { class: `${s}-fpt`, html: GLC_FPI[tag] ? glcFpSvg(tag, 14) : O(tag) }), put = (v) => { v = X(v, min, max), glcFpLive(() => set(v), after), document.activeElement !== inp && (inp.value = `${T(get(), dec)}${unit}`); }, read = () => { const x = inp.value.replace(",", ".").replace(/[^\d.+\-*/() ]/g, ""); let v = parseFloat(x); if (/\d\s*[-+*/]\s*\d/.test(x)) { const m = /^\s*(-?[\d.]+)\s*([-+*/])\s*(-?[\d.]+)\s*$/.exec(x); m && (v = { "+": +m[1] + +m[3], "-": +m[1] - +m[3], "*": +m[1] * +m[3], "/": +m[1] / (+m[3] || 1) }[m[2]]); } return v; };
  inp.addEventListener("focus", () => { inp.value = String(T(get(), dec)), inp.select(); }), inp.addEventListener("change", () => { const v = read(); Number.isFinite(v) && put(v); }), inp.addEventListener("blur", () => { inp.value = `${T(get(), dec)}${unit}`; });
  inp.addEventListener("keydown", (ev) => { if (ev.key === "Enter") inp.blur(); else if (ev.key === "ArrowUp" || ev.key === "ArrowDown") { ev.preventDefault(); const v = (Number.isFinite(read()) ? read() : get()) + (ev.key === "ArrowUp" ? 1 : -1) * step * (ev.shiftKey ? 10 : 1); put(T(v, 4)), inp.value = String(T(get(), dec)); } });
  lab.addEventListener("pointerdown", (ev) => { ev.preventDefault(); const x0b = ev.clientX, v0b = get(); lab.setPointerCapture(ev.pointerId); const mv = (d) => put(T(v0b + Math.round((d.clientX - x0b) / 2) * step * (d.shiftKey ? 10 : 1), 4)), up = () => { lab.removeEventListener("pointermove", mv), lab.removeEventListener("pointerup", up), Ee(); }; lab.addEventListener("pointermove", mv), lab.addEventListener("pointerup", up); });
  return u("label", { class: `${s}-fpn`, title }, lab, inp);
}
const glcFpRow = (...a) => u("div", { class: `${s}-fpr` }, ...a), glcFpCap = (a, ...b) => u("div", { class: `${s}-fpcol` }, u("span", { class: `${s}-fpcap` }, a), u("div", { class: `${s}-fpr` }, ...b));
function glcFpSec(title, btns, rows, empty) { const d = nt(title, rows, !0), sm = d.querySelector("summary"); return d.classList.add(`${s}-fps`), empty && d.classList.add("empty"), sm.append(u("span", { class: `${s}-fpa` }, ...btns)), d; }

// ---- fills and strokes share one description
const GLC_FPF = { type: "fillType", c: "fill", c2: "fill2", op: "fillOpacity", stops: "stops", ang: "gradientAngle", gp: "gp", gx: "gx", gy: "gy", gr: "gr", blend: "blend", types: ["solid", "gradient", "radial", "angular", "diamond", "image", "pattern"] };
const GLC_FPS = { type: "strokeKind", c: "stroke", c2: "stroke2", op: "strokeOpacity", stops: "strokeStops", ang: "strokeAngle", gp: "strokeGp", gx: "strokeGx", gy: "strokeGy", gr: "strokeGr", blend: "strokeBlend", types: ["solid", "gradient", "radial"] };
const GLC_FPN = { solid: "Solid", gradient: "Linear", radial: "Radial", angular: "Angular", diamond: "Diamond", image: "Image", pattern: "Hatch" };
const glcFpType = (f, M2) => f[M2.type] || (M2 === GLC_FPS && f.stroke2 ? "gradient" : "solid"), glcFpGrad = (n) => ["gradient", "radial", "angular", "diamond"].includes(n);
const glcFpStops = (f, M2) => (f[M2.stops]?.length > 1 ? f[M2.stops] : [{ o: 0, c: f[M2.c] || "#0d99ff", a: 1 }, { o: 100, c: f[M2.c2] || "#ffffff", a: 1 }]);
const glcFpSort = (S) => [...S].sort((a, b) => a.o - b.o), glcFpRgba = (c, a) => { const r = je(Er(c || "#000000")); return `rgba(${r[0]},${r[1]},${r[2]},${a ?? 1})`; };
function glcFpCss(f, M2) {
  const n = glcFpType(f, M2), L = () => glcFpSort(glcFpStops(f, M2)).map((q2) => `${glcFpRgba(q2.c, q2.a)} ${q2.o}%`).join(",");
  if (n === "gradient") return `linear-gradient(${f[M2.gp] ? 90 : f[M2.ang] ?? 90}deg,${L()})`;
  if (n === "radial" || n === "diamond") return `radial-gradient(circle,${L()})`;
  if (n === "angular") return `conic-gradient(${L()})`;
  if (n === "image") return f.src ? `center/cover url("${f.src}")` : "transparent";
  if (n === "pattern") return `repeating-linear-gradient(-45deg,${f.patternColor || "#111"} 0 1px,${f.patternBg && f.fill ? f.fill : "#fff"} 1px 4px)`;
  return `linear-gradient(${f[M2.c] || "transparent"} 0 0)`;
}
function glcFpEnds(f, M2) {
  const g = f[M2.gp];
  if (g) return g;
  const a = ((f[M2.ang] ?? 90) - 90) * Math.PI / 180, c = Math.cos(a) * 50, q2 = Math.sin(a) * 50;
  return [50 - c, 50 - q2, 50 + c, 50 + q2];
}
// Paint for a gradient line: the ends or the centre are free, so it also works on a flat line.
function glcFpStrokeDef(t, v, id) {
  const n = glcFpType(v, GLC_FPS);
  if (n === "solid") return null;
  const st = glcFpSort(glcFpStops(v, GLC_FPS)).map((q2) => `<stop offset="${T(q2.o / 100, 4)}" stop-color="${O(q2.c)}"${(q2.a ?? 1) < 1 ? ` stop-opacity="${q2.a}"` : ""}/>`).join("");
  if (n === "radial") return `<radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="1" gradientTransform="translate(${GLC_R3(t.w * (v.strokeGx ?? 50) / 100)} ${GLC_R3(t.h * (v.strokeGy ?? 50) / 100)}) scale(${GLC_R3(Math.max(0.1, t.w * (v.strokeGr ?? 50) / 100))} ${GLC_R3(Math.max(0.1, t.h * (v.strokeGr ?? 50) / 100))})">${st}</radialGradient>`;
  let E = v.strokeGp && glcFpEnds(v, GLC_FPS).map((q2, i) => (i % 2 ? t.h : t.w) * q2 / 100);
  if (!E) { const a = ((v.strokeAngle ?? 90) - 90) * Math.PI / 180, r = (Math.abs(t.w * Math.cos(a)) + Math.abs(t.h * Math.sin(a))) / 2 || 1; E = [t.w / 2 - r * Math.cos(a), t.h / 2 - r * Math.sin(a), t.w / 2 + r * Math.cos(a), t.h / 2 + r * Math.sin(a)]; }
  return `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${GLC_R3(E[0])}" y1="${GLC_R3(E[1])}" x2="${GLC_R3(E[2])}" y2="${GLC_R3(E[3])}">${st}</linearGradient>`;
}

// ---- the colour window
function glcFpDocColors() {
  const n = new Map(), add = (v) => { typeof v === "string" && /^#[0-9a-f]{6}$/i.test(v) && n.set(v.toLowerCase(), (n.get(v.toLowerCase()) || 0) + 1); }, walk = (o, d) => { if (o && typeof o === "object" && d < 6) for (const v of Object.values(o)) typeof v === "string" ? add(v) : walk(v, d + 1); };
  for (const t of p.doc?.items || []) { const { fx, view, layers, layerStyles, bool, sub, points, ...e } = t.props; walk(e, 0); }
  return add(p.doc?.page.background), [...n].sort((a, b) => b[1] - a[1]).slice(0, 18).map((a) => a[0]);
}
function glcFpOpen(anchor, o) {
  Qt(), p.editing = !1;
  const f = o.f, M2 = o.M, box = u("div", { class: `${s}-popover ${s}-fpw`, role: "dialog", "aria-label": "Color" }), st = { i: 0 };
  let h = 0, sa = 0, v = 0, al = 1, lazy = 0;
  const n = () => (f ? glcFpType(f, M2) : "solid"), stop = () => f[M2.stops][st.i] || f[M2.stops][0];
  const load = () => { let c, a = 1; f ? glcFpGrad(n()) ? (c = stop().c, a = stop().a ?? 1) : (c = f[M2.c] || "#ffffff", a = f[M2.op] ?? 1) : c = o.color; const [H, S, V] = mo(je(Er(c || "#ffffff"))); V && S && (h = H), sa = S, v = V, al = a; };
  const hex = () => fn(go(h, sa, v)), panel = () => { clearTimeout(lazy), lazy = setTimeout(() => { p.selection.length && document.activeElement?.closest?.(`.${s}-props input`) == null && gt(); }, 180); };
  const push = () => { const c = hex(); f ? glcFpLive(() => { glcFpGrad(n()) ? (stop().c = c, stop().a = T(al, 2), stop().o === glcFpSort(f[M2.stops])[0].o && (f[M2.c] = c)) : (f[M2.c] = c, f[M2.op] = T(al, 2)); }) : o.on(c), panel(), paint(); };
  const drag = (el2, mv) => el2.addEventListener("pointerdown", (ev) => { ev.preventDefault(), el2.setPointerCapture(ev.pointerId); const go2 = (d) => { const r = el2.getBoundingClientRect(); mv(X((d.clientX - r.left) / r.width, 0, 1), X((d.clientY - r.top) / r.height, 0, 1)), push(); }; go2(ev); const up = () => { el2.removeEventListener("pointermove", go2), el2.removeEventListener("pointerup", up), ji(hex()); }; el2.addEventListener("pointermove", go2), el2.addEventListener("pointerup", up); });
  const kn1 = u("i"), kn2 = u("i"), kn3 = u("i"), sq = u("div", { class: `${s}-fpsq` }, kn1), hu = u("div", { class: `${s}-fphu` }, kn2), ao = u("div", { class: `${s}-fpal` }, kn3), hx = u("input", { type: "text", class: `${s}-fphex`, maxlength: 9, spellcheck: "false", "aria-label": "Hex color" }), pc = u("input", { type: "text", class: `${s}-fppc`, inputmode: "decimal", "aria-label": "Opacity" });
  drag(sq, (a, b) => { sa = a, v = 1 - b; }), drag(hu, (a) => { h = Math.min(359.9, a * 360); }), drag(ao, (a) => { al = a; });
  hx.addEventListener("change", () => { const c = hx.value.trim().replace(/^#?/, "#"); if (/^#([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(c)) { const [H, S, V] = mo(je(Er(c))); h = H, sa = S, v = V, c.length === 9 && (al = parseInt(c.slice(7), 16) / 255), push(), ji(hex()); } else paint(); });
  pc.addEventListener("change", () => { const a = parseFloat(pc.value); Number.isFinite(a) && (al = X(a / 100, 0, 1), push()), paint(); });
  let bar = null;
  const marks = () => { if (!bar) return; const S = f[M2.stops]; bar.style.setProperty("--g", `linear-gradient(90deg,${glcFpSort(S).map((q2) => `${glcFpRgba(q2.c, q2.a)} ${q2.o}%`).join(",")})`), [...bar.children].forEach((b, i) => { b.style.left = `${S[i].o}%`, b.style.setProperty("--c", S[i].c), b.classList.toggle("on", i === st.i); }); };
  const paint = () => { const c = hex(); sq.style.setProperty("--h", `hsl(${h} 100% 50%)`), kn1.style.left = `${sa * 100}%`, kn1.style.top = `${(1 - v) * 100}%`, kn1.style.background = c, kn2.style.left = `${h / 3.6}%`, ao.style.setProperty("--c", c), kn3.style.left = `${al * 100}%`, document.activeElement !== hx && (hx.value = c.slice(1).toUpperCase()), document.activeElement !== pc && (pc.value = `${Math.round(al * 100)}%`), marks(), glcFpOver(); };
  const setType = (k2) => { D(() => { f[M2.type] = k2, glcFpGrad(k2) ? (f[M2.stops]?.length > 1 || (f[M2.stops] = glcFpStops(f, M2).map((q2) => ({ ...q2 }))), f[M2.op] ??= 1) : (delete f[M2.stops], M2 === GLC_FPS && delete f.stroke2, delete f[M2.gp], k2 === "solid" && !f[M2.c] && (f[M2.c] = "#0d99ff"), k2 === "pattern" && (f.pattern ||= "/", f.patternColor ||= "#111111", f.patternSpacing ??= 2, f.patternWidth ??= 0.2)), k2 === "image" && (f.imgFit ||= "fill"); }), st.i = 0, build(); };
  const build = () => {
    f && glcFpGrad(n()) && !(f[M2.stops]?.length > 1) && (f[M2.stops] = glcFpStops(f, M2).map((q2) => ({ ...q2 })));
    load(), bar = null;
    const k2 = n(), G2 = glcFpGrad(k2), kids = [];
    kids.push(u("div", { class: `${s}-fphd` }, f ? u("div", { class: `${s}-fpty` }, ...M2.types.map((q2) => glcFpBtn(q2, GLC_FPN[q2], () => setType(q2), q2 === k2))) : u("b", {}, "Color"), glcFpBtn("close", "Close", Qt)));
    if (f) kids.push(vt(f, M2.blend, GLC_BM, { onSet: (q2) => glcFpLive(() => { q2 === "normal" ? delete f[M2.blend] : f[M2.blend] = q2; }) }));
    if (G2) {
      f[M2.stops]?.length > 1 || (f[M2.stops] = glcFpStops(f, M2).map((q2) => ({ ...q2 })));
      const S = f[M2.stops];
      bar = u("div", { class: `${s}-fpbar` }, ...S.map((q2, i) => { const b = u("button", { type: "button", title: `Stop ${i + 1}` }); return b.addEventListener("pointerdown", (ev) => { ev.preventDefault(), ev.stopPropagation(), st.i = i, load(), paint(), b.setPointerCapture(ev.pointerId); const mv = (d) => { const r = bar.getBoundingClientRect(); glcFpLive(() => { q2.o = T(X((d.clientX - r.left) / r.width, 0, 1) * 100, 0); }), paint(); }, up = () => { b.removeEventListener("pointermove", mv), b.removeEventListener("pointerup", up), panel(); }; b.addEventListener("pointermove", mv), b.addEventListener("pointerup", up); }), b; }));
      bar.addEventListener("pointerdown", (ev) => { if (ev.target !== bar) return; const r = bar.getBoundingClientRect(), w = T(X((ev.clientX - r.left) / r.width, 0, 1) * 100, 0), [c, a] = glcStopAt(glcFpSort(S), w), m = c.match(/\d+/g).map(Number); D(() => { S.push({ o: w, c: fn(m), a: T(a, 2) }); }), st.i = S.length - 1, build(); });
      const lk = (a, b, off) => { const q2 = u("button", { type: "button", class: `${s}-fplk`, disabled: !!off }, a); return q2.addEventListener("click", () => { D(b), st.i = Math.min(st.i, f[M2.stops].length - 1), build(); }), q2; };
      kids.push(bar, u("div", { class: `${s}-fpr` }, lk("Remove stop", () => { S.splice(st.i, 1); }, S.length < 3), lk("Flip", () => { S.forEach((q2) => { q2.o = 100 - q2.o; }); }), k2 === "gradient" || k2 === "angular" ? lk("Rotate 90°", () => { const g = f[M2.gp], t = o.t; if (g && k2 === "gradient") { const cx = (g[0] + g[2]) / 2 * t.w, cy = (g[1] + g[3]) / 2 * t.h, dx = (g[2] - g[0]) / 2 * t.w, dy = (g[3] - g[1]) / 2 * t.h; f[M2.gp] = [(cx + dy) / t.w, (cy - dx) / t.h, (cx - dy) / t.w, (cy + dx) / t.h].map((q2) => T(q2, 2)); } else f[M2.ang] = ((f[M2.ang] ?? 90) + 90) % 360; }) : null));
    }
    if (k2 === "image") kids.push(Ot(f.src ? "Replace image" : "Choose image", () => glcPickImg((src) => { D(() => { f.src = src, f.imgFit === "place" && (f.imgFit = "fill"); }), build(); }), { iconName: "image" }), vt(f, "imgFit", [["fill", "Fill"], ["fit", "Fit"], ["stretch", "Stretch"], ["tile", "Tile"], ...(f.imgBox ? [["place", "Original place"]] : [])], { onSet: (q2) => { D(() => { f.imgFit = q2; }), build(); } }), glcFpRow(glcFpNum("alpha", () => (f.fillOpacity ?? 1) * 100, (q2) => { f.fillOpacity = q2 / 100; }, { min: 0, max: 100, unit: "%", dec: 0, title: "Opacity" }), f.imgFit === "tile" ? glcFpNum("corners", () => f.imgSize ?? 10, (q2) => { f.imgSize = q2; }, { min: 1, title: "Tile size (mm)" }) : null));
    else {
      if (k2 === "pattern") kids.push(vt(f, "pattern", Object.entries(ws), { onSet: (q2) => glcFpLive(() => { f.pattern = q2; }) }), glcFpRow(u("span", { class: `${s}-fpmini` }, rt(f, "patternColor")), glcFpNum("width", () => f.patternWidth ?? 0.2, (q2) => { f.patternWidth = q2; }, { min: 0.02, step: 0.05, title: "Line width (mm)" }), glcFpNum("pattern", () => f.patternSpacing ?? 2, (q2) => { f.patternSpacing = q2; }, { min: 0.3, step: 0.1, title: "Spacing (mm)" })), Z(f, "patternBg", "Background color", { onSet: (q2) => { D(() => { f.patternBg = q2, q2 && !f.fill && (f.fill = "#ffffff"); }), build(); } }));
      if (k2 !== "pattern" || f.patternBg) {
        const eye2 = window.EyeDropper ? glcFpBtn("eyedrop", "Pick a color from the screen", async () => { try { const c = (await new window.EyeDropper().open()).sRGBHex; [h, sa, v] = mo(je(Er(c))), push(); } catch {} }) : u("span");
        kids.push(sq, u("div", { class: `${s}-fpgrid` }, eye2, u("div", {}, hu, f ? ao : null)), glcFpRow(u("span", { class: `${s}-fpcap` }, "Hex"), hx, f ? pc : null));
        const sw = (L) => u("div", { class: `${s}-fpsw` }, ...L.map((c) => { const b = u("button", { type: "button", title: c.toUpperCase(), style: { background: c } }); return b.addEventListener("click", () => { [h, sa, v] = mo(je(Er(c))), push(), ji(c); }), b; }));
        const doc = glcFpDocColors(); doc.length && kids.push(u("span", { class: `${s}-fpcap` }, "On this page"), sw(doc)), kids.push(u("span", { class: `${s}-fpcap` }, "Palette"), sw(Nn.slice(0, 18)));
      }
    }
    box.replaceChildren(...kids.filter(Boolean)), paint();
  };
  p.ui.root.appendChild(box), p.ui.popover = box, f && (p._glcFp = { id: o.t.id, f, M: M2 }), build();
  const a = anchor.getBoundingClientRect(), r = p.ui.root.getBoundingClientRect(), W2 = box.offsetWidth, dock = anchor.closest(`.${s}-right`)?.getBoundingClientRect();
  box.style.left = `${Math.max(8, Math.min(r.width - W2 - 8, dock ? dock.left - r.left - W2 - 8 : a.left - r.left))}px`, box.style.top = `${Math.max(8, Math.min((dock ? a.top : a.bottom + 6) - r.top, r.height - box.offsetHeight - 12))}px`;
  const out = (ev) => { box.contains(ev.target) || ev.target.closest?.(`.${s}-fpov`) || (Qt()); }, key = (ev) => { ev.key === "Escape" && (ev.stopPropagation(), Qt()); };
  setTimeout(() => document.addEventListener("pointerdown", out, !0), 0), document.addEventListener("keydown", key, !0);
  box._off = () => { document.removeEventListener("pointerdown", out, !0), document.removeEventListener("keydown", key, !0), clearTimeout(lazy), p._glcFp && (p._glcFp = null, glcFpOver()), setTimeout(() => p.ui.root?.isConnected && gt(), 0); };
  return box;
}

// ---- handles on the canvas: corner radius and gradient
const glcFpLocal = (ev, t) => { const [x, y] = Qe(ev), cx = t.x + t.w / 2, cy = t.y + t.h / 2, a = -(t.rot || 0) * Math.PI / 180, dx = x - cx, dy = y - cy; return [dx * Math.cos(a) - dy * Math.sin(a) + t.w / 2, dx * Math.sin(a) + dy * Math.cos(a) + t.h / 2]; };
function glcFpDrag(ev, el2, mv, done) { ev.preventDefault(), ev.stopPropagation(); const go2 = (d) => mv(d), up = () => { window.removeEventListener("pointermove", go2, !0), window.removeEventListener("pointerup", up, !0), done?.(); }; window.addEventListener("pointermove", go2, !0), window.addEventListener("pointerup", up, !0); }
const glcFpRad = (t) => { const e = t.props, one = glcShDef(t).rounded ? "radius" : "cr"; return { one, get: (i) => (e.corners ? e.corners[i] : e[one]) || 0 }; };
// Boxes with a visible paint get the same radius handles as a shape.
const glcOverT = (t) => t.box && !glcDrawn(t) && (t.type === "image" || t.box.fill || t.box.strokeWidth > 0) ? glcBoxP(t) : t;
function glcFpOver() {
  const box = p.ui.sel?.querySelector(`.${s}-selbox`), t = Rt()[0];
  box?.querySelectorAll(`.${s}-fpov`).forEach((q2) => q2.remove());
  p._glcCrop && p._glcCrop !== t?.id && setTimeout(glcCropStop, 0);
  if (!box || p.selection.length !== 1 || t.locked || p._glcPt || p.contentMode === t.id) return;
  if (p._glcCrop === t.id) return glcCropOver(box, t);
  const z = p.zoom, e = t.props, P = p._glcFp?.id === t.id ? p._glcFp : null, n = P && glcFpType(P.f, P.M);
  if (P && glcFpGrad(n)) {
    const f = P.f, M2 = P.M, W2 = t.w * z, H2 = t.h * z, fx2 = t.flipX ? -1 : 1, fy2 = t.flipY ? -1 : 1, px = (q2) => (fx2 < 0 ? 100 - q2 : q2) / 100 * W2, py = (q2) => (fy2 < 0 ? 100 - q2 : q2) / 100 * H2, S = glcFpSort(f[M2.stops] || glcFpStops(f, M2)), lin = n === "gradient", ends = () => { if (lin) return glcFpEnds(f, M2); const cx = f[M2.gx] ?? 50, cy = f[M2.gy] ?? 50, a = n === "angular" ? ((f[M2.ang] ?? 90) - 90) * Math.PI / 180 : 0, r = n === "angular" ? 40 : f[M2.gr] ?? 50; return [cx, cy, cx + r * Math.cos(a), cy + r * Math.sin(a)]; };
    const E = ends(), [ax, ay, bx, by] = [px(E[0]), py(E[1]), px(E[2]), py(E[3])], ov = u("div", { class: `${s}-fpov ${s}-fpgr`, html: `<svg width="100%" height="100%"><line x1="${ax}" y1="${ay}" x2="${bx}" y2="${by}" stroke="#fff" stroke-width="3"/><line x1="${ax}" y1="${ay}" x2="${bx}" y2="${by}" stroke="#0d99ff" stroke-width="1.2"/></svg>` });
    [[ax, ay, S[0].c], [bx, by, S[S.length - 1].c]].forEach(([x, y, c], i) => { const b = u("i", { style: { left: `${x}px`, top: `${y}px`, background: c }, title: lin ? (i ? "Gradient end" : "Gradient start") : i ? "Size and angle" : "Centre" }); b.addEventListener("pointerdown", (ev) => glcFpDrag(ev, b, (d) => { let [x2, y2] = glcFpLocal(d, t); x2 = T((fx2 < 0 ? t.w - x2 : x2) / t.w * 100, 1), y2 = T((fy2 < 0 ? t.h - y2 : y2) / t.h * 100, 1); glcFpLive(() => { if (lin) { const g = [...glcFpEnds(f, M2)]; g[i * 2] = x2, g[i * 2 + 1] = y2, f[M2.gp] = g.map((q2) => T(q2, 1)); } else if (!i) f[M2.gx] = x2, f[M2.gy] = y2; else { const cx = f[M2.gx] ?? 50, cy = f[M2.gy] ?? 50; n === "angular" ? f[M2.ang] = T((Math.atan2(y2 - cy, x2 - cx) * 180 / Math.PI + 450) % 360, 0) : f[M2.gr] = T(Math.max(1, Math.hypot(x2 - cx, y2 - cy)), 1); } }); })), ov.append(b); });
    box.append(ov);
  } else if (!P && glcIsRect(glcOverT(t)) && Math.min(t.w, t.h) * z > 34) {
    const O2 = glcOverT(t), e = O2.props, R = glcFpRad(O2), mx = Math.min(t.w, t.h) / 2;
    [[0, 0], [1, 0], [1, 1], [0, 1]].forEach(([a, b], i) => {
      const vis = Math.max(9, Math.min(R.get(i), mx) * z), h2 = u("div", { class: `${s}-fpov ${s}-fprad`, title: "Corner radius (Alt: this corner only)", style: { left: `${a ? t.w * z - vis : vis}px`, top: `${b ? t.h * z - vis : vis}px` } });
      h2.addEventListener("pointerdown", (ev) => { let tag = null; const start = R.get(i), [sx, sy] = glcFpLocal(ev, t); glcFpDrag(ev, h2, (d) => { const [x, y] = glcFpLocal(d, t), dl = ((a ? sx - x : x - sx) + (b ? sy - y : y - sy)) / 2, r = T(X(start + dl, 0, mx), 1); glcFpLive(() => { d.altKey && !e.corners && (e.corners = [0, 1, 2, 3].map(() => e[R.one] || 0)), e.corners ? d.altKey ? e.corners[i] = r : e.corners = e.corners.map(() => r) : e[R.one] = r; }); const cur = p.ui.sel.querySelector(`.${s}-selbox`); tag = u("div", { class: `${s}-fpov ${s}-fptag`, style: { left: `${(a ? t.w * z - r * z : r * z) + 14}px`, top: `${(b ? t.h * z - r * z : r * z) + 14}px` } }, `Radius ${r}`), cur?.append(tag); }, () => { ee(), gt(); }); }), box.append(h2);
    });
  }
}

// ---- panel: position head, appearance, fill and stroke rows
function glcFpHead(t) {
  const [mm, dc] = po[Mr().unit] || po.mm, [, rx, ry] = fo.find(([c]) => c === Mr().ref) || fo[0], af = () => { Oe(), K(); }, o = { step: mm === 1 ? 0.5 : 0.1, dec: Math.max(1, Math.min(dc, 2)), after: af }, asp = t.w / t.h || 1, un = Mr().unit;
  const size = (w, h) => { const X0b = t.x + t.w * rx, Y0b = t.y + t.h * ry; w != null && (t.w = Math.max(0.2, T(w, 4)), t.lockRatio && (t.h = T(t.w / asp, 4))), h != null && (glcFixHeight(t), t.h = Math.max(0.2, T(h, 4)), t.lockRatio && (t.w = T(t.h * asp, 4))), t.x = T(X0b - t.w * rx, 4), t.y = T(Y0b - t.h * ry, 4); };
  const al = (...L) => u("div", { class: `${s}-fpg` }, ...L.map(([ic, n, k2]) => glcFpBtn(ic, n, () => _t(k2))));
  return u("div", { class: `${s}-poshead` },
    glcFpRow(al(["alL", "Align left", "left"], ["alC", "Center horizontally", "hcenter"], ["alR", "Align right", "right"]), al(["alT", "Align top", "top"], ["alM", "Center vertically", "vcenter"], ["alB", "Align bottom", "bottom"]), u("span", { class: `${s}-fpsp` })),
    glcFpRow(glcFpNum("X", () => (t.x + t.w * rx) / mm, (v) => { t.x = T(v * mm - t.w * rx, 4); }, { ...o, title: `X (${un})` }), glcFpNum("Y", () => (t.y + t.h * ry) / mm, (v) => { t.y = T(v * mm - t.h * ry, 4); }, { ...o, title: `Y (${un})` }), u("span", { class: `${s}-fpun` }, un)),
    glcFpRow(glcFpNum("W", () => t.w / mm, (v) => size(v * mm), { ...o, min: 0.2 / mm, title: `Width (${un})` }), glcFpNum("H", () => t.h / mm, (v) => size(null, v * mm), { ...o, min: 0.2 / mm, title: `Height (${un})` }), glcFpBtn(t.lockRatio ? "lock" : "unlock", "Lock aspect ratio", () => D(() => { t.lockRatio = !t.lockRatio; }), t.lockRatio)),
    glcFpRow(glcFpNum("angle", () => t.rot || 0, (v) => { t.rot = T((v + 540) % 360 - 180, 2); }, { step: 1, dec: 1, unit: "°", after: af, title: "Rotation" }), u("div", { class: `${s}-fpg` }, glcFpBtn("turn", "Rotate 90°", () => D(() => { t.rot = ((t.rot || 0) + 90 + 540) % 360 - 180; })), glcFpBtn("flipH", "Flip horizontally", () => D(() => { t.flipX = !t.flipX; }), t.flipX), glcFpBtn("flipV", "Flip vertically", () => D(() => { t.flipY = !t.flipY; }), t.flipY)), u("span", { class: `${s}-fpsp` })),
    glcFpRow(glcFpNum("alpha", () => (t.opacity ?? 1) * 100, (v) => { t.opacity = T(v / 100, 3); }, { min: 0, max: 100, step: 5, unit: "%", dec: 0, title: "Opacity" }), u("div", { class: `${s}-fpg` }, ...[["top", "Bring to front"], ["up", "Bring forward"], ["down", "Send backward"], ["bottom", "Send to back"]].map(([a, n]) => glcFpBtn(a, n, () => pe(a)))), u("span", { class: `${s}-fpsp` })));
}
function glcFpItem(t) { const e = () => { Oe(), K(), ee(); }, a = u("select", { class: `${s}-input ${s}-sm` }, ...Object.keys(po).map((c) => u("option", { value: c, selected: c === Mr().unit }, c))); return a.addEventListener("change", () => { Mr().unit = a.value, Zl(), gt(); }), nt("Object", [k("Name", $t(t, "name", { after: () => Oe() })), k("Units", a), k("X Y anchor", T0()), u("div", { class: `${s}-row` }, Z(t, "locked", "Lock position", { after: () => { Oe(), ee(), K(); } }), Z(t, "hidden", "Hide", { after: e }))]); }
function glcFpColor(t, f, M2, eye2, minus) {
  const n = glcFpType(f, M2), sw = u("button", { type: "button", class: `${s}-fpc`, title: "Color, gradient, image", "aria-label": "Edit paint" }), op = u("input", { type: "text", class: `${s}-fpo`, inputmode: "decimal", value: `${Math.round((f[M2.op] ?? 1) * 100)}%`, "aria-label": "Opacity" });
  sw.style.setProperty("--c", glcFpCss(f, M2)), sw.addEventListener("click", () => glcFpOpen(sw, { t, f, M: M2 }));
  op.addEventListener("change", () => { const v = parseFloat(op.value); Number.isFinite(v) && D(() => { f[M2.op] = X(v / 100, 0, 1); }); });
  let lab;
  n === "solid" ? (lab = u("input", { type: "text", class: `${s}-fph`, spellcheck: "false", value: (f[M2.c] || "").replace("#", "").toUpperCase(), placeholder: "None", "aria-label": "Hex color" }), lab.addEventListener("change", () => { const c = lab.value.trim().replace(/^#?/, "#"); /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(c) && D(() => { f[M2.c] = Er(c); }); })) : (lab = u("button", { type: "button", class: `${s}-fph` }, GLC_FPN[n]), lab.addEventListener("click", () => sw.click()));
  return glcFpRow(u("div", { class: `${s}-fpp${f.off || eye2[0] ? " off" : ""}` }, sw, lab, op), glcFpBtn(eye2[0] ? "eyeoff" : "eye", eye2[0] ? "Show" : "Hide", eye2[1]), glcFpBtn("minus", "Remove", minus));
}
const GLC_FPE = ["fillType", "fill", "fill2", "fillOpacity", "gradientAngle", "stops", "gp", "gx", "gy", "gr", "blend", "src", "imgFit", "imgBox", "imgSize", "pattern", "patternColor", "patternSpacing", "patternWidth", "patternBg"], GLC_FPV = ["stroke", "strokeWidth", "strokeOpacity", "strokeStyle", "strokeAlign", "dash", "strokeKind", "stroke2", "strokeStops", "strokeAngle", "strokeGp", "strokeGx", "strokeGy", "strokeGr", "strokeBlend"];
const glcFpSwap = (e, L, K2) => { const n = L.shift(); for (const q2 of K2) n[q2] === void 0 ? delete e[q2] : e[q2] = n[q2]; };
function glcFpFill(t, ttl = "Fill") {
  const e = t.props, L = e.fills || [], has = !!e.fill || glcFpGrad(e.fillType) || ["image", "pattern"].includes(e.fillType), rows = [];
  for (let j = L.length - 1; j >= 0; j--) rows.push(glcFpColor(t, L[j], GLC_FPF, [L[j].off, () => D(() => { L[j].off = !L[j].off; })], () => D(() => { L.splice(j, 1); })));
  has && rows.push(glcFpColor(t, e, GLC_FPF, [e.fillOff, () => D(() => { e.fillOff = !e.fillOff; })], () => D(() => { L.length ? glcFpSwap(e, L, GLC_FPE) : (e.fill = "", e.fillType = "solid", delete e.stops, delete e.gp), delete e.fillOff; })));
  return glcFpSec(ttl, [glcFpBtn("plus", "Add fill", () => D(() => { has ? (e.fills ||= []).push({ fillType: "solid", fill: "#000000", fillOpacity: 0.2 }) : (e.fill = "#d9d9d9", e.fillType = "solid", e.fillOpacity = 1); }))], rows, !rows.length);
}
function glcFpStroke(t, L0, rect, ttl = "Stroke") {
  const e = t.props, L = e.strokes || [], has = e.strokeWidth > 0 && !!e.stroke, open = L0.some((q2) => !q2.closed), closed = L0.some((q2) => q2.closed), rows = [], more = p._glcFpMore, i = (q2) => `props.${q2}`;
  e.strokeOpacity ??= 1;
  const pair = (v) => { const sel = closed ? vt(v, "strokeAlign", [["inside", "Inside"], ["center", "Center"], ["outside", "Outside"]], { onSet: (q2) => D(() => { v.strokeAlign = q2; }) }) : vt(v, "strokeStyle", Object.entries(Hr), { onSet: (q2) => D(() => { v.strokeStyle = q2; }) }); closed && (sel.value = v.strokeAlign || "center"); return [sel, glcFpNum("width", () => v.strokeWidth || 0, (q2) => { v.strokeWidth = q2; }, { min: 0, step: 0.05, dec: 3, title: "Width (mm)" })]; };
  if (has) {
    rows.push(glcFpColor(t, e, GLC_FPS, [e.strokeOff, () => D(() => { e.strokeOff = !e.strokeOff; })], () => D(() => { L.length ? glcFpSwap(e, L, GLC_FPV) : e.strokeWidth = 0, delete e.strokeOff; })));
    rows.push(glcFpRow(...pair(e), glcFpBtn("dots", "Line options", () => { p._glcFpMore = !more, gt(); }, more)));
    if (open) rows.push(glcFpRow(glcFpHeadSel(t, "headS", !1), glcFpHeadSel(t, "headE", !0), u("span", { class: `${s}-fpsp` })));
    if (more) {
      closed && rows.push(k("Style", vt(t, i("strokeStyle"), Object.entries(Hr))));
      const dn2 = (j, n) => glcFpNum(n, () => e.dash?.[j] || 0, (v) => { const a = e.dash || [0, 0]; a[j] = v, a[0] || a[1] ? e.dash = a : delete e.dash; }, { min: 0, step: 0.5, title: j ? "Gap (mm)" : "Dash (mm)" });
      rows.push(k("Dash, gap", glcFpRow(dn2(0, "D"), dn2(1, "G"))), k("Cap", At(t, i("cap"), [["", "Auto"], ["butt", "Flat"], ["round", "Round"], ["square", "Square"]])), k("Join", At(t, i("join"), [["", "Auto"], ["miter", "Miter"], ["round", "Round"], ["bevel", "Bevel"]])));
      open && (e.headSize ??= 100, rows.push(k("Head size", glcFpNum("%", () => e.headSize, (v) => { e.headSize = v; }, { min: 10, step: 10, dec: 0 })), k("Width profile", vt(t, i("profile"), GLC_PROF))));
      rect && rows.push(k("Sides", u("span", { class: `${s}-seg` }, ...["Top", "Right", "Bottom", "Left"].map((n, j) => { const b = u("button", { type: "button", class: e.sides?.[j] !== !1 ? "active" : "", title: n }, n[0]); return b.addEventListener("click", () => D(() => { const a = e.sides || [!0, !0, !0, !0]; a[j] = !a[j], a.every(Boolean) ? delete e.sides : e.sides = a; })), b; }))));
      ttl === "Stroke" && rows.push(Ot("Outline line", () => glcOutline(t), {}));
    }
  }
  for (let j = L.length - 1; j >= 0; j--) rows.push(glcFpColor(t, L[j], GLC_FPS, [L[j].off, () => D(() => { L[j].off = !L[j].off; })], () => D(() => { L.splice(j, 1); })), glcFpRow(...pair(L[j]), u("span", { class: `${s}-fpsp` })));
  return glcFpSec(ttl, [glcFpBtn("plus", "Add stroke", () => D(() => { has ? (e.strokes ||= []).unshift({ stroke: "#000000", strokeWidth: T((e.strokeWidth || 0.4) * 2.5, 2), strokeOpacity: 1, strokeStyle: "solid", strokeAlign: e.strokeAlign || "center" }) : (e.stroke ||= "#000000", e.strokeWidth = 0.4, e.strokeOpacity = 1); }))], rows, !rows.length);
}
function glcFpHeadSel(t, k2, end) { const e = t.props, v = vt(t, `props.${k2}`, GLC_HEADS.map(([a, b]) => [a, a === "none" ? (end ? "No end head" : "No start head") : b]), { onSet: (q2) => D(() => { e[k2] = q2; }) }); return v.value = glcHeadOf(e, end), v.title = end ? "End of the line" : "Start of the line", v; }
function glcFpLook(t, L0, rect, ttl = "Appearance") {
  const e = t.props, r = t.type === "shape" ? glcShDef(t) : null, S = [], ro = L0.some((q2) => q2.pts.length > 2) && !(r?.ellipse && Math.abs(glcArcOf(e).sweep) >= 360), R = rect && glcFpRad(t);
  const rad = rect ? glcFpNum("radius", () => R.get(0), (v) => { e.corners ? e.corners = e.corners.map(() => v) : e[R.one] = v; }, { min: 0, step: 0.5, title: "Corner radius (mm)" }) : ro ? glcFpNum("radius", () => e.cr || 0, (v) => { e.cr = v; }, { min: 0, step: 0.5, title: "Corner radius (mm)" }) : u("span");
  const bl2 = glcFpNum("blur", () => e.blur || 0, (v) => { v ? e.blur = v : delete e.blur; }, { min: 0, step: 0.2, title: "Layer blur (mm)" });
  S.push(glcFpRow(rad, ttl === "Corners" ? u("span") : bl2, rect ? glcFpBtn("corners", "Separate corners", () => D(() => { e.corners ? (e[R.one] = e.corners[0], delete e.corners) : e.corners = [0, 1, 2, 3].map(() => e[R.one] || 0); }), !!e.corners) : u("span", { class: `${s}-fpsp` })));
  if (rect && e.corners) for (const [a, b] of [[0, 1], [3, 2]]) S.push(glcFpRow(...[a, b].map((j) => glcFpNum(["TL", "TR", "BR", "BL"][j], () => e.corners[j], (v) => { e.corners[j] = v; }, { min: 0, step: 0.5, title: "Corner radius (mm)" })), u("span", { class: `${s}-fpsp` })));
  if (rect && (R.get(0) > 0 || e.corners)) e.cs ??= 0, S.push(k("Smoothing", se(t, "props.cs", 0, 100, 5)));
  return glcFpSec(ttl, [], S);
}
