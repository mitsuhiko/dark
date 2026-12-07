// Small hand-rolled SVG charts.  No library: the charts are few and simple.
// They draw their own look, in the site's colours; a series is coloured by
// its id, from the --c-ID variables the page sets (WhatIf.inks).
window.Charts = (function () {
  const NS = 'http://www.w3.org/2000/svg';

  const ink = (id) => `var(--c-${id})`;
  const look = {
    grid: 'stroke: var(--table-border-color)',
    axis: 'stroke: var(--border-color)',
    now: 'stroke: var(--faded-color); stroke-dasharray: 2 4',
    strong: 'fill: var(--text-color)',
    halo: 'paint-order: stroke; stroke: var(--background-color); stroke-width: 4px; stroke-linejoin: round',
    line: (id, dash) => `fill: none; stroke: ${ink(id)}; stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round` + (dash ? `; stroke-dasharray: ${dash}` : ''),
    dot: (id) => `fill: ${ink(id)}; stroke: var(--background-color); stroke-width: 2`,
  };

  function svg(tag, attrs, parent) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs || {}) if (attrs[k] != null) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  function html(tag, attrs, parent, text) {
    const e = document.createElement(tag);
    for (const k in attrs || {}) {
      if (k === 'class') e.className = attrs[k];
      else if (k === 'html') e.innerHTML = attrs[k];
      else if (attrs[k] != null) e.setAttribute(k, attrs[k]);
    }
    if (text != null) e.textContent = text;
    if (parent) parent.appendChild(e);
    return e;
  }

  function scale(d0, d1, r0, r1) {
    const f = (v) => r0 + ((v - d0) / (d1 - d0)) * (r1 - r0);
    f.invert = (p) => d0 + ((p - r0) / (r1 - r0)) * (d1 - d0);
    return f;
  }

  function ticks(lo, hi, n) {
    const span = hi - lo;
    const step0 = span / Math.max(1, n);
    const mag = Math.pow(10, Math.floor(Math.log10(step0)));
    const err = step0 / mag;
    const step = mag * (err >= 7.5 ? 10 : err >= 3.5 ? 5 : err >= 1.5 ? 2 : 1);
    const out = [];
    for (let v = Math.ceil(lo / step) * step; v <= hi + 1e-9; v += step) out.push(+v.toFixed(10));
    return out;
  }

  // ---- tooltip ---------------------------------------------------------------

  let tipEl = null;
  function tip(htmlText, ev) {
    // inside the page, so it sees the page's colours
    if (!tipEl || !tipEl.isConnected) tipEl = html('div', { class: 'tip' }, document.querySelector('.what-if') || document.body);
    if (htmlText == null) { tipEl.classList.remove('show'); return; }
    tipEl.innerHTML = htmlText;
    tipEl.classList.add('show');
    const pad = 14;
    const w = tipEl.offsetWidth, h = tipEl.offsetHeight;
    let x = ev.clientX + pad, y = ev.clientY + pad;
    if (x + w > window.innerWidth - 8) x = ev.clientX - w - pad;
    if (y + h > window.innerHeight - 8) y = ev.clientY - h - pad;
    tipEl.style.left = x + 'px';
    tipEl.style.top = y + 'px';
  }

  // ---- line chart --------------------------------------------------------------
  // series: [{id, label, hist: [[x,y]], proj: [[x,y]], lo: [[x,y]], hi: [[x,y]]}]

  function lineChart(host, opts) {
    host.innerHTML = '';
    const W = host.clientWidth || 780;
    const H = opts.height || 320;
    const m = { t: 14, r: 92, b: 28, l: 46 };
    const root = svg('svg', { class: 'chart', viewBox: `0 0 ${W} ${H}`, role: 'img', 'aria-label': opts.title || '' }, host);

    const all = [];
    opts.series.forEach((s) => ['hist', 'proj', 'lo', 'hi'].forEach((k) => (s[k] || []).forEach((p) => all.push(p))));
    const xs = all.map((p) => p[0]);
    const ys = all.map((p) => p[1]);
    const x0 = opts.x0 ?? Math.min(...xs), x1 = opts.x1 ?? Math.max(...xs);
    let y0 = opts.y0 ?? Math.min(...ys), y1 = opts.y1 ?? Math.max(...ys);
    const padY = (y1 - y0) * 0.08;
    if (opts.y0 == null) y0 -= padY;
    if (opts.y1 == null) y1 += padY;
    const x = scale(x0, x1, m.l, W - m.r);
    const y = scale(y0, y1, H - m.b, m.t);

    ticks(y0, y1, 5).forEach((t) => {
      svg('line', { style: look.grid, x1: m.l, x2: W - m.r, y1: y(t), y2: y(t) }, root);
      svg('text', { x: m.l - 8, y: y(t) + 4, 'text-anchor': 'end' }, root).textContent = opts.fmt ? opts.fmt(t) : t;
    });
    (opts.xTicks || ticks(x0, x1, 6)).forEach((t) => {
      svg('text', { x: x(t), y: H - 8, 'text-anchor': 'middle' }, root).textContent = t;
    });
    (opts.eras || []).forEach((e) => {
      const a = Math.max(x0, e.from), b = Math.min(x1, e.to);
      if (b <= a) return;
      svg('rect', { style: 'fill: var(--code-background-color)', x: x(a), y: m.t, width: x(b) - x(a), height: H - m.t - m.b }, root);
      const t = svg('text', { x: (x(a) + x(b)) / 2, y: m.t + 11, 'text-anchor': 'middle', style: "font: italic 13px 'Crimson Text', serif" }, root);
      t.textContent = e.label;
    });
    if (opts.now) {
      svg('line', { style: look.now, x1: x(opts.now), x2: x(opts.now), y1: m.t, y2: H - m.b }, root);
      svg('text', { x: x(opts.now) + 4, y: H - m.b - 6 }, root).textContent = 'today';
    }
    if (opts.refLine != null) {
      svg('line', { style: look.axis, x1: m.l, x2: W - m.r, y1: y(opts.refLine), y2: y(opts.refLine) }, root);
    }

    const path = (pts) => pts.map((p, i) => (i ? 'L' : 'M') + x(p[0]).toFixed(1) + ' ' + y(p[1]).toFixed(1)).join('');
    opts.series.forEach((s) => {
      if (s.lo && s.hi) {
        const d = path(s.lo) + s.hi.slice().reverse().map((p) => 'L' + x(p[0]).toFixed(1) + ' ' + y(p[1]).toFixed(1)).join('') + 'Z';
        svg('path', { style: `fill: ${ink(s.id)}; opacity: 0.13`, d }, root);
      }
    });
    const ends = [];
    opts.series.forEach((s) => {
      if (s.hist && s.hist.length) svg('path', { style: look.line(s.id), d: path(s.hist) }, root);
      if (s.proj && s.proj.length) svg('path', { style: look.line(s.id, '5 4'), d: path(s.proj) }, root);
      const last = (s.proj && s.proj.length ? s.proj : s.hist).slice(-1)[0];
      ends.push({ s, y: y(last[1]), v: last[1] });
    });
    // end labels, nudged apart
    ends.sort((a, b) => a.y - b.y);
    for (let i = 1; i < ends.length; i++) if (ends[i].y - ends[i - 1].y < 15) ends[i].y = ends[i - 1].y + 15;
    ends.forEach((e) => {
      const t = svg('text', { x: W - m.r + 8, y: e.y + 4, class: 'label', style: `${look.halo}; fill: ${ink(e.s.id)}` }, root);
      t.textContent = e.s.label;
    });

    // hover: nearest x, values for all series
    const hit = svg('rect', { style: 'fill: transparent; cursor: crosshair', x: m.l, y: m.t, width: W - m.l - m.r, height: H - m.t - m.b }, root);
    const guide = svg('line', { style: look.now + '; display: none', y1: m.t, y2: H - m.b }, root);
    const dots = opts.series.map((s) => svg('circle', { r: 4, style: look.dot(s.id) + '; display: none' }, root));
    function valueAt(s, xv) {
      const pts = (s.hist || []).concat((s.proj || []).slice(s.hist && s.hist.length ? 1 : 0));
      for (let i = 1; i < pts.length; i++) {
        if (xv <= pts[i][0]) {
          const [xa, ya] = pts[i - 1], [xb, yb] = pts[i];
          return ya + ((yb - ya) * (xv - xa)) / (xb - xa || 1);
        }
      }
      return pts.length ? pts[pts.length - 1][1] : null;
    }
    hit.addEventListener('mousemove', (ev) => {
      const r = root.getBoundingClientRect();
      const px = ((ev.clientX - r.left) / r.width) * W;
      const xv = Math.round(x.invert(px));
      guide.setAttribute('x1', x(xv)); guide.setAttribute('x2', x(xv)); guide.style.display = '';
      const rows = opts.series.map((s, i) => {
        const v = valueAt(s, xv);
        if (v == null) { dots[i].style.display = 'none'; return ''; }
        dots[i].setAttribute('cx', x(xv)); dots[i].setAttribute('cy', y(v)); dots[i].style.display = '';
        const extra = s.rawText ? s.rawText(xv) : '';
        return { v, row: `<div><span class="sw" style="color: ${ink(s.id)}"></span>${s.label}: <b>${opts.fmtTip ? opts.fmtTip(v) : v.toFixed(1)}</b>${extra ? ` <span class="faded">${extra}</span>` : ''}</div>` };
      }).filter(Boolean).sort((a, b) => b.v - a.v);
      tip(`<div class="mono">${xv}${xv > (opts.now || 2026) ? ' · projection' : ''}</div>` + rows.map((r) => r.row).join(''), ev);
    });
    hit.addEventListener('mouseleave', () => {
      tip(null); guide.style.display = 'none'; dots.forEach((d) => (d.style.display = 'none'));
    });
    return root;
  }

  // ---- dumbbells: one row per item, value now and value then ------------------
  // rows: [{label, id, a, b, tipA, tipB}]

  function dumbbell(host, opts) {
    host.innerHTML = '';
    const W = host.clientWidth || 780;
    const rowH = opts.rowH || 26;
    const m = { t: 22, r: 60, b: 8, l: opts.labelW || 150 };
    const H = m.t + m.b + rowH * opts.rows.length;
    const root = svg('svg', { class: 'chart', viewBox: `0 0 ${W} ${H}` }, host);
    const vals = opts.rows.flatMap((r) => [r.a, r.b]);
    const lo = opts.min ?? Math.min(0, ...vals), hi = opts.max ?? Math.max(...vals) * 1.05;
    const x = scale(lo, hi, m.l, W - m.r);
    ticks(lo, hi, 5).forEach((t) => {
      svg('line', { style: look.grid, x1: x(t), x2: x(t), y1: m.t - 6, y2: H - m.b }, root);
      svg('text', { x: x(t), y: 12, 'text-anchor': 'middle' }, root).textContent = opts.fmt ? opts.fmt(t) : t;
    });
    opts.rows.forEach((r, i) => {
      const cy = m.t + rowH * i + rowH / 2;
      const l = svg('text', { x: m.l - 10, y: cy + 5, 'text-anchor': 'end', class: 'label' }, root);
      l.textContent = r.label;
      if (r.sub) {
        const ts = svg('tspan', { dx: 6 }, l);
        ts.textContent = r.sub;
        ts.style.font = '12px var(--mono)';
      }
      svg('line', { style: `stroke: ${ink(r.id)}; stroke-width: 2; opacity: 0.6`, x1: x(r.a), x2: x(r.b), y1: cy, y2: cy }, root);
      const ca = svg('circle', { cx: x(r.a), cy, r: 4.5, style: `fill: var(--background-color); stroke: ${ink(r.id)}; stroke-width: 2` }, root);
      const cb = svg('circle', { cx: x(r.b), cy, r: 5.5, style: look.dot(r.id) }, root);
      const up = r.b >= r.a;
      const vt = svg('text', { x: x(r.b) + (up ? 10 : -10), y: cy + 4, 'text-anchor': up ? 'start' : 'end', style: look.strong }, root);
      vt.textContent = opts.fmtV ? opts.fmtV(r.b) : r.b;
      if (Math.abs(x(r.b) - x(r.a)) > 6 && (up ? x(r.a) - m.l > 44 : true)) {
        const at = svg('text', { x: x(r.a) + (up ? -9 : 9), y: cy + 4, 'text-anchor': up ? 'end' : 'start' }, root);
        at.textContent = opts.fmtV ? opts.fmtV(r.a) : r.a;
      }
      [ca, cb].forEach((c, j) => {
        c.addEventListener('mousemove', (ev) => tip(j ? r.tipB : r.tipA, ev));
        c.addEventListener('mouseleave', () => tip(null));
      });
    });
    return root;
  }

  // ---- horizontal bars ---------------------------------------------------------

  function bars(host, opts) {
    host.innerHTML = '';
    const W = host.clientWidth || 780;
    const rowH = opts.rowH || 24;
    const m = { t: 6, r: 70, b: 6, l: opts.labelW || 170 };
    const H = m.t + m.b + rowH * opts.rows.length;
    const root = svg('svg', { class: 'chart', viewBox: `0 0 ${W} ${H}` }, host);
    const hi = opts.max ?? Math.max(...opts.rows.map((r) => r.v));
    const x = scale(0, hi, m.l, W - m.r);
    opts.rows.forEach((r, i) => {
      const y = m.t + rowH * i;
      const l = svg('text', { x: m.l - 10, y: y + rowH / 2 + 5, 'text-anchor': 'end', class: 'label' }, root);
      l.textContent = r.label;
      const rect = svg('rect', { x: m.l, y: y + 4, width: Math.max(1, x(r.v) - m.l), height: rowH - 8, style: `fill: ${ink(r.id)}`, opacity: r.faint ? 0.45 : 0.9, rx: 1 }, root);
      svg('text', { x: x(r.v) + 6, y: y + rowH / 2 + 4, style: look.strong }, root).textContent = opts.fmt ? opts.fmt(r.v) : r.v.toFixed(0);
      if (r.tip) {
        rect.addEventListener('mousemove', (ev) => tip(r.tip, ev));
        rect.addEventListener('mouseleave', () => tip(null));
      }
    });
    return root;
  }

  // ---- slopegraph: 2026 on the left, 2050 on the right -------------------------

  function slope(host, opts) {
    host.innerHTML = '';
    const W = Math.min(host.clientWidth || 700, 760);
    const H = opts.height || 420;
    const m = { t: 30, b: 16, l: 210, r: 210 };
    const root = svg('svg', { class: 'chart', viewBox: `0 0 ${W} ${H}` }, host);
    const vals = opts.rows.flatMap((r) => [r.a, r.b]);
    const lo = Math.min(...vals), hi = Math.max(...vals);
    const tr = opts.log ? (v) => Math.log(Math.max(v, 1e-9)) : (v) => v;
    const y = scale(tr(lo), tr(hi), H - m.b, m.t);
    const xa = m.l, xb = W - m.r;
    svg('text', { x: xa, y: 14, 'text-anchor': 'middle', style: look.strong }, root).textContent = '2026';
    svg('text', { x: xb, y: 14, 'text-anchor': 'middle', style: look.strong }, root).textContent = '2050';
    svg('line', { style: look.axis, x1: xa, x2: xa, y1: m.t - 6, y2: H - m.b }, root);
    svg('line', { style: look.axis, x1: xb, x2: xb, y1: m.t - 6, y2: H - m.b }, root);

    function spread(items) {
      items.sort((a, b) => a.y - b.y);
      for (let i = 1; i < items.length; i++) if (items[i].y - items[i - 1].y < 16) items[i].y = items[i - 1].y + 16;
      return items;
    }
    const left = spread(opts.rows.map((r) => ({ r, y: y(tr(r.a)) })));
    const right = spread(opts.rows.map((r) => ({ r, y: y(tr(r.b)) })));
    opts.rows.forEach((r) => {
      const dash = r.tier === 'p50' ? null : '5 3';
      svg('line', { x1: xa, x2: xb, y1: y(tr(r.a)), y2: y(tr(r.b)), style: look.line(r.id, dash) }, root);
      svg('circle', { cx: xa, cy: y(tr(r.a)), r: 4, style: look.dot(r.id) }, root);
      svg('circle', { cx: xb, cy: y(tr(r.b)), r: 4, style: look.dot(r.id) }, root);
    });
    left.forEach(({ r, y: yy }) => {
      const t = svg('text', { x: xa - 10, y: yy + 4, 'text-anchor': 'end', class: 'label' }, root);
      t.textContent = `${r.label}  ${opts.fmt(r.a)}`;
      t.style.fill = ink(r.id);
    });
    right.forEach(({ r, y: yy }) => {
      const t = svg('text', { x: xb + 10, y: yy + 4, class: 'label' }, root);
      t.textContent = `${opts.fmt(r.b)}  ${r.label}`;
      t.style.fill = ink(r.id);
    });
    return root;
  }

  // value of a piecewise-linear series at x
  function interp(pts, xv) {
    if (!pts.length) return null;
    if (xv <= pts[0][0]) return pts[0][1];
    for (let i = 1; i < pts.length; i++) {
      if (xv <= pts[i][0]) {
        const [xa, ya] = pts[i - 1], [xb, yb] = pts[i];
        return ya + ((yb - ya) * (xv - xa)) / (xb - xa || 1);
      }
    }
    return pts[pts.length - 1][1];
  }

  return { svg, html, scale, ticks, tip, interp, ink, look, lineChart, dumbbell, bars, slope };
})();
