
// ---------------------------------------------------------------- class breaks
function glcBreaks(v, n, method) {
  const N = v.length, a = v[0], z = v[N - 1];
  if (method === "equal") return Array.from({ length: n }, (_, i) => a + (z - a) * i / n);
  if (method === "std") { const m = v.reduce((x, y) => x + y, 0) / N, sd = Math.sqrt(v.reduce((x, y) => x + (y - m) ** 2, 0) / N) || 1, B = [a]; for (let i = 1; i < n; i++) B.push(m + (i - n / 2) * sd); return B.filter((x, i) => i === 0 || x > a && x <= z); }
  if (method === "jenks") {
    const st = N > 900 ? N / 900 : 1, x = [];
    for (let i = 0; i < N; i += st) x.push(v[Math.floor(i)]);
    x[x.length - 1] !== z && x.push(z);
    const M = x.length, K2 = Math.min(n, M), s1 = [0], s2 = [0];
    for (const q2 of x) s1.push(s1[s1.length - 1] + q2 - a), s2.push(s2[s2.length - 1] + (q2 - a) ** 2);
    const cost = (i, j) => { const c = j - i + 1, m = s1[j + 1] - s1[i]; return s2[j + 1] - s2[i] - m * m / c; };
    let pv = x.map((_, j) => cost(0, j));
    const bk = [];
    for (let k2 = 1; k2 < K2; k2++) { const cu = new Array(M).fill(1 / 0), b = new Int32Array(M); for (let j = k2; j < M; j++) for (let i = k2; i <= j; i++) { const c = pv[i - 1] + cost(i, j); c < cu[j] && (cu[j] = c, b[j] = i); } bk.push(b), pv = cu; }
    const B = []; let j = M - 1;
    for (let k2 = bk.length - 1; k2 >= 0; k2--) { const i = bk[k2][j]; B.unshift(x[i]), j = i - 1; }
    return [a, ...B];
  }
  return Array.from({ length: n }, (_, i) => v[Math.floor(i * N / n)]);
}

