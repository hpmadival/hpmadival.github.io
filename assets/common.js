/* Shared helpers for Hydro Tools pages: number formatting, simple charts, copying */
window.H2O = (() => {
  const fmt = (x, d = 0) => Number.isFinite(x)
    ? x.toLocaleString("en-IN", {maximumFractionDigits: d, minimumFractionDigits: d}) : "–";
  const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const $ = id => document.getElementById(id);

  /* a short label for an axis value */
  const short = v => {
    const a = Math.abs(v);
    if (a >= 1e6) return fmt(v/1e6, 1) + "M";
    if (a >= 1e4) return fmt(v/1e3, 0) + "k";
    if (a >= 100 || v === 0) return fmt(v, 0);
    if (a >= 1) return fmt(v, a < 10 ? 1 : 0);
    return String(+v.toPrecision(2));
  };
  const niceTicks = (lo, hi, n) => {
    const span = hi - lo || 1, raw = span / n, mag = 10 ** Math.floor(Math.log10(raw));
    const step = [1, 2, 2.5, 5, 10].map(m => m * mag).find(s => s >= raw);
    const out = [];
    for (let v = Math.ceil(lo / step) * step; v <= hi + step * 1e-9; v += step) out.push(+v.toPrecision(10));
    return out;
  };
  const logTicks = (lo, hi, few) => {
    const out = [];
    for (let e = Math.floor(Math.log10(lo)); e <= Math.ceil(Math.log10(hi)); e++)
      for (const m of few ? [1] : [1, 2, 5]) { const v = m * 10 ** e; if (v >= lo * 0.999 && v <= hi * 1.001) out.push(v); }
    return out;
  };

  /* plot(svg, spec) draws now and redraws whenever the box changes size.
     spec: {series:[{pts:[[x,y]], color, width, dash, dots}], xlog, ylog, xlab, ylab, xmin, xmax, ymin, ymax, bars:[{x,y,color,label}]} */
  function plot(svg, spec) {
    svg._spec = spec;
    if (!svg._ro) { svg._ro = new ResizeObserver(() => drawPlot(svg)); svg._ro.observe(svg); }
    drawPlot(svg);
  }
  function drawPlot(svg) {
    const sp = svg._spec, W = svg.clientWidth, H = svg.clientHeight;
    if (!sp || !W || !H) return;
    const narrow = W < 520, m = {l: 52, r: 14, t: 22, b: 42};
    const w = W - m.l - m.r, h = H - m.t - m.b;
    if (sp.bars) return drawBars(svg, sp, W, H, m, w, h, narrow);
    const all = sp.series.flatMap(s => s.pts).filter(p => Number.isFinite(p[0]) && Number.isFinite(p[1]) && (!sp.xlog || p[0] > 0) && (!sp.ylog || p[1] > 0));
    if (!all.length) { svg.innerHTML = ""; return; }
    let x0 = sp.xmin ?? Math.min(...all.map(p => p[0])), x1 = sp.xmax ?? Math.max(...all.map(p => p[0]));
    let y0 = sp.ymin ?? Math.min(...all.map(p => p[1])), y1 = sp.ymax ?? Math.max(...all.map(p => p[1]));
    if (!sp.ylog && sp.ymin === undefined) y0 = Math.min(0, y0);
    if (!sp.ylog) y1 = y1 + (y1 - y0) * 0.06;
    if (x1 === x0) x1 = x0 + 1; if (y1 === y0) y1 = y0 + 1;
    const tx = sp.xlog ? Math.log10 : v => v, ty = sp.ylog ? Math.log10 : v => v;
    const X = v => m.l + (tx(v) - tx(x0)) / (tx(x1) - tx(x0)) * w;
    const Y = v => m.t + h - (ty(v) - ty(y0)) / (ty(y1) - ty(y0)) * h;
    const xt = sp.xlog ? logTicks(x0, x1, narrow) : niceTicks(x0, x1, narrow ? 3 : 6);
    const yt = sp.ylog ? logTicks(y0, y1, narrow) : niceTicks(y0, y1, narrow ? 3 : 5);
    let g = "";
    for (const t of yt) g += `<line x1="${m.l}" x2="${m.l + w}" y1="${Y(t)}" y2="${Y(t)}" stroke="var(--line)"/><text x="${m.l - 7}" y="${Y(t) + 4}" text-anchor="end">${short(t)}</text>`;
    for (const t of xt) g += `<text x="${X(t)}" y="${m.t + h + 18}" text-anchor="middle">${short(t)}</text>`;
    g += `<line x1="${m.l}" x2="${m.l + w}" y1="${m.t + h}" y2="${m.t + h}" stroke="var(--soft)"/>`;
    for (const s of sp.series) {
      const pts = s.pts.filter(p => Number.isFinite(p[1]) && (!sp.xlog || p[0] > 0) && (!sp.ylog || p[1] > 0));
      if (s.dots) g += pts.map(p => `<circle cx="${X(p[0]).toFixed(1)}" cy="${Y(p[1]).toFixed(1)}" r="${s.r || 4}" fill="${s.color}" stroke="var(--card)" stroke-width="1.5"/>`).join("");
      else if (pts.length) g += `<path d="${pts.map((p, i) => (i ? "L" : "M") + X(p[0]).toFixed(1) + " " + Y(p[1]).toFixed(1)).join("")}" fill="${s.fill || "none"}" stroke="${s.color}" stroke-width="${s.width || 2.5}" ${s.dash ? `stroke-dasharray="${s.dash}"` : ""} stroke-linejoin="round"/>`;
    }
    if (sp.xlab) g += `<text x="${m.l + w}" y="${H - 4}" text-anchor="end">${esc(sp.xlab)}</text>`;
    if (sp.ylab) g += `<text x="${m.l}" y="13">${esc(sp.ylab)}</text>`;
    svg.innerHTML = g;
  }
  function drawBars(svg, sp, W, H, m, w, h, narrow) {
    const n = sp.bars.length, y1 = (sp.ymax ?? Math.max(...sp.bars.map(b => b.y), 1)) * 1.08;
    const yt = niceTicks(0, y1, narrow ? 3 : 5), bw = w / n;
    const Y = v => m.t + h - v / y1 * h;
    let g = "";
    for (const t of yt) g += `<line x1="${m.l}" x2="${m.l + w}" y1="${Y(t)}" y2="${Y(t)}" stroke="var(--line)"/><text x="${m.l - 7}" y="${Y(t) + 4}" text-anchor="end">${short(t)}</text>`;
    sp.bars.forEach((b, i) => {
      const x = m.l + i * bw + bw * 0.15;
      g += `<rect x="${x}" y="${Y(b.y)}" width="${bw * 0.7}" height="${Math.max(0, m.t + h - Y(b.y))}" rx="3" fill="${b.color || "var(--river)"}"/>`;
      if (!narrow || i % 2 === 0) g += `<text x="${x + bw * 0.35}" y="${m.t + h + 18}" text-anchor="middle">${esc(narrow ? b.label[0] : b.label)}</text>`;
    });
    if (sp.ylab) g += `<text x="${m.l}" y="13">${esc(sp.ylab)}</text>`;
    svg.innerHTML = g;
  }

  const legend = (el, items) => { el.innerHTML = items.map(i => `<span><i style="background:${i.color}"></i>${esc(i.name)}</span>`).join(""); };

  /* copy text, with a fallback when the clipboard is blocked */
  async function copy(btn, text) {
    const old = btn.textContent;
    try { await navigator.clipboard.writeText(text); btn.textContent = "Copied"; }
    catch (e) {
      const ta = document.createElement("textarea"); ta.value = text; document.body.append(ta); ta.select();
      try { document.execCommand("copy"); btn.textContent = "Copied"; } catch (e2) { btn.textContent = "Copy failed"; }
      ta.remove();
    }
    setTimeout(() => btn.textContent = old, 1500);
  }

  /* read pasted text or a CSV file into rows of cells */
  const rows = text => text.split(/\r?\n/).map(l => l.trim()).filter(Boolean).map(l => l.split(/[,;\t]|\s+/).filter(c => c !== ""));
  const readFile = (input, cb) => input.addEventListener("change", () => {
    const f = input.files[0]; if (!f) return;
    const r = new FileReader(); r.onload = () => cb(String(r.result)); r.readAsText(f);
  });

  return {fmt, esc, $, plot, legend, copy, rows, readFile, short};
})();
