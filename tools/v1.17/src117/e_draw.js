// ---------------------------------------------------------------- drawing: geometry
// A drawing is a list of sub-paths in mm: { closed, pts: [{ x, y, i, o, r }] }; i and o are handle offsets, r a corner radius.
const GLC_R3 = (v) => T(v, 3), glcPl = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);
function glcArcCub(x1, y1, rx, ry, phi, fa, fs, x2, y2) {
  if (!rx || !ry || (x1 === x2 && y1 === y2)) return [[x1, y1, x2, y2, x2, y2]];
  rx = Math.abs(rx), ry = Math.abs(ry);
  const f = phi * Math.PI / 180, c = Math.cos(f), n = Math.sin(f), dx = (x1 - x2) / 2, dy = (y1 - y2) / 2, xp = c * dx + n * dy, yp = -n * dx + c * dy, L = xp * xp / (rx * rx) + yp * yp / (ry * ry);
  L > 1 && (rx *= Math.sqrt(L), ry *= Math.sqrt(L));
  const q2 = (fa === fs ? -1 : 1) * Math.sqrt(Math.max(0, (rx * rx * ry * ry - rx * rx * yp * yp - ry * ry * xp * xp) / (rx * rx * yp * yp + ry * ry * xp * xp))), cxp = q2 * rx * yp / ry, cyp = -q2 * ry * xp / rx, cx = c * cxp - n * cyp + (x1 + x2) / 2, cy = n * cxp + c * cyp + (y1 + y2) / 2;
  const a1 = Math.atan2((yp - cyp) / ry, (xp - cxp) / rx);
  let da = Math.atan2((-yp - cyp) / ry, (-xp - cxp) / rx) - a1;
  fs && da < 0 && (da += 2 * Math.PI), !fs && da > 0 && (da -= 2 * Math.PI);
  const N = Math.max(1, Math.ceil(Math.abs(da) / (Math.PI / 2) - 1e-6)), d = da / N, k2 = 4 / 3 * Math.tan(d / 4), out = [], at = (u2, v) => [cx + rx * u2 * c - ry * v * n, cy + rx * u2 * n + ry * v * c];
  for (let j = 0; j < N; j++) { const a = a1 + j * d, b = a + d; out.push([...at(Math.cos(a) - k2 * Math.sin(a), Math.sin(a) + k2 * Math.cos(a)), ...at(Math.cos(b) + k2 * Math.sin(b), Math.sin(b) - k2 * Math.cos(b)), ...at(Math.cos(b), Math.sin(b))]); }
  return out;
}
function glcParseD(d) {
  const tk = String(d).match(/[a-zA-Z]|-?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?/g) || [], out = [];
  let i = 0, cmd = "", x = 0, y = 0, S = null, pc = null;
  const num = () => parseFloat(tk[i++]), line = (a, b) => { S.pts.push({ x: x = a, y: y = b }); }, cub = (a, b, c, e, f, g) => { const l = S.pts[S.pts.length - 1]; (Math.abs(a - l.x) > 1e-6 || Math.abs(b - l.y) > 1e-6) && (l.o = [a - l.x, b - l.y]); const n = { x: f, y: g }; (Math.abs(c - f) > 1e-6 || Math.abs(e - g) > 1e-6) && (n.i = [c - f, e - g]); S.pts.push(n), x = f, y = g; };
  while (i < tk.length) {
    if (/[a-zA-Z]/.test(tk[i])) cmd = tk[i++];
    const C = cmd.toUpperCase(), r = cmd !== C, ox = r ? x : 0, oy = r ? y : 0;
    if (C !== "Z" && !S && C !== "M") S = { closed: !1, pts: [{ x, y }] }, out.push(S);
    let k2 = null;
    if (C === "M") { x = num() + ox, y = num() + oy, S = { closed: !1, pts: [{ x, y }] }, out.push(S), cmd = r ? "l" : "L"; }
    else if (C === "L") line(num() + ox, num() + oy);
    else if (C === "H") line(num() + ox, y);
    else if (C === "V") line(x, num() + oy);
    else if (C === "C") { const a = [num() + ox, num() + oy, num() + ox, num() + oy, num() + ox, num() + oy]; k2 = [a[2], a[3]], cub(...a); }
    else if (C === "S") { const a = pc && pc[2] === "C" ? [2 * x - pc[0], 2 * y - pc[1]] : [x, y], b = [num() + ox, num() + oy, num() + ox, num() + oy]; k2 = [b[0], b[1]], cub(...a, ...b); }
    else if (C === "Q" || C === "T") { const q2 = C === "Q" ? [num() + ox, num() + oy] : pc && pc[2] === "Q" ? [2 * x - pc[0], 2 * y - pc[1]] : [x, y], e = [num() + ox, num() + oy]; k2 = q2, cub(x + 2 / 3 * (q2[0] - x), y + 2 / 3 * (q2[1] - y), e[0] + 2 / 3 * (q2[0] - e[0]), e[1] + 2 / 3 * (q2[1] - e[1]), e[0], e[1]); }
    else if (C === "A") { const a = [num(), num(), num(), num(), num(), num() + ox, num() + oy]; for (const c of glcArcCub(x, y, ...a)) cub(...c); }
    else if (C === "Z") {
      if (S) { const a = S.pts[0], b = S.pts[S.pts.length - 1]; S.closed = !0, S.pts.length > 1 && Math.hypot(a.x - b.x, a.y - b.y) < 1e-3 && (b.i && (a.i = b.i), S.pts.pop()), x = a.x, y = a.y; }
      S = null;
      if (i < tk.length && !/[a-zA-Z]/.test(tk[i])) i++;
    } else i++;
    pc = k2 ? [...k2, C === "S" ? "C" : C === "T" ? "Q" : C] : null;
  }
  return out.filter((q2) => q2.pts.length > 1);
}
function glcSubD(L) {
  const P = (a, b) => `${GLC_R3(a)},${GLC_R3(b)}`;
  return L.map((q2) => {
    const n = q2.pts.length;
    let d = `M${P(q2.pts[0].x, q2.pts[0].y)}`;
    for (let j = 0; j < (q2.closed ? n : n - 1); j++) { const a = q2.pts[j], b = q2.pts[(j + 1) % n]; a.o || b.i ? d += `C${P(a.x + (a.o?.[0] || 0), a.y + (a.o?.[1] || 0))} ${P(b.x + (b.i?.[0] || 0), b.y + (b.i?.[1] || 0))} ${P(b.x, b.y)}` : j < n - 1 && (d += `L${P(b.x, b.y)}`); }
    return d + (q2.closed ? "Z" : "");
  }).join("");
}
// Rounds the straight corners of a drawing; a radius stored on a point wins over the general one.
function glcRoundSub(L, R) {
  return L.map((q2) => {
    const n = q2.pts.length, out = [];
    q2.pts.forEach((a, j) => {
      const r = a.r ?? R, p0 = q2.pts[(j - 1 + n) % n], p1 = q2.pts[(j + 1) % n];
      if (!(r > 0) || a.i || a.o || p0.o || p1.i || (!q2.closed && (!j || j === n - 1)) || n < 3) return void out.push(a);
      const v0 = [p0.x - a.x, p0.y - a.y], v1 = [p1.x - a.x, p1.y - a.y], l0 = Math.hypot(...v0), l1 = Math.hypot(...v1), cs = X((v0[0] * v1[0] + v0[1] * v1[1]) / (l0 * l1 || 1), -1, 1), th = Math.acos(cs);
      if (!l0 || !l1 || th < 0.02 || th > Math.PI - 0.02) return void out.push(a);
      const d = Math.min(r / Math.tan(th / 2), l0 / 2, l1 / 2), rr2 = d * Math.tan(th / 2), k2 = 4 / 3 * Math.tan((Math.PI - th) / 4) * rr2, A = [v0[0] / l0, v0[1] / l0], B = [v1[0] / l1, v1[1] / l1];
      out.push({ x: a.x + A[0] * d, y: a.y + A[1] * d, o: [-A[0] * k2, -A[1] * k2] }, { x: a.x + B[0] * d, y: a.y + B[1] * d, i: [-B[0] * k2, -B[1] * k2] });
    });
    return { closed: q2.closed, pts: out };
  });
}
function glcRectD(w, h, rs, sm) {
  const m = Math.min(w, h) / 2, q2 = X((sm || 0) / 100, 0, 1), d2 = Math.PI / 180, c = rs.map((r0) => {
    const r = X(r0 || 0, 0, m), s2 = r ? Math.min(q2, Math.max(0, m / r - 1)) : 0, P = Math.min((1 + s2) * r, m), arc = 90 * (1 - s2), sec = Math.sin(arc / 2 * d2) * r * Math.SQRT2, p34 = r * Math.tan((90 - arc) / 4 * d2), c2 = p34 * Math.cos(45 * s2 * d2), d = c2 * Math.tan(45 * s2 * d2), b = (P - sec - c2 - d) / 3;
    return { r, P, sec, c: c2, d, b, a: 2 * b };
  }), f = GLC_R3, [A, B, C, D2] = c;
  const tr = (k2) => k2.r ? `c${f(k2.a)},0 ${f(k2.a + k2.b)},0 ${f(k2.a + k2.b + k2.c)},${f(k2.d)}a${f(k2.r)},${f(k2.r)} 0 0 1 ${f(k2.sec)},${f(k2.sec)}c${f(k2.d)},${f(k2.c)} ${f(k2.d)},${f(k2.b + k2.c)} ${f(k2.d)},${f(k2.a + k2.b + k2.c)}` : "", br = (k2) => k2.r ? `c0,${f(k2.a)} 0,${f(k2.a + k2.b)} ${f(-k2.d)},${f(k2.a + k2.b + k2.c)}a${f(k2.r)},${f(k2.r)} 0 0 1 ${f(-k2.sec)},${f(k2.sec)}c${f(-k2.c)},${f(k2.d)} ${f(-k2.b - k2.c)},${f(k2.d)} ${f(-k2.a - k2.b - k2.c)},${f(k2.d)}` : "", bl2 = (k2) => k2.r ? `c${f(-k2.a)},0 ${f(-k2.a - k2.b)},0 ${f(-k2.a - k2.b - k2.c)},${f(-k2.d)}a${f(k2.r)},${f(k2.r)} 0 0 1 ${f(-k2.sec)},${f(-k2.sec)}c${f(-k2.d)},${f(-k2.c)} ${f(-k2.d)},${f(-k2.b - k2.c)} ${f(-k2.d)},${f(-k2.a - k2.b - k2.c)}` : "", tl = (k2) => k2.r ? `c0,${f(-k2.a)} 0,${f(-k2.a - k2.b)} ${f(k2.d)},${f(-k2.a - k2.b - k2.c)}a${f(k2.r)},${f(k2.r)} 0 0 1 ${f(k2.sec)},${f(-k2.sec)}c${f(k2.c)},${f(-k2.d)} ${f(k2.b + k2.c)},${f(-k2.d)} ${f(k2.a + k2.b + k2.c)},${f(-k2.d)}` : "";
  return `M${f(A.P)},0L${f(w - B.P)},0${tr(B)}L${f(w)},${f(h - C.P)}${br(C)}L${f(D2.P)},${f(h)}${bl2(D2)}L0,${f(A.P)}${tl(A)}Z`;
}
const glcShDef = (t) => ye.find((q2) => q2.id === t.props.shape) || ye[0];
const glcIsRect = (t) => t.type === "shape" && !t._L && !t.props.sub && ["rect", "rounded"].includes(glcShDef(t).id);
const glcArcOf = (e) => { const a = e.shape === "arc"; return { start: e.arcStart ?? 0, sweep: e.arcSweep ?? (a ? 270 : 360), inner: e.arcInner ?? (a ? 60 : 0) }; };
function glcSub(t, raw) {
  if (t._L) return t._L;
  const e = t.props, w = t.w, h = t.h;
  if (e.sub) { const L = e.sub.map((q2) => ({ closed: q2.closed, pts: q2.pts.map((a) => ({ x: a.x * w, y: a.y * h, i: a.i && [a.i[0] * w, a.i[1] * h], o: a.o && [a.o[0] * w, a.o[1] * h], r: a.r })) })); return raw ? L : glcRoundSub(L, e.cr || 0); }
  if (t.type === "path") {
    const P = (e.points || []).map(([a, b]) => [a * w, b * h]);
    if (P.length < 2) return [];
    const L = e.handles?.some(Boolean) ? [{ closed: !!e.closed, pts: P.map((a, j) => { const q2 = e.handles[j]; return { x: a[0], y: a[1], ...(q2 ? { o: [q2[0] * w, q2[1] * h], i: [-q2[0] * w, -q2[1] * h] } : {}) }; }) }] : glcParseD(Qs(P, e.closed, e.smooth));
    return raw ? L : glcRoundSub(L, e.cr || 0);
  }
  const r = glcShDef(t);
  if (r.line) { const c = r.line === "v" ? [w / 2, 0, w / 2, h] : r.line === "d" ? [0, h, w, 0] : [0, h / 2, w, h / 2]; return [{ closed: !1, pts: [{ x: c[0], y: c[1] }, { x: c[2], y: c[3] }] }]; }
  if (r.ellipse) {
    const a = glcArcOf(e), sw = X(a.sweep, -360, 360), k2 = X(a.inner, 0, 99) / 100, d2 = Math.PI / 180, at = (g, f) => `${w / 2 + w / 2 * f * Math.cos((g - 90) * d2)},${h / 2 + h / 2 * f * Math.sin((g - 90) * d2)}`, half = (f, s0, s1) => { const n = Math.max(1, Math.ceil(Math.abs(s1 - s0) / 120)); let o = ""; for (let j = 1; j <= n; j++) o += `A${w / 2 * f},${h / 2 * f} 0 0 ${s1 > s0 ? 1 : 0} ${at(s0 + (s1 - s0) * j / n, f)}`; return o; };
    if (Math.abs(sw) >= 359.99) return glcParseD(`M${at(0, 1)}${half(1, 0, 360)}Z${k2 ? `M${at(0, k2)}${half(k2, 0, -360)}Z` : ""}`);
    return glcRoundSub(glcParseD(`M${at(a.start, 1)}${half(1, a.start, a.start + sw)}${k2 ? `L${at(a.start + sw, k2)}${half(k2, a.start + sw, a.start)}` : `L${w / 2},${h / 2}`}Z`), e.cr || 0);
  }
  if (glcIsRect(t)) { const one = r.rounded ? e.radius || 0 : e.cr || 0; return glcParseD(glcRectD(w, h, e.corners || [one, one, one, one], e.cs)); }
  const q2 = r.poly ? { ...r, poly: Math.round(X(e.count || r.poly, 3, 60)) } : r.star ? { ...r, star: [Math.round(X(e.count || r.star[0], 3, 60)), X(e.ratio ? e.ratio / 100 : r.star[1], 0.05, 1)] } : r, L = glcParseD(vr(q2, w, h));
  return raw ? L : glcRoundSub(L, e.cr || 0);
}
// Straight pieces of a drawing: one ring or line of [x, y] for every sub-path.
function glcPoly(L, tol = 14) {
  return L.map((q2) => {
    const n = q2.pts.length, o = [[q2.pts[0].x, q2.pts[0].y]];
    for (let j = 0; j < (q2.closed ? n : n - 1); j++) {
      const a = q2.pts[j], b = q2.pts[(j + 1) % n];
      if (a.o || b.i) { const c = [a.x + (a.o?.[0] || 0), a.y + (a.o?.[1] || 0)], d = [b.x + (b.i?.[0] || 0), b.y + (b.i?.[1] || 0)]; for (let i = 1; i <= tol; i++) { const v = i / tol, m = 1 - v; o.push([m * m * m * a.x + 3 * m * m * v * c[0] + 3 * m * v * v * d[0] + v * v * v * b.x, m * m * m * a.y + 3 * m * m * v * c[1] + 3 * m * v * v * d[1] + v * v * v * b.y]); } } else o.push([b.x, b.y]);
    }
    q2.closed && o.length > 1 && glcPl(o[0], o[o.length - 1]) < 1e-6 && o.pop();
    return Object.assign(o, { closed: q2.closed });
  });
}