// ---------------------------------------------------------------- thematic symbols drawn on a map frame
const GLC_BIV = { teal: ["Pink and teal", "e8e8e8 ace4e4 5ac8c8 dfb0d6 a5add3 5698b9 be64ac 8c62aa 3b4994"], blue: ["Blue and red", "e8e8e8 e4acac c85a5a b0d5df ad9ea5 985356 64acbe 627f8c 574249"], green: ["Blue and green", "e8e8e8 b8d6be 73ae80 b5c0da 90b2b3 5a9178 6c83b5 567994 2a5a5b"], gold: ["Purple and gold", "e8e8e8 e4d9ac c8b35a cbb8d7 c8ada0 af8e53 9972af 976b82 804d36"] };
const GLC_THEM = { type: "none", layer: "", field: "", by: "", field2: "", by2: "", max: 9, scale: "area", shape: "circle", color: "#b3422c", outline: "#ffffff", ow: 0.12, op: 0.75, dotVal: 0, dotSize: 0.45, pal: "teal", weight: "", nodata: !0, pos: "bl", title: "", title2: "", font: null };
function glcThem(t) { const v = t.props.them || (t.props.them = { ...GLC_THEM }); v.font || (v.font = Gt({ size: 6, color: "#222222" })); return v; }
function glcNiceUp(x) { if (!(x > 0)) return 1; const e = 10 ** Math.floor(Math.log10(x)), m = x / e; return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 5 ? 5 : 10) * e; }
function glcNiceDn(x) { if (!(x > 0)) return 1; const e = 10 ** Math.floor(Math.log10(x)), m = x / e; return (m >= 5 ? 5 : m >= 2 ? 2 : 1) * e; }
const glcNumTxt = (x) => { const a = Math.abs(x); return a >= 1e9 ? `${T(x / 1e9, 1)} billion` : a >= 1e6 ? `${T(x / 1e6, 1)} million` : a >= 100 ? Math.round(x).toLocaleString("en-US") : String(T(x, 2)); };
const glcRatio = (f, a, by) => { const v = glcNumOf(f.properties?.[a]); if (!by) return v; const d = glcNumOf(f.properties?.[by]); return d > 0 ? v / d : NaN; };
const glcSymR = (v, x) => (v.max / 2) * (v.scale === "flannery" ? x ** 0.5716 : Math.sqrt(x));
// Polygon outline as path data, in any projection.
function glcAnyPath(t, c, g) {
  if (glcIsProj(t)) return glcParts(g).flatMap((pl) => pl.flatMap((r) => glcRingCut(r, c.lon0))).map((r) => glcProjPath(r, c, !0)).join("");
  const l0 = t.props.view.center[0], gl = glcIsGlobe(t);
  let o = "";
  for (const pl of glcParts(g)) {
    const sh = gl ? 0 : 360 * Math.round((pl[0][0][0] - l0) / 360);
    for (const r of pl) {
      let s2 = "", lx = 1e9, ly = 1e9, n = 0, x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9, any = !gl;
      for (const z of r) { gl && !any && c.visible(z[0], z[1]) && (any = !0); const q2 = c.project(z[0] - sh, gl ? z[1] : X(z[1], -85.05, 85.05)); x0 = Math.min(x0, q2[0]), x1 = Math.max(x1, q2[0]), y0 = Math.min(y0, q2[1]), y1 = Math.max(y1, q2[1]); if (n && Math.abs(q2[0] - lx) < 0.06 && Math.abs(q2[1] - ly) < 0.06) continue; lx = q2[0], ly = q2[1], s2 += `${n++ ? "L" : "M"}${T(lx, 2)},${T(ly, 2)}`; }
      any && n > 2 && x1 > -1 && y1 > -1 && x0 < t.w + 1 && y0 < t.h + 1 && (o += `${s2}Z`);
    }
  }
  return o;
}
const glcAnyPt = (t, c, q2) => { const x = glcIsProj(t) || glcIsGlobe(t) ? q2[0] : q2[0] - 360 * Math.round((q2[0] - t.props.view.center[0]) / 360); return c.visible && !c.visible(x, q2[1]) ? null : c.project(x, q2[1]); };
function glcDots(f, n, seed) {
  const P = glcParts(f.geometry);
  if (!P.length || n < 1) return [];
  const d = Math.PI / 180, B = P.map((pl) => { let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9, a = 0; const r = pl[0]; for (let i = 0; i < r.length; i++) { x0 = Math.min(x0, r[i][0]), x1 = Math.max(x1, r[i][0]), y0 = Math.min(y0, r[i][1]), y1 = Math.max(y1, r[i][1]); if (i) a += (r[i][0] - r[i - 1][0]) * (Math.sin(r[i][1] * d) + Math.sin(r[i - 1][1] * d)); } return { pl, x0, x1, y0, y1, a: Math.abs(a) }; }), A = B.reduce((x, b) => x + b.a, 0) || 1;
  let h = seed * 2654435761 >>> 0;
  const rnd = () => { h = h + 1831565813 >>> 0; let x = Math.imul(h ^ h >>> 15, 1 | h); x = x + Math.imul(x ^ x >>> 7, 61 | x) ^ x; return ((x ^ x >>> 14) >>> 0) / 4294967296; }, ins = (r, x, y) => { let o = !1; for (let i = 0, j = r.length - 1; i < r.length; j = i++) r[i][1] > y !== r[j][1] > y && x < (r[j][0] - r[i][0]) * (y - r[i][1]) / (r[j][1] - r[i][1]) + r[i][0] && (o = !o); return o; }, out = [];
  let cr = 0;
  for (const b of B) {
    cr += n * b.a / A; let k2 = Math.round(cr); cr -= k2;
    const s0 = Math.sin(b.y0 * d), s1 = Math.sin(b.y1 * d);
    for (let g = 0; k2 > 0 && g < k2 * 60 + 200; g++) { const x = b.x0 + (b.x1 - b.x0) * rnd(), y = Math.asin(s0 + (s1 - s0) * rnd()) / d; ins(b.pl[0], x, y) && !b.pl.slice(1).some((r) => ins(r, x, y)) && (out.push([x, y]), k2--); }
  }
  return out;
}
const glcThemC = new Map();
function glcThemDraw(t) {
  const v = t.props.them;
  if (!v || v.type === "none" || !v.layer || !v.field) return "";
  const F = Ue(v.layer), key = JSON.stringify([v, t.w, t.h, { ...t.props.view, fit: 0, world: 0 }, t.props.projection, t.props.lon0, F.length, glcRefId(F[0])]), hit = glcThemC.get(t.id);
  if (hit?.key === key) return hit.h;
  const c = cn(t), nf = glcThem(t).font, nh2 = nf.size * ct, id2 = `th-${String(t.id).replace(/[^\w]/g, "")}`, A = F.map((f, i) => ({ f, i, v: glcRatio(f, v.field, v.by) }));
  let h = "", lg = null;
  const tx = (x, y, s2, a = "start", b = !1) => `<text x="${T(x, 3)}" y="${T(y, 3)}" text-anchor="${a}" ${bt({ ...nf, bold: b || nf.bold })}>${O(s2)}</text>`, ttl = v.title || (v.by ? `${v.field} / ${v.by}` : v.field);
  const nd = () => { const d = A.filter((x) => !Number.isFinite(x.v)).map((x) => glcAnyPath(t, c, x.f.geometry)).join(""); return v.nodata && d ? (h += `<path d="${d}" fill="url(#${id2}-nd)" fill-rule="evenodd"/>`, !0) : !1; };
  const defs = `<defs><pattern id="${id2}-nd" width="1.1" height="1.1" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="1.1" height="1.1" fill="#f2f2f2"/><rect width="0.22" height="1.1" fill="#8c8c8c"/></pattern></defs>`;
  if (v.type === "prop") {
    const L = A.filter((x) => x.v > 0).sort((a, b) => b.v - a.v), mx = L[0]?.v || 1, sy = (x, y, r, a) => v.shape === "square" ? `<rect x="${T(x - r * 0.886, 3)}" y="${T(y - r * 0.886, 3)}" width="${T(r * 1.772, 3)}" height="${T(r * 1.772, 3)}" ${a}/>` : `<circle cx="${T(x, 3)}" cy="${T(y, 3)}" r="${T(r, 3)}" ${a}/>`, at = `fill="${O(v.color)}" fill-opacity="${v.op}" stroke="${O(v.outline || "none")}" stroke-width="${v.ow}"`;
    for (const x of L) { const q2 = glcAnyPt(t, c, glcAnchor(x.f).p), r = glcSymR(v, x.v / mx); q2 && r > 0.05 && q2[0] > -r && q2[1] > -r && q2[0] < t.w + r && q2[1] < t.h + r && (h += sy(q2[0], q2[1], r, at)); }
    const V = [glcNiceDn(mx)]; V.push(glcNiceDn(V[0] / 4), glcNiceDn(V[0] / 20));
    const R = glcSymR(v, V[0] / mx), W = Math.max(Mt(ttl, { ...nf, bold: !0 }), R * 2 + 2.4 + Math.max(...V.map((x) => Mt(glcNumTxt(x), nf)))), H2 = Math.max(R * 2, nh2 * 3.4);
    lg = { W, H: nh2 * 1.7 + H2, d: (x, y) => { let o = tx(x, y + nh2 * 0.85, ttl, "start", !0); const b = y + nh2 * 1.7 + H2; let ly = 1e9; V.forEach((q2, i) => { const r = glcSymR(v, q2 / mx), top = b - 2 * r; ly = i ? Math.max(ly + nh2 * 1.1, top) : b - H2; o += sy(x + R, b - r, r, `fill="none" stroke="${O(nf.color)}" stroke-width="0.18"`), o += `<line x1="${T(x + R, 3)}" y1="${T(top, 3)}" x2="${T(x + 2 * R + 1.8, 3)}" y2="${T(ly + nh2 * 0.4, 3)}" stroke="${O(nf.color)}" stroke-width="0.12"/>` + tx(x + 2 * R + 2.4, ly + nh2 * 0.75, glcNumTxt(q2)); }); return o; } };
  } else if (v.type === "dots") {
    const tot = A.reduce((a, x) => a + (x.v > 0 ? x.v : 0), 0), dv = v.dotVal > 0 ? Math.max(v.dotVal, tot / 3e4) : glcNiceUp(tot / 3e3), r = v.dotSize / 2; let d = "";
    for (const x of A) if (x.v > 0) for (const q2 of glcDots(x.f, Math.round(x.v / dv), x.i + 7)) { const z = glcAnyPt(t, c, q2); z && z[0] > 0 && z[1] > 0 && z[0] < t.w && z[1] < t.h && (d += `M${T(z[0] - r, 2)},${T(z[1], 2)}a${T(r, 3)},${T(r, 3)} 0 1 0 ${T(2 * r, 3)},0a${T(r, 3)},${T(r, 3)} 0 1 0 ${T(-2 * r, 3)},0`); }
    h += `<path d="${d}" fill="${O(v.color)}" fill-opacity="${v.op}"/>`;
    const l2 = `1 dot = ${glcNumTxt(dv)}`;
    lg = { W: Math.max(Mt(ttl, { ...nf, bold: !0 }), Mt(l2, nf) + 2.4), H: nh2 * 2.9, d: (x, y) => tx(x, y + nh2 * 0.85, ttl, "start", !0) + `<circle cx="${T(x + 0.8, 3)}" cy="${T(y + nh2 * 2.05, 3)}" r="${T(Math.max(r, 0.35), 3)}" fill="${O(v.color)}"/>` + tx(x + 2.4, y + nh2 * 2.35, l2) };
  } else if (v.type === "bi" && v.field2) {
    A.forEach((x) => { x.v2 = glcRatio(x.f, v.field2, v.by2), Number.isFinite(x.v2) || (x.v = NaN); });
    const G2 = A.filter((x) => Number.isFinite(x.v)), q3 = (k2) => { const s2 = G2.map((x) => x[k2]).sort((a, b) => a - b); return [s2[Math.floor(s2.length / 3)], s2[Math.floor(s2.length * 2 / 3)]]; }, a = q3("v"), b = q3("v2"), P2 = (GLC_BIV[v.pal] || GLC_BIV.teal)[1].split(" ").map((x) => `#${x}`), cl = (x, z) => x < z[0] ? 0 : x < z[1] ? 1 : 2, by = {};
    for (const x of G2) { const k2 = cl(x.v, a) * 3 + cl(x.v2, b); by[k2] = (by[k2] || "") + glcAnyPath(t, c, x.f.geometry); }
    for (const k2 in by) h += `<path d="${by[k2]}" fill="${P2[k2]}" fill-opacity="${Math.max(v.op, 0.05)}" fill-rule="evenodd" stroke="${O(v.outline || P2[k2])}" stroke-width="${v.ow}" stroke-linejoin="round"/>`;
    const hn2 = nd(), t2 = v.title2 || (v.by2 ? `${v.field2} / ${v.by2}` : v.field2), S = nh2 * 1.7, ww = Math.max(S * 3 + nh2 * 1.6, Mt(`${ttl} \u2192`, nf), Mt(`${t2} \u2192`, nf) + nh2 * 1.6);
    lg = { W: ww, H: S * 3 + nh2 * 1.5 + (hn2 ? nh2 * 1.7 : 0), d: (x, y) => { let o = ""; const gx = x + nh2 * 1.6; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) o += `<rect x="${T(gx + j * S, 3)}" y="${T(y + (2 - i) * S, 3)}" width="${T(S, 3)}" height="${T(S, 3)}" fill="${P2[i * 3 + j]}"/>`; o += `<g transform="rotate(-90 ${T(x + nh2, 3)} ${T(y + S * 3, 3)})">${tx(x + nh2, y + S * 3, `${ttl} \u2192`)}</g>` + tx(gx, y + S * 3 + nh2 * 1.1, `${t2} \u2192`); return hn2 && (o += `<rect x="${T(gx, 3)}" y="${T(y + S * 3 + nh2 * 1.9, 3)}" width="${T(nh2 * 1.5, 3)}" height="${T(nh2, 3)}" fill="url(#${id2}-nd)"/>` + tx(gx + nh2 * 2, y + S * 3 + nh2 * 2.75, "No data")), o; } };
  } else if (v.type === "alpha") {
    const s2 = A.map((x) => x.v).filter(Number.isFinite).sort((a, b) => a - b), rk = (x) => { let a = 0, b = s2.length; while (a < b) { const m = a + b >> 1; s2[m] < x ? a = m + 1 : b = m; } return a / Math.max(1, s2.length - 1); }, by = {}, bg = glcCurved(t) ? glcGlobeP(t).ocean && "#ffffff" || "#ffffff" : t.props.background || "#ffffff";
    for (const x of A) if (Number.isFinite(x.v)) { const o = Math.min(4, Math.floor((1 - rk(x.v)) * 5)); o && (by[o] = (by[o] || "") + glcAnyPath(t, c, x.f.geometry)); }
    for (const o in by) h += `<path d="${by[o]}" fill="${O(bg)}" fill-opacity="${T(o * 0.2 * v.op / 0.75, 3)}" fill-rule="evenodd"/>`;
    const l2 = `Faded: low ${ttl}`, Wl = Math.max(20, Mt(l2, nf));
    lg = { W: Wl, H: nh2 * 2.6, d: (x, y) => Array.from({ length: 5 }, (_, i) => `<rect x="${T(x + i * Wl / 5, 3)}" y="${T(y, 3)}" width="${T(Wl / 5, 3)}" height="${T(nh2, 3)}" fill="#475569" fill-opacity="${T(0.2 + i * 0.2, 2)}"/>`).join("") + tx(x, y + nh2 * 2.1, l2) };
  }
  v.type !== "bi" && v.type !== "alpha" && nd();
  if (lg && v.pos !== "none") {
    const m = 2, pd = 1.8, W = lg.W + 2 * pd, H = lg.H + 2 * pd, x = v.pos[1] === "l" ? m : t.w - W - m, y = v.pos[0] === "t" ? m : t.h - H - m;
    h += `<g><rect x="${T(x, 3)}" y="${T(y, 3)}" width="${T(W, 3)}" height="${T(H, 3)}" fill="#ffffff" fill-opacity="0.88"/>${lg.d(x + pd, y + pd)}</g>`;
  }
  h = h ? defs + h : "";
  glcThemC.set(t.id, { key, h }), glcThemC.size > 16 && glcThemC.delete(glcThemC.keys().next().value);
  return h;
}
function glcThemPanel(t) {
  const v = glcThem(t), i = (z) => `props.them.${z}`, re2 = () => { K(), gt(); }, nums = () => [["", "None"], ...Ge(v.layer).filter((x) => x.numeric).map((x) => [x.name, x.name])], sel = (l, key) => k(l, vt(t, i(key), key === "field" || key === "field2" ? nums().slice(1) : nums(), { after: K }));
  const L = [k("Method", vt(t, i("type"), [["none", "None"], ["prop", "Proportional symbols (totals)"], ["dots", "Dot density (totals)"], ["bi", "Two variables (3 \xD7 3 colours)"], ["alpha", "Fade by weight (value by alpha)"]], { onSet: (x) => {
    D(() => { v.type = x; v.op = x === "bi" ? 1 : 0.75; x === "prop" && v.max === 9 && (v.max = T(X(Math.min(t.w, t.h) * 0.11, 4, 30), 1)); if (x !== "none") { v.layer && Ge(v.layer).length || (v.layer = glcBestLayer()); const n = nums().slice(1).map((q2) => q2[0]), g = glcGuess(v.layer).value; v.field && n.includes(v.field) || (v.field = g && n.includes(g) ? g : n[0] || ""), v.field2 && n.includes(v.field2) || (v.field2 = n.find((q2) => q2 !== v.field) || ""); } }), re2();
  } }))];
  if (v.type === "none") return nt("Thematic symbols", [...L, u("p", { class: `${s}-muted` }, "Totals belong in symbols or dots; shaded areas need a rate or a density.")], !1);
  L.push(k("Layer", vt(t, i("layer"), vi(), { after: () => { const n = nums().slice(1).map((x) => x[0]); v.field = n[0] || "", v.field2 = n[1] || "", v.by = v.by2 = "", re2(); } })), sel(v.type === "bi" ? "First value" : v.type === "alpha" ? "Weight" : "Value", "field"));
  v.type !== "dots" && v.type !== "alpha" && L.push(sel("Divide by", "by"));
  if (v.type === "bi") L.push(sel("Second value", "field2"), sel("Divide by", "by2"), k("Colours", vt(t, i("pal"), Object.entries(GLC_BIV).map(([a, b]) => [a, b[0]]))));
  if (v.type === "prop") L.push(k("Scaling", vt(t, i("scale"), [["area", "By area"], ["flannery", "Perceived size (Flannery)"]])), k("Shape", At(t, i("shape"), [["circle", "Circle"], ["square", "Square"]])), k("Largest", G(t, i("max"), { min: 1, max: 80, step: 0.5, unit: "mm" })));
  if (v.type === "dots") L.push(k("Dot value", G(t, i("dotVal"), { min: 0, step: 1 })), u("p", { class: `${s}-muted` }, "0 picks a round value. Dots are spread at random inside each area."), k("Dot size", G(t, i("dotSize"), { min: 0.1, max: 4, step: 0.05, unit: "mm" })));
  v.type === "bi" || v.type === "alpha" || L.push(k("Color", rt(t, i("color"))));
  v.type === "prop" || v.type === "bi" ? L.push(u("div", { class: `${s}-grid2` }, k("Outline", rt(t, i("outline"), { allowNone: !0 })), k("Width", G(t, i("ow"), { min: 0, step: 0.05, unit: "mm" })))) : 0;
  L.push(k("Opacity", se(t, i("op"), 0.1, 1, 0.05)), v.type === "alpha" ? null : Z(t, i("nodata"), "Hatch areas without data"), k("Key", vt(t, i("pos"), [["bl", "Bottom left"], ["br", "Bottom right"], ["tl", "Top left"], ["tr", "Top right"], ["none", "Hidden"]])), k("Key title", $t(t, i("title"), { placeholder: v.field })), v.type === "bi" ? k("Second title", $t(t, i("title2"), { placeholder: v.field2 })) : null, k("Text size", G(t, i("font.size"), { min: 3, max: 40, step: 0.5, unit: "pt" })));
  return nt("Thematic symbols", L, !0);
}

