
// ---------------------------------------------------------------- color bar: shapes, both directions, labels that fit
const glcCbHor = (b) => b.orientation !== "vertical";
// Automatic interval: as many round values as the bar has room for.
function glcCbTicks(b, len) {
  if (b.tickMode !== "auto") return Zc(b);
  const [lo, hi2] = gs(b), f = b.tickFont, fh = f.size * ct, hor = glcCbHor(b);
  if (b.bins >= 2) return Array.from({ length: Math.round(b.bins) + 1 }, (_, i) => T(lo + (hi2 - lo) * i / Math.round(b.bins), 10));
  for (let n = 10; n >= 2; n--) {
    const st = ui(hi2 - lo, n), v = [];
    for (let i = Math.ceil(lo / st - 1e-9); i * st <= hi2 + st * 1e-9; i++) v.push(T(i * st, 10));
    if (v.length < 2) continue;
    const d = glcCbDec(b, v.map((x) => T(x, 6))), gap = st / (hi2 - lo) * len, w = hor ? Math.max(...v.map((x) => Mt(Xc(x, d, b), f))) + fh * 0.7 : fh * 1.35;
    if (gap >= w) return v;
  }
  return [lo, hi2];
}
// Labels that would touch are left out evenly; the marks stay. at = positions in mm.
function glcCbFit(lab, at, f, hor) {
  const fh = f.size * ct, n = lab.length, w = lab.map((x) => hor ? Mt(x, f) / 2 + fh * 0.25 : fh * 0.6);
  for (let k2 = 1; k2 < n; k2++) {
    const keep = lab.map((_, i) => i % k2 === 0);
    (n - 1) % k2 && (keep[n - 1] = !0, n - 1 - Math.floor((n - 1) / k2) * k2 < k2 && Math.floor((n - 1) / k2) > 0 && (keep[Math.floor((n - 1) / k2) * k2] = !1));
    const L = keep.map((q2, i) => q2 ? i : -1).filter((i) => i >= 0);
    if (L.every((i, j) => !j || Math.abs(at[i] - at[L[j - 1]]) >= w[i] + w[L[j - 1]])) return lab.map((x, i) => keep[i] ? x : "");
  }
  return lab.map((x, i) => i ? "" : x);
}
const glcCbShrink = (f, wide, room, min = 0.55) => wide > room && room > 0 ? { ...f, size: T(f.size * Math.max(min, room / wide), 2) } : f;
const glcCbTitleF = (b, f, room) => glcCbShrink(f, Math.max(0, ...String(b.title || "").split("\n").map((x) => Mt(x, f))), room, 0.4);
// The bar itself. q maps (mm along, 0-1 across; 1 = label side) to the page. cells = [[from, to, colour], ...] in mm.
function glcCbCells(b, cells, H, q2) {
  const P = (v) => T(v, 3), pt = (u2, v) => q2(u2, v).map(P).join(","), len = cells[cells.length - 1][1], n = cells.length, kind = b.cell || "rect", pr = b.prof || "flat";
  return cells.map(([a, z, c], i) => {
    const L = z - a, m = (a + z) / 2;
    let d;
    if (kind === "dot") { const r = Math.min(L * 0.94, H) / 2, k2 = q2(m, 0.5); d = `M${P(k2[0] - r)},${P(k2[1])}a${P(r)},${P(r)} 0 1 0 ${P(2 * r)},0a${P(r)},${P(r)} 0 1 0 ${P(-2 * r)},0Z`; }
    else if (kind === "hex") { const r = Math.min(L * 0.96 / 2, H / 1.732), dv = r * 0.866 / H; d = `M${pt(m - r, 0.5)}L${pt(m - r / 2, 0.5 - dv)}L${pt(m + r / 2, 0.5 - dv)}L${pt(m + r, 0.5)}L${pt(m + r / 2, 0.5 + dv)}L${pt(m - r / 2, 0.5 + dv)}Z`; }
    else if (kind === "chev") { const g = Math.min(0.6, L * 0.08), dp = Math.min(H * 0.45, L * 0.4), s2 = (len - dp) / len, a2 = a * s2 + (i ? g : 0), z2 = z * s2; d = `M${pt(a2, 0)}L${pt(z2, 0)}L${pt(z2 + dp, 0.5)}L${pt(z2, 1)}L${pt(a2, 1)}${i ? `L${pt(a2 + dp, 0.5)}` : ""}Z`; }
    else if (pr !== "flat") {
      const hh = pr === "steps" ? () => 0.3 + 0.7 * (n > 1 ? i / (n - 1) : 1) : pr === "bow" ? (x) => 0.28 + 0.72 * Math.abs(2 * x / len - 1) : (x) => 0.16 + 0.84 * x / len, X2 = pr === "bow" && a < len / 2 - 1e-6 && z > len / 2 + 1e-6 ? [a, len / 2, z] : [a, z], v0 = (x) => pr === "bow" ? 0.5 - hh(x) / 2 : 1 - hh(x), v1 = (x) => pr === "bow" ? 0.5 + hh(x) / 2 : 1;
      d = `M${X2.map((x) => pt(x, v0(x))).join("L")}L${[...X2].reverse().map((x) => pt(x, v1(x))).join("L")}Z`;
    } else { const A = q2(a, 0), B = q2(z, 1), x = Math.min(A[0], B[0]), y = Math.min(A[1], B[1]), w = Math.abs(A[0] - B[0]), h = Math.abs(A[1] - B[1]), r = Math.min(b.radius || 0, w / 2, h / 2); d = r > 0 ? `M${P(x + r)},${P(y)}h${P(w - 2 * r)}a${P(r)},${P(r)} 0 0 1 ${P(r)},${P(r)}v${P(h - 2 * r)}a${P(r)},${P(r)} 0 0 1 ${P(-r)},${P(r)}h${P(2 * r - w)}a${P(r)},${P(r)} 0 0 1 ${P(-r)},${P(-r)}v${P(2 * r - h)}a${P(r)},${P(r)} 0 0 1 ${P(r)},${P(-r)}Z` : `M${P(x)},${P(y)}h${P(w)}v${P(h)}h${P(-w)}Z`; }
    return [d, c];
  });
}
const glcCbShaped = (b) => b.cell && b.cell !== "rect" || b.prof && b.prof !== "flat";
function glcCbBar(e, cl, len, H, q2, id) {
  const b = e.props, cols = zr(b), sep = b.cell && b.cell !== "rect" || b.prof === "steps", ln = b.outline ? ` stroke="${O(b.outlineColor)}" stroke-width="${b.outlineWidth}"` : "";
  if (cl) {
    const gap = b.cell && b.cell !== "rect" ? 0 : Math.max(0, b.blockGap || 0), Wn = Math.max(1, len - gap * (cl.n - 1)), whole = !gap && !glcCbShaped(b), C = cl.colors.map((c, i) => [cl.pos[i] * Wn + i * gap, cl.pos[i + 1] * Wn + i * gap, c]);
    if (whole) { const [d] = glcCbCells(b, [[0, len, ""]], H, q2)[0], r0 = { ...b, radius: 0 }; return `<defs><clipPath id="${id}c"><path d="${d}"/></clipPath></defs><g clip-path="url(#${id}c)">${glcCbCells(r0, C.map((x, i) => [x[0], x[1] + (i < cl.n - 1 ? 0.03 : 0), x[2]]), H, q2).map(([a, c]) => `<path d="${a}" fill="${O(c)}"/>`).join("")}</g>${ln ? `<path d="${d}" fill="none"${ln}/>` : ""}`; }
    return glcCbCells(b, C, H, q2).map(([d, c]) => `<path d="${d}" fill="${O(c)}"${ln}/>`).join("");
  }
  const n = sep ? 7 : 1, d = glcCbCells(b, Array.from({ length: n }, (_, i) => [len * i / n, len * (i + 1) / n, ""]), H, q2).map((x) => x[0]).join(""), A = q2(0, 0.5), B = q2(len, 0.5);
  return `<defs><linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${T(A[0], 3)}" y1="${T(A[1], 3)}" x2="${T(B[0], 3)}" y2="${T(B[1], 3)}">${cols.map((c, i) => `<stop offset="${T(i / (cols.length - 1), 4)}" stop-color="${O(c)}"/>`).join("")}</linearGradient></defs><path d="${d}" fill="url(#${id})"${ln}/>`;
}
// Upright bar with every look of the flat one.
function glcCbTall(e) {
  const b = e.props, cl = glcCbClasses(b), cols = zr(b), f0 = b.tickFont, pad = b.padding || 0, id = "cbt-" + String(e.id).replace(/[^\w]/g, ""), P = (v) => T(v, 3), out = b.outLab || "none", inn = b.inLab || "none", ti = String(b.title || "").trim(), before = b.titlePos !== "after", right = b.tickSide !== "before", rg = b.ring ? 0.9 : 0;
  const tf = ti ? glcCbTitleF(b, b.titleFont, e.w - pad * 2) : b.titleFont, th0 = tf.size * ct, Th = ti ? th0 * 1.45 : 0, mk = glcCbMarks(b, cl), gr = out === "group" ? glcCbGroups(b, cl) : [], tick = out === "value" && b.tickDir !== "none" ? b.tickLen : 0;
  const H = Math.max(0.8, Math.min(b.thickness, (e.w - pad * 2 - rg * 2) * 0.8)), fit0 = e.h - pad * 2 - Th, vals = (() => { if (cl) return glcCbValues(b, cl); const [lo, hi2] = gs(b), v = glcCbTicks(b, fit0 - f0.size * ct), d = glcCbDec(b, v.map((x) => T(x, 6))); return v.map((x) => [(x - lo) / (hi2 - lo || 1), Xc(x, d, b)]); })();
  const side = out === "value" ? vals.map((v) => v[1]) : (out === "range" || out === "name") && cl ? glcCbNames(b, cl, out) : gr.map((g) => g.t), mw = mk.length ? Math.max(...mk.map((m) => Mt(m.t || Xc(m.v, glcCbDec(b, [m.v]), b), f0))) + 2.2 : 0;
  const f = glcCbShrink(f0, Math.max(0, ...side.map((x) => Mt(x, f0))), e.w - pad * 2 - H - rg * 2 - tick - 0.9 - mw), fh = f.size * ct, hiH = b.highText ? fh * 1.4 : 0, loH = b.lowText ? fh * 1.4 : 0, hv = out === "value" ? fh * 0.5 : 0;
  const y0 = pad + (before ? Th : 0) + hiH + Math.max(rg, hiH ? 0 : hv), len = Math.max(3, e.h - pad - (before ? 0 : Th) - loH - Math.max(rg, loH ? 0 : hv) - y0), x0 = right ? pad + rg + mw : e.w - pad - rg - mw - H, q2 = (u2, v) => [right ? x0 + v * H : x0 + H - v * H, y0 + len - u2], cy = (x) => y0 + len - x * len;
  let h = "";
  ti && (h += Ae(b.title, b.titleAlign === "center" ? e.w / 2 : b.titleAlign === "right" ? e.w - pad : pad, before ? pad + th0 * 0.95 : e.h - pad - th0 * 0.3, tf, b.titleAlign === "center" ? "middle" : b.titleAlign === "right" ? "end" : "start").svg);
  const tx = right ? x0 : x0 + H, ta = right ? "start" : "end";
  b.highText && (h += glcCbTxt(tx, y0 - rg - fh * 0.5, b.highText, f, ta)), b.lowText && (h += glcCbTxt(tx, y0 + len + rg + fh * 1.15, b.lowText, f, ta));
  h += glcCbBar(e, cl, len, H, q2, id);
  b.ring && (h += `<rect x="${P(x0 - 0.65)}" y="${P(y0 - 0.65)}" width="${P(H + 1.3)}" height="${P(len + 1.3)}" rx="${P(b.radius ? Math.min(b.radius, H / 2) + 0.65 : 0)}" fill="none" stroke="${O(b.outlineColor)}" stroke-width="0.45"/>`);
  const fi0 = b.inFont || { ...f0, bold: !0 }, put = (d, t2, fi) => glcCbTxt(x0 + H / 2, cy(d) + fi.size * ct * 0.36, t2, fi, "middle", glcCbInk(cl ? cl.colors[cl.at(Math.min(d, 0.9999))] : fs(cols, X(d, 0, 1))));
  if (inn !== "none") { const L = inn === "ends" || !cl ? (inn === "ends" ? glcCbEnds(b, cl) : vals).map((v) => [X(v[0], fi0.size * ct / len, 1 - fi0.size * ct / len), v[1]]) : glcCbNames(b, cl, inn).map((n, i) => [(cl.pos[i] + cl.pos[i + 1]) / 2, n]), fi = glcCbShrink(fi0, Math.max(0, ...L.map((x) => Mt(x[1], fi0))), H - 0.6, 0.35); glcCbFit(L.map((x) => x[1]), L.map((x) => x[0] * len), fi, !1).forEach((t2, i) => { t2 && (h += put(L[i][0], t2, fi)); }); }
  const xs = right ? x0 + H + rg : x0 - rg, sg = right ? 1 : -1, xl = xs + sg * (tick + 0.9), row = (L) => glcCbFit(L.map((x) => x[1]), L.map((x) => x[0] * len), f, !1).forEach((t2, i) => { tick && (h += `<line x1="${P(xs)}" y1="${P(cy(L[i][0]))}" x2="${P(xs + sg * tick)}" y2="${P(cy(L[i][0]))}" stroke="${O(b.tickColor)}" stroke-width="${b.tickWidth}"/>`), t2 && (h += glcCbTxt(xl, cy(L[i][0]) + fh * 0.36, t2, f, ta)); });
  out === "value" ? row(vals) : (out === "range" || out === "name") && cl ? row(side.map((n, i) => [(cl.pos[i] + cl.pos[i + 1]) / 2, n])) : gr.length && row(gr.map((g) => [(g.a + g.b) / 2, g.t]));
  for (const m of mk) { const x = right ? x0 - rg - 0.3 : x0 + H + rg + 0.3, y = cy(m.f), k2 = right ? -1 : 1; h += `<polygon points="${P(x)},${P(y)} ${P(x + k2 * 1.2)},${P(y - 0.8)} ${P(x + k2 * 1.2)},${P(y + 0.8)}" fill="${O(b.tickColor)}"/>` + glcCbTxt(x + k2 * 1.7, y + fh * 0.36, m.t || Xc(m.v, glcCbDec(b, [m.v]), b), f, right ? "end" : "start"); }
  return glcCbBox(e, h);
}
// Range, colours and classes of the layer, keeping the look that was chosen.
function glcCbPainted(id) { try { return !!glcCbCore(glcLayerPaint(id)?.e); } catch { return !1; } }
function glcCbFollow(b) {
  const keep = { inLab: b.inLab, outLab: b.outLab, tickMode: b.tickMode }, bn = b.bins, own = b._own, auto = !b.title || b.title === "Value" || b.title === b._autoTitle;
  const L = $r().find((a) => a.id === b.source);
  let m = Ta(b);
  if (L && !Vr(L)) try {
    const fl = glcGetField(glcLayerPaint(b.source)?.e), v = fl ? Ue(b.source).map((x) => x?.properties?.[fl]).filter((x) => x !== "" && x != null).map(Number).filter(Number.isFinite) : [];
    v.length > 1 && (b.vmin = v.reduce((a, x) => Math.min(a, x)), b.vmax = v.reduce((a, x) => Math.max(a, x)));
    glcCbNew(b), own && bn >= 2 && !(b.bins >= 2) && (b.bins = bn), fl && auto && (b.title = b._autoTitle = fl);
    glcCbPainted(b.source) && (m = `Colors and range read from “${L.name}”.`);
  } catch (z) { console.warn("[Layout Composer] color bar", z); }
  return own ? Object.assign(b, keep) : b._own = 1, b.tickMode === "nice" && !own && (b.tickMode = "auto"), m;
}
// 12K, 3.4M: long numbers on a small bar.
function glcCbShort(v) { const a = Math.abs(v), [d, u2] = a >= 1e9 ? [1e9, "B"] : a >= 1e6 ? [1e6, "M"] : a >= 1e3 ? [1e3, "K"] : [1, ""], q2 = v / d; return `${T(q2, Math.abs(q2) >= 100 ? 0 : Math.abs(q2) >= 10 ? 1 : 2)}${u2}`; }
// A bar drawn smaller than its text needs is drawn at a readable size and scaled as a whole.
function glcCbAuto(e, draw) {
  /^(range|name|group)$/.test(e.props.outLab) && !glcCbClasses(e.props) && (e = { ...e, props: { ...e.props, outLab: "value" } });
  const b = e.props, look = b.look || "bar", fh = (b.tickFont?.size || 7) * ct, th = String(b.title || "").trim() ? (b.titleFont?.size || 8) * ct * 1.4 : 0, pad = (b.padding || 0) * 2, tall = b.orientation === "vertical" && look !== "arc";
  const cl = glcCbClasses(b), v = cl ? glcCbValues(b, cl) : gs(b).map((x) => [0, Xc(x, glcCbDec(b, [x]), b)]), names = cl && (b.outLab === "range" || b.outLab === "name") && look !== "bar" ? glcCbNames(b, cl, b.outLab) : null, mw = Math.max(...(names || v.map((x) => x[1])).map((x) => Mt(x, b.tickFont)));
  let w, h;
  if (look === "arc") { const r = Math.max(9, (b.thickness || 5) * 1.6), full = (b.arcSweep || 180) > 200; w = 2 * r + 2 * mw + 6 + pad, h = (full ? 1.75 * r : r) + fh * 2 + 3 + pad; }
  else if (tall) w = Math.min(b.thickness, 5) + mw + 3.5 + pad, h = th + fh * 4 + 3 + pad;
  else w = Math.max(22, mw * 2.2 + 4) + pad, h = Math.max(look === "bar" ? th : 0, look !== "bar" && (th || b.lowText || b.highText) ? Math.max(th, b.lowText || b.highText ? fh * 1.6 : 0) : 0) + Math.min(b.thickness || 3.5, 3) + (b.outLab === "none" && look !== "bar" ? 1 : (b.tickLen || 0) + 0.9 + fh * 1.1) + (b.ring ? 1.8 : 0) + pad;
  const k2 = X(Math.min(1, e.w / w, e.h / h), 0.15, 1);
  return k2 > 0.995 ? draw(e) : `<g transform="scale(${T(k2, 4)})">${draw({ ...e, w: e.w / k2, h: e.h / k2 })}</g>`;
}
const glcCbEnds = (b, cl) => { const v = cl ? [cl.ed[0], cl.ed[cl.n]] : gs(b), d = glcCbDec(b, v.map((x) => T(x, 6))); return v.map((x, i) => [i, (b.openLow && !i ? "<" : b.openHigh && i ? ">" : "") + Xc(x, d, b)]); };
// Title in the middle of a round bar: up to three lines, as large as fits.
function glcCbMid(b, cx, y, f, w, h) {
  const W2 = String(b.title).trim().split(/\s+/); let best = null;
  for (let n = 1; n <= Math.min(3, W2.length); n++) {
    const room = (z) => { const L = [""]; for (const q2 of W2) { const c = L[L.length - 1] ? `${L[L.length - 1]} ${q2}` : q2; Mt(c, { ...f, size: z }) <= w || !L[L.length - 1] ? L[L.length - 1] = c : L.push(q2); } return L; };
    for (let z = f.size; z >= f.size * 0.3; z *= 0.94) { const L = room(z); if (L.length <= n && L.every((x) => Mt(x, { ...f, size: z }) <= w) && L.length * z * ct * 1.2 <= h) { (!best || z > best.z * 1.05) && (best = { z, L }); break; } }
  }
  best ||= { z: f.size * 0.3, L: [W2.join(" ")] };
  const lh = best.z * ct * 1.2;
  return best.L.map((x, i) => Ae(x, cx, y - (best.L.length - 1 - i) * lh, { ...f, size: T(best.z, 2) }, "middle").svg).join("");
}
const GLC_CBGR = "#1f1f1f, #5c5c5c, #969696, #cacaca, #f2f2f2";