// ---------------------------------------------------------------- drawing: painting
const GLC_FK = ["sub", "fills", "strokes", "strokeAlign", "cap", "join", "dash", "headS", "headE", "profile", "sides", "cr", "corners", "cs", "count", "ratio", "arcSweep", "arcStart", "arcInner", "stops", "blur", "stroke2", "strokeOpacity", "blend", "fillOff", "strokeOff", "gp", "strokeKind", "strokeStops", "strokeBlend"];
const GLC_FT = [["solid", "Solid"], ["gradient", "Linear"], ["radial", "Radial"], ["angular", "Angular"], ["diamond", "Diamond"], ["pattern", "Hatch"], ["image", "Image"]];
const GLC_BM = ["normal", "darken", "multiply", "color-burn", "lighten", "screen", "color-dodge", "overlay", "soft-light", "hard-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"].map((v) => [v, v[0].toUpperCase() + v.slice(1).replace("-", " ")]);
const GLC_HEADS = [["none", "None"], ["triangle", "Triangle"], ["line", "Line arrow"], ["reverse", "Reversed triangle"], ["circle", "Circle"], ["square", "Square"], ["diamond", "Diamond"], ["bar", "Bar"]];
const GLC_PROF = [["none", "Uniform"], ["end", "Taper to the end"], ["start", "Taper to the start"], ["both", "Taper both ends"], ["bulge", "Thin in the middle"]];
const glcFig = (t) => { const e = t.props; return e.shape === "arc" || ["radial", "angular", "diamond", "image"].includes(e.fillType) || GLC_FK.some((q2) => { const v = e[q2]; return v != null && v !== "" && v !== !1 && v !== 0 && !(Array.isArray(v) && !v.length) && !["none", "normal", "center", "round"].includes(v); }) || ["cap", "join"].some((q2) => e[q2]); };
const glcStops = (f) => (f.stops?.length > 1 ? [...f.stops].sort((a, b) => a.o - b.o) : [{ o: 0, c: f.fill, a: 1 }, { o: 100, c: f.fill2 || "#ffffff", a: 1 }]);
function glcStopAt(S, v) {
  let i = 0;
  while (i < S.length - 2 && S[i + 1].o < v) i++;
  const a = S[i], b = S[i + 1], u2 = X((v - a.o) / Math.max(1e-6, b.o - a.o), 0, 1), A = je(a.c || "#000"), B = je(b.c || "#000");
  return [`rgb(${[0, 1, 2].map((j) => Math.round(A[j] + (B[j] - A[j]) * u2)).join(",")})`, (a.a ?? 1) + ((b.a ?? 1) - (a.a ?? 1)) * u2];
}
function glcFillEl(t, f, id, d) {
  if (f.off || (!f.fill && !f.stops && f.fillType !== "image")) return "";
  const n = f.fillType || "solid", w = t.w, h = t.h, op = f.fillOpacity ?? 1, bm = f.blend && f.blend !== "normal" ? ` style="mix-blend-mode:${f.blend}"` : "", S = glcStops(f), st = (L) => L.map((q2) => `<stop offset="${T(q2.o / 100, 4)}" stop-color="${O(q2.c || "#000")}"${(q2.a ?? 1) < 1 ? ` stop-opacity="${q2.a}"` : ""}/>`).join(""), shape = (a) => `<path d="${d}" fill-rule="evenodd" ${a}${bm}/>`, clip = `<clipPath id="${id}c"><path d="${d}" clip-rule="evenodd"/></clipPath>`, inC = (q2) => `<g${bm}${op < 1 ? ` opacity="${op}"` : ""}><g clip-path="url(#${id}c)">${q2}</g></g>`, cx = w * (f.gx ?? 50) / 100, cy = h * (f.gy ?? 50) / 100;
  if (n === "gradient" && f.gp) return `<defs><linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${GLC_R3(w * f.gp[0] / 100)}" y1="${GLC_R3(h * f.gp[1] / 100)}" x2="${GLC_R3(w * f.gp[2] / 100)}" y2="${GLC_R3(h * f.gp[3] / 100)}">${st(S)}</linearGradient></defs>${shape(`fill="url(#${id})" fill-opacity="${op}"`)}`;
  if (n === "gradient") { const a = (f.gradientAngle ?? 90) - 90; return `<defs><linearGradient id="${id}" gradientTransform="rotate(${a} 0.5 0.5)">${st(S)}</linearGradient></defs>${shape(`fill="url(#${id})" fill-opacity="${op}"`)}`; }
  if (n === "radial") return `<defs><radialGradient id="${id}" cx="${(f.gx ?? 50) / 100}" cy="${(f.gy ?? 50) / 100}" r="${(f.gr ?? 50) / 100}">${st(S)}</radialGradient></defs>${shape(`fill="url(#${id})" fill-opacity="${op}"`)}`;
  if (n === "angular") {
    const R = 2 * Math.hypot(w, h), a0 = (f.gradientAngle ?? 90) - 180, N = 120; let o = "";
    for (let i = 0; i < N; i++) { const p0 = (a0 + i * 360 / N) * Math.PI / 180, p1 = (a0 + (i + 1.25) * 360 / N) * Math.PI / 180, [c, a] = glcStopAt(S, (i + 0.5) * 100 / N); o += `<path d="M${GLC_R3(cx)},${GLC_R3(cy)}L${GLC_R3(cx + R * Math.cos(p0))},${GLC_R3(cy + R * Math.sin(p0))}L${GLC_R3(cx + R * Math.cos(p1))},${GLC_R3(cy + R * Math.sin(p1))}Z" fill="${c}"${a < 1 ? ` fill-opacity="${T(a, 3)}"` : ""}/>`; }
    return `<defs>${clip}</defs>${inC(o)}`;
  }
  if (n === "diamond") {
    const k2 = (f.gr ?? 50) / 50, rx = w / 2 * k2, ry = h / 2 * k2, B = 4 * (w + h); let D2 = clip, o = "";
    [[1, 1], [-1, 1], [-1, -1], [1, -1]].forEach(([sx, sy], i) => { const q2 = 1 / (1 / (rx * rx) + 1 / (ry * ry)); D2 += `<linearGradient id="${id}${i}" gradientUnits="userSpaceOnUse" x1="${GLC_R3(cx)}" y1="${GLC_R3(cy)}" x2="${GLC_R3(cx + sx * q2 / rx)}" y2="${GLC_R3(cy + sy * q2 / ry)}">${st(S)}</linearGradient>`, o += `<rect x="${GLC_R3(sx > 0 ? cx - 0.02 : cx - B)}" y="${GLC_R3(sy > 0 ? cy - 0.02 : cy - B)}" width="${B}" height="${B}" fill="url(#${id}${i})"/>`; });
    return `<defs>${D2}</defs>${inC(o)}`;
  }
  if (n === "image") {
    if (!f.src) return shape('fill="#94a3b8" fill-opacity="0.25"');
    const b = f.imgBox && f.imgFit === "place" ? f.imgBox.map((v, i) => GLC_R3(v * (i % 2 ? h : w))) : [0, 0, w, h];
    if (f.imgFit === "tile") { const z = Math.max(1, f.imgSize || 10); return `<defs><pattern id="${id}" patternUnits="userSpaceOnUse" width="${z}" height="${z}"><image href="${O(f.src)}" width="${z}" height="${z}"/></pattern></defs>${shape(`fill="url(#${id})" fill-opacity="${op}"`)}`; }
    return `<defs>${clip}</defs>${inC(`<image href="${O(f.src)}" x="${b[0]}" y="${b[1]}" width="${b[2]}" height="${b[3]}" preserveAspectRatio="${f.imgFit === "place" || f.imgFit === "stretch" ? "none" : f.imgFit === "fit" ? "xMidYMid meet" : "xMidYMid slice"}"/>`)}`;
  }
  const o = xa({ ...t, id }, f);
  return `${o.defs ? `<defs>${o.defs}</defs>` : ""}${shape(o.attr)}`;
}
function glcHeadEl(kind, tip, dir, z, c, sw) {
  const [ux, uy] = dir, q2 = (a, b) => `${GLC_R3(tip[0] - ux * a - uy * b)},${GLC_R3(tip[1] - uy * a + ux * b)}`, fl = `fill="${O(c)}"`;
  return { triangle: () => `<polygon points="${q2(0, 0)} ${q2(z, z * 0.45)} ${q2(z, -z * 0.45)}" ${fl}/>`, reverse: () => `<polygon points="${q2(z, 0)} ${q2(0, z * 0.45)} ${q2(0, -z * 0.45)}" ${fl}/>`, line: () => `<polyline points="${q2(z * 0.8, z * 0.5)} ${q2(0, 0)} ${q2(z * 0.8, -z * 0.5)}" fill="none" stroke="${O(c)}" stroke-width="${GLC_R3(sw)}" stroke-linecap="round" stroke-linejoin="round"/>`, circle: () => { const m = q2(0, 0).split(","); return `<circle cx="${m[0]}" cy="${m[1]}" r="${GLC_R3(z * 0.38)}" ${fl}/>`; }, square: () => `<polygon points="${q2(-z * 0.35, z * 0.35)} ${q2(z * 0.35, z * 0.35)} ${q2(z * 0.35, -z * 0.35)} ${q2(-z * 0.35, -z * 0.35)}" ${fl}/>`, diamond: () => `<polygon points="${q2(-z * 0.5, 0)} ${q2(0, z * 0.45)} ${q2(z * 0.5, 0)} ${q2(0, -z * 0.45)}" ${fl}/>`, bar: () => `<line x1="${q2(0, z * 0.5).split(",")[0]}" y1="${q2(0, z * 0.5).split(",")[1]}" x2="${q2(0, -z * 0.5).split(",")[0]}" y2="${q2(0, -z * 0.5).split(",")[1]}" stroke="${O(c)}" stroke-width="${GLC_R3(sw)}"/>` }[kind]?.() || "";
}
const glcHeadOf = (e, end) => e[end ? "headE" : "headS"] ?? (e[end ? "arrowEnd" : "arrowStart"] || (end && e.shape && ye.find((q2) => q2.id === e.shape)?.line === "arrow") ? "triangle" : "none");
// A line whose width changes along its length, for example a river that grows towards its mouth.
function glcTaperD(P, w, kind) {
  const N = P.length, S = [0];
  for (let i = 1; i < N; i++) S.push(S[i - 1] + glcPl(P[i - 1], P[i]));
  const len = S[N - 1] || 1, f = (v) => ({ end: 1 - v, start: v, both: Math.sin(Math.PI * v), bulge: 1 - 0.85 * Math.sin(Math.PI * v) }[kind] ?? 1), A = [], B = [];
  for (let i = 0; i < N; i++) { const a = P[Math.max(0, i - 1)], b = P[Math.min(N - 1, i + 1)], l = glcPl(a, b) || 1, nx = -(b[1] - a[1]) / l, ny = (b[0] - a[0]) / l, r = Math.max(0.02, w * f(S[i] / len)) / 2; A.push([P[i][0] + nx * r, P[i][1] + ny * r]), B.unshift([P[i][0] - nx * r, P[i][1] - ny * r]); }
  return `M${[...A, ...B].map((q2) => `${GLC_R3(q2[0])},${GLC_R3(q2[1])}`).join("L")}Z`;
}
function glcDenser(P, n = 60) {
  const o = [P[0]];
  let len = 0;
  for (let i = 1; i < P.length; i++) len += glcPl(P[i - 1], P[i]);
  for (let i = 1; i < P.length; i++) { const l = glcPl(P[i - 1], P[i]), k2 = Math.max(1, Math.ceil(l / (len / n || 1))); for (let j = 1; j <= k2; j++) o.push([P[i - 1][0] + (P[i][0] - P[i - 1][0]) * j / k2, P[i - 1][1] + (P[i][1] - P[i - 1][1]) * j / k2]); }
  return o;
}
function glcStrokeEl(t, L, v, id, main) {
  const e = t.props, sw = v.strokeWidth || 0;
  if (v.off || !(sw > 0) || !v.stroke) return "";
  const open = L.filter((q2) => !q2.closed), al = v.strokeAlign || "center", D2 = [];
  let paint = O(v.stroke), out = "";
  { const g = glcFpStrokeDef(t, v, `${id}g`); g && (D2.push(g), paint = `url(#${id}g)`); }
  const da = v.dash?.some((q2) => q2 > 0) ? `${v.dash[0] || 0.01} ${v.dash[1] || v.dash[0]}` : ei(v.strokeStyle, sw), at = (w) => `fill="none" stroke="${paint}" stroke-width="${GLC_R3(w)}"${da ? ` stroke-dasharray="${da}"` : ""} stroke-linecap="${e.cap || (open.length || v.strokeStyle === "dot" || v.strokeStyle === "dashdot" ? "round" : "butt")}" stroke-linejoin="${e.join || (glcIsRect(t) ? "miter" : "round")}"`;
  const closed = L.filter((q2) => q2.closed);
  if (closed.length) {
    const d = glcSubD(closed), sd2 = main && glcIsRect(t) && e.sides;
    if (sd2) { const w = t.w, h = t.h, o = al === "inside" ? sw / 2 : al === "outside" ? -sw / 2 : 0, k2 = [[0, o, w, o], [w - o, 0, w - o, h], [0, h - o, w, h - o], [o, 0, o, h]]; k2.forEach((q2, i) => { sd2[i] !== !1 && (out += `<line x1="${q2[0]}" y1="${q2[1]}" x2="${q2[2]}" y2="${q2[3]}" ${at(sw)}/>`); }); }
    else if (al === "center") out += `<path d="${d}" ${at(sw)}/>`;
    else { const pad = sw * 4 + 5, box = `M${-pad},${-pad}H${t.w + pad}V${t.h + pad}H${-pad}Z`; D2.push(`<clipPath id="${id}a"><path d="${al === "inside" ? d : box + d}" clip-rule="evenodd"/></clipPath>`), out += `<g clip-path="url(#${id}a)"><path d="${d}" ${at(sw * 2)}/></g>`; }
  }
  for (const q2 of open) {
    const P = glcPoly([q2], 24)[0], z = Math.max(sw * 4, 1.6) * (e.headSize || 100) / 100, hs2 = main ? glcHeadOf(e, !1) : "none", he2 = main ? glcHeadOf(e, !0) : "none", n = P.length, dirAt = (a, b) => { const l = glcPl(a, b) || 1; return [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; }, back = (i) => { let j = i ? n - 2 : 1; const T0 = P[i ? n - 1 : 0]; while (glcPl(P[j], T0) < z * 0.5 && j > 0 && j < n - 1) j += i ? -1 : 1; return dirAt(P[j], T0); }, uS = back(0), uE = back(1), C2 = { closed: !1, pts: q2.pts.map((a) => ({ ...a })) }, cut = (k2) => ({ triangle: 0.7, diamond: 0, reverse: 0 }[k2] || 0) * z, p0 = C2.pts[0], p1 = C2.pts[C2.pts.length - 1];
    p0.x -= uS[0] * cut(hs2), p0.y -= uS[1] * cut(hs2), p1.x -= uE[0] * cut(he2), p1.y -= uE[1] * cut(he2);
    main && e.profile && e.profile !== "none" ? out += `<path d="${glcTaperD(glcDenser(glcPoly([C2], 24)[0]), sw, e.profile)}" fill="${paint}"/>` : out += `<path d="${glcSubD([C2])}" ${at(sw)}/>`;
    out += glcHeadEl(hs2, P[0], uS, z, v.stroke, sw) + glcHeadEl(he2, P[n - 1], uE, z, v.stroke, sw);
  }
  const gs = `${(v.strokeOpacity ?? 1) < 1 ? ` opacity="${v.strokeOpacity}"` : ""}${v.strokeBlend && v.strokeBlend !== "normal" ? ` style="mix-blend-mode:${v.strokeBlend}"` : ""}`;
  return `${D2.length ? `<defs>${D2.join("")}</defs>` : ""}${gs ? `<g${gs}>${out}</g>` : out}`;
}
function glcFigure(t) {
  const e = t.props, L = glcSub(t), id = `dz${t.id.replace(/[^\w]/g, "")}`;
  if (!L.length) return "";
  const cl = L.filter((q2) => q2.closed), d = cl.length ? glcSubD(cl) : "";
  let o = "";
  if (d) o += glcFillEl(t, { ...e, off: e.fillOff }, `${id}f`, d), (e.fills || []).forEach((f, i) => { o += glcFillEl(t, f, `${id}f${i}`, d); });
  (e.strokes || []).forEach((v, i) => { o += glcStrokeEl(t, L, v, `${id}s${i}`, !1); });
  o += glcStrokeEl(t, L, { ...e, off: e.strokeOff }, `${id}s`, !0);
  const F = [];
  e.shadow && F.push('<feDropShadow dx="0.8" dy="0.8" stdDeviation="0.8" flood-opacity="0.35"/>'), e.blur > 0 && F.push(`<feGaussianBlur stdDeviation="${T(e.blur, 3)}"/>`);
  return F.length ? `<defs><filter id="${id}x" x="-40%" y="-40%" width="180%" height="180%">${F.join("")}</filter></defs><g filter="url(#${id}x)">${o}</g>` : o;
}

// ---------------------------------------------------------------- drawing: combine, flatten, outline
function glcToPage(t, L) {
  const a = (t.rot || 0) * Math.PI / 180, c = Math.cos(a), n = Math.sin(a), cx = t.x + t.w / 2, cy = t.y + t.h / 2, v = (x, y) => { x *= t.flipX ? -1 : 1, y *= t.flipY ? -1 : 1; return [x * c - y * n, x * n + y * c]; };
  return L.map((q2) => ({ closed: q2.closed, pts: q2.pts.map((b) => { const m = v(b.x - t.w / 2, b.y - t.h / 2); return { x: cx + m[0], y: cy + m[1], i: b.i && v(...b.i), o: b.o && v(...b.o), r: b.r }; }) }));
}
function glcInRings(R, x, y) {
  let c = !1;
  for (const r of R) for (let i = 0, j = r.length - 1; i < r.length; j = i++) { const a = r[i], b = r[j]; a[1] > y !== b[1] > y && x < (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]) + a[0] && (c = !c); }
  return c;
}
// Boolean operations on any number of shapes: split every edge where it is crossed, keep the edges that separate inside from outside, join them again.
function glcBool(ops, how) {
  const Q2 = 1e4, sn = (v) => Math.round(v * Q2) / Q2, E = [];
  ops = ops.map((R) => R.map((r) => r.map((a) => [sn(a[0]), sn(a[1])]).filter((a, i, A) => { const b = A[(i + A.length - 1) % A.length]; return a[0] !== b[0] || a[1] !== b[1]; })).filter((r) => r.length > 2));
  for (const R of ops) for (const r of R) r.forEach((a, i) => { const b = r[(i + 1) % r.length]; E.push({ a, b, c: [], x0: Math.min(a[0], b[0]), x1: Math.max(a[0], b[0]), y0: Math.min(a[1], b[1]), y1: Math.max(a[1], b[1]) }); });
  E.sort((a, b) => a.x0 - b.x0);
  for (let i = 0; i < E.length; i++) for (let j = i + 1; j < E.length && E[j].x0 <= E[i].x1 + 1e-6; j++) {
    const p2 = E[i], q2 = E[j];
    if (q2.y0 > p2.y1 + 1e-6 || q2.y1 < p2.y0 - 1e-6) continue;
    const dx = p2.b[0] - p2.a[0], dy = p2.b[1] - p2.a[1], ex = q2.b[0] - q2.a[0], ey = q2.b[1] - q2.a[1], den = dx * ey - dy * ex, gx = q2.a[0] - p2.a[0], gy = q2.a[1] - p2.a[1];
    if (Math.abs(den) > 1e-9) { const u2 = (gx * ey - gy * ex) / den, v = (gx * dy - gy * dx) / den; if (u2 > -1e-7 && u2 < 1 + 1e-7 && v > -1e-7 && v < 1 + 1e-7) { const m = [sn(p2.a[0] + u2 * dx), sn(p2.a[1] + u2 * dy)]; p2.c.push(m), q2.c.push(m); } continue; }
    if (Math.abs(gx * dy - gy * dx) > 1e-4 * (Math.hypot(dx, dy) || 1)) continue;
    p2.c.push(q2.a, q2.b), q2.c.push(p2.a, p2.b);
  }
  const K2 = (a) => `${a[0]},${a[1]}`, seg = new Map();
  for (const s2 of E) {
    const dx = s2.b[0] - s2.a[0], dy = s2.b[1] - s2.a[1], l = dx * dx + dy * dy, C = [s2.a, ...s2.c.map((m) => [m, ((m[0] - s2.a[0]) * dx + (m[1] - s2.a[1]) * dy) / l]).filter((m) => m[1] > 0 && m[1] < 1).sort((a, b) => a[1] - b[1]).map((m) => m[0]), s2.b];
    for (let i = 1; i < C.length; i++) { const a = C[i - 1], b = C[i], k1 = K2(a), k2 = K2(b); k1 !== k2 && !seg.has(k1 + "|" + k2) && !seg.has(k2 + "|" + k1) && seg.set(k1 + "|" + k2, [a, b]); }
  }
  const keep = (x, y) => { const I = ops.map((R) => glcInRings(R, x, y)); return how === "subtract" ? I[0] && !I.slice(1).some(Boolean) : how === "intersect" ? I.every(Boolean) : how === "exclude" ? I.filter(Boolean).length % 2 === 1 : I.some(Boolean); }, from = new Map();
  for (const [a, b] of seg.values()) {
    const l = glcPl(a, b), nx = -(b[1] - a[1]) / l, ny = (b[0] - a[0]) / l, h = Math.min(5e-4, l / 4), mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, L = keep(mx + nx * h, my + ny * h), R = keep(mx - nx * h, my - ny * h);
    if (L === R) continue;
    const [p0, p1] = L ? [a, b] : [b, a], k2 = K2(p0);
    from.has(k2) || from.set(k2, []), from.get(k2).push(p1);
  }
  const out = [];
  for (const [k0, L0] of from) while (L0.length) {
    const st = k0.split(",").map(Number), ring = [st];
    let cur = st, next = L0.pop(), g = 0;
    while (next && g++ < 1e5) {
      if (K2(next) === k0) break;
      ring.push(next);
      const L = from.get(K2(next)) || [];
      if (!L.length) break;
      let bi = 0;
      if (L.length > 1) { const a = Math.atan2(cur[1] - next[1], cur[0] - next[0]); let bv = 9; L.forEach((q2, i) => { let v = a - Math.atan2(q2[1] - next[1], q2[0] - next[0]); v <= 1e-9 && (v += 2 * Math.PI), v < bv && (bv = v, bi = i); }); }
      cur = next, next = L.splice(bi, 1)[0];
    }
    const R = ring.filter((b, i) => { const a = ring[(i + ring.length - 1) % ring.length], c = ring[(i + 1) % ring.length]; return Math.abs((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])) > 2e-5 * (glcPl(a, c) || 1); });
    let A = 0;
    R.forEach((a, i) => { const b = R[(i + 1) % R.length]; A += a[0] * b[1] - b[0] * a[1]; }), Math.abs(A) > 1e-3 && R.length > 2 && out.push(R);
  }
  return out;
}
const glcDrawn = (t) => t.type === "shape" || t.type === "path";
const GLC_SK = ["fill", "fillOpacity", "fillType", "fill2", "gradientAngle", "stops", "gx", "gy", "gr", "pattern", "patternColor", "patternSpacing", "patternWidth", "patternBg", "src", "imgFit", "imgBox", "imgSize", "blend", "fillOff", "fills", "stroke", "strokeWidth", "strokeStyle", "strokeOpacity", "stroke2", "strokeAngle", "strokeAlign", "strokeOff", "strokes", "dash", "cap", "join", "headS", "headE", "headSize", "profile", "shadow", "blur", "gp", "strokeKind", "strokeStops", "strokeGp", "strokeGx", "strokeGy", "strokeGr", "strokeBlend"];
const glcStyleOf = (e) => Object.fromEntries(GLC_SK.filter((q2) => e[q2] !== void 0).map((q2) => [q2, Ut(e[q2])]));
// Puts sub-paths given in page mm into an item: box, stored points and the plain point list older code reads.
function glcSetSub(t, L) {
  const F = glcPoly(L).flat(), x0 = Math.min(...F.map((a) => a[0])), y0 = Math.min(...F.map((a) => a[1])), w = Math.max(0.2, Math.max(...F.map((a) => a[0])) - x0), h = Math.max(0.2, Math.max(...F.map((a) => a[1])) - y0), n = (v) => T(v, 6);
  Object.assign(t, { x: T(x0, 3), y: T(y0, 3), w: T(w, 3), h: T(h, 3) });
  t.props.sub = L.map((q2) => ({ closed: !!q2.closed, pts: q2.pts.map((a) => ({ x: n((a.x - x0) / w), y: n((a.y - y0) / h), ...(a.i ? { i: [n(a.i[0] / w), n(a.i[1] / h)] } : {}), ...(a.o ? { o: [n(a.o[0] / w), n(a.o[1] / h)] } : {}), ...(a.r != null ? { r: a.r } : {}) })) }));
  const m = t.props.sub[0];
  Object.assign(t.props, { points: m.pts.map((a) => [a.x, a.y]), handles: null, closed: m.closed, smooth: !1 });
}
function glcNewPath(L, src, name) {
  const g = $e("path", 0, 0);
  Object.assign(g.props, glcStyleOf(src.props)), g.opacity = src.opacity, src.fx && (g.fx = Ut(src.fx)), g.name = name;
  return glcSetSub(g, L), g;
}
const glcRings = (t) => glcPoly(glcToPage(t, glcSub(t)).filter((q2) => q2.closed));
function glcCombine(how) {
  const S = p.doc.items.filter((q2) => p.selection.includes(q2.id) && glcDrawn(q2) && !q2.locked && glcRings(q2).length);
  if (S.length < 2) return it("Select two or more closed shapes.", "warn");
  const R = glcBool(S.map(glcRings), how);
  if (!R.length) return it("Nothing is left after this operation.", "warn");
  const g = glcNewPath(R.map((r) => ({ closed: !0, pts: r.map((a) => ({ x: a[0], y: a[1] })) })), how === "subtract" ? S[0] : S[S.length - 1], { union: "Union", subtract: "Subtract", intersect: "Intersect", exclude: "Exclude" }[how]);
  g.props.bool = { how, box: [g.x, g.y, g.w, g.h], src: Ut(S) };
  D(() => { const at = p.doc.items.indexOf(S[S.length - 1]); p.doc.items.splice(at + 1, 0, g), p.doc.items = p.doc.items.filter((q2) => !S.some((a) => a.id === q2.id)); }), xt([g.id]);
}
function glcBoolSrc(t) {
  const b = t.props.bool, sx = t.w / b.box[2], sy = t.h / b.box[3];
  return Ut(b.src).map((q2) => (q2.x = T(t.x + (q2.x - b.box[0]) * sx, 3), q2.y = T(t.y + (q2.y - b.box[1]) * sy, 3), q2.w = T(q2.w * sx, 3), q2.h = T(q2.h * sy, 3), q2));
}
function glcBoolSet(t, how) {
  const S = glcBoolSrc(t), R = glcBool(S.map(glcRings), how);
  if (!R.length) return it("Nothing is left after this operation.", "warn");
  D(() => { glcSetSub(t, R.map((r) => ({ closed: !0, pts: r.map((a) => ({ x: a[0], y: a[1] })) }))), t.props.bool = { how, box: [t.x, t.y, t.w, t.h], src: S }; });
}
function glcBoolFree(t) {
  const S = glcBoolSrc(t);
  D(() => { const at = p.doc.items.indexOf(t); p.doc.items.splice(at, 1, ...S); }), xt(S.map((q2) => q2.id));
}
function glcFlatten(t) {
  const L = glcToPage(t, glcSub(t, !t.props.cr || t.type === "path")), old = t.props;
  D(() => { t.type = "path", t.props = { ...Pt.path.defaults(), ...glcStyleOf(old) }, glcIsRect({ type: "shape", props: old }) && (t.props.join = old.join || "miter"), old.shape && !old.headE && ye.find((q2) => q2.id === old.shape)?.line === "arrow" && (t.props.headE = "triangle"), old.cr && old.sub && (t.props.cr = old.cr), t.rot = 0, delete t.flipX, delete t.flipY, glcSetSub(t, L); });
}
function glcOutline(t) {
  const e = t.props, sw = e.strokeWidth;
  if (!(sw > 0)) return it("This item has no line to outline.", "warn");
  const ops = [], r = sw / 2, cap = (a) => ops.push([Array.from({ length: 16 }, (_, i) => [a[0] + r * Math.cos(i * Math.PI / 8 + 0.01), a[1] + r * Math.sin(i * Math.PI / 8 + 0.01)])]), F = glcPoly(glcToPage(t, glcSub(t)), 8);
  if (F.reduce((a, b) => a + b.length, 0) > 700) return it("This drawing has too many points to outline.", "warn");
  for (const P of F) {
    const n = P.length;
    for (let i = 0; i < (P.closed ? n : n - 1); i++) { const a = P[i], b = P[(i + 1) % n], l = glcPl(a, b); if (l < 1e-4) continue; const nx = -(b[1] - a[1]) / l * r, ny = (b[0] - a[0]) / l * r; ops.push([[[a[0] + nx, a[1] + ny], [b[0] + nx, b[1] + ny], [b[0] - nx, b[1] - ny], [a[0] - nx, a[1] - ny]]]); (P.closed || i) && cap(a); }
  }
  const R = glcBool(ops, "union");
  if (!R.length) return;
  const g = glcNewPath(R.map((q2) => ({ closed: !0, pts: q2.map((a) => ({ x: a[0], y: a[1] })) })), t, `${t.name} outline`);
  for (const q2 of ["stops", "stroke2", "strokes", "fills", "dash", "profile", "headS", "headE", "strokeAlign"]) delete g.props[q2];
  Object.assign(g.props, { fill: e.stroke, fillType: "solid", fillOpacity: e.strokeOpacity ?? 1, strokeWidth: 0 });
  D(() => { p.doc.items.splice(p.doc.items.indexOf(t) + 1, 0, g), p.doc.items = p.doc.items.filter((q2) => q2 !== t); }), xt([g.id]);
}
function glcTextPath() {
  const S = Rt(), t = S.find((q2) => q2.type === "text"), s2 = S.find(glcDrawn);
  if (!s2) return it("Select a line or shape first.", "warn");
  const L = glcToPage(s2, glcSub(s2)), g = { props: {} };
  glcSetSub(g, [L[0]]);
  D(() => { const n = t || $e("text", g.x, g.y); t || (n.props.text = "Lorem ipsum dolor sit amet", n.name = "Text on path", p.doc.items.push(n), p.selection = [n.id]); Object.assign(n, { x: g.x, y: g.y, w: Math.max(1, g.w), h: Math.max(1, g.h), rot: 0 }), n.props.tp = g.props.sub, n.props.autoSize = "fixed", n.props.curve = 0; }), xt([...p.selection.filter((q2) => q2 !== s2.id)]);
}
function glcMaskImg() {
  const S = Rt(), m = S.find((q2) => q2.type === "image" && q2.props.src), s2 = S.find((q2) => glcDrawn(q2) && glcRings(q2).length);
  if (!m || !s2) return it("Select an image and a closed shape.", "warn");
  D(() => { Object.assign(s2.props, { fillType: "image", src: m.props.src, imgFit: "place", imgBox: [(m.x - s2.x) / s2.w, (m.y - s2.y) / s2.h, m.w / s2.w, m.h / s2.h].map((v) => T(v, 5)) }), p.doc.items = p.doc.items.filter((q2) => q2 !== m); }), xt([s2.id]);
}
const GLC_KEEP = ["text", "points", "handles", "sub", "closed", "smooth", "shape", "src", "rows", "tp", "tex", "bool", "count", "ratio", "arcStart", "arcSweep", "arcInner", "symbol", "label", "linkedMap", "html", "code", "view", "entries"];
function glcCopyStyle() {
  const t = Rt()[0];
  if (!t) return it("Select an item first.", "warn");
  p._glcStyle = { fam: glcDrawn(t) ? "draw" : t.type, opacity: t.opacity, fx: t.fx && Ut(t.fx), box: t.box && Ut(t.box), props: glcDrawn(t) ? glcStyleOf(t.props) : Object.fromEntries(Object.entries(Ut(t.props)).filter(([q2]) => !GLC_KEEP.includes(q2))) }, it("Style copied");
}
function glcPasteStyle() {
  const c = p._glcStyle, S = c && Rt().filter((t) => (glcDrawn(t) ? "draw" : t.type) === c.fam);
  if (!c) return it("Copy a style first.", "warn");
  if (!S.length) return it("Select an item of the same kind.", "warn");
  D(() => S.forEach((t) => { c.fam === "draw" && GLC_SK.forEach((q2) => { c.props[q2] === void 0 && delete t.props[q2]; }), Object.assign(t.props, Ut(c.props)), c.fam !== "draw" && (c.box ? t.box = Ut(c.box) : delete t.box), t.opacity = c.opacity, c.fx ? t.fx = Ut(c.fx) : delete t.fx; }));
}
function glcScaleSel(k2) {
  const S = Rt().filter((t) => !t.locked), b = S.length && _i(S), z = (o, q2) => { typeof o?.[q2] === "number" && (o[q2] = T(o[q2] * k2, 3)); };
  if (!S.length || !(k2 > 0)) return;
  D(() => S.forEach((t) => {
    t.x = T(b.x + (t.x - b.x) * k2, 3), t.y = T(b.y + (t.y - b.y) * k2, 3), t.w = T(t.w * k2, 3), t.h = T(t.h * k2, 3);
    const e = t.props;
    for (const q2 of ["strokeWidth", "radius", "cr", "blur", "padding", "haloWidth", "paraSpacing", "indent", "patternSpacing", "patternWidth", "borderWidth"]) z(e, q2);
    e.corners && (e.corners = e.corners.map((v) => T(v * k2, 3))), e.dash && (e.dash = e.dash.map((v) => T(v * k2, 3))), (e.strokes || []).forEach((v) => z(v, "strokeWidth"));
    e.border && (z(e.border, "width"), z(e.border, "radius"));
    for (const q2 of Object.keys(e)) /font$/i.test(q2) && z(e[q2], "size");
  }));
}
function glcAct(v) {
  const one = Rt().find(glcDrawn), S = { union: () => glcCombine("union"), subtract: () => glcCombine("subtract"), intersect: () => glcCombine("intersect"), exclude: () => glcCombine("exclude"), points: () => (one ? glcPtStart(one) : it("Select a shape or line first.", "warn")), flatten: () => (one ? glcFlatten(one) : it("Select a shape first.", "warn")), outline: () => (one ? glcOutline(one) : it("Select a shape or line first.", "warn")), textpath: glcTextPath, mask: glcMaskImg, copy: glcCopyStyle, paste: glcPasteStyle };
  S[v]?.();
}