// ---------------------------------------------------------------- map check
const GLC_CVD = { protan: [[0.152286, 1.052583, -0.204868], [0.114503, 0.786281, 0.099216], [-0.003882, -0.048116, 1.051998]], deutan: [[0.367322, 0.860646, -0.227968], [0.280085, 0.672501, 0.047413], [-0.01182, 0.04294, 0.968881]], tritan: [[1.255528, -0.076749, -0.178779], [-0.078411, 0.930809, 0.147602], [0.004733, 0.691367, 0.3039]], gray: [[0.2126, 0.7152, 0.0722], [0.2126, 0.7152, 0.0722], [0.2126, 0.7152, 0.0722]] };
const glcLin = (c) => c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
const glcLinRgb = (c) => glcCol(c).slice(0, 3).map((x) => glcLin(x / 255));
const glcLum = (c) => { const v = glcLinRgb(c); return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]; };
function glcLab(v) { const l = Math.cbrt(Math.max(0, 0.4122 * v[0] + 0.5363 * v[1] + 0.0815 * v[2])), m = Math.cbrt(Math.max(0, 0.2119 * v[0] + 0.6807 * v[1] + 0.1074 * v[2])), q2 = Math.cbrt(Math.max(0, 0.0883 * v[0] + 0.2817 * v[1] + 0.63 * v[2])); return [0.2105 * l + 0.7936 * m - 0.0041 * q2, 1.978 * l - 2.4286 * m + 0.4506 * q2, 0.0259 * l + 0.7828 * m - 0.8087 * q2]; }
const glcCvdApply = (v, m) => m ? m.map((r) => X(r[0] * v[0] + r[1] * v[1] + r[2] * v[2], 0, 1)) : v;
const glcColDist = (a, b, m) => { const x = glcLab(glcCvdApply(glcLinRgb(a), m)), y = glcLab(glcCvdApply(glcLinRgb(b), m)); return Math.hypot(x[0] - y[0], x[1] - y[1], x[2] - y[2]) * 100; };
function glcCvdSet(mode) {
  p._glcCvd = mode;
  let d = p.ui.root.querySelector(`.${s}-cvd`);
  d || (d = u("div", { class: `${s}-cvd`, style: { position: "absolute", width: "0", height: "0", overflow: "hidden" } }), p.ui.root.appendChild(d));
  const m = GLC_CVD[mode];
  d.innerHTML = m ? `<svg width="0" height="0"><filter id="${s}-cvdf" color-interpolation-filters="linearRGB"><feColorMatrix type="matrix" values="${m.map((r) => `${r.join(" ")} 0 0`).join(" ")} 0 0 0 1 0"/></filter></svg>` : "";
  p.ui.paper.style.filter = m ? `url(#${s}-cvdf)` : "";
}
function glcPaintCols(e) { const o = []; if (!Array.isArray(e)) return o; const op = e[0]; if (op === "step") for (let i = 2; i < e.length; i += 2) typeof e[i] === "string" && o.push(e[i]); else if (op === "match") { for (let i = 3; i < e.length - 1; i += 2) typeof e[i] === "string" && o.push(e[i]); } else if (/^interpolate/.test(op)) for (let i = 4; i < e.length; i += 2) typeof e[i] === "string" && o.push(e[i]); else if (op === "case") for (const x of e.slice(1)) o.push(...glcPaintCols(x)); return o; }
function glcCheck() {
  const I = p.doc.items.filter((x) => !x.hidden), M = I.filter((x) => x.type === "map"), T2 = I.filter((x) => x.type === "text"), txt = T2.map((x) => String(x.props.text || "")).join("\n"), out = [], add = (lvl, a, b, fix, lab) => out.push({ lvl, a, b, fix, lab }), pg = p.doc.page, insert = (tool) => () => {
    const m = pg.margin?.left ?? pg.margins?.left ?? 10, W = pg.width, H = pg.height, B = { map: [m, m, W - 2 * m, H - 2 * m], text: [m, m, W - 2 * m, 12], legend: [W - m - 55, H - m - 40, 55, 40] }[tool];
    An(tool, { x: B[0], y: B[1], w: B[2], h: B[3] });
    const t = p.doc.items[p.doc.items.length - 1];
    tool === "text" && (t.name = "Title", t.props.text = "Lorem ipsum", Object.assign(t.props.font, { size: 20, bold: !0 })), oe(), xt([t.id]);
  };
  if (!M.length) return add(2, "There is no map on the page", "Add a map frame first.", insert("map"), "Add map"), out;
  const main = [...M].sort((a, b) => b.w * b.h - a.w * a.h)[0], small = (m) => { const b = cn(m).bounds(); return glcIsGlobe(m) || m.props.view.world || b.east - b.west > 90 || Math.abs(b.north - b.south) > 60; }, lays = (m) => { const h = new Set(m.props.hiddenLayers || []); return m.props.noLayers ? [] : glcDataLayers().filter(([l, i]) => !h.has(i)); };
  T2.some((x) => (x.props.font?.size || 0) >= 13 || /title/i.test(x.name || "")) || add(1, "No title", "Readers look for the subject, place and time first.", insert("text"), "Add title");
  const data = lays(main).map(([l, i]) => ({ l, i, e: l.paint?.["fill-color"] ?? l.paint?.["circle-color"] ?? l.paint?.["line-color"] })).filter((x) => Array.isArray(x.e) && glcPaintCols(x.e).length > 1), leg = I.some((x) => x.type === "legend" || x.type === "colorbar") || M.some((m) => m.props.them && m.props.them.type !== "none" && m.props.them.pos !== "none");
  data.length && !leg && add(2, "Coloured classes without a legend", "The colours have no meaning until a key explains them.", insert("legend"), "Add legend");
  for (const m of M) {
    if (m.props.source === "snapshot") continue;
    const D2 = m === main ? data : lays(m).map(([l, i]) => ({ l, i, e: l.paint?.["fill-color"] })).filter((x) => glcPaintCols(x.e).length > 1), sm = small(m), pj = m.props.projection || "mercator";
    D2.some((x) => x.l.type === "fill") && sm && !GLC_EQAREA.has(pj) && !glcIsGlobe(m) && add(2, `${m.name}: shaded areas in ${glcProjName(m)}`, "This projection enlarges some regions, so they look more important than they are. Use an equal-area projection.", () => { glcSetProj(m, "equalearth"); }, "Use Equal Earth");
    const sb = I.find((x) => x.type === "scalebar" && nr(x) === m), na2 = I.find((x) => x.type === "north" && nr(x) === m);
    sm && sb && sb.props.style !== "numeric" && add(1, "Scale bar on a world map", "Scale changes with latitude at this size, so one bar is wrong almost everywhere.", () => { D(() => { sb.hidden = !0; }), oe(); }, "Hide it");
    sm && na2 && (glcCurved(m) || m.props.view.world) && add(1, "North arrow on a world map", "North points in different directions across the map. A graticule shows it better.", () => { D(() => { na2.hidden = !0, m.props.grid.show = !0; }), oe(); }, "Use graticule");
    m === main && !sm && !sb && !/1\s?:\s?\d/.test(txt) && add(1, "No scale", "Add a scale bar so distances can be read, also after resizing.", insert("scalebar"), "Add scale bar");
    m.props.view.bearing && !na2 && add(1, `${m.name} is rotated without a north arrow`, "North is not up, so it has to be shown.", insert("north"), "Add arrow");
    m.props.basemap === "none" && !lays(m).length && add(1, `${m.name} is empty`, "All layers are off and there is no basemap.");
  }
  const seen = new Set();
  for (const x of data) {
    if (seen.has(x.i)) continue; seen.add(x.i);
    const C = glcPaintCols(x.e), nm = de().find((l) => l.id === x.i)?.name || x.i, js2 = JSON.stringify(x.e), num = ["step", "interpolate"].includes(x.e[0]), f = /\["get","([^"]+)"\]/.exec(js2)?.[1] || "";
    num && x.l.type === "fill" && !js2.includes('["/"') && /pop|total|count|jumlah|jml|sum|gdp|number|luas|area|volume|penduduk/i.test(f) && add(2, `${nm}: totals shown as shading`, `"${f}" looks like a total. Large areas then win by size alone. Divide it (Layer styling, Graduated, Divide by), or use proportional symbols.`, () => { xt([main.id]), glcThem(main), D(() => { Object.assign(main.props.them, { type: "prop", layer: x.i, field: f, by: "" }); }), oe(), gt(); }, "Use symbols");
    C.length > 7 && num && add(1, `${nm}: ${C.length} classes`, "More than seven shades are hard to tell apart. Five is a good start.");
    const hu = num ? C.map((c) => { const v = glcLab(glcLinRgb(c)); return Math.hypot(v[1], v[2]) > 0.05 ? Math.atan2(v[2], v[1]) : null; }).filter((c) => c != null) : [];
    if (hu.length > 3) { let sp = 0; for (let i = 1; i < hu.length; i++) { let d = Math.abs(hu[i] - hu[i - 1]); d > Math.PI && (d = 2 * Math.PI - d), sp += d; } const L2 = C.map((c) => glcLum(c)), mono = L2.every((c, i) => !i || c <= L2[i - 1] + 0.02) || L2.every((c, i) => !i || c >= L2[i - 1] - 0.02); sp > 3.4 && !mono && add(1, `${nm}: rainbow colours for ordered values`, "The eye sees no order in a rainbow. Use one hue from light to dark, or a diverging ramp."); }
    if (C.length <= 14) { let w = null; for (let i = 0; i < C.length; i++) for (let j = i + 1; j < C.length; j++) if (glcColDist(C[i], C[j], null) > 6 && glcColDist(C[i], C[j], GLC_CVD.deutan) < 4) w = w || [i + 1, j + 1]; w && add(1, `${nm}: classes ${w[0]} and ${w[1]} look the same to colour-blind readers`, "Pick a palette that also differs in lightness."); }
  }
  /sourc|sumber|credit|data\s*:/i.test(txt) || add(1, "No data source", "Name the data, its date and who made the map.", () => glcAddNote(main), "Add note");
  /projec|proyeksi|epsg|wgs|datum/i.test(txt) || add(0, "Projection is not stated", "Say which projection and datum the map uses.", () => glcAddNote(main), "Add note");
  const tiny = T2.filter((x) => (x.props.font?.size || 10) < 5 && String(x.props.text || "").trim());
  tiny.length && add(1, `${tiny.length} text item${tiny.length > 1 ? "s" : ""} under 5 pt`, "Too small to read in print.", () => { D(() => tiny.forEach((x) => { x.props.font.size = 5; })), oe(); }, "Set to 5 pt");
  const bgc = pg.background || pg.color || "#ffffff", pale = T2.filter((x) => { if (!x.props.font?.color || x.props.background || M.concat(I.filter((y) => y.type === "shape")).some((m) => m.x < x.x + x.w && m.x + m.w > x.x && m.y < x.y + x.h && m.y + m.h > x.y)) return !1; const a = glcLum(x.props.font.color), b = glcLum(bgc); return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05) < 3; });
  pale.length && add(1, `Low contrast: ${pale.slice(0, 2).map((x) => x.name).join(", ")}`, "The text is too close to the page colour.", () => { xt(pale.map((x) => x.id)), Te(); }, "Select");
  const off = I.filter((x) => !x.rot && (x.x < -0.5 || x.y < -0.5 || x.x + x.w > pg.width + 0.5 || x.y + x.h > pg.height + 0.5) && x.type !== "shape" && x.type !== "image");
  off.length && add(1, `${off.length} item${off.length > 1 ? "s" : ""} outside the page`, off.slice(0, 3).map((x) => x.name).join(", "), () => { D(() => off.forEach((x) => { x.x = T(X(x.x, 0, Math.max(0, pg.width - x.w)), 2), x.y = T(X(x.y, 0, Math.max(0, pg.height - x.h)), 2); })), oe(); }, "Move inside");
  const E = I.filter((x) => ["text", "legend", "scalebar", "north", "table", "chart"].includes(x.type) && !x.rot);
  for (let i = 0, n = 0; i < E.length && n < 3; i++) for (let j = i + 1; j < E.length; j++) { const a = E[i], b = E[j], w = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x), h = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y); if (w > 0 && h > 0 && w * h > 0.35 * Math.min(a.w * a.h, b.w * b.h)) { add(0, `${a.name} and ${b.name} overlap`, "Check that both can be read.", () => { xt([a.id, b.id]), Te(); }, "Select"), n++; break; } }
  return out.sort((a, b) => b.lvl - a.lvl);
}
function glcAddNote(m) {
  D(() => {
    const n = $e("text", 0, 0), pg = p.doc.page, g = Math.max(5, pg.margin || 0);
    Object.assign(n, { w: T(Math.min(110, pg.width - 2 * g), 2), h: 9, x: g, y: T(pg.height - g - 9, 2), name: "Source and projection" }), Object.assign(n.props, { text: `Source: Lorem ipsum, ${new Date().getFullYear()}. Projection: ${glcProjName(m)}, WGS 84.`, font: Gt({ size: 7, color: "#444444" }), align: "left" }), p.doc.items.push(n), xt([n.id]);
  }), oe();
}
function glcCheckWin() {
  p.ui.root.querySelector(`.${s}-modal`)?.remove();
  const m = u("div", { class: `${s}-modal` }), close = () => { m.remove(), document.removeEventListener("keydown", kd, !0); }, kd = (e) => { e.key === "Escape" && (e.stopPropagation(), close()); }, body = u("div", { class: `${s}-dlgbody` }), ico = (l) => `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${l === 2 ? '<path d="M12 3 2.5 20h19z"/><path d="M12 10v4M12 17v.2"/>' : l === 1 ? '<circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16v.2"/>' : '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8v.2"/>'}</svg>`;
  const cvd = re([["", "Normal colour vision"], ["deutan", "Red-green: green weak (deuteranopia)"], ["protan", "Red-green: red weak (protanopia)"], ["tritan", "Blue-yellow (tritanopia)"], ["gray", "Grayscale print"]], p._glcCvd || "");
  cvd.addEventListener("change", () => glcCvdSet(cvd.value));
  const draw = () => {
    let L = [];
    try { L = glcCheck(); } catch (z) { console.error("[Layout Composer] map check", z); }
    body.replaceChildren(...L.length ? L.map((x) => { const r = u("div", { class: `${s}-ck`, html: ico(x.lvl) }); r.append(u("div", {}, u("b", {}, x.a), u("span", {}, x.b))), x.fix && r.append(u("button", { type: "button", class: `${s}-btn`, onclick: () => { const sel = /^Add (?!note)|^Select/.test(x.lab); x.fix(), sel ? close() : setTimeout(draw, 60); } }, x.lab)); return r; }) : [u("p", {}, "Nothing to fix. The layout has what a reader needs.")], u("div", { style: { marginTop: "14px" } }, ft("Preview the page as seen with", cvd)));
  };
  m.append(u("div", { class: `${s}-dlg`, role: "dialog", "aria-modal": "true", "aria-label": "Map check" }, u("div", { class: `${s}-dlghead` }, u("div", {}, u("div", { class: `${s}-dlgtitle` }, "Map check"), u("div", { class: `${s}-dlgsub` }, "Common map design rules, checked on this layout")), q("close", "Close (Esc)", close)), body, u("div", { class: `${s}-dlgfoot` }, u("button", { type: "button", class: `${s}-btn ${s}-primary`, onclick: close }, "Done"))));
  m.addEventListener("pointerdown", (e) => e.target === m && close()), document.addEventListener("keydown", kd, !0), draw(), p.ui.root.appendChild(m);
}
