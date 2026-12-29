
// ---------------------------------------------------------------- rulers
function glcRulerDraw() {
  p._glcPt && glcPtDraw();
  if (!p.ui.rTop || !p.doc) return;
  const dpr = window.devicePixelRatio || 1, sc = p.ui.scroll, z = p.zoom, cs = getComputedStyle(p.ui.root), ink = cs.getPropertyValue("--glc-muted-fg").trim() || "#6b7280", fg = cs.getPropertyValue("--glc-fg").trim() || "#111827", bg = cs.getPropertyValue("--glc-panel").trim() || "#f8fafc";
  const big = [1, 2, 5, 10, 20, 25, 50, 100, 200, 500].find((x) => x * z >= 21) || 1e3, sub = [10, 5, 2].find((n) => big / n * z >= 3.5) || 1, small = big / sub, gd = p.doc.page.showGuides === !1 ? { v: [], h: [] } : p.doc.page.guides || { v: [], h: [] };
  for (const [cv, top] of [[p.ui.rTop, !0], [p.ui.rLeft, !1]]) {
    const w = cv.clientWidth, h = cv.clientHeight;
    if (!w || !h) continue;
    cv.width = w * dpr, cv.height = h * dpr;
    const g = cv.getContext("2d"), o = top ? ae - sc.scrollLeft : ae - sc.scrollTop, len = top ? w : h, th = top ? h : w, rect = (a, b, c, d) => top ? g.fillRect(a, b, c, d) : g.fillRect(b, a, d, c);
    g.setTransform(dpr, 0, 0, dpr, 0, 0), g.fillStyle = bg, g.fillRect(0, 0, w, h), g.fillStyle = ink, g.font = "9px system-ui, sans-serif", g.textBaseline = "alphabetic";
    const i0 = Math.floor(-o / z / small), i1 = Math.ceil((len - o) / z / small);
    for (let i = i0; i <= i1; i++) {
      const at = Math.round(o + i * small * z), major = i % sub === 0, mid = sub % 2 === 0 && i % (sub / 2) === 0;
      g.globalAlpha = major ? 1 : 0.6, rect(at, th - (major ? 7 : mid ? 5 : 3), 1, major ? 7 : mid ? 5 : 3);
      if (!major) continue;
      const tx = String(T(i * small, 1));
      if (top) g.textAlign = "center", g.fillText(tx, at + 0.5, 9.5);
      else g.save(), g.translate(9.5, at + 0.5), g.rotate(-Math.PI / 2), g.textAlign = "center", g.fillText(tx, 0, 0), g.restore();
    }
    g.globalAlpha = 1, g.fillStyle = fg;
    for (const q2 of top ? gd.v : gd.h) { const a = o + q2 * z + 0.5; g.beginPath(), top ? (g.moveTo(a - 4.5, th - 7), g.lineTo(a + 4.5, th - 7), g.lineTo(a, th)) : (g.moveTo(th - 7, a - 4.5), g.lineTo(th - 7, a + 4.5), g.lineTo(th, a)), g.closePath(), g.fill(); }
  }
}
// Hover shows where the guide will fall; a click on the ruler drops it, a drag into the page pulls out the other direction.
function glcRulerInit() {
  glcTidyInit();
  glcDrawInit();
  glcAccent(), new MutationObserver(glcAccent).observe(document.documentElement, { attributes: !0, attributeFilter: ["class", "style", "data-theme"] });
  const tl = p.ui.root.querySelector(`.${s}-topl`), sv = p.ui.root.querySelector(`.${s}-topr [title^="Save layout"]`), un = tl?.querySelector('[title^="Undo"]');
  sv && un && tl.insertBefore(sv, un);
  const stg = p.ui.rTop.parentElement;
  const drop = (ax, at, ev) => { const L = pl()[ax], i = L.findIndex((x) => Math.abs(x - at) * p.zoom <= 6); if (i < 0) return !1; ev.preventDefault(), ev.stopPropagation(), D(() => { L.splice(i, 1); }), Pe(); return !0; };
  for (const type of ["contextmenu", "dblclick"]) {
    stg.addEventListener(type, (ev) => { const g = ev.target.closest?.(`.${s}-uguide`); g && drop(g.dataset.axis, Qe(ev)[g.dataset.axis === "v" ? 0 : 1], ev); }, !0);
    p.ui.rTop.addEventListener(type, (ev) => { drop("v", Qe(ev)[0], ev) || ev.preventDefault(); }), p.ui.rLeft.addEventListener(type, (ev) => { drop("h", Qe(ev)[1], ev) || ev.preventDefault(); });
  }
  for (const [cv, ax] of [[p.ui.rTop, "v"], [p.ui.rLeft, "h"]]) {
    const top = ax === "v", hint = u("div", { class: `${s}-rhint ${ax}`, hidden: !0 }, u("i"), u("b"));
    stg.appendChild(hint), cv.title = "";
    cv.setAttribute("aria-label", top ? "Ruler: click to add a vertical guide, drag down for a horizontal guide" : "Ruler: click to add a horizontal guide, drag right for a vertical guide");
    const pos = (ev) => { const q2 = Qe(ev)[top ? 0 : 1], g = p.doc.page; return ev.altKey ? T(q2, 2) : g.snapGrid && g.gridSize > 0 ? Math.round(q2 / (g.gridSize / 2)) * (g.gridSize / 2) : Math.round(q2); };
    const show = (ev) => {
      const v = pos(ev), pr = p.ui.paper.getBoundingClientRect(), sr2 = stg.getBoundingClientRect(), cr = cv.getBoundingClientRect(), a = (top ? pr.left - sr2.left : pr.top - sr2.top) + v * p.zoom, b = top ? cr.bottom - sr2.top : cr.right - sr2.left;
      hint.hidden = !1, hint.lastChild.textContent = `${v} mm`, hint.style[top ? "left" : "top"] = `${a}px`, hint.style[top ? "top" : "left"] = `${b - 7}px`, p.ui.pos.textContent = `${top ? "x" : "y"} ${v} mm`;
      return v;
    }, hide = () => { hint.hidden = !0; };
    let down = !1;
    cv.addEventListener("pointermove", (ev) => {
      if (down) { const r2 = cv.getBoundingClientRect(); if (top ? ev.clientY > r2.bottom + 3 : ev.clientX > r2.right + 3) return down = !1, hide(), Ua(ev, top ? "h" : "v"); }
      (down || !ev.buttons) && show(ev);
    });
    cv.addEventListener("pointerleave", () => down || hide());
    cv.addEventListener("pointerdown", (ev) => { ev.button || (down = !0, cv.setPointerCapture?.(ev.pointerId), show(ev)); });
    cv.addEventListener("pointercancel", () => { down = !1, hide(); });
    cv.addEventListener("pointerup", (ev) => { if (!down) return; down = !1; const v = pos(ev); hide(); if (pl()[ax].some((x) => Math.abs(x - v) * p.zoom <= 4)) return; D(() => { const g = pl(); g[ax].includes(v) || g[ax].push(v), p.doc.page.showGuides = !0; }), Pe(); });
  }
}

