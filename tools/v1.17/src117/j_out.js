// ---------------------------------------------------------------- vector PDF: what PDF cannot draw becomes a sharp image
// Filters, masks, hatches and letters with a gradient are drawn by the browser at the chosen resolution; the rest stays vector.
async function glcPdfFlat(root, dpi) {
  const NS = "http://www.w3.org/2000/svg", ids = new Map([...root.querySelectorAll("[id]")].map((e) => [e.id, e])), hid = "defs,clipPath,mask,pattern,symbol,marker";
  const ref = (v) => /url\(["']?#([^)"']+)/.exec(v || "")?.[1], kind = (e, a) => ids.get(ref(e.getAttribute(a) || e.style?.[a]))?.tagName || "";
  const fam = (e) => { for (let x = e; x?.getAttribute; x = x.parentNode) { const v = x.getAttribute("font-family"); if (v) return v.split(",")[0].replace(/["']/g, "").trim(); } return ""; }, base = /^(|arial|helvetica|times( new roman)?|courier( new)?|(sans-)?serif|monospace)$/i;
  const need = (e) => e.tagName === "text" && !base.test(fam(e)) || ref(e.getAttribute("filter") || e.style?.filter) || ref(e.getAttribute("mask") || e.style?.mask) || kind(e, "fill") === "pattern" || kind(e, "stroke") === "pattern" || /^(text|tspan)$/.test(e.tagName) && /Gradient/.test(kind(e, "fill") + kind(e, "stroke"));
  const deps = (html, S = new Map()) => { for (const m of html.matchAll(/url\((?:&quot;|["'])?#([^)"'&]+)|href="#([^"]+)"/g)) { const id = m[1] || m[2], n = ids.get(id); n && !S.has(id) && (S.set(id, n.outerHTML), deps(n.outerHTML, S)); } return S; };
  const inv = root.getScreenCTM().inverse(), L = [...root.querySelectorAll("*")].filter((e) => !e.closest(hid) && need(e));
  let css = null;
  for (let e of L) {
    if (!root.contains(e)) continue;
    e.tagName === "tspan" && (e = e.closest("text"));
    const b = e.getBBox(), fl = ref(e.getAttribute("filter") || e.style?.filter);
    if (!(b.width > 0 || b.height > 0)) continue;
    const M = inv.multiply(e.getScreenCTM()), k2 = Math.sqrt(Math.abs(M.a * M.d - M.b * M.c)) || 1, pad = (fl ? X(Math.max(b.width, b.height) * 0.25 * k2, 6, 40) : 2) / k2, x = b.x - pad, y = b.y - pad, w = b.width + 2 * pad, h = b.height + 2 * pad;
    const z = Math.min(k2 / 25.4 * dpi, 9000 / Math.max(w, h)), c = e.cloneNode(!0), html = (c.removeAttribute("transform"), new XMLSerializer().serializeToString(c)), hasT = /<text/.test(html);
    hasT && css === null && (css = await no(Cn().filter(kr)).catch(() => "") || "");
    const cv = document.createElement("canvas"), im = new Image();
    cv.width = Math.max(1, Math.round(w * z)), cv.height = Math.max(1, Math.round(h * z));
    const url = URL.createObjectURL(new Blob([`<svg xmlns="${NS}" xmlns:xlink="http://www.w3.org/1999/xlink" width="${cv.width}" height="${cv.height}" viewBox="${x} ${y} ${w} ${h}" preserveAspectRatio="none"><defs>${hasT && css ? `<style>${css}</style>` : ""}${[...deps(html).values()].join("")}</defs>${html}</svg>`], { type: "image/svg+xml;charset=utf-8" }));
    const ok = await new Promise((r) => { im.onload = () => r(!0), im.onerror = () => r(!1), im.src = url; });
    if (ok) {
      cv.getContext("2d").drawImage(im, 0, 0, cv.width, cv.height);
      const n = document.createElementNS(NS, "image");
      for (const [a, v] of Object.entries({ x, y, width: w, height: h, preserveAspectRatio: "none", href: cv.toDataURL("image/png") })) n.setAttribute(a, v);
      e.getAttribute("transform") && n.setAttribute("transform", e.getAttribute("transform")), e.replaceWith(n);
    }
    URL.revokeObjectURL(url);
  }
  for (const t of root.querySelectorAll("text[dominant-baseline]")) {
    let f = 0; for (let e = t; e?.getAttribute && !f; e = e.parentNode) f = parseFloat(e.getAttribute("font-size")) || 0;
    const v = t.getAttribute("dominant-baseline"), d = (f || 3) * (/central|middle/.test(v) ? 0.35 : v === "hanging" ? 0.8 : 0);
    t.removeAttribute("dominant-baseline"), d && (t.hasAttribute("y") ? t.setAttribute("y", T(Number(t.getAttribute("y")) + d, 4)) : t.setAttribute("transform", `${t.getAttribute("transform") || ""} translate(0 ${T(d, 4)})`.trim()));
  }
}
// Class limits in a legend: as many decimals as the numbers need.
function glcLegN(v, all) {
  const n = all.map(Number).filter(Number.isFinite), q2 = [...n].sort((a, b) => a - b), st = q2.slice(1).reduce((m, x, i) => x > q2[i] ? Math.min(m, x - q2[i]) : m, Infinity);
  let d = 5; for (let i = 0; i < 5; i++) if (n.every((x) => Math.abs(x - T(x, i)) < 1e-9 * Math.max(1, Math.abs(x)))) { d = i; break; }
  return Lt(v, Number.isFinite(st) ? Math.min(d, st >= 20 ? 0 : X(Math.ceil(-Math.log10(st)) + 1, 0, 5)) : Math.min(d, 2));
}
