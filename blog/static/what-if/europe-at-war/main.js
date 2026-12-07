// /what-if/europe-at-war/: the switches, the panel that sticks to the top of
// the playbook, the numbers in the text, and the figures.
(function () {
  const D = window.DATA, M = window.Model, C = window.Charts;
  const IDS = D.ids;
  const $ = (s) => document.querySelector(s);
  const NAME = (a) => D.meta[a].name;
  const ink = (a) => `var(--c-${a})`;
  const MINUS = '−';
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---- formatting ------------------------------------------------------------------

  const sgn = (v, d = 1) => {
    const r = +v.toFixed(d);
    return (r > 0 ? '+' : r < 0 ? MINUS : '') + Math.abs(r).toFixed(d);
  };
  function people(n) {
    const a = Math.abs(n);
    if (a < 5) return '—';
    if (a >= 1e6) return (a / 1e6).toFixed(a >= 1e7 ? 0 : 1) + 'M';
    if (a >= 1e4) return Math.round(a / 1e3) + 'k';
    if (a >= 1e3) return (a / 1e3).toFixed(1) + 'k';
    return String(Math.round(a / 10) * 10);
  }
  // for prose: 27,000, 1.7 million
  function peopleText(n) {
    const a = Math.abs(n);
    if (a >= 1e6) return (a / 1e6).toFixed(1) + ' million';
    const r = a >= 1e5 ? 5e3 : a >= 1e4 ? 1e3 : a >= 1e3 ? 100 : 10;
    return (Math.round(a / r) * r).toLocaleString('en-GB');
  }
  const pct = (d) => (v) => v.toFixed(d) + '%';

  // every measure: short label, what it means, how to write it in the panel
  // (fmt), in the text (text) and as a size (abs); shared: one scale for
  // all five in the panel's small charts; heat: shade the cell
  const MET = {
    gap: { label: 'vs no war', short: 'vs peace', desc: 'GDP per head against the same world without the war.', fmt: (v) => sgn(v) + '%', abs: (v) => Math.abs(v).toFixed(1) + '%', shared: true, heat: (v) => Math.max(0, -v) * 4 },
    gdp: { label: 'GDP/head', short: 'GDP', desc: 'GDP per head after inflation, 2026 = 100: growth, the war and AI together.', fmt: (v) => v.toFixed(0), shared: true },
    gdpcap: { label: 'GDP/head', fmt: (v) => '$' + v.toFixed(0) + 'k' },
    infl: { label: 'inflation', short: 'prices', desc: 'Consumer prices, % a year.', fmt: pct(1), shared: true },
    def: { label: 'defence', desc: 'Defence spending, % of GDP.', fmt: pct(1), text: (v) => v.toFixed(1) + '%', shared: true },
    debt: { label: 'debt', desc: 'Public debt, % of GDP.', fmt: pct(0), shared: true },
    arms: { label: 'in uniform', short: 'soldiers', desc: 'On active service, with conscripts and mobilised reservists.', fmt: people, text: peopleText },
    dead: { label: 'war dead', desc: 'Military and civilian deaths in the war so far.', fmt: people, text: peopleText },
    moved: { label: 'uprooted', desc: 'So far. EU: people driven from their homes, inside or into the EU. Germany, Austria, UK: refugees who arrived. Russia: people who emigrated (−).',
      fmt: (v) => (v < -5 ? MINUS : '') + people(v), text: peopleText },
    births: { label: 'births lost', short: 'unborn', desc: 'Children not born because of the war, so far.', fmt: people, text: peopleText },
    pop: { label: 'population', short: 'people', desc: 'Millions of people.', fmt: (v) => (v >= 100 ? v.toFixed(0) : v.toFixed(1)) + 'M', text: (v) => (v >= 1000 ? (v / 1000).toFixed(2) + ' billion' : v.toFixed(1) + ' million') },
    exp: { label: 'exports', desc: 'Exports against the path without the war, %.', fmt: (v) => sgn(v) + '%', abs: (v) => Math.abs(v).toFixed(1) + '%', shared: true, heat: (v) => Math.max(0, -v) * 2.5 },
    imp: { label: 'imports', desc: 'Imports against the path without the war, %.', fmt: (v) => sgn(v) + '%', abs: (v) => Math.abs(v).toFixed(1) + '%', shared: true, heat: (v) => Math.max(0, -v) * 2.5 },
    energy: { label: 'energy', desc: 'Net energy trade, % of GDP: a bill for Europe (−), an income for Russia (+).', fmt: (v) => sgn(v) + '%', text: (v) => v.toFixed(1) + '%', abs: (v) => Math.abs(v).toFixed(1) + '%', shared: true },
    china: { label: 'from China', short: 'China', desc: 'China\'s share of imports, % (the EU: of imports from outside the EU).', fmt: pct(0), shared: true },
    ai: { label: 'AI adds', desc: 'GDP per head that AI adds on top of the base growth rates, %.', fmt: (v) => sgn(v) + '%', text: (v) => v.toFixed(1) + '%', shared: true },
    rents: { label: 'paid abroad', short: 'abroad', desc: 'What AI costs abroad in licences, cloud bills and the profits of foreign platforms, % of GDP a year.', fmt: pct(1), text: (v) => v.toFixed(1) + '%', shared: true },
    compute: { label: 'compute', desc: 'Share of the world\'s AI computing power, %.', fmt: (v) => (v >= 1 ? v.toFixed(1) : v.toFixed(2)) + '%' },
    drones: { label: 'drones', desc: 'Drones and autonomous systems, % of defence spending.', fmt: pct(0), shared: true },
  };
  D.depCategories.forEach(([k, label, desc]) => {
    MET['dep.' + k] = { label, short: label.split(' ')[0].slice(0, 7), desc: desc + ' 0: self-sufficient. 10: one cut-off away from not working.', fmt: (v) => v.toFixed(0), shared: true, lo: 0, hi: 10, heat: (v) => v * 4.5 };
  });
  // a measure that does not apply (China's share of China's imports) is NaN
  const NA = '—';
  Object.values(MET).forEach((f) => ['fmt', 'text', 'abs'].forEach((k) => {
    const g = f[k];
    if (g) f[k] = (v) => (Number.isFinite(v) ? g(v) : NA);
  }));
  MET.china.desc += ' None for China itself.';
  MET.rents.desc += ' The US earns them (−).';
  const finite = (pts) => pts.some((p) => Number.isFinite(p[1]));
  const TABS = {
    economy: ['gap', 'gdp', 'infl', 'def', 'debt'],
    people: ['arms', 'dead', 'moved', 'births', 'pop'],
    trade: ['exp', 'imp', 'energy', 'china'],
    deps: D.depCategories.map(([k]) => 'dep.' + k),
    ai: ['ai', 'rents', 'compute', 'drones'],
  };
  const TAB_LABELS = [['economy', 'economy'], ['people', 'people'], ['trade', 'trade'], ['deps', 'dependencies'], ['ai', 'AI']];

  // ---- word buttons ---------------------------------------------------------------------

  function choice(label, options, value, onPick, inkOf) {
    const g = C.html('span', { class: 'group' });
    if (label) C.html('span', { class: 'label' }, g, label);
    const btns = options.map(([v, text], i) => {
      if (i) g.appendChild(document.createTextNode(' · '));
      const b = C.html('button', { type: 'button', style: inkOf ? `--on: ${ink(inkOf(v))}` : null }, g, text);
      b.addEventListener('click', () => { set(v); onPick(v); });
      return [v, b];
    });
    function set(v) { btns.forEach(([bv, b]) => b.classList.toggle('on', bv === v)); }
    set(value);
    return { el: g, set };
  }

  // ---- the switches -------------------------------------------------------------------------

  const SW = {
    us: ['the US', [['full', 'fights'], ['partial', 'supports'], ['out', 'stays out']]],
    china: ['China', [['neutral', 'stays neutral'], ['backs', 'backs Russia']]],
    at: ['Russia', [['spared', 'spares Austria'], ['struck', 'strikes Austria in 2031']]],
    atAfter: ['after the war Austria', [['neutral', 'stays neutral'], ['nato', 'joins NATO']]],
    peace: ['after the armistice', [['cold', 'a cold peace'], ['second', 'a second war in 2041'], ['thaw', 'a thaw in Russia']]],
    taiwan: ['Taiwan', [['calm', 'stays calm'], ['blockade', 'China blockades it in 2037']]],
    ai: ['AI', [['none', 'in the base rates'], ['gpt', 'a normal technology'], ['rsi', 'improves itself']]],
    europe: ['Europe', [['rent', 'rents it'], ['adopt', 'adopts fast'], ['build', 'builds its own'], ['both', 'adopts and builds']]],
  };
  const refreshers = [];
  const refreshControls = () => refreshers.forEach((fn) => fn());
  function switchGroup(host, key, label) {
    const [l, options] = SW[key];
    const ch = choice(label ?? l, options, M.settings[key], (v) => M.set({ [key]: v }));
    host.appendChild(ch.el);
    refreshers.push(() => ch.set(M.settings[key]));
    return ch.el;
  }
  function rsiSelect(host, label) {
    const g = C.html('span', { class: 'group' }, host);
    if (label) C.html('span', { class: 'label' }, g, label);
    const sel = C.html('select', {}, g);
    for (let y = 2028; y <= 2040; y++) C.html('option', { value: y }, sel, String(y));
    sel.value = M.settings.rsiYear;
    sel.addEventListener('change', () => M.set({ rsiYear: +sel.value }));
    refreshers.push(() => { sel.value = M.settings.rsiYear; g.style.opacity = M.settings.ai === 'rsi' ? '' : 0.4; });
    return g;
  }

  function statusText() {
    const s = M.settings;
    const us = { full: 'US fights', partial: 'US supports', out: 'US stays out' }[s.us];
    const cn = s.china === 'backs' ? 'China backs Russia' : 'China neutral';
    const at = (s.at === 'struck' ? 'Austria struck' : 'Austria spared') + (s.atAfter === 'nato' ? ', then NATO' : ', stays neutral');
    const peace = { cold: 'a cold peace', second: 'a second war in 2041', thaw: 'a thaw in Russia' }[s.peace];
    const tw = s.taiwan === 'blockade' ? ' · Taiwan blockaded in 2037' : '';
    const ai = s.ai === 'none' ? 'AI in base rates' : s.ai === 'gpt' ? 'AI normal tech' : `AI improves itself from ${s.rsiYear}`;
    return `${us} · ${cn} · ${at} · ${peace}${tw} · ${ai}, Europe ${D.ai.strategies[s.europe].label}`;
  }
  const changed = () => Object.keys(M.defaults).some((k) => M.settings[k] !== M.defaults[k]);

  function buildMenu() {
    const body = WhatIf.panel();
    const title = (html) => C.html('h5', { html }, body);
    const row = (name, key) => {
      const r = C.html('div', { class: 'wi-row', style: '--key: 74px' }, body);
      C.html('span', {}, r, name);
      const [, options] = SW[key];
      const ch = choice('', options, M.settings[key], (v) => M.set({ [key]: v }));
      r.appendChild(ch.el);
      refreshers.push(() => ch.set(M.settings[key]));
      return r;
    };
    title('<a href="#war">The war</a>');
    row('the US', 'us');
    row('China', 'china');
    title('<a href="#start">Austria</a>');
    row('Russia', 'at');
    row('afterwards', 'atAfter');
    title('<a href="#after">After the war</a>');
    row('then', 'peace');
    row('Taiwan', 'taiwan');
    title('AI');
    row('AI is', 'ai');
    const r = C.html('div', { class: 'wi-row', style: '--key: 74px' }, body);
    C.html('span', {}, r, 'from');
    rsiSelect(r);
    row('Europe', 'europe');
    const reset = C.html('button', { type: 'button', style: 'margin-top: 14px' }, body, 'reset everything');
    reset.addEventListener('click', () => M.set(Object.assign({}, M.defaults)));
    refreshers.push(() => WhatIf.status(statusText(), changed()));
  }

  function buildInline() {
    // one switch per line
    const host = $('#setup-controls');
    const line = () => C.html('div', {}, host);
    ['us', 'china', 'at', 'atAfter', 'peace', 'taiwan'].forEach((k) => switchGroup(line(), k));
    const ai = line();
    switchGroup(ai, 'ai');
    rsiSelect(ai, 'from');
    switchGroup(line(), 'europe');
    refreshers.push(() => {
      $('#setup-status').textContent = changed() ? 'Changed from the defaults: ' + statusText() + '.' : 'The defaults. Every number on the page follows these switches.';
    });
    // the same switches next to the text they change
    document.querySelectorAll('[data-switch]').forEach((el) => {
      el.dataset.switch.split(/\s+/).forEach((k) => switchGroup(el, k));
      el.style.margin = '14px 0 18px';
    });
  }

  // ---- the text: conditions and numbers ---------------------------------------------------

  function holds(expr) {
    return expr.trim().split(/\s+/).every((c) => {
      const m = c.match(/^(\w+)(!?=)(.+)$/);
      if (!m) return true;
      const hit = m[3].split('|').includes(String(M.settings[m[1]]));
      return m[2] === '=' ? hit : !hit;
    });
  }
  function applyWhen() {
    document.querySelectorAll('[data-when]').forEach((el) => { el.hidden = !holds(el.dataset.when); });
  }
  function fillNumbers() {
    document.querySelectorAll('[data-n]').forEach((el) => {
      const [a, m, y, which] = el.dataset.n.split(':');
      const war = which !== 'nowar';
      let v = M.value(a, m, +y, war);
      if (el.dataset.minus) v -= M.value(a, m, +el.dataset.minus, war);
      const f = MET[m];
      el.textContent = el.dataset.fmt === 'abs' && f.abs ? f.abs(v) : (f.text || f.fmt)(v);
      el.style.whiteSpace = 'nowrap';
      el.style.fontVariantNumeric = 'lining-nums';
    });
    document.querySelectorAll('[data-v]').forEach((el) => { el.textContent = M.settings[el.dataset.v]; });
  }

  // ---- the steps ----------------------------------------------------------------------------

  let steps = [];
  function readSteps() {
    steps = [...document.querySelectorAll('.step')].map((el) => {
      const [from, to] = el.dataset.year.split('-').map(Number);
      return { el, from, to: to || from, phase: el.dataset.phase, title: el.querySelector('h3').lastChild.textContent.trim() };
    });
  }
  function styleSteps() {
    const narrow = ($('#playbook').clientWidth || 780) < 600;
    steps.forEach(({ el }) => {
      el.style.margin = '0 0 110px 0';
      const h = el.querySelector('h3');
      h.style.margin = '0 0 14px 0';
      const yr = h.querySelector('span');
      Object.assign(yr.style, { display: 'block', font: "400 44px/1.1 'Playfair Display', serif", color: 'var(--faded-color)', fontVariantNumeric: 'lining-nums', marginBottom: '2px' });
      el.querySelectorAll('dl.effects').forEach((dl) => {
        Object.assign(dl.style, { display: 'grid', gridTemplateColumns: narrow ? '1fr' : '96px 1fr', gap: narrow ? '2px' : '10px 18px', margin: '22px 0' });
        dl.querySelectorAll('dt').forEach((dt) => {
          dt.className = 'fig-title';
          Object.assign(dt.style, { textAlign: 'left', margin: narrow ? '10px 0 0' : '0', paddingTop: narrow ? '0' : '5px' });
        });
        dl.querySelectorAll('dd').forEach((dd) => Object.assign(dd.style, { margin: '0', fontSize: '18px', lineHeight: '1.5' }));
      });
      el.querySelectorAll('ul.actors').forEach((ul) => {
        Object.assign(ul.style, { listStyle: 'none', padding: '0', margin: '22px 0', borderTop: '1px solid var(--border-color)' });
        ul.querySelectorAll('li').forEach((li) => {
          Object.assign(li.style, { fontSize: '17px', lineHeight: '1.45', padding: '7px 0', borderBottom: '1px solid var(--border-color)' });
          if (!li.querySelector('.actor')) {
            const a = li.dataset.a;
            li.insertAdjacentHTML('afterbegin', `<b class="actor" style="color: ${ink(a)}; margin-right: 6px">${NAME(a)}</b>`);
          }
        });
      });
      el.querySelectorAll('.lives').forEach((p) => Object.assign(p.style, { fontStyle: 'italic', marginTop: '22px' }));
    });
  }

  // the wars on the timeline: the war, and what the switches add after it
  function eras() {
    const e = [{ from: 2030.2, to: 2034.1, label: 'war' }];
    if (M.settings.taiwan === 'blockade') e.push({ from: 2037.2, to: 2037.9, label: 'Taiwan', ink: 'cn' });
    if (M.settings.peace === 'second') e.push({ from: 2041.3, to: 2042.1, label: 'war' });
    return e;
  }

  // ---- the panel ----------------------------------------------------------------------------

  let tab = 'economy';
  const pick = { economy: 'gap', people: 'dead', trade: 'exp', deps: 'dep.energy', ai: 'ai' };
  let year = 2026, step = null;
  const dash = {};

  // The panel: one header line (year, phase over title, tabs), then the
  // table.  On a wide panel the last column of the table is the timeline:
  // its heading is the row of steps, every row draws the picked measure on
  // the same axis, the year being read is one line down through all of
  // them, and the footer carries the years under it and, to the left, what
  // the picked measure means.  On a narrow panel there are no small charts,
  // and the timeline sits under the header line.
  function buildDash() {
    const host = $('#dash');
    host.className = 'wi-stick';
    host.style.cssText = 'position: sticky; z-index: 5; background: var(--background-color); padding: 6px 0 4px; margin: 0 0 10px; border-bottom: 1px solid var(--border-color)';
    host.innerHTML = '';
    // fixed columns, so that nothing in the header moves when the year,
    // the phase or the title change
    dash.head = C.html('div', { style: 'display: grid; align-items: center; column-gap: 16px; row-gap: 2px' }, host);
    dash.year = C.html('div', { class: 'stat-v', style: 'font-size: 34px; line-height: 40px; white-space: nowrap' }, dash.head, '2026');
    const label = C.html('div', { style: 'min-width: 0; line-height: 18px' }, dash.head);
    const line = 'white-space: nowrap; overflow: hidden; text-overflow: ellipsis';
    dash.phase = C.html('div', { class: 'faded', style: `${line}; font-size: 14px` }, label);
    dash.title = C.html('div', { style: `${line}; font-size: 16px` }, label);
    dash.tabs = C.html('div', { class: 'controls', style: 'margin: 0; text-align: right; font-size: 16px; line-height: 1.4; white-space: nowrap' }, dash.head);
    dash.tabs.appendChild(choice('show', TAB_LABELS, tab, (v) => { tab = v; renderTable(); }).el);
    dash.timeline = C.html('div', { style: 'min-width: 0' });
    dash.ticks = C.html('div', { style: 'min-width: 0' });
    dash.table = C.html('div', {}, host);
    layoutHead();
  }

  // the columns depend on the width of the panel only
  const sparkMode = () => ($('#dash').clientWidth || 780) >= 640;
  function layoutHead() {
    if (!dash.head) return;
    const wide = ($('#dash').clientWidth || 780) >= 760;
    dash.head.style.gridTemplateColumns = wide ? '86px minmax(0, 1fr) auto' : '86px minmax(0, 1fr)';
    dash.tabs.style.gridColumn = wide ? '' : '1 / -1';
    dash.tabs.style.textAlign = wide ? 'right' : 'left';
    dash.tabs.style.whiteSpace = wide ? 'nowrap' : 'normal';
  }

  const heatBg = (pctv) => (pctv > 0.5 ? `color-mix(in oklab, var(--c-heat) ${Math.min(60, pctv).toFixed(0)}%, transparent)` : '');

  // the shared x axis of the timeline and the small charts
  const ROW = 23, PADL = 14;
  const axis = (W) => (y) => 6 + ((y - 2026) / 24) * (W - 12);

  function renderTable() {
    const host = dash.table;
    if (!host) return;
    const cols = TABS[tab];
    if (!cols.includes(pick[tab])) pick[tab] = cols[0];
    const w = host.clientWidth || 780;
    const spark = sparkMode();
    dash.spark = spark;
    const t = C.html('table', { class: 'data', style: 'border: none; background: none; border-collapse: collapse; table-layout: fixed; width: 100%; margin: 0; font-size: 15px' });
    const cg = C.html('colgroup', {}, t);
    C.html('col', { style: `width: ${w < 420 ? 62 : 78}px` }, cg);
    cols.forEach(() => C.html('col', spark ? { style: `width: ${Math.min(92, Math.floor((w - 78) * 0.55 / cols.length))}px` } : {}, cg));
    if (spark) C.html('col', {}, cg);
    const hr = C.html('tr', {}, C.html('thead', {}, t));
    C.html('th', { style: 'border: none; padding: 0 4px 2px' }, hr);
    dash.cells = {};
    cols.forEach((m) => {
      const th = C.html('th', { style: 'border: none; padding: 0 4px 2px; text-align: right; vertical-align: bottom; cursor: pointer; white-space: nowrap; overflow: hidden; text-overflow: ellipsis', title: MET[m].desc }, hr, spark || w >= 560 ? MET[m].label : MET[m].short || MET[m].label);
      if (m === pick[tab]) { th.style.color = 'var(--text-color)'; th.style.textDecoration = 'underline'; th.style.textUnderlineOffset = '3px'; }
      th.addEventListener('click', () => { pick[tab] = m; renderTable(); });
    });
    if (spark) C.html('th', { style: `border: none; padding: 0 0 0 ${PADL}px; vertical-align: bottom` }, hr).appendChild(dash.timeline);
    const body = C.html('tbody', {}, t);
    dash.sparks = {};
    IDS.forEach((a) => {
      const tr = C.html('tr', {}, body);
      C.html('th', { style: `border: none; padding: 0 4px; font: 400 16px/${ROW}px 'Crimson Text', serif; color: ${ink(a)}; text-align: left; white-space: nowrap` }, tr, w < 420 ? D.meta[a].short : NAME(a));
      dash.cells[a] = {};
      cols.forEach((m) => {
        const td = C.html('td', { class: 'mono', style: `border: none; padding: 0 4px; text-align: right; white-space: nowrap; font-size: 13px; line-height: ${ROW}px; border-radius: 2px; font-variant-numeric: tabular-nums` }, tr);
        dash.cells[a][m] = td;
      });
      if (spark) dash.sparks[a] = C.html('td', { style: `border: none; padding: 0 0 0 ${PADL}px; vertical-align: top; height: ${ROW}px` }, tr);
    });
    const fr = C.html('tr', {}, C.html('tfoot', {}, t));
    dash.desc = C.html('td', { colspan: 1 + cols.length, class: 'faded', style: 'border: none; padding: 3px 4px 0; font-size: 14px; line-height: 17px; vertical-align: top' }, fr);
    // every description of the tab in one grid cell, only the picked one
    // visible: the footer is as tall as the longest of them, so it does not
    // jump when another column is picked, and none is cut off
    const stack = C.html('div', { style: 'display: grid' }, dash.desc);
    cols.forEach((m) => C.html('div', { style: `grid-area: 1 / 1; visibility: ${m === pick[tab] ? 'visible' : 'hidden'}` }, stack, MET[m].desc));
    if (spark) C.html('td', { style: `border: none; padding: 0 0 0 ${PADL}px; vertical-align: top` }, fr).appendChild(dash.ticks);
    else dash.head.appendChild(dash.timeline);
    dash.timeline.style.gridColumn = spark ? '' : '1 / -1';
    dash.timeline.style.marginBottom = spark ? '' : '4px';
    host.innerHTML = '';
    host.appendChild(t);
    updateDash(true);
  }

  function setNum(el, v, fmt, instant) {
    const from = el._v;
    el._v = v;
    cancelAnimationFrame(el._raf);
    if (instant || reduceMotion || from == null || !isFinite(from) || from === v) { el.textContent = fmt(v); return; }
    const t0 = performance.now(), dur = 260;
    const tick = (t) => {
      const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      el.textContent = fmt(from + (v - from) * e);
      if (k < 1) el._raf = requestAnimationFrame(tick);
    };
    el._raf = requestAnimationFrame(tick);
  }

  // one small chart per row: the picked measure, solid up to the year being
  // read, on the axis of the timeline above it
  function drawSparks() {
    const m = pick[tab], f = MET[m];
    if (!dash.sparks || !Object.keys(dash.sparks).length) return;
    const all = {};
    IDS.forEach((a) => (all[a] = M.series(a, m)));
    const range = (pts) => [Math.min(...pts.map((p) => p[1])), Math.max(...pts.map((p) => p[1]))];
    let shared = null;
    if (f.shared) {
      const vals = IDS.flatMap((a) => all[a].map((p) => p[1])).filter(Number.isFinite);
      shared = [f.lo ?? Math.min(...vals), f.hi ?? Math.max(...vals)];
    }
    const W = Math.max(100, dash.sparks[IDS[0]].clientWidth - PADL), H = ROW;
    const x = axis(W);
    IDS.forEach((a) => {
      const host = dash.sparks[a];
      host.innerHTML = '';
      const pts = all[a];
      const svg = C.svg('svg', { viewBox: `0 0 ${W} ${H}`, width: W, height: H, style: 'display: block; overflow: visible' }, host);
      eras().forEach((e) => C.svg('rect', { x: x(e.from), y: 0, width: x(e.to) - x(e.from), height: H, style: `fill: color-mix(in oklab, var(--c-${e.ink || 'heat'}) 9%, transparent)` }, svg));
      C.svg('line', { x1: x(year), x2: x(year), y1: 0, y2: H, style: 'stroke: var(--primary-color); stroke-width: 1; opacity: 0.45' }, svg);
      if (!finite(pts)) return;
      let [lo, hi] = shared || range(pts);
      if (hi - lo < 1e-9) { lo -= 1; hi += 1; }
      const y = (v) => H - 4 - ((v - lo) / (hi - lo)) * (H - 8);
      if (lo < 0 && hi > 0) C.svg('line', { x1: x(2026), x2: x(2050), y1: y(0), y2: y(0), style: 'stroke: var(--border-color); stroke-dasharray: 2 2' }, svg);
      const path = (ps) => ps.map((p, i) => (i ? 'L' : 'M') + x(p[0]).toFixed(1) + ' ' + y(p[1]).toFixed(1)).join('');
      C.svg('path', { d: path(pts.filter((p) => p[0] >= year)), style: `fill: none; stroke: ${ink(a)}; stroke-width: 1.4; opacity: 0.3` }, svg);
      C.svg('path', { d: path(pts.filter((p) => p[0] <= year)), style: `fill: none; stroke: ${ink(a)}; stroke-width: 1.8; stroke-linejoin: round` }, svg);
      const cur = pts[year - 2026];
      C.svg('circle', { cx: x(cur[0]), cy: y(cur[1]), r: 3, style: `fill: ${ink(a)}; stroke: var(--background-color); stroke-width: 1.5` }, svg);
      svg.addEventListener('mousemove', (ev) => {
        const r = svg.getBoundingClientRect();
        const yy = Math.max(2026, Math.min(2050, Math.round(2026 + ((ev.clientX - r.left - 6) / (r.width - 12)) * 24)));
        C.tip(`<b style="color: ${ink(a)}">${NAME(a)}</b> · ${f.label}<br><span class="mono">${yy}: ${f.fmt(pts[yy - 2026][1])}</span>`, ev);
      });
      svg.addEventListener('mouseleave', () => C.tip(null));
    });
  }

  // the steps on the axis; on a wide panel the years go under the table
  function drawTimeline() {
    const host = dash.timeline;
    if (!host) return;
    host.innerHTML = '';
    dash.ticks.innerHTML = '';
    const inTable = dash.spark;
    const W = Math.max(200, (inTable ? host.parentNode.clientWidth - PADL : host.clientWidth) || 300);
    const H = inTable ? 20 : 30, cy = inTable ? 10 : 11;
    const x = axis(W);
    const svg = C.svg('svg', { viewBox: `0 0 ${W} ${H}`, width: W, height: H, style: 'display: block; overflow: visible; font: 11px var(--mono)' }, host);
    eras().forEach((e) => C.svg('rect', { x: x(e.from), y: cy - 5, width: Math.max(4, x(e.to) - x(e.from)), height: 10, rx: 2, style: `fill: color-mix(in oklab, var(--c-${e.ink || 'heat'}) 22%, transparent)` }, svg));
    C.svg('line', { x1: x(2026), x2: x(2050), y1: cy, y2: cy, style: 'stroke: var(--border-color); stroke-width: 1.5' }, svg);
    const tickSvg = inTable ? C.svg('svg', { viewBox: `0 0 ${W} 14`, width: W, height: 14, style: 'display: block; overflow: visible; font: 11px var(--mono)' }, dash.ticks) : svg;
    [2026, 2030, 2034, 2040, 2050].forEach((y) => {
      const t = C.svg('text', { x: x(y), y: inTable ? 12 : H - 1, 'text-anchor': y === 2026 ? 'start' : y === 2050 ? 'end' : 'middle', style: `fill: var(--faded-color)${y === 2026 ? '; transform: translateX(-6px)' : y === 2050 ? '; transform: translateX(6px)' : ''}` }, tickSvg);
      t.textContent = y;
    });
    steps.forEach((st) => {
      const on = step === st;
      const g = C.svg('g', { style: 'cursor: pointer' }, svg);
      if (st.to > st.from) C.svg('line', { x1: x(st.from), x2: x(st.to), y1: cy, y2: cy, style: `stroke: ${on ? 'var(--text-color)' : 'var(--faded-color)'}; stroke-width: 3; stroke-linecap: round; opacity: ${on ? 1 : 0.45}` }, g);
      C.svg('circle', { cx: x(st.from), cy, r: on ? 4.5 : 3.2, style: `fill: ${on ? 'var(--text-color)' : 'var(--background-color)'}; stroke: var(--faded-color); stroke-width: 1.3` }, g);
      C.svg('rect', { x: x(st.from) - 7, y: 0, width: Math.max(14, x(st.to) - x(st.from) + 14), height: H, style: 'fill: transparent' }, g);
      g.addEventListener('click', () => goTo(st));
      g.addEventListener('mousemove', (ev) => C.tip(`<span class="mono">${st.from}${st.to > st.from ? '–' + st.to : ''}</span> ${st.title}`, ev));
      g.addEventListener('mouseleave', () => C.tip(null));
    });
    C.svg('line', { x1: x(year), x2: x(year), y1: inTable ? cy - 8 : 3, y2: inTable ? H : 19, style: 'stroke: var(--primary-color); stroke-width: 2' }, svg);
  }

  function updateDash(instant) {
    if (!dash.year || !dash.cells) return;
    dash.year.textContent = String(year);
    dash.phase.textContent = step ? step.phase + (step.to > step.from ? ` · ${step.from}–${step.to}` : '') : 'December 2026';
    dash.title.textContent = step ? step.title : 'Where it starts';
    TABS[tab].forEach((m) => {
      const f = MET[m];
      IDS.forEach((a) => {
        const td = dash.cells[a][m];
        const v = M.value(a, m, year);
        setNum(td, v, f.fmt, instant);
        td.style.background = f.heat ? heatBg(f.heat(v)) : '';
        td.title = `${NAME(a)}, ${year}: ${f.fmt(v)}` + (['gap', 'exp', 'imp', 'dead', 'moved', 'births'].includes(m) || m.startsWith('dep.') ? '' : ` (without the war: ${f.fmt(M.value(a, m, year, false))})`);
      });
    });
    drawSparks();
    drawTimeline();
  }

  // ---- reading position ----------------------------------------------------------------------

  const dashHeight = () => ($('#dash') ? $('#dash').offsetHeight : 0);
  function readingLine() { return WhatIf.barHeight() + dashHeight() + 40; }
  function track() {
    if (!$('#dash')) return;
    const line = readingLine();
    let cur = null;
    for (const st of steps) {
      if (st.el.getBoundingClientRect().top <= line) cur = st;
      else break;
    }
    let y = 2026;
    if (cur) {
      const r = cur.el.getBoundingClientRect();
      const n = cur.to - cur.from + 1;
      const prog = Math.min(0.999, Math.max(0, (line - r.top) / Math.max(1, r.height - 60)));
      y = cur.from + Math.floor(prog * n);
    }
    if (y !== year || cur !== step) {
      year = y;
      step = cur;
      updateDash();
    }
  }
  function goTo(st) {
    const top = st.el.getBoundingClientRect().top + window.scrollY - WhatIf.barHeight() - dashHeight() - 16;
    window.scrollTo({ top, behavior: reduceMotion ? 'auto' : 'smooth' });
  }
  // anchors inside the playbook land below the panel
  function margins() {
    const m = WhatIf.barHeight() + dashHeight() + 16 - 66;
    document.querySelectorAll('#playbook .step, #playbook h2').forEach((el) => { el.style.scrollMarginTop = Math.max(0, m) + 'px'; });
    $('#dash').style.top = WhatIf.barHeight() + 'px';
  }

  // ---- tables and figures ------------------------------------------------------------------

  function table(rows, head) {
    let h = `<table class="data"><thead><tr><th>${head || ''}</th>${IDS.map((a) => `<th class="cell-n" style="color: ${ink(a)}">${NAME(a)}</th>`).join('')}</tr></thead><tbody>`;
    rows.forEach(([label, fn]) => {
      h += `<tr><td>${label}</td>${IDS.map((a) => `<td class="cell-n" style="white-space: normal">${fn(a)}</td>`).join('')}</tr>`;
    });
    return h + '</tbody></table>';
  }

  function renderStart() {
    const v = (a, m) => M.value(a, m, 2026);
    $('#start-table').innerHTML = table([
      ['Role in the war', (a) => `<span class="small">${M.params(a).role}</span>`],
      ['Population', (a) => MET.pop.fmt(v(a, 'pop'))],
      ['GDP per head', (a) => MET.gdpcap.fmt(v(a, 'gdpcap'))],
      ['Defence, % of GDP', (a) => MET.def.fmt(v(a, 'def'))],
      ['Public debt, % of GDP', (a) => MET.debt.fmt(v(a, 'debt'))],
      ['In uniform', (a) => people(v(a, 'arms'))],
      ['Net energy trade, % of GDP', (a) => MET.energy.fmt(v(a, 'energy'))],
      ['Imports from China', (a) => MET.china.fmt(v(a, 'china'))],
      ['Share of world AI compute', (a) => MET.compute.fmt(v(a, 'compute'))],
    ]);
  }

  function renderEnd() {
    const both = (m, fmt) => (a) => `${(fmt || MET[m].fmt)(M.value(a, m, 2050))}<br><span class="faded">(${(fmt || MET[m].fmt)(M.value(a, m, 2050, false))})</span>`;
    const one = (m, fmt) => (a) => (fmt || MET[m].fmt)(M.value(a, m, 2050));
    $('#end-table').innerHTML = table([
      ['GDP per head', both('gdpcap')],
      ['… against no war', one('gap')],
      ['Public debt, % of GDP', both('debt')],
      ['Defence, % of GDP', both('def')],
      ['Population', both('pop')],
      ['War dead', one('dead')],
      ['Uprooted', one('moved')],
      ['Births lost', one('births')],
      ['Net energy trade, % of GDP', both('energy')],
      ['Imports from China', both('china')],
      ['AI adds to GDP per head', both('ai')],
      ['AI paid abroad, % of GDP', both('rents')],
    ], '2050');
  }

  function renderParams() {
    const P = {};
    IDS.forEach((a) => (P[a] = M.params(a)));
    const n = (k, d = 1, suf = '') => (a) => (P[a][k] == null ? '—' : (+P[a][k]).toFixed(d).replace('-', MINUS) + suf);
    const pair = (k) => (a) => `${P[a][k][0].toFixed(0)}% / ${P[a][k][1].toFixed(0)}%`;
    $('#param-table').innerHTML = table([
      ['Role', (a) => P[a].role],
      ['Loss of output before the war, worst year', n('preHit', 1, '%')],
      ['Loss of output, first full war year', n('gdpHit', 1, '%')],
      ['… still there in 2050', n('scar', 1, '%')],
      ['Defence in the war, % of GDP', n('defence', 1)],
      ['… after it', n('post', 1)],
      ['Other war deficits, % of GDP a year', n('support', 1)],
      ['Inflation in the war, average', n('inflation', 0, '%')],
      ['Deaths per 100,000 a war year', n('deaths', 0)],
      ['Refugees (−: emigrants) per 1,000 a war year', n('refugees', 0)],
      ['Fewer births in the war', n('birthDrop', 0, '%')],
      ['Men born 2005–2015 who serve', n('served', 0, '%')],
      ['Exports lost, first year / lasting', pair('exp')],
      ['Imports lost, first year / lasting', pair('imp')],
      ['Extra energy bill (Russia: lost income), worst year, % of GDP', n('energy', 1)],
    ], 'In the current scenario');
  }

  const PATH = {
    gap: { label: 'output', title: 'GDP per head against the path without the war, %', fmt: (v) => v.toFixed(0) + '%', tip: (v) => sgn(v) + '%', ref: 0 },
    gdp: { label: 'GDP per head', title: 'GDP per head, 2026 = 100', fmt: (v) => v.toFixed(0), band: true },
    infl: { label: 'inflation', short: 'prices', title: 'Inflation, % a year', fmt: (v) => v.toFixed(0) + '%', tip: (v) => v.toFixed(1) + '%', band: true },
    def: { label: 'defence', title: 'Defence, % of GDP', fmt: (v) => v.toFixed(0) + '%', tip: (v) => v.toFixed(1) + '%', band: true },
    debt: { label: 'debt', title: 'Public debt, % of GDP', fmt: (v) => v.toFixed(0) + '%', band: true },
    arms: { label: 'in uniform', short: 'soldiers', title: 'In uniform, per 1,000 inhabitants', fmt: (v) => v.toFixed(0), tip: (v) => v.toFixed(1), per: true, band: true },
    dead: { label: 'war dead', title: 'War dead so far, per 1,000 inhabitants', fmt: (v) => v.toFixed(1), tip: (v) => v.toFixed(2), per: true },
    pop: { label: 'population', short: 'people', title: 'Population, 2026 = 100', fmt: (v) => v.toFixed(0), tip: (v) => v.toFixed(1), index: true, band: true },
    exp: { label: 'exports', title: 'Exports against the path without the war, %', fmt: (v) => v.toFixed(0) + '%', tip: (v) => sgn(v) + '%', ref: 0 },
    imp: { label: 'imports', title: 'Imports against the path without the war, %', fmt: (v) => v.toFixed(0) + '%', tip: (v) => sgn(v) + '%', ref: 0 },
    energy: { label: 'energy', title: 'Net energy trade, % of GDP', fmt: (v) => v.toFixed(0) + '%', tip: (v) => sgn(v) + '%', band: true, ref: 0 },
    china: { label: 'China', title: 'China\'s share of imports, %', fmt: (v) => v.toFixed(0) + '%', band: true },
    ai: { label: 'AI', title: 'GDP per head added by AI, %', fmt: (v) => v.toFixed(0) + '%', tip: (v) => sgn(v) + '%', band: true },
    compute: { label: 'compute', title: 'Share of the world\'s AI compute, %', fmt: (v) => v.toFixed(1) + '%', tip: (v) => v.toFixed(2) + '%', band: true },
  };
  let pathKey = 'gap';
  const shown = new Set(IDS);
  function pathSeries(a, war) {
    const p = PATH[pathKey];
    let pts = M.series(a, pathKey, war);
    if (p.per) pts = pts.map(([y, v]) => [y, v / (M.value(a, 'pop', y, war) * 1000)]);
    if (p.index) { const b = pts[0][1]; pts = pts.map(([y, v]) => [y, (100 * v) / b]); }
    return pts;
  }
  function renderPath() {
    const host = $('#fig-path .fig-body');
    if (!host) return;
    const p = PATH[pathKey];
    $('#fig-path-title').textContent = p.title;
    const ids = IDS.filter((a) => shown.has(a) && finite(pathSeries(a, true)));
    if (!ids.length) { host.innerHTML = ''; return; }
    const series = ids.map((a) => {
      const w = pathSeries(a, true);
      const s = { id: a, label: NAME(a), hist: w };
      if (p.band) {
        const n = pathSeries(a, false);
        s.lo = w.map(([y, v], i) => [y, Math.min(v, n[i][1])]);
        s.hi = w.map(([y, v], i) => [y, Math.max(v, n[i][1])]);
        s.rawText = (x) => `without the war ${(p.tip || p.fmt)(C.interp(n, x))}`;
      }
      return s;
    });
    C.lineChart(host, {
      series, x0: 2026, x1: 2050, height: 330, refLine: p.ref,
      fmt: p.fmt, fmtTip: p.tip || p.fmt,
      xTicks: [2026, 2030, 2034, 2040, 2045, 2050],
      eras: eras(),
    });
    $('#fig-path-caption').textContent = (p.band ? 'Line: with the war. Band: from the path without it to the path with it. ' : '') + (pathKey === 'china' ? 'China itself has no line here. ' : '') + 'Click a name above to hide or show it. Hover for the values of each year.';
  }
  function buildPathControls() {
    const c = $('#fig-path-controls');
    c.appendChild(choice('show', Object.entries(PATH).map(([k, p]) => [k, p.label]), pathKey, (v) => { pathKey = v; renderPath(); }).el);
    // which of the seven to draw
    const g = C.html('div', { class: 'group', style: 'display: block; margin-top: 4px' }, c);
    C.html('span', { class: 'label' }, g, 'for');
    IDS.forEach((a, i) => {
      if (i) g.appendChild(document.createTextNode(' · '));
      const b = C.html('button', { type: 'button', style: `--on: ${ink(a)}` }, g, NAME(a));
      b.classList.toggle('on', shown.has(a));
      b.addEventListener('click', () => {
        if (shown.has(a)) shown.delete(a); else shown.add(a);
        b.classList.toggle('on', shown.has(a));
        WhatIf.keepScroll(renderPath);
      });
    });
  }

  // what each actor depends on, in the years that matter
  let depActor = 'eu';
  function renderDeps() {
    const host = $('#fig-deps .fig-body');
    if (!host) return;
    const years = [2026, 2029, 2031, 2034, 2037, 2041, 2045, 2050];
    let h = `<table class="data" style="border: none; background: none; border-collapse: separate; border-spacing: 3px"><thead><tr><th style="border: none"></th>${years.map((y) => `<th class="cell-n" style="border: none; text-align: center">${y}</th>`).join('')}</tr></thead><tbody>`;
    D.depCategories.forEach(([k, label, desc]) => {
      h += `<tr><th style="border: none; font-weight: 400; text-align: right; white-space: nowrap" title="${desc}">${label}</th>`;
      years.forEach((y) => {
        const v = M.value(depActor, 'dep.' + k, y), v0 = M.value(depActor, 'dep.' + k, y, false);
        const diff = v - v0;
        h += `<td class="mono" style="border: none; border-radius: 2px; text-align: center; background: ${heatBg(v * 5.5)}" title="${NAME(depActor)}, ${y}: ${v.toFixed(0)} (without the war ${v0.toFixed(0)})">${v.toFixed(0)}${Math.abs(diff) >= 0.5 ? `<sup style="font-size: 10px; margin-left: 2px">${diff > 0 ? '+' : MINUS}${Math.abs(diff).toFixed(0)}</sup>` : ''}</td>`;
      });
      h += '</tr>';
    });
    host.innerHTML = h + '</tbody></table>';
  }
  function buildDepControls() {
    $('#fig-deps-controls').appendChild(choice('', IDS.map((a) => [a, NAME(a)]), depActor, (v) => { depActor = v; renderDeps(); }, (v) => v).el);
  }

  function renderSources() {
    $('#sources').innerHTML = D.sources.map(([t, u]) => `<li><a href="${u}">${t}</a></li>`).join('');
  }

  // ---- wiring ----------------------------------------------------------------------------------

  function renderAll() {
    applyWhen();
    fillNumbers();
    renderTable();
    renderStart();
    renderEnd();
    renderParams();
    renderPath();
    renderDeps();
    refreshControls();
  }

  function init() {
    if (!$('#dash')) return;
    WhatIf.inks(D.colors);
    readSteps();
    buildMenu();
    buildInline();
    buildDash();
    buildPathControls();
    buildDepControls();
    styleSteps();
    renderSources();
    renderAll();
    margins();
    track();

    M.onChange(() => WhatIf.keepScroll(() => { renderAll(); margins(); track(); }));

    let ticking = false;
    window.addEventListener('scroll', () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => { ticking = false; track(); });
    }, { passive: true });

    let t = null, lastW = window.innerWidth;
    window.addEventListener('resize', () => {
      // on the blog, the site may have swapped this page out (htmx)
      if (!$('#dash')) return;
      if (window.innerWidth === lastW) return;
      lastW = window.innerWidth;
      clearTimeout(t);
      t = setTimeout(() => WhatIf.keepScroll(() => { layoutHead(); styleSteps(); renderTable(); renderPath(); margins(); track(); }), 120);
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