// ---------------------------------------------------------------- long help text lives behind an info icon
function glcTidy(root) {
  for (const x of root.querySelectorAll(`p.${s}-muted:not([data-tidy]),p.${s}-flyhint:not([data-tidy]),p.${s}-hint:not([data-tidy])`)) {
    const tx = x.textContent.trim();
    if (!tx) continue;
    x.dataset.tidy = "1";
    const box = x.closest(`.${s}-secbody,.${s}-dlgbody,.${s}-flybody`) || x.parentElement;
    if (tx.length < 34 || x.querySelector("a,button,input") || !box?.querySelector("input,select,button,textarea")) continue;
    const sec = x.closest(`.${s}-sec`), head = sec?.querySelector(":scope>summary") || x.closest(`.${s}-dlg`)?.querySelector(`.${s}-dlgtitle`) || (x.closest(`.${s}-flyout`) ? x.closest(`.${s}-flyout`).querySelector(`.${s}-flytitle`) : null);
    x.style.display = "none";
    if (!head) { const pr = x.previousElementSibling; pr && !pr.title && (pr.title = tx); continue; }
    let ic = head.querySelector(`:scope>.${s}-info`);
    ic || (ic = u("span", { class: `${s}-info`, role: "img", html: glcIco('<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.6v.2"/>', 14) }), ic.addEventListener("click", (e) => { e.preventDefault(), e.stopPropagation(); }), head.appendChild(ic));
    const L = ic.title ? ic.title.split("\n") : [];
    L.includes(tx) || L.push(tx), ic.title = L.join("\n"), ic.setAttribute("aria-label", ic.title);
  }
}
function glcTidyInit() {
  const R = p.ui.root, rt2 = R.querySelector(`.${s}-right`), go = (n) => { try { glcTidy(n); } catch (z) { console.warn("[Layout Composer] tidy", z); } };
  rt2 && (new MutationObserver(() => go(rt2)).observe(rt2, { childList: !0, subtree: !0 }), go(rt2));
  new MutationObserver((M) => { for (const m of M) for (const n of m.addedNodes) n.nodeType === 1 && go(n); }).observe(R, { childList: !0 });
}