// ---------------------------------------------------------------- drawing: edit points on the page
function glcPtStart(t) {
  if (t.locked) return it("This item is locked.", "warn");
  if (!t.props.sub || t.type !== "path") glcFlatten(t);
  delete t.props.bool, p._glcPt = { id: t.id, sel: [] }, xt([t.id]), p.ui.root.classList.add(`${s}-ptmode`), glcPtDraw(), gt();
}
function glcPtStop() {
  if (!p._glcPt) return;
  p._glcPt = null, p.ui.root?.classList.remove(`${s}-ptmode`), p.ui.paper?.querySelector(`.${s}-ptsvg`)?.remove(), gt();
}
function glcPtFit(t) { const L = glcToPage(t, glcSub(t, !0)), r = t.rot, c = [t.x + t.w / 2, t.y + t.h / 2]; if (!r && !t.flipX && !t.flipY) return glcSetSub(t, L); t.rot = 0, delete t.flipX, delete t.flipY, glcSetSub(t, L), void c; }
function glcPtDraw() {
  const E = p._glcPt, t = E && Wt(E.id), P = p.ui.paper;
  if (!E) return;
  if (!t || !t.props.sub || !P || p.selection.length !== 1 || p.selection[0] !== t.id) return glcPtStop();
  let g = P.querySelector(`.${s}-ptsvg`);
  const NS = "http://www.w3.org/2000/svg", z = p.zoom, px = 1 / z, mk = (n, a, par = g) => { const q2 = document.createElementNS(NS, n); for (const v in a) q2.setAttribute(v, a[v]); return par.appendChild(q2), q2; };
  g || (g = document.createElementNS(NS, "svg"), g.setAttribute("class", `${s}-ptsvg`), P.appendChild(g), g.addEventListener("pointerdown", glcPtDown), g.addEventListener("dblclick", (ev) => { ev.stopPropagation(); const d = ev.target.dataset; d.p && glcPtKind(E.id, d.p); }));
  g.replaceChildren(), g.setAttribute("viewBox", `0 0 ${t.w} ${t.h}`), Object.assign(g.style, { left: `${t.x * z}px`, top: `${t.y * z}px`, width: `${t.w * z}px`, height: `${t.h * z}px`, transform: `rotate(${t.rot || 0}deg) scale(${t.flipX ? -1 : 1},${t.flipY ? -1 : 1})` });
  glcSub(t, !0).forEach((q2, si) => {
    const n = q2.pts.length;
    for (let j = 0; j < (q2.closed ? n : n - 1); j++) mk("path", { d: glcSubD([{ closed: !1, pts: [q2.pts[j], q2.pts[(j + 1) % n]] }]), class: "seg", "stroke-width": px, "data-g": `${si}:${j}` }), mk("path", { d: glcSubD([{ closed: !1, pts: [q2.pts[j], q2.pts[(j + 1) % n]] }]), class: "hit", "stroke-width": 9 * px, "data-g": `${si}:${j}` });
    q2.pts.forEach((a, j) => { const id = `${si}:${j}`; if (E.sel.includes(id)) for (const w of ["i", "o"]) a[w] && (mk("line", { x1: a.x, y1: a.y, x2: a.x + a[w][0], y2: a.y + a[w][1], class: "arm", "stroke-width": px }), mk("circle", { cx: a.x + a[w][0], cy: a.y + a[w][1], r: 3.5 * px, class: "hd", "stroke-width": px, "data-h": `${id}:${w}` })); });
    q2.pts.forEach((a, j) => { const id = `${si}:${j}`; mk("rect", { x: a.x - 3.5 * px, y: a.y - 3.5 * px, width: 7 * px, height: 7 * px, class: `pt${E.sel.includes(id) ? " on" : ""}`, "stroke-width": px, "data-p": id }); });
  });
}
const glcPtAt = (t, id) => { const [a, b] = id.split(":").map(Number); return t.props.sub[a]?.pts[b]; };
function glcPtDown(ev) {
  const E = p._glcPt, t = E && Wt(E.id), d = ev.target.dataset;
  if (!t || ev.button) return;
  ev.stopPropagation(), ev.preventDefault();
  const M = ev.currentTarget.getScreenCTM().inverse(), at = (q2) => { const o = new DOMPoint(q2.clientX, q2.clientY).matrixTransform(M); return [o.x / t.w, o.y / t.h]; }, p0 = at(ev), before = JSON.stringify(p.doc);
  let moved = !1, move = null;
  if (d.h) { const [a, b, w] = d.h.split(":"), q2 = t.props.sub[a].pts[b], o = w === "i" ? "o" : "i"; move = (v, k2) => { q2[w] = [T(v[0] - q2.x, 6), T(v[1] - q2.y, 6)], q2[o] && !k2.altKey && !q2.free ? q2[o] = [-q2[w][0], -q2[w][1]] : k2.altKey && (q2.free = !0); }; }
  else {
    let id = d.p;
    if (d.g) { const [a, b] = d.g.split(":").map(Number); glcPtInsert(t, a, b, p0), id = `${a}:${b + 1}`, moved = !0; }
    if (!id) return;
    E.sel = ev.shiftKey ? E.sel.includes(id) ? E.sel.filter((q2) => q2 !== id) : [...E.sel, id] : E.sel.includes(id) ? E.sel : [id];
    const S = E.sel.map((q2) => glcPtAt(t, q2)).filter(Boolean).map((q2) => [q2, q2.x, q2.y]);
    move = (v, k2) => { let dx = v[0] - p0[0], dy = v[1] - p0[1]; k2.shiftKey && (Math.abs(dx * t.w) > Math.abs(dy * t.h) ? dy = 0 : dx = 0), S.forEach(([q2, x, y]) => { q2.x = T(x + dx, 6), q2.y = T(y + dy, 6); }); };
  }
  const paint = () => { const el2 = p.ui.itemEls.get(t.id); Te(), el2 && 0; }, mv = (k2) => { moved = !0, move(at(k2), k2), paint(), glcPtDraw(); }, up = () => {
    removeEventListener("pointermove", mv, !0), removeEventListener("pointerup", up, !0);
    if (moved) p.history.push(before), p.history.length > 100 && p.history.shift(), p.future = [], glcPtFit(t), Ft(), K();
    glcPtDraw(), gt();
  };
  addEventListener("pointermove", mv, !0), addEventListener("pointerup", up, !0), glcPtDraw();
}
function glcPtInsert(t, si, j, at) {
  const S = t.props.sub[si], a = S.pts[j], b = S.pts[(j + 1) % S.pts.length], c = [a.x + (a.o?.[0] || 0), a.y + (a.o?.[1] || 0)], d = [b.x + (b.i?.[0] || 0), b.y + (b.i?.[1] || 0)], cur = a.o || b.i, f = (v) => { const m = 1 - v; return cur ? [m * m * m * a.x + 3 * m * m * v * c[0] + 3 * m * v * v * d[0] + v * v * v * b.x, m * m * m * a.y + 3 * m * m * v * c[1] + 3 * m * v * v * d[1] + v * v * v * b.y] : [a.x + (b.x - a.x) * v, a.y + (b.y - a.y) * v]; };
  let v = 0.5, bd = 1 / 0;
  for (let i = 1; i < 100; i++) { const q2 = f(i / 100), l = Math.hypot((q2[0] - at[0]) * t.w, (q2[1] - at[1]) * t.h); l < bd && (bd = l, v = i / 100); }
  const L = (p2, q2) => [p2[0] + (q2[0] - p2[0]) * v, p2[1] + (q2[1] - p2[1]) * v], m = f(v), n = { x: m[0], y: m[1] };
  if (cur) { const A = [a.x, a.y], B = [b.x, b.y], q0 = L(A, c), q1 = L(c, d), q2 = L(d, B), r0 = L(q0, q1), r1 = L(q1, q2); a.o = [q0[0] - a.x, q0[1] - a.y], b.i = [q2[0] - b.x, q2[1] - b.y], n.i = [r0[0] - n.x, r0[1] - n.y], n.o = [r1[0] - n.x, r1[1] - n.y]; }
  S.pts.splice(j + 1, 0, n);
}
// Corner to smooth and back.
function glcPtKind(id, pid, want) {
  const t = Wt(id), [a, b] = pid.split(":").map(Number), S = t?.props.sub[a], q2 = S?.pts[b];
  if (!q2) return;
  const soft = want ?? !(q2.i || q2.o);
  D(() => {
    if (!soft) return delete q2.i, delete q2.o, void delete q2.free;
    const n = S.pts.length, l = S.pts[b - 1] || (S.closed ? S.pts[n - 1] : q2), r = S.pts[b + 1] || (S.closed ? S.pts[0] : q2), v = [(r.x - l.x) / 6, (r.y - l.y) / 6];
    q2.o = v, q2.i = [-v[0], -v[1]], delete q2.r, delete q2.free;
  }), glcPtDraw(), gt();
}
function glcPtDelete() {
  const E = p._glcPt, t = E && Wt(E.id);
  if (!t || !E.sel.length) return;
  const L = Ut(t.props.sub);
  E.sel.forEach((q2) => { const [a, b] = q2.split(":").map(Number); L[a].pts[b] = null; });
  const N = L.map((q2) => ({ ...q2, pts: q2.pts.filter(Boolean) })).filter((q2) => q2.pts.length > 1);
  if (!N.length) return glcPtStop(), cr();
  D(() => { t.props.sub = N, glcPtFit(t); }), E.sel = [], glcPtDraw(), gt();
}
function glcDrawInit() {
  const C = p.ui.canvas;
  if (!C || C._glcDraw) return;
  C._glcDraw = 1;
  C.addEventListener("pointerdown", (ev) => { p._glcPt && !ev.target.closest(`.${s}-ptsvg`) && ev.button === 0 && !p.spaceDown && glcPtStop(); }, !0);
  C.addEventListener("dblclick", (ev) => { const t = Rt()[0]; !p._glcPt && p.tool === "select" && t && p.selection.length === 1 && glcDrawn(t) && ev.target.closest(`.${s}-item[data-id="${t.id}"],.${s}-selbox`) && (ev.stopPropagation(), glcPtStart(t)); }, !0);
  document.addEventListener("keydown", (ev) => {
    if (!p.open || !p.ui.root?.isConnected) return;
    const a = document.activeElement;
    if (a && (/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName) || a.isContentEditable)) return;
    const k2 = ev.key.toLowerCase(), mod = ev.ctrlKey || ev.metaKey, stop = () => { ev.preventDefault(), ev.stopImmediatePropagation(); };
    if (mod && ev.altKey && ev.code === "KeyC") return stop(), glcCopyStyle();
    if (mod && ev.altKey && ev.code === "KeyV") return stop(), glcPasteStyle();
    if (mod && !ev.altKey && k2 === "e" && Rt().some(glcDrawn)) return stop(), glcAct("flatten");
    if (p._glcCrop && (k2 === "escape" || k2 === "enter")) return stop(), glcCropStop();
    if (p._glcPt) { if (k2 === "escape" || k2 === "enter") return stop(), glcPtStop(); if (k2 === "delete" || k2 === "backspace") return stop(), glcPtDelete(); }
    else if (k2 === "enter" && Rt().length === 1 && glcDrawn(Rt()[0])) return stop(), glcPtStart(Rt()[0]);
  }, !0);
}

// ---------------------------------------------------------------- drawing: panels
const glcRe = () => { K(), gt(); };
function glcMini(ic, title, fn, on) { const b = q(ic, title, fn, `${s}-qbtn`); return on && b.classList.add("active"), b; }
function glcDrawSecs(t) {
  const e = t.props, i = (q2) => `props.${q2}`, r = t.type === "shape" ? glcShDef(t) : null, L = glcSub(t, !0), open = L.some((q2) => !q2.closed), closed = L.some((q2) => q2.closed), rect = glcIsRect(t), out = [], g2 = (...a) => u("div", { class: `${s}-grid2` }, ...a), get = (q2, v) => (e[q2] ??= v, q2);
  if (p._glcPt?.id === t.id) {
    const S = p._glcPt.sel, a = S.length ? glcPtAt(t, S[0]) : null, all = (f) => D(() => { S.map((q2) => glcPtAt(t, q2)).filter(Boolean).forEach(f), 0; });
    const rad = u("input", { type: "number", class: `${s}-input`, min: 0, step: 0.5, value: a?.r ?? "" });
    rad.addEventListener("change", () => { all((q2) => { const v = parseFloat(rad.value); v > 0 ? q2.r = v : delete q2.r; }), glcPtDraw(); });
    out.push(nt("Shape points", [u("div", { class: `${s}-btnrow` }, Ot("Corner", () => [...S].forEach((q2) => glcPtKind(t.id, q2, !1)), {}), Ot("Smooth", () => [...S].forEach((q2) => glcPtKind(t.id, q2, !0)), {}), Ot("Delete", glcPtDelete, {})), a && !a.i && !a.o ? k("Point radius", u("span", { class: `${s}-unitwrap` }, rad, u("span", { class: `${s}-unit` }, "mm"))) : null, L.length === 1 ? Ot(L[0].closed ? "Open the path" : "Close the path", () => { D(() => { e.sub[0].closed = !e.sub[0].closed, e.closed = e.sub[0].closed; }), glcPtDraw(); }, {}) : null, Ot("Done", glcPtStop, { primary: !0 }), u("p", { class: `${s}-muted` }, "Drag points and handles. Click a line to add a point, double-click a point to change corner and smooth, Alt drags one handle, Delete removes.")]));
  }
  const gal = r ? nt("Shape", [_r("shape", e.shape, (a) => D(() => { e.shape = a; for (const q2 of ["count", "ratio", "corners", "sides", "arcStart", "arcSweep", "arcInner"]) delete e[q2]; }))], !1) : null;
  const S = [];
  if (r?.ellipse) { const a = glcArcOf(e); e.arcStart ??= a.start, e.arcSweep ??= a.sweep, e.arcInner ??= a.inner, S.push(k("Start", se(t, i("arcStart"), 0, 360, 1)), k("Sweep", se(t, i("arcSweep"), 1, 360, 1)), k("Ring", se(t, i("arcInner"), 0, 95, 1))); }
  if (r?.poly || r?.star) S.push(k(r.star ? "Points" : "Sides", G(t, i(get("count", r.poly || r.star[0])), { min: 3, max: 60, step: 1 })));
  if (r?.star) S.push(k("Ratio", se(t, i(get("ratio", Math.round(r.star[1] * 100))), 5, 100, 1)));
  if (t.type === "path" && !e.sub) S.push(u("div", { class: `${s}-row ${s}-wrap` }, Z(t, i("closed"), "Closed", { after: glcRe }), Z(t, i("smooth"), "Smooth curve")));
  if (e.bool) S.push(k("Combine", vt(t, i("bool.how"), [["union", "Union"], ["subtract", "Subtract"], ["intersect", "Intersect"], ["exclude", "Exclude"]], { onSet: (v) => glcBoolSet(t, v) })), Ot("Separate the shapes", () => glcBoolFree(t), {}));
  S.push(u("div", { class: `${s}-btnrow` }, Ot("Edit points", () => glcPtStart(t), { iconName: "pen" }), null));
  out.push(glcFpLook(t, L, rect));
  closed && out.push(glcFpFill(t));
  out.push(glcFpStroke(t, L, rect));
  out.push(nt(r ? "Shape settings" : "Drawing", S)), gal && out.push(gal);
  out.push(nt("Scale", glcStyleBtns(), !1));
  return out;
}
function glcStyleBtns() {
  const f = u("input", { type: "number", class: `${s}-input`, min: 1, max: 1000, step: 10, value: 100 });
  f.addEventListener("change", () => { const v = parseFloat(f.value); v > 0 && v !== 100 && glcScaleSel(v / 100), f.value = 100; });
  return [k("Scale all", u("span", { class: `${s}-unitwrap` }, f, u("span", { class: `${s}-unit` }, "%")))];
}
// Several items at once: one scale, and every colour in use.
function glcMultiSecs(S) {
  const out = [], uses = new Map(), add = (o, q2) => { const v = o?.[q2]; typeof v === "string" && /^#[0-9a-f]{6}$/i.test(v) && (uses.has(v.toLowerCase()) || uses.set(v.toLowerCase(), []), uses.get(v.toLowerCase()).push([o, q2])); };
  for (const t of S) { const e = t.props; glcDrawn(t) && (add(e, "fill"), ["gradient", "radial", "angular", "diamond"].includes(e.fillType) && add(e, "fill2"), add(e, "stroke"), (e.fills || []).forEach((f) => add(f, "fill")), (e.strokes || []).forEach((f) => add(f, "stroke"))), add(e, "background"); for (const q2 of Object.keys(e)) /font$/i.test(q2) && add(e[q2], "color"); }
  if (uses.size) out.push(nt("Selection colours", [...uses].slice(0, 12).map(([c, L]) => { const h = { c }; return k(`${L.length} use${L.length > 1 ? "s" : ""}`, (() => { const b = u("input", { type: "color", class: `${s}-selcol`, value: c }); return b.addEventListener("change", () => D(() => { L.forEach(([o, q2]) => { o[q2] = b.value; }); })), b; })(), u("span", { class: `${s}-muted` }, h.c.toUpperCase())); })));
  return out.push(nt("Scale", glcStyleBtns())), out;
}

// ---------------------------------------------------------------- text: type settings
const GLC_OT = [["tnum", "Tabular figures"], ["onum", "Old-style figures"], ["frac", "Fractions"], ["zero", "Slashed zero"], ["dlig", "Extra ligatures"], ["ss01", "Alternate set 1"], ["noliga", "No ligatures"], ["nokern", "No kerning"]];
const glcOtAttr = (f) => { const a = GLC_OT.filter(([q2]) => f.ot?.[q2]).map(([q2]) => q2 === "noliga" ? "'liga' 0" : q2 === "nokern" ? "'kern' 0" : `'${q2}' 1`); return a.length ? `style="font-feature-settings:${a.join(",")}"` : ""; };
function glcTextCurveL(t) {
  const e = t.props;
  if (e.tp) return glcSub({ ...t, type: "path", props: { sub: e.tp } }, !0);
  const a = X(e.curve, -100, 100) / 100, w = t.w, h = t.h, th = Math.abs(a) * Math.PI * 0.98, R = w / 2 / Math.sin(Math.min(th, Math.PI) / 2 || 0.01), sg = Math.min(R, w * 4) - Math.sqrt(Math.max(0, R * R - w * w / 4)) * (th > Math.PI ? -1 : 1), y = h / 2 + (a > 0 ? sg / 2 : -sg / 2);
  return glcParseD(`M0,${y}A${R},${R} 0 0 ${a > 0 ? 1 : 0} ${w},${y}`);
}
function glcTextOnPath(t) {
  const e = t.props, f = e.font, V = f.size * ct, P0 = glcPoly(glcTextCurveL(t), 24)[0], P = P0.closed ? [...P0, P0[0]] : P0, S = [0], str = String(ts(Me(e.text, t), e.textCase)).replace(/\*\*/g, "").replace(/\s*\n\s*/g, " ");
  e.tpFlip && P.reverse();
  for (let i = 1; i < P.length; i++) S.push(S[i - 1] + glcPl(P[i - 1], P[i]));
  const len = S[S.length - 1], W = Mt(str, f), s0 = (e.align === "center" ? (len - W) / 2 : e.align === "right" ? len - W : 0) + (e.tpOff || 0) / 100 * len, dy = e.tpShift || 0, G2 = [];
  let j = 1;
  for (let i = 0, ch = [...str], pre = ""; i < ch.length; i++) {
    const a = Mt(pre, f); pre += ch[i];
    const b = Mt(pre, f), m = s0 + (a + b) / 2;
    if (m < -1e-6 || m > len + 1e-6) continue;
    for (j = 1; j < S.length - 1 && S[j] < m;) j++;
    const A = P[j - 1], B = P[j], v = (m - S[j - 1]) / (S[j] - S[j - 1] || 1), an = Math.atan2(B[1] - A[1], B[0] - A[0]);
    ch[i].trim() && G2.push(`<text x="${GLC_R3(-(b - a) / 2)}" y="${GLC_R3(-dy)}" transform="translate(${GLC_R3(A[0] + (B[0] - A[0]) * v)} ${GLC_R3(A[1] + (B[1] - A[1]) * v)}) rotate(${T(an * 180 / Math.PI, 2)})">${O(ch[i])}</text>`);
  }
  const o = G2.join("");
  return void V, `${e.halo ? `<g ${bt(f)} ${Jo(e)}>${o}</g>` : ""}<g ${bt(f)}>${o}</g>`;
}
// Cuts the text to a number of lines and ends it with an ellipsis.
function glcTrunc(L, n, f, w) {
  if (!(n > 0) || L.length <= n) return;
  L.length = n;
  const a = L[n - 1];
  a.end = !0, a.t = a.t.replace(/[\s.,;:]+$/, "");
  while (w > 0 && a.t.length > 1 && Mt(`${a.t}…`, f) > w) a.t = a.t.slice(0, -1).trimEnd();
  a.t += "…";
}
function glcTextSecs(t) {
  const e = t.props, i = (q2) => `props.${q2}`, f = e.font, g2 = (...a) => u("div", { class: `${s}-grid2` }, ...a);
  e.list ||= { kind: "none", style: "" }, e.indent ??= 0, e.maxLines ??= 0, e.curve ??= 0, f.ot ||= {}, e.blur ??= 0, e.underline ||= e.decoration === "underline" ? "single" : "none";
  return [nt("Text settings", [k("Max lines", G(t, i("maxLines"), { min: 0, step: 1 })),
    Z(t, i("vtrim"), "Trim to cap height and baseline"),
    u("div", { class: `${s}-row ${s}-wrap` }, ...GLC_OT.map(([q2, n]) => Z(t, i(`font.ot.${q2}`), n)))]),
  nt("Text on a curve", [e.tp ? null : k("Curve", se(t, i("curve"), -100, 100, 5)), e.tp || e.curve ? (e.tpOff ??= 0, e.tpShift ??= 0, g2(k("Along", G(t, i("tpOff"), { min: -100, max: 100, step: 1, unit: "%" })), k("Lift", G(t, i("tpShift"), { step: 0.5, unit: "mm" })))) : null, e.tp ? Z(t, i("tpFlip"), "Reverse direction") : null, e.tp ? Ot("Release from the path", () => D(() => { delete e.tp, e.tpOff = 0; }), {}) : null, Ot("Edit the text box", () => D(() => { e.curve = 0; }), {})].filter((a, j, A) => a && (j < A.length - 1))),
  nt("Text fill", [glcTxPaintRow(t), k("Blur", G(t, i("blur"), { min: 0, step: 0.1, unit: "mm" }))])];
}

// ---------------------------------------------------------------- drawing: ribbon
// Runs once the renderers exist.
function glcDrawBoot() {
ye.splice(ye.findIndex((q2) => q2.id === "ellipse") + 1, 0, { id: "arc", name: "Arc / ring", ellipse: !0 });
{ const S0 = Yt.shape, P0 = Yt.path; Yt.shape = (t, e) => (glcFig(t) ? glcFigure(t) : S0(t, e)), Yt.path = (t, e) => (glcFig(t) ? glcFigure(t) : P0(t, e)); }
{
  const X0 = Yt.text;
  Yt.text = (t, e) => {
    const r = t.props;
    let o = r.tp || r.curve ? glcTextOnPath(t) : X0(t, e);
    const id = `tg${t.id.replace(/[^\w]/g, "")}`, g = r.font && glcTxPaint(t, id);
    if (g) { const q2 = `fill="url(#${id})"`; o = `<defs>${g}</defs>${o.split(`fill="${O(r.font.color)}"`).join(q2)}`; }
    else if (r.fontFill2 && r.font?.color) { const a = { ...t, props: { ...r, font: { ...r.font, fillType: "gradient", stops: [{ o: 0, c: r.font.color, a: 1 }, { o: 100, c: r.fontFill2, a: 1 }], gradientAngle: (r.fontFillAngle || 0) + 90 } } }; o = `<defs>${glcTxPaint(a, id)}</defs>${o.split(`fill="${O(r.font.color)}"`).join(`fill="url(#${id})"`)}`; }
    return r.blur > 0 ? `<defs><filter id="tb${t.id.replace(/[^\w]/g, "")}" x="-30%" y="-50%" width="160%" height="200%"><feGaussianBlur stdDeviation="${T(r.blur, 3)}"/></filter></defs><g filter="url(#tb${t.id.replace(/[^\w]/g, "")})">${o}</g>` : o;
  };
}
GLC_DRAWT[1][1].push(["act", "textpath", "Text on path", "", '<path d="M8 6V4h8v2M12 4v8"/><path d="M3 19c5-5 13-5 18 0"/>']);
GLC_DRAWT[0][1].splice(2, 0, ["shape", "arc", "Arc", "", '<path d="M12 4a8 8 0 1 0 8 8h-4a4 4 0 1 1-4-4z"/>']);
GLC_DRAWT.push(["Combine", [["act", "union", "Union", "", '<path d="M4 4h11v5h5v11H9v-5H4z"/>'], ["act", "subtract", "Subtract", "", '<path d="M4 4h11v5H9v6H4z"/><path d="M12 20h8v-8" stroke-dasharray="2 2.5"/>'], ["act", "intersect", "Intersect", "", '<path d="M9 9h6v6H9z"/><path d="M6 15H4V4h11v2M18 9h2v11H9v-2" stroke-dasharray="2 2.5"/>'], ["act", "exclude", "Exclude", "", '<path d="M4 4h11v11H4zM9 9h11v11H9z"/>']]],
  ["Edit", [["act", "points", "Points", "Enter", '<path d="M6 17C6 9 11 7 17 7"/><path d="M4 15h4v4H4zM15 5h4v4h-4z"/>'], ["act", "flatten", "Flatten", "Ctrl+E", '<path d="M12 4v9M8 9.500l4 4 4-4M4 19h16"/>'.replace("9.500", "9.5")], ["act", "outline", "Outline", "", '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/>'], ["act", "mask", "Mask", "", '<rect x="4" y="4" width="16" height="16"/><circle cx="12" cy="12" r="4.5"/>'], ["act", "copy", "Copy style", "Ctrl+Alt+C", '<path d="M5 4h12v5H5zM17 6h3v6h-8v3M10.5 15h3v5h-3z"/>'], ["act", "paste", "Paste style", "Ctrl+Alt+V", '<path d="M6 5h12v15H6zM9 3h6v4H9z"/><path d="M9 13h6"/>']]]);

}