// One family of plain outline icons for the right rail.
Object.assign(GLC_RAILICONS, {
  props: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',
  paper: '<path d="M4 6h16v12H4z"/>',
  legend: '<path d="M4 5h4v4H4zM4 15h4v4H4zM12 7h8M12 17h8"/>',
  tpl: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 11h6v6H9z"/>',
  layer: '<path d="m12 4 9 5-9 5-9-5zM3 14l9 5 9-5"/>',
  fx: '<circle cx="12" cy="12" r="8"/><path d="M12 4v16M12 8h7M12 12h8M12 16h7"/>',
  icons: '<path d="M12 21c4-4.5 6-7.5 6-11a6 6 0 0 0-12 0c0 3.5 2 6.5 6 11z"/><circle cx="12" cy="10" r="2"/>'
});

// Effect samples: one plain grey plate, so only the effect itself differs.
function glcFrameThumb(nm) {
  const id = `ft${(glcFrameThumb.n = (glcFrameThumb.n || 0) + 1)}`, r = (x, y, w, h, a) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" ${a}/>`, F = "#b4bcc7", bl = `filter="url(#${id})"`, clip = `clip-path="url(#${id}c)"`, base = r(28, 12, 44, 28, `fill="${F}"`), ring = (c, w) => `<g ${clip}>${r(28, 12, 44, 28, `fill="none" stroke="${c}" stroke-width="${w}" ${bl}`)}</g>`;
  const o = { "Soft shadow": r(30, 15, 44, 28, `fill="#1f2937" opacity=".45" ${bl}`) + base, Floating: `<ellipse cx="50" cy="46" rx="21" ry="3" fill="#1f2937" opacity=".5" ${bl}/>` + r(28, 9, 44, 28, `fill="${F}"`), Raised: Array.from({ length: 6 }, (_, i) => r(33 - i, 17 - i, 44, 28, 'fill="#6b7684"')).join("") + base, Depressed: base + ring("#1f2937", 7), "Vignette white": base + ring("#ffffff", 14), "Vignette black": base + ring("#111827", 14), Glow: r(28, 12, 44, 28, `fill="#ffffff" stroke="#ffffff" stroke-width="8" ${bl}`) + base, Paper: base + `<g ${clip} fill="#6b7684">${Array.from({ length: 70 }, (_, i) => `<circle cx="${28 + (i * 37 % 89) / 2}" cy="${12 + (i * 53 % 57) / 2}" r=".55"/>`).join("")}</g>`, "Fade edges": r(32, 16, 36, 20, `fill="${F}" stroke="${F}" stroke-width="4" ${bl}`), "Round vignette": `<ellipse cx="50" cy="26" rx="21" ry="13" fill="${F}" ${bl}/>`, "Edge blur": r(28, 12, 44, 28, `fill="${F}" ${bl}`) + r(34, 17, 32, 18, `fill="${F}"`), "3D tile": `<ellipse cx="50" cy="46" rx="22" ry="3" fill="#1f2937" opacity=".4" ${bl}/>` + r(28, 14, 44, 29, 'rx="4" fill="#7c8796"') + r(28, 10, 44, 29, `rx="4" fill="${F}"`) }[nm] || base;
  return `<svg viewBox="0 0 100 54" width="100%" height="100%" preserveAspectRatio="xMidYMid slice"><defs><filter id="${id}" x="-40%" y="-60%" width="180%" height="220%"><feGaussianBlur stdDeviation="2.2"/></filter><clipPath id="${id}c"><rect x="28" y="12" width="44" height="28"/></clipPath></defs>${r(0, 0, 100, 54, `fill="${nm === "Glow" ? "#8a94a2" : "#eef0f3"}"`)}${o}</svg>`;
}

// Resize from any handle, also for rotated items. Dragging the height of an auto-height box makes it a fixed box.
function glcMinSize(t) { return glcDrawn(t) || t.type === "image" || t.type === "marker" || t.type === "icon" ? 0.2 : 1; }
function glcFixHeight(t) { const e = t.props; e.autoHeight && (e.autoHeight = !1), t.type === "text" && e.autoSize && e.autoSize !== "fixed" && (e.autoSize = "fixed"); }
function glcResize(ev, hd) {
  const t = Rt()[0];
  if (!t) return;
  const o = { x: t.x, y: t.y, w: t.w, h: t.h }, asp = o.w / o.h, before = JSON.stringify(p.doc), e = t.props, tx = t.type === "text", corner = hd.length === 2, m = glcMinSize(t), a = (t.rot || 0) * Math.PI / 180, cs = Math.cos(a), sn = Math.sin(a), cx = o.x + o.w / 2, cy = o.y + o.h / 2, base = tx && { size: e.font.size, padding: e.padding || 0, paraSpacing: e.paraSpacing || 0, indent: e.indent || 0, border: e.border?.width || 0 }, keepDef = ["text", "north", "image", "marker", "icon", "latex"].includes(t.type) && !e.tp;
  let done = !1;
  ur(ev, (d) => {
    let [f, g] = Qe(d);
    if (!a && !d.altKey) { const q2 = Ln(f, g, [t.id]); f = q2.x, g = q2.y, wr(q2.gx, q2.gy); }
    if (a) { const dx = f - cx, dy = g - cy; f = cx + dx * cs + dy * sn, g = cy - dx * sn + dy * cs; }
    let { x, y, w, h } = o;
    hd.includes("e") && (w = Math.max(m, f - o.x)), hd.includes("s") && (h = Math.max(m, g - o.y)), hd.includes("w") && (w = Math.max(m, o.x + o.w - f), x = o.x + o.w - w), hd.includes("n") && (h = Math.max(m, o.y + o.h - g), y = o.y + o.h - h);
    const keep = t.lockRatio || t.type === "north" || (corner && keepDef !== d.shiftKey);
    if (keep) {
      const byW = corner ? w / h > asp : /[ew]/.test(hd);
      byW ? h = w / asp : w = h * asp, hd.includes("w") && (x = o.x + o.w - w), hd.includes("n") && (y = o.y + o.h - h);
    }
    if (a) { const dx = x + w / 2 - cx, dy = y + h / 2 - cy; x = cx + dx * cs - dy * sn - w / 2, y = cy + dx * sn + dy * cs - h / 2; }
    Object.assign(t, { x: T(x, 3), y: T(y, 3), w: T(w, 3), h: T(h, 3) });
    if (tx) {
      const k2 = corner && keep ? w / o.w : 1;
      e.font.size = T(Math.max(0.5, base.size * k2), 2), e.padding = T(base.padding * k2, 3), e.paraSpacing = T(base.paraSpacing * k2, 3), e.indent = T(base.indent * k2, 3), e.border && (e.border.width = T(base.border * k2, 3));
      hd === "n" || hd === "s" || (corner && !keep) ? e.autoSize = "fixed" : e.autoSize === "width" && (e.autoSize = "height"), (hd === "e" || hd === "w") && (e.wrap = !0);
    } else /[ns]/.test(hd) && glcFixHeight(t);
    done = !0, Te([t.id, ...dh(t.id)]), ee(), Ee();
  }, () => { wr([], []), done && (p.history.push(before), p.future = [], t.type === "map" && e.scaleLock && (e.view.zoom = Ce(e.scaleLock, glcScLat(t))), Ft(), oe()); });
}
// Bright blue for what is active; another hue only when the GeoLibre palette has one.
function glcAccent() {
  const R = p.ui.root;
  if (!R) return;
  const m = /^\s*([\d.]+)[ ,]+([\d.]+)%/.exec(getComputedStyle(document.documentElement).getPropertyValue("--primary")), h = m ? +m[1] : 210, own = m && +m[2] >= 25 && (h < 190 || h > 260);
  R.style.setProperty("--glc-act", own ? `hsl(${h} ${Math.max(70, +m[2])}% 46%)` : "#0d99ff");
}

// Ribbon parts: a ticked word for on and off, one large button for an action, and small rows for the drawing tools.
function glcTick(lab, on, fn, tip) { const c = u("input", { type: "checkbox", checked: !!on }); return c.addEventListener("change", () => fn()), u("label", { class: `${s}-rtick`, title: tip || lab }, c, u("span", {}, lab)); }
function glcBig(lab, ic, fn, tip) { const b = u("button", { type: "button", class: `${s}-rbig`, title: tip || lab, html: `${glcIco(ic, 22)}<span>${O(lab)}</span>` }); return b.addEventListener("click", fn), b; }
function glcSmallTools(G) { for (const g of G) for (const b of g.querySelectorAll('[data-gt^="act:"]:not([data-gt="act:textpath"])')) { b.classList.remove(`${s}-rbig`), b.classList.add(`${s}-rsm`); if (g.querySelector(`.${s}-rcap`).textContent === "Edit") b.querySelector("svg")?.remove(); } }

const glcNone = () => [];
