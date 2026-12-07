(function () {
  const D = window.DATA, M = window.Model, C = window.Charts;
  const IDS = D.ids;
  const NAME = (id) => D.meta[id].name;
  const SHORT = { at: 'Austria', de: 'Germany', us: 'US', uk: 'UK', ru: 'Russia', cn: 'China' };
  const TIER = { p50: 'p50', top5: 'top 5%' };
  const $ = (sel) => document.querySelector(sel);
  const sc = (id) => M.scenario[id];
  // colour by country (or any key of D.colors), as an attribute for markup
  const ink = (id) => `style="color: var(--c-${id})"`;

  // ---- formatting ------------------------------------------------------------

  function money(v, sym = '$') {
    const a = Math.abs(v), s = v < 0 ? '−' : '';
    if (a >= 1e6) return `${s}${sym}${(a / 1e6).toFixed(a >= 1e7 ? 0 : 1)}M`;
    if (a >= 1e3) return `${s}${sym}${(a / 1e3).toFixed(a >= 1e5 ? 0 : a >= 1e4 ? 0 : 1)}k`;
    return `${s}${sym}${a.toFixed(0)}`;
  }
  const pct = (v, d = 0) => `${v.toFixed(d)}%`;
  const fx = (v, d = 1) => v.toFixed(d);
  const ratio = (v) => `${v.toFixed(2)}×`;
  function change(a, b) {
    const r = b / a - 1;
    if (Math.abs(r) < 0.005) return '±0%';
    return `${r >= 0 ? '+' : '−'}${Math.abs(r * 100).toFixed(0)}%`;
  }
  const famLabel = (id, tier) => `${SHORT[id]} ${TIER[tier]}`;

  // ---- small UI pieces ------------------------------------------------------------

  // a row of word-buttons; returns {el, set}.  inkOf(v) colours a word when on.
  function choice(label, options, value, onPick, inkOf) {
    const g = C.html('span', { class: 'group' });
    if (label) C.html('span', { class: 'label' }, g, label);
    const btns = options.map(([v, text], i) => {
      if (i) g.appendChild(document.createTextNode(' · '));
      const b = C.html('button', { type: 'button', style: inkOf ? `--on: var(--c-${inkOf(v)})` : null }, g, text);
      b.addEventListener('click', () => { set(v); onPick(v); });
      return [v, b];
    });
    function set(v) { btns.forEach(([bv, b]) => b.classList.toggle('on', bv === v)); }
    set(value);
    return { el: g, set };
  }

  // ---- scenario bar ---------------------------------------------------------------

  // run fn with the war switched on or off, without telling anyone
  function withWar(on, fn) {
    const was = M.war.on;
    M.war.on = on;
    try { return fn(); } finally { M.war.on = was; }
  }
  function withAI(path, fn) {
    const was = M.ai.path;
    M.ai.path = path;
    try { return fn(); } finally { M.ai.path = was; }
  }
  function withAtk(mode, after, fn) {
    const was = { mode: M.atk.mode, after: M.atk.after };
    M.atk.mode = mode; if (after) M.atk.after = after;
    try { return fn(); } finally { Object.assign(M.atk, was); }
  }
  // the AI section previews RSI when the page runs without an AI shock
  const aiPreview = () => (M.ai.path === 'none' ? 'rsi' : M.ai.path);
  const pensionsIn = (id, i = 2) => M.series('pensionSpend', id, sc(id)).proj[i + 1][1];
  const debt2050 = (id, s2) => M.debtPath(id, s2 || sc(id)).slice(-1)[0][1];
  // ---- the menu: every switch on the page, one click away while reading --------------

  const refreshers = [];
  function refreshControls() { refreshers.forEach((fn) => fn()); }

  function buildMenu() {
    const body = WhatIf.panel();
    const opts = [['bear', 'bear'], ['base', 'base'], ['bull', 'bull']];
    const title = (html) => C.html('h5', { html }, body);
    const row = (name, id) => {
      const r = C.html('div', { class: 'wi-row' }, body);
      C.html('span', { style: id ? `color: var(--c-${id})` : null }, r, name);
      return r;
    };
    // a slider with its value; get() reads the model, set(v) changes it
    const slider = (name, min, max, get, set, fmt = String) => {
      const r = row(name);
      const input = C.html('input', { type: 'range', min, max, step: 1, value: get() }, r);
      const out = C.html('span', { class: 'val' }, r, fmt(get()));
      input.addEventListener('input', () => { out.textContent = fmt(+input.value); set(+input.value); });
      refreshers.push(() => { input.value = get(); out.textContent = fmt(get()); });
      return r;
    };
    const pick = (name, options, get, set) => {
      const ch = choice('', options, get(), set);
      const r = row(name);
      r.appendChild(ch.el);
      refreshers.push(() => ch.set(get()));
      return r;
    };

    title('Scenario per country');
    IDS.forEach((id) => {
      const ch = choice('', opts, sc(id), (v) => M.setScenario(id, v), () => id);
      row(SHORT[id], id).appendChild(ch.el);
      refreshers.push(() => ch.set(sc(id)));
    });
    pick('all', opts, () => (IDS.every((id) => sc(id) === sc(IDS[0])) ? sc(IDS[0]) : null), (v) => M.setScenario('*', v));

    title('<a href="#war">European war</a>');
    pick('applied', [[false, 'no'], [true, 'yes']], () => M.war.on, (v) => M.setWar({ on: v }));
    slider('starts', 2027, 2040, () => M.war.start, (v) => M.setWar({ start: v }));
    slider('lasts', 1, 10, () => M.war.years, (v) => M.setWar({ years: v }), (x) => x + (x === 1 ? ' yr' : ' yrs'));
    pick('US', [['full', 'fights'], ['partial', 'supports'], ['out', 'stays out']], () => M.war.us, (v) => M.setWar({ us: v }));
    pick('China', [['neutral', 'neutral'], ['backs', 'backs Russia']], () => M.war.china, (v) => M.setWar({ china: v }));

    title('<a href="#ai">AI</a>');
    pick('path', [['none', 'base rates'], ['gpt', 'normal tech'], ['rsi', 'RSI']], () => M.ai.path, (v) => M.setAI({ path: v }));
    const rsi = slider('RSI from', 2027, 2040, () => M.ai.rsiYear, (v) => M.setAI({ rsiYear: v }));
    refreshers.push(() => rsi.classList.toggle('dim', M.ai.path !== 'rsi'));
    pick('Europe', [['rent', 'rent'], ['adopt', 'adopt'], ['build', 'build'], ['both', 'both']], () => M.ai.europe, (v) => M.setAI({ europe: v }));
    pick('US access', [['open', 'open'], ['tiered', 'tiered'], ['commodity', 'commoditised']], () => M.ai.access, (v) => M.setAI({ access: v }));

    title('<a href="#austria">Russia vs Austria</a>');
    pick('targeted', [['none', 'no'], ['hybrid', 'hybrid'], ['strikes', 'strikes']], () => M.atk.mode, (v) => M.setAtk({ mode: v }));
    const from = slider('from', 2027, 2040, () => M.atk.year, (v) => M.setAtk({ year: v }));
    const then = pick('then', [['neutral', 'stays neutral'], ['nato', 'joins NATO']], () => M.atk.after, (v) => M.setAtk({ after: v }));
    refreshers.push(() => [from, then].forEach((r) => r.classList.toggle('dim', M.atk.mode === 'none')));

    const reset = C.html('button', { type: 'button', style: 'margin-top: 14px' }, body, 'reset everything');
    reset.addEventListener('click', () => {
      IDS.forEach((id) => (M.scenario[id] = 'base'));
      Object.assign(M.ai, D.ai.defaults);
      Object.assign(M.atk, D.austria.defaults);
      M.setWar(Object.assign({}, D.war.defaults));
    });

    // what is switched on, at the top of the menu
    const same = (a, b) => Object.keys(b).every((k) => a[k] === b[k]);
    refreshers.push(() => {
      const scs = IDS.map((id) => sc(id));
      const one = scs.every((x) => x === scs[0]);
      const war = M.war.on ? `war ${M.war.start}–${M.war.start + M.war.years}` : 'no war';
      const aiTxt = M.ai.path === 'none' ? 'AI in base rates' : M.ai.path === 'gpt' ? 'AI as normal tech' : `RSI from ${M.ai.rsiYear}`;
      const atkTxt = M.atk.mode === 'none' ? '' : ` · Austria ${M.atk.mode === 'hybrid' ? 'under hybrid attack' : 'struck'} ${M.atk.year}`;
      const changed = !(one && scs[0] === 'base' && same(M.war, D.war.defaults) && same(M.ai, D.ai.defaults) && same(M.atk, D.austria.defaults));
      WhatIf.status(`${one ? scs[0] + ' case' : 'mixed scenarios'} · ${war} · ${aiTxt}${atkTxt}`, changed);
    });
    refreshControls();
  }

  // ---- the same switches in the chapters that explain them ---------------------------

  function buildInline() {
    const group = (host, label, options, get, set) => {
      const ch = choice(label, options, get(), set);
      host.appendChild(ch.el);
      refreshers.push(() => ch.set(get()));
      return ch.el;
    };
    const years = (host, label, from, to, get, set, fmt = String) => {
      const g = C.html('span', { class: 'group' }, host);
      C.html('span', { class: 'label' }, g, label);
      const sel = C.html('select', {}, g);
      for (let y = from; y <= to; y++) C.html('option', { value: y }, sel, fmt(y));
      sel.value = get();
      sel.addEventListener('change', () => set(+sel.value));
      refreshers.push(() => { sel.value = get(); });
      return g;
    };
    const dim = (el, when) => refreshers.push(() => { el.style.opacity = when() ? 0.4 : ''; });

    const sc0 = $('#sc-controls');
    group(sc0, 'all six', [['bear', 'bear'], ['base', 'base'], ['bull', 'bull']],
      () => (IDS.every((id) => sc(id) === sc(IDS[0])) ? sc(IDS[0]) : null), (v) => M.setScenario('*', v));
    C.html('span', { class: 'group small' }, sc0, 'or one country at a time in the scenarios menu');

    const ai = $('#ai-controls');
    group(ai, 'AI', [['none', 'in the base rates'], ['gpt', 'a normal technology'], ['rsi', 'improves itself']], () => M.ai.path, (v) => M.setAI({ path: v }));
    dim(years(ai, 'from', 2027, 2040, () => M.ai.rsiYear, (v) => M.setAI({ rsiYear: v })), () => M.ai.path !== 'rsi');
    group(ai, 'Europe', [['rent', 'rents'], ['adopt', 'adopts'], ['build', 'builds'], ['both', 'adopts and builds']], () => M.ai.europe, (v) => M.setAI({ europe: v }));
    group(ai, 'the US', [['open', 'shares'], ['tiered', 'rations'], ['commodity', 'cannot (open weights)']], () => M.ai.access, (v) => M.setAI({ access: v }));

    const war = $('#war-controls');
    group(war, 'war', [[false, 'no'], [true, 'yes']], () => M.war.on, (v) => M.setWar({ on: v }));
    years(war, 'from', 2027, 2040, () => M.war.start, (v) => M.setWar({ start: v }));
    years(war, 'for', 1, 10, () => M.war.years, (v) => M.setWar({ years: v }), (x) => x + (x === 1 ? ' year' : ' years'));
    group(war, 'the US', [['full', 'fights'], ['partial', 'supports'], ['out', 'stays out']], () => M.war.us, (v) => M.setWar({ us: v }));
    group(war, 'China', [['neutral', 'neutral'], ['backs', 'backs Russia']], () => M.war.china, (v) => M.setWar({ china: v }));

    const atk = $('#atk-controls');
    group(atk, 'attack', [['none', 'none'], ['hybrid', 'hybrid campaign'], ['strikes', 'direct strikes']], () => M.atk.mode, (v) => M.setAtk({ mode: v }));
    const off = () => M.atk.mode === 'none';
    dim(years(atk, 'from', 2027, 2040, () => M.atk.year, (v) => M.setAtk({ year: v })), off);
    dim(group(atk, 'then Austria', [['neutral', 'stays neutral'], ['nato', 'joins NATO']], () => M.atk.after, (v) => M.setAtk({ after: v })), off);
    refreshControls();
  }

  const keepScroll = (fn) => WhatIf.keepScroll(fn);

  // ---- macro chart -------------------------------------------------------------------

  const macroMetrics = {
    oadr: {
      title: 'People 65+ per 100 people aged 20–64',
      caption: 'Old-age dependency ratio. Sources: Statistics Austria 2026 projection, UN WPP 2024, ONS, Census; adjusted for 2025–26 migration and births.',
      build: (id, s) => M.series('oadr', id, s), fmt: (v) => v.toFixed(0),
    },
    pop: {
      title: 'Population, 2025 = 100',
      caption: 'Austria peaks in the mid-2040s; China has been shrinking since 2022; the US and UK grow only through migration.',
      build: (id, s) => M.popIndex(id, s), fmt: (v) => v.toFixed(0), ref: 100,
    },
    pens: {
      title: 'Public pension spending, % of GDP',
      caption: 'EU Ageing Report 2024 (Austria), Social Security Trustees (US), OBR (UK), MoF / NBS (China); the scenarios after 2026.',
      build: (id, s) => M.series('pensionSpend', id, s), fmt: (v) => v.toFixed(0) + '%', tip: (v) => v.toFixed(1) + '%',
    },
    gdp: {
      title: 'GDP per head, thousand 2026 international dollars (PPP)',
      caption: 'Starts at IMF WEO October 2026 levels; real growth per head by scenario. China closes in on the US in relative terms in every scenario except its bear case, but in absolute dollars the gap keeps widening unless China does well and the US does not.',
      build: (id, s) => ({ hist: [], proj: M.gdpPath(id, s) }), fmt: (v) => '$' + v.toFixed(0) + 'k', x0: 2026,
    },
    debt: {
      title: 'General government gross debt, % of GDP',
      caption: 'IMF WEO for 2026; the scenarios to 2050. China is the official figure; including local-government financing vehicles adds tens of points.',
      build: (id, s) => ({ hist: [], proj: M.debtPath(id, s) }), fmt: (v) => v.toFixed(0) + '%', x0: 2026,
    },
  };
  let macroKey = 'oadr';
  function renderMacro() {
    const m = macroMetrics[macroKey];
    $('#fig-macro-title').textContent = m.title;
    $('#fig-macro-caption').textContent = m.caption;
    const series = IDS.map((id) => {
      const s = m.build(id, sc(id));
      const lo = m.build(id, 'bear').proj, hi = m.build(id, 'bull').proj;
      const out = { id, label: SHORT[id], hist: s.hist, proj: s.proj, lo, hi };
      if (macroKey === 'pop') {
        const raw = M.series('population', id, sc(id));
        const pts = raw.hist.concat(raw.proj.slice(1));
        out.rawText = (x) => { const v = C.interp(pts, x); return v >= 1000 ? (v / 1000).toFixed(2) + 'bn' : v.toFixed(v >= 100 ? 0 : 1) + 'M'; };
      }
      if (macroKey === 'gdp') {
        const plain = withAI('none', () => withWar(false, () => M.gdpPath(id, sc(id))));
        if (M.ai.path !== 'none' || M.war.on) out.rawText = (x) => `without AI/war shocks $${C.interp(plain, x).toFixed(0)}k`;
      }
      return out;
    });
    C.lineChart($('#fig-macro .fig-body'), {
      series, fmt: m.fmt, fmtTip: m.tip || m.fmt, now: 2026, x0: m.x0, x1: 2050, refLine: m.ref,
      xTicks: m.x0 === 2026 ? [2026, 2030, 2035, 2040, 2045, 2050] : [2000, 2010, 2020, 2030, 2040, 2050],
      title: m.title, height: 330,
    });
  }
  function buildMacroControls() {
    const c = $('#fig-macro-controls');
    c.appendChild(choice('show', [['oadr', 'old-age ratio'], ['pop', 'population'], ['pens', 'pension spending'], ['gdp', 'GDP per head'], ['debt', 'debt']],
      macroKey, (v) => { macroKey = v; renderMacro(); }).el);
  }

  // ---- country stat rows ------------------------------------------------------------

  function renderStats() {
    document.querySelectorAll('[data-stats]').forEach((host) => {
      const id = host.dataset.stats, s = sc(id);
      const pop = { hist: D.population[id].hist, [s]: M.series('population', id, s).proj.slice(1).map((p) => p[1]) }, oadr = D.oadr[id];
      const gdp = M.gdpPath(id, s).slice(-1)[0][1];
      const debt = debt2050(id, s);
      const popFmt = (v) => (v >= 1000 ? (v / 1000).toFixed(2) + 'bn' : v >= 100 ? v.toFixed(0) + 'M' : v.toFixed(1) + 'M');
      const cells = [
        ['Population 2050', popFmt(pop[s][2]), `${popFmt(pop.hist[3])} today`],
        ['65+ per 100 workers', oadr[s][2].toFixed(0), `${oadr.hist[3].toFixed(0)} today`],
        ['GDP per head 2050', '$' + gdp.toFixed(0) + 'k', `$${D.gdpcap2026[id].toFixed(0)}k today (PPP)`],
        ['Debt 2050', debt.toFixed(0) + '%', `${D.debt[id].now.toFixed(0)}% of GDP today`],
      ];
      const tag = s + (M.war.on ? ' + war' : '');
      host.innerHTML = cells.map(([k, v, d]) => `<div><div class="stat-k">${k}</div><div class="stat-v">${v}</div><div class="stat-d">${d} · ${tag}</div></div>`).join('');
    });
  }

  // ---- indicator dumbbells ------------------------------------------------------------

  // every measure with a today and a 2050 value: [label, today(id), 2050(id), format, min, max, caption]
  const fromData = (key) => [(id) => D[key][id].now, (id) => D[key][id][sc(id)]];
  const indicators = {
    tfr: ['Fertility, children per woman', ...fromData('tfr'), (v) => v.toFixed(2), 0.6, 2.2,
      'Austria 1.29 (2025), US 1.60 (2024), England and Wales 1.41 (2024), China about 0.95 (2025, from 7.92m births). 2.1 keeps a population stable without migration.'],
    life: ['Life expectancy at birth', ...fromData('lifeExp'), (v) => v.toFixed(1), 70, null,
      'Austria 2025, US 2024 (CDC), UK ONS, China 2025 (NHC). Improvement in the base case follows the UN World Population Prospects.'],
    age: ['Median age', ...fromData('medianAge'), (v) => v.toFixed(1), 30, null,
      'China\'s median age passes Austria\'s around 2040.'],
    pens: ['Public pension spending, % of GDP', (id) => D.pensionSpend[id].hist[3], (id) => pensionsIn(id), (v) => v.toFixed(1) + '%', 0, 17,
      'Austria includes civil-service pensions; Germany is the statutory scheme only (civil-service pensions add about 1.5% of GDP). US is Social Security, UK the state pension, Russia the Social Fund, China all three basic schemes.'],
    stress: ['Pension strain, 0 (none) to 10 (crisis)', ...fromData('pensionStress'), (v) => v.toFixed(0), 0, 10,
      'A judgement score combining fiscal cost, funding gap, adequacy of benefits and the political ability to reform.'],
    mig: ['Net migration per 1,000 inhabitants a year', ...fromData('migration'), (v) => (v > 0 ? '+' : '') + v.toFixed(1), -3, 6,
      'Austria 2025 (+30,742), US 2026 midpoint of the Brookings range (−615k), UK year to June 2026 (+77k), China small net emigration.'],
    fb: ['Born abroad, % of the population', ...fromData('foreignBorn'), (v) => v.toFixed(1) + '%', 0, 35,
      'Austria about 22% (20.4% foreign nationals), US about 15%, UK about 17–18%, China about 0.1%.'],
    def: ['Defence spending, % of GDP', ...fromData('defence'), (v) => v.toFixed(1) + '%', 0, null,
      'Austria 1.05% (2025, EcoAustria), UK 2.4% rising to the 3.5% NATO target by 2035, US about 3.2%, China about 1.7% (official budget times the SIPRI factor).'],
  };
  let indicKey = 'tfr';
  function renderIndic() {
    const [title, now, then, fmt, min, max, caption] = indicators[indicKey];
    const rows = IDS.map((id) => ({
      id, label: NAME(id), sub: sc(id), a: now(id), b: then(id),
      tipA: `<b>${NAME(id)}</b>, today: ${fmt(now(id))}`,
      tipB: `<b>${NAME(id)}</b>, 2050 (${sc(id)}${M.war.on ? ', war' : ''}): ${fmt(then(id))}`,
    }));
    C.dumbbell($('#fig-indic .fig-body'), { rows, fmt, fmtV: fmt, min, max, labelW: 190, rowH: 34 });
    $('#fig-indic-caption').textContent = `${title}. Hollow dot: today. Filled dot: 2050 in the selected scenario. ${caption}`;
  }
  function buildIndicControls() {
    $('#fig-indic-controls').appendChild(choice('', [['tfr', 'fertility'], ['life', 'life expectancy'], ['age', 'median age'], ['pens', 'pension spending'],
      ['stress', 'pension strain'], ['mig', 'net migration'], ['fb', 'born abroad'], ['def', 'defence']],
    indicKey, (v) => { indicKey = v; renderIndic(); }).el);
  }

  // ---- pensions ----------------------------------------------------------------------

  function buildPensionFacts() {
    const host = $('#pension-facts');
    host.innerHTML = IDS.map((id) => `<div><h4 ${ink(id)}>${NAME(id)}</h4><ul>${D.pensionFacts[id].map((t) => `<li>${t}</li>`).join('')}</ul></div>`).join('');
  }

  // ---- dependencies heatmap ----------------------------------------------------------

  let depYear = 'now';
  let depSel = null;
  function renderDeps() {
    const host = $('#fig-deps .fig-body');
    const t = C.html('table', { class: 'data', style: 'border: none; background: none; border-collapse: separate; border-spacing: 3px' });
    const head = C.html('tr', {}, C.html('thead', {}, t));
    C.html('th', { style: 'border: none' }, head);
    IDS.forEach((id) => C.html('th', { style: `text-align: center; border: none; color: var(--c-${id})` }, head, SHORT[id]));
    const body = C.html('tbody', {}, t);
    const cats = D.depCategories.concat([['_avg', 'Average']]);
    cats.forEach(([key, label]) => {
      const tr = C.html('tr', {}, body);
      C.html('th', { style: 'text-align: right; white-space: nowrap; border: none; font-weight: 400' }, tr, label);
      IDS.forEach((id) => {
        const d = depYear === 'now' ? D.deps[id].now : D.deps[id].y2050;
        const v = key === '_avg' ? Object.values(d).reduce((a, b) => a + b, 0) / Object.values(d).length : d[key];
        const other = depYear === 'now' ? D.deps[id].y2050 : D.deps[id].now;
        const td = C.html('td', { class: 'mono', style: 'width: 13.5%; text-align: center; vertical-align: middle; border: none; border-radius: 2px' }, tr, key === '_avg' ? v.toFixed(1) : String(v));
        td.style.background = `color-mix(in oklab, var(--c-at) ${Math.round(v * 8.5)}%, transparent)`;
        if (v >= 7) td.style.color = 'var(--background-color)';
        if (key === '_avg') td.style.fontWeight = '700';
        if (key !== '_avg') {
          if (depSel && depSel[0] === id && depSel[1] === key) td.style.outline = '2px solid var(--text-color)';
          td.style.cursor = 'pointer';
          td.addEventListener('click', () => { depSel = [id, key]; renderDeps(); });
          td.addEventListener('mousemove', (ev) => C.tip(`<b>${NAME(id)}</b> · ${label}<br><span class="mono">today ${D.deps[id].now[key]} → 2050 ${D.deps[id].y2050[key]}</span>`, ev));
          td.addEventListener('mouseleave', () => C.tip(null));
        }
        void other;
      });
    });
    host.innerHTML = '';
    host.appendChild(t);
    if (depSel) {
      const [id, key] = depSel;
      const label = D.depCategories.find((c) => c[0] === key)[1];
      $('#heat-note').innerHTML = `<b ${ink(id)}>${NAME(id)}</b> · ${label} <span class="mono faded">${D.deps[id].now[key]} today → ${D.deps[id].y2050[key]} in 2050</span><br>${D.depNotes[id][key]}`;
    }
    $('#heat-ramp').style.background = 'linear-gradient(to right, transparent, color-mix(in oklab, var(--c-at) 85%, transparent))';
  }
  function buildDepControls() {
    $('#fig-deps-controls').appendChild(choice('', [['now', 'today'], ['y2050', '2050 (base case)']], depYear, (v) => { depYear = v; renderDeps(); }).el);
  }

  // ---- kin trees ---------------------------------------------------------------------

  const KIN_ROWS = [
    ['greatGrandparents', 'great-grandparents', 8],
    ['grandparents', 'grandparents', 4],
    ['parents', 'parents', 2],
    ['auntsUncles', 'aunts & uncles', 4],
    ['siblings', 'child & siblings', 3],
    ['cousins', 'cousins', 8],
  ];
  function kinTree(host, kin, id, title) {
    const W = 330, rowH = 24, top = title ? 26 : 6, labelW = 128, r = 7, step = 19;
    const H = top + rowH * KIN_ROWS.length + 6;
    const root = C.svg('svg', { class: 'chart', viewBox: `0 0 ${W} ${H}`, style: `color: var(--c-${id}); max-width: ${W}px; font-size: 11px` }, host);
    const alive = 'fill: currentColor; stroke: currentColor; stroke-width: 1.5';
    const gone = 'fill: none; stroke: var(--border-color); stroke-width: 1.5; stroke-dasharray: 2 2';
    if (title) {
      const t = C.svg('text', { x: 0, y: 14, class: 'label' }, root);
      t.textContent = title;
    }
    KIN_ROWS.forEach(([key, label, slots], i) => {
      const cy = top + rowH * i + rowH / 2;
      let expected = key === 'parents' ? 2 : kin[key];
      const lt = C.svg('text', { x: labelW - 12, y: cy + 4, 'text-anchor': 'end' }, root);
      lt.textContent = label;
      let x = labelW + r;
      if (key === 'siblings') {
        C.svg('circle', { cx: x, cy, r, style: 'fill: var(--background-color); stroke: currentColor; stroke-width: 2.5' }, root);
        x += step;
        slots = 2;
      }
      const shown = Math.max(slots, Math.ceil(expected));
      for (let s = 0; s < shown; s++) {
        const fill = Math.max(0, Math.min(1, expected - s));
        if (fill >= 0.999) C.svg('circle', { cx: x, cy, r, style: alive }, root);
        else {
          C.svg('circle', { cx: x, cy, r, style: gone }, root);
          if (fill > 0.02) C.svg('circle', { cx: x, cy, r: r - 0.5, style: `fill: currentColor; opacity: ${(0.35 * fill).toFixed(3)}` }, root);
        }
        x += step;
      }
      const vt = C.svg('text', { x: x + 4, y: cy + 4, class: 'label' }, root);
      vt.textContent = key === 'parents' ? '2' : expected.toFixed(1);
    });
    return root;
  }

  let kinYear = 2026, kinTier = 'p50';
  function renderKin() {
    const host = $('#fig-kin .fig-body');
    host.innerHTML = '';
    const grid = C.html('div', { style: 'display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:18px 30px' }, host);
    IDS.forEach((id) => {
      const k = M.kin(id, kinTier, kinYear);
      const cell = C.html('div', {}, grid);
      kinTree(cell, k, id, `${NAME(id)} · ${k.total.toFixed(1)} living relatives`);
    });
    // table
    const t = $('#kin-table');
    const cols = [['siblings', 'siblings'], ['auntsUncles', 'aunts & uncles'], ['cousins', 'cousins'], ['grandparents', 'grandparents'], ['greatGrandparents', 'great-gp.'], ['total', 'all kin'], ['careLoad', 'care load']];
    let h = `<thead><tr><th>Eight-year-old in a ${TIER[kinTier]} family</th>${cols.map((c) => `<th class="cell-n">${c[1]}</th>`).join('')}</tr></thead><tbody>`;
    IDS.forEach((id) => {
      [2026, 2050].forEach((y) => {
        const k = M.kin(id, kinTier, y);
        h += `<tr><td><span class="sw" ${ink(id)}></span>${NAME(id)} ${y}${y === 2050 ? ` <span class="faded small">(${sc(id)})</span>` : ''}</td>${cols.map(([c]) => `<td class="cell-n">${k[c].toFixed(c === 'careLoad' ? 2 : 1)}</td>`).join('')}</tr>`;
      });
    });
    h += '</tbody>';
    t.innerHTML = h;
    t.insertAdjacentHTML('afterend', '');
  }
  function buildKinControls() {
    const c = $('#fig-kin-controls');
    c.appendChild(choice('year', [[2026, '2026'], [2050, '2050']], kinYear, (v) => { kinYear = v; renderKin(); }).el);
    c.appendChild(choice('family', [['p50', 'p50'], ['top5', 'top 5%']], kinTier, (v) => { kinTier = v; renderKin(); }).el);
  }

  // ---- family explorer -------------------------------------------------------------

  // over time: one family in 2026 and 2050; countries: two countries' families
  // side by side in the same year
  let famMode = 'time', famId = 'at', famId2 = 'us', famTier = 'p50', famYear = 2050;
  const BUDGET_LABELS = { housing: 'housing', kids: 'children', food: 'food', transport: 'transport', health: 'health', other: 'other essentials', elder: 'elder support', free: 'left over' };

  const BUDGET_SHORT = { housing: 'housing', kids: 'children', food: 'food', transport: 'transport', health: 'health', other: 'other', elder: 'elder care', free: 'left over' };

  // The bar and a legend with every category in the same place for every
  // family, so that switching families moves nothing.
  function budgetBar(host, f, sym) {
    const bar = C.html('div', { style: 'display: flex; height: 22px; border-radius: 2px; overflow: hidden' }, host);
    const parts = M.BUDGET_KEYS.map((k) => [k, f[k]]).concat([['free', Math.max(0, f.free)]]);
    const total = Math.max(f.net, f.essentials);
    parts.forEach(([k, v]) => {
      const s = C.html('span', { style: `background: var(--c-${k})` }, bar);
      s.style.width = (100 * v) / total + '%';
      s.addEventListener('mousemove', (ev) => C.tip(`<b>${BUDGET_LABELS[k]}</b>: ${money(v, sym)} a year<br><span class="mono">${((100 * v) / f.net).toFixed(0)}% of disposable income</span>`, ev));
      s.addEventListener('mouseleave', () => C.tip(null));
    });
    const lg = C.html('div', { class: 'mono faded', style: 'display: grid; grid-template-columns: repeat(auto-fill, minmax(120px, 1fr)); gap: 2px 10px; margin-top: 8px; font-size: 14px; white-space: nowrap' }, host);
    parts.forEach(([k, v]) => {
      const text = k === 'free' && f.free < 0 ? `<span ${ink('down')}>short ${money(-f.free, sym)}</span>` : `${BUDGET_SHORT[k]} ${((100 * v) / f.net).toFixed(0)}%`;
      lg.insertAdjacentHTML('beforeend', `<span><span class="sw" style="color: var(--c-${k}); border-radius: 1px"></span>${text}</span>`);
    });
  }

  const VIGNETTE = 'font-size: 18px; line-height: 1.5; font-style: italic; margin: 0';
  const WHO = 'font-size: 18px; line-height: 1.45; margin: 0';
  function vignetteHTML(id, tier, year) {
    let h = `<p style="${VIGNETTE}">${D.vignettes[id][tier][year === 2026 ? 'y2026' : 'y2050'].text}</p>`;
    const extra = (label, text) => `<p class="callout small" style="font-style: italic; margin: 14px 0 0 0"><span class="mono faded" style="font-style: normal">${label} · </span>${text}</p>`;
    if (year === 2050 && id === 'at' && M.atk.mode !== 'none') h += extra(M.atk.mode === 'hybrid' ? 'UNDER HYBRID ATTACK' : 'AFTER THE STRIKES', D.austria.vignettes[M.atk.mode][tier]);
    if (year === 2050 && M.war.on) h += extra('WITH THE WAR', D.war.vignettes[id][tier]);
    return h;
  }

  // One year of a family as a list of cells: heading, who, budget, one cell
  // per number, vignette, relatives.  Both years have the same cells, so they
  // can be laid out in rows.
  function famCells(id, tier, year, base, byCountry) {
    const f = M.family(id, tier, year);
    const sym = D.meta[id].sym;
    const cells = [];
    const cell = (style) => { const c = C.html('div', { style: style || '' }); cells.push(c); return c; };

    const head = cell('border-top: 1px solid var(--border-color); padding-top: 14px');
    C.html('div', { class: 'stat-v', style: 'font-size: 40px' + (byCountry ? `; color: var(--c-${id})` : '') }, head, byCountry ? NAME(id) : String(year));
    C.html('div', { class: 'faded small' }, head, (byCountry ? year + ', ' : '') + (year === 2026 ? 'measured and estimated'
      : `projection, ${sc(id)} case${M.war.on ? `, European war ${M.war.start}–${M.war.start + M.war.years}` : ''}, in 2026 prices`));
    const who = cell('padding: 14px 0');
    who.dataset.measure = 'who';
    C.html('p', { style: WHO }, who, D.vignettes[id][tier][year === 2026 ? 'y2026' : 'y2050'].who);
    budgetBar(cell('padding-bottom: 14px'), f, sym);

    const B = base;
    const mark = (good, text) => ` <span class="mono" ${ink(good ? 'up' : 'down')}>${text}</span>`;
    const delta = (a, b) => (B ? mark(b >= a, change(a, b)) : '');
    const deltaAbs = (a, b, d = 0, suf = '') => (B ? mark(b >= a, `${b - a >= 0 ? '+' : '−'}${Math.abs(b - a).toFixed(d)}${suf}`) : '');
    const deltaInv = (a, b) => (B ? mark(b <= a, change(a, b)) : '');
    const later = (fn) => (year === 2050 ? fn() : '—');
    const rows = [
      ['Disposable income', `${money(f.net, sym)} <span class="faded">≈ ${money(f.ppp.net)}</span>` + (B ? delta(B.ppp.net, f.ppp.net) : '')],
      ['Gross income', `${money(f.gross, sym)} <span class="faded">≈ ${money(f.ppp.gross)}</span>` + (B ? delta(B.ppp.gross, f.ppp.gross) : '')],
      [M.war.on || M.atk.mode !== 'none' ? 'Extra tax for ageing and security' : 'Extra tax for ageing', later(() => money(f.drag, sym))],
      ...(M.war.on ? [['Chance the father served in the war', later(() => (f.served != null ? pct(f.served) : '—'))]] : []),
      ...(M.atk.mode !== 'none' ? [['Chance the father was mobilised', later(() => (f.servedAtk != null ? pct(f.servedAtk) : '—'))]] : []),
      ['Left after essentials', `${money(f.free, sym)} <span class="faded">≈ ${money(f.ppp.free)}</span>` + (B ? delta(Math.max(B.ppp.free, 1), Math.max(f.ppp.free, 1)) : '')],
      ['Net worth', `${money(f.wealth, sym)} <span class="faded">≈ ${money(f.ppp.wealth)}</span>` + (B ? delta(B.ppp.wealth, f.ppp.wealth) : '')],
      ['Paid hours, both parents', f.hours.toFixed(0) + (B ? deltaInv(B.hours, f.hours) : '')],
      ['Days off a year', f.leave.toFixed(0) + (B ? deltaAbs(B.leave, f.leave) : '')],
      ['Home', `${f.sqm.toFixed(0)} m², ${f.sqmPerPerson.toFixed(0)}/person` + (B ? delta(B.sqmPerPerson, f.sqmPerPerson) : '')],
      ['Children (average)', f.kidsCount.toFixed(1)],
      ['Pension, % of last income', pct(Math.round(f.replacement)) + (B ? deltaAbs(B.replacement, f.replacement, 0, ' pt') : '')],
      ['Retirement age', String(f.retireAge) + (B ? mark(f.retireAge <= B.retireAge, `${f.retireAge - B.retireAge >= 0 ? '+' : ''}${f.retireAge - B.retireAge}`) : '')],
      ['Life expectancy', f.lifeExp.toFixed(1) + (B ? deltaAbs(B.lifeExp, f.lifeExp, 1) : '')],
      ['Living relatives of the child', f.kin.total.toFixed(1) + (B ? delta(B.kin.total, f.kin.total) : '')],
    ];
    rows.forEach(([k, v]) => {
      const r = cell('display: flex; justify-content: space-between; gap: 14px; font-size: 17px; line-height: 1.6');
      C.html('span', { class: 'faded' }, r, k);
      C.html('span', { html: v, style: 'text-align: right; white-space: nowrap; font-variant-numeric: tabular-nums lining-nums' }, r);
    });
    const vg = cell('padding: 18px 0');
    vg.dataset.measure = 'vignette';
    vg.innerHTML = vignetteHTML(id, tier, year);
    kinTree(cell(), f.kin, id, 'The child\'s living relatives');
    return { f, cells };
  }

  function renderFamily() {
    const host = $('#fig-family .fig-body');
    host.innerHTML = '';
    const pair = famMode === 'pair';
    const a = famCells(famId, famTier, pair ? famYear : 2026, null, pair);
    const b = famCells(pair ? famId2 : famId, famTier, pair ? famYear : 2050, a.f, pair);
    // side by side, row by row, so that 2026 and 2050 line up; one after the
    // other on narrow screens
    const wide = (host.clientWidth || 780) >= 640;
    const grid = C.html('div', { style: `display: grid; grid-template-columns: ${wide ? '1fr 1fr' : '1fr'}; column-gap: 40px` }, host);
    if (wide) a.cells.forEach((c, i) => { grid.appendChild(c); grid.appendChild(b.cells[i]); });
    else a.cells.concat(b.cells).forEach((c) => grid.appendChild(c));

    // Reserve room for the longest text any family has in the cells whose
    // length varies, so switching families moves nothing.
    const width = a.cells[0].getBoundingClientRect().width;
    const probe = C.html('div', { style: `position: absolute; visibility: hidden; width: ${width}px` }, host);
    const texts = {
      who: (id, tier, year) => `<p style="${WHO}">${D.vignettes[id][tier][year === 2026 ? 'y2026' : 'y2050'].who}</p>`,
      vignette: vignetteHTML,
    };
    const max = {};
    for (const k in texts) {
      max[k] = 0;
      IDS.forEach((id) => ['p50', 'top5'].forEach((tier) => [2026, 2050].forEach((year) => {
        probe.innerHTML = texts[k](id, tier, year);
        max[k] = Math.max(max[k], probe.offsetHeight);
      })));
    }
    probe.remove();
    grid.querySelectorAll('[data-measure]').forEach((c) => {
      c.style.boxSizing = 'content-box';
      c.style.minHeight = max[c.dataset.measure] + 'px';
    });
  }
  function buildFamilyControls() {
    const c = $('#fig-family-controls');
    c.innerHTML = '';
    const again = () => { buildFamilyControls(); renderFamily(); };
    c.appendChild(choice('compare', [['time', '2026 with 2050'], ['pair', 'two countries']], famMode, (v) => { famMode = v; again(); }).el);
    const line = C.html('div', {}, c);
    if (famMode === 'time') {
      line.appendChild(choice('country', IDS.map((id) => [id, SHORT[id]]), famId, (v) => { famId = v; renderFamily(); }, (v) => v).el);
    } else {
      const pick = (label, get, set) => {
        const g = C.html('span', { class: 'group' }, line);
        C.html('span', { class: 'label' }, g, label);
        const sel = C.html('select', {}, g);
        IDS.forEach((id) => C.html('option', { value: id }, sel, NAME(id)));
        sel.value = get();
        sel.addEventListener('change', () => { set(sel.value); renderFamily(); });
      };
      pick('left', () => famId, (v) => (famId = v));
      pick('right', () => famId2, (v) => (famId2 = v));
      line.appendChild(choice('in', [[2026, '2026'], [2050, '2050']], famYear, (v) => { famYear = v; renderFamily(); }).el);
    }
    line.appendChild(choice('family', [['p50', 'p50'], ['top5', 'top 5%']], famTier, (v) => { famTier = v; renderFamily(); }).el);
  }


  // ---- ratio matrix ------------------------------------------------------------------

  const weights = {};
  M.DIMENSIONS.forEach(([k, , w]) => (weights[k] = w));

  const METRICS = {
    net: ['Disposable income', (f) => f.ppp.net, money],
    free: ['Money left after essentials', (f) => Math.max(f.ppp.free, 1), money],
    wealth: ['Net worth', (f) => f.ppp.wealth, money],
    perhour: ['Money left per paid hour', (f) => Math.max(f.freePerHour, 0.01), (v) => '$' + v.toFixed(1)],
    leave: ['Days off', (f) => f.leave, (v) => v.toFixed(0)],
    hours: ['Paid hours (lower is better)', (f) => f.hours, (v) => v.toFixed(0), true],
    space: ['Space per person', (f) => f.sqmPerPerson, (v) => v.toFixed(0) + ' m²'],
    life: ['Life expectancy', (f) => f.lifeExp, (v) => v.toFixed(1)],
    kin: ['Living relatives', (f) => f.kin.total, (v) => v.toFixed(1)],
    score: ['Composite score', (f) => M.composite(f, weights), (v) => v.toFixed(0)],
  };

  let ratioMetric = 'free', ratioMode = '2026';
  function families() {
    const out = [];
    IDS.forEach((id) => ['p50', 'top5'].forEach((t) => out.push([id, t])));
    return out;
  }
  function renderRatio() {
    const [label, get, fmt, inverse] = METRICS[ratioMetric];
    const rowYear = ratioMode === '2026' ? 2026 : 2050;
    const colYear = ratioMode === '2050' ? 2050 : 2026;
    const fams = families();
    const rows = fams.map(([id, t]) => [id, t, get(M.family(id, t, rowYear))]);
    const cols = fams.map(([id, t]) => [id, t, get(M.family(id, t, colYear))]);
    let h = `<table class="data"><thead><tr><th>${rowYear} ↓ vs ${colYear} →</th>${cols.map(([id, t]) => `<th class="cell-n" ${ink(id)}>${famLabel(id, t)}</th>`).join('')}</tr></thead><tbody>`;
    rows.forEach(([id, t, v]) => {
      h += `<tr><th ${ink(id)}>${famLabel(id, t)} <span class="faded small">${fmt(v)}</span></th>`;
      cols.forEach(([cid, ct, cv]) => {
        const r = v / cv;
        const diag = id === cid && t === ct && rowYear === colYear;
        const good = inverse ? r < 1 : r > 1;
        const strength = Math.min(1, Math.abs(Math.log(r)) / Math.log(4));
        const bg = diag ? '' : `background: color-mix(in oklab, var(${good ? '--c-up' : '--c-down'}) ${Math.round(strength * 45)}%, transparent)`;
        h += `<td class="cell-n mono" style="text-align: center; ${bg}" title="${famLabel(id, t)} ${rowYear}: ${fmt(v)} · ${famLabel(cid, ct)} ${colYear}: ${fmt(cv)}">${diag ? '1' : r.toFixed(2)}</td>`;
      });
      h += '</tr>';
    });
    h += '</tbody></table>';
    $('#fig-ratio .fig-body').innerHTML = h;

    // a few sentences
    const g = (id, t, y) => get(M.family(id, t, y));
    const s = [];
    const pairs = [['us', 'at'], ['uk', 'at'], ['cn', 'us']];
    pairs.forEach(([a, b]) => {
      const r = g(a, 'p50', rowYear) / g(b, 'p50', colYear);
      s.push(`${SHORT[a]} p50 vs ${SHORT[b]} p50: ${r.toFixed(2)}×`);
    });
    $('#fig-ratio-caption').textContent = `${label}${ratioMode === 'cross' ? ', 2050 families (rows) against 2026 families (columns)' : ', ' + rowYear}. ${s.join(' · ')}. Green: the row family is better off; red: worse off.`;
  }
  function buildRatioControls() {
    const c = $('#fig-ratio-controls');
    const sel = C.html('select', {}, null);
    Object.entries(METRICS).forEach(([k, [l]]) => { const o = C.html('option', { value: k }, sel, l); if (k === ratioMetric) o.selected = true; });
    sel.addEventListener('change', () => { ratioMetric = sel.value; renderRatio(); });
    const g = C.html('span', { class: 'group' }, c);
    C.html('span', { class: 'label' }, g, 'metric');
    g.appendChild(sel);
    c.appendChild(choice('years', [['2026', '2026'], ['2050', '2050'], ['cross', '2050 vs 2026']], ratioMode, (v) => { ratioMode = v; renderRatio(); }).el);
  }

  // ---- inequality gap ----------------------------------------------------------------

  let gapMetric = 'net';
  function renderGap() {
    const [label, get] = METRICS[gapMetric];
    const rows = IDS.map((id) => {
      const a = get(M.family(id, 'top5', 2026)) / get(M.family(id, 'p50', 2026));
      const b = get(M.family(id, 'top5', 2050)) / get(M.family(id, 'p50', 2050));
      return { id, label: NAME(id), sub: sc(id), a, b,
        tipA: `<b>${NAME(id)}</b> 2026: top 5% has ${a.toFixed(2)}× the p50 family's ${label.toLowerCase()}`,
        tipB: `<b>${NAME(id)}</b> 2050: ${b.toFixed(2)}×` };
    });
    C.dumbbell($('#fig-gap .fig-body'), { rows, fmt: (v) => v.toFixed(0) + '×', fmtV: (v) => v.toFixed(2) + '×', min: 0, labelW: 190, rowH: 34 });
  }
  function buildGapControls() {
    $('#fig-gap-controls').appendChild(choice('top 5% ÷ p50', [['net', 'disposable income'], ['free', 'money left over'], ['wealth', 'net worth']], gapMetric, (v) => { gapMetric = v; renderGap(); }).el);
  }

  // ---- slope ---------------------------------------------------------------------------

  let slopeMetric = 'net';
  function renderSlope() {
    const [, get, fmt] = METRICS[slopeMetric];
    const rows = families().map(([id, t]) => ({
      id, tier: t, label: famLabel(id, t),
      a: get(M.family(id, t, 2026)), b: get(M.family(id, t, 2050)),
    }));
    const logScale = ['net', 'free', 'wealth', 'perhour'].includes(slopeMetric);
    C.slope($('#fig-slope .fig-body'), { rows, fmt, log: logScale, height: 440 });
  }
  function buildSlopeControls() {
    const c = $('#fig-slope-controls');
    c.appendChild(choice('', [['net', 'income'], ['free', 'left over'], ['wealth', 'net worth'], ['perhour', 'per hour'], ['leave', 'days off'], ['kin', 'relatives'], ['score', 'composite']], slopeMetric, (v) => { slopeMetric = v; renderSlope(); }).el);
  }

  // ---- composite -----------------------------------------------------------------------

  function buildWeights() {
    const host = $('#weights');
    M.DIMENSIONS.forEach(([k, label]) => {
      const l = C.html('label', {}, host);
      l.appendChild(document.createTextNode(label));
      const r = C.html('input', { type: 'range', min: 0, max: 50, step: 1, value: weights[k] }, l);
      const w = C.html('span', { class: 'val' }, l, String(weights[k]));
      r.addEventListener('input', () => { weights[k] = +r.value; w.textContent = r.value; renderScore(); renderRatio(); if (slopeMetric === 'score') renderSlope(); });
    });
  }
  function renderScore() {
    const rows = families().map(([id, t]) => {
      const a = M.family(id, t, 2026), b = M.family(id, t, 2050);
      const sa = M.composite(a, weights), sb = M.composite(b, weights);
      const dims = (f) => {
        const d = M.dimensions(f);
        return M.DIMENSIONS.map(([k, l]) => `${l}: ${(100 * d[k]).toFixed(0)}`).join('<br>');
      };
      return { id, label: famLabel(id, t), a: sa, b: sb,
        tipA: `<b>${famLabel(id, t)} 2026</b>: ${sa.toFixed(0)}<br><span class="mono">${dims(a)}</span>`,
        tipB: `<b>${famLabel(id, t)} 2050</b> (${sc(id)}): ${sb.toFixed(0)}<br><span class="mono">${dims(b)}</span>` };
    }).sort((x, y) => y.b - x.b);
    C.dumbbell($('#fig-score .fig-body'), { rows, fmt: (v) => v.toFixed(0), fmtV: (v) => v.toFixed(0), min: 20, max: 90, labelW: 150, rowH: 30 });
  }

  // ---- assumptions & sources -----------------------------------------------------------

  function renderAssumptions() {
    const fams = families();
    const fields = [
      ['net', 'Disposable income'], ['gross', 'Gross income'], ['kids', 'Children'], ['housing', 'Housing'], ['perKid', 'Childcare & education per child'],
      ['foodAdults', 'Food, adults'], ['foodPerKid', 'Food per child'], ['transport', 'Transport'], ['health', 'Health (premiums, co-pays)'],
      ['other', 'Other essentials'], ['elder', 'Support for elderly relatives'], ['wealth', 'Net worth'], ['sqm', 'Home, m²'],
      ['hours', 'Paid hours, both parents'], ['leave', 'Days off incl. public holidays'], ['replacement', 'Pension replacement %'], ['retireAge', 'Retirement age'],
    ];
    const isMoney = (k) => !['kids', 'sqm', 'hours', 'leave', 'replacement', 'retireAge'].includes(k);
    let h = `<thead><tr><th>2026, local currency</th>${fams.map(([id, t]) => `<th class="cell-n" ${ink(id)}>${famLabel(id, t)}</th>`).join('')}</tr></thead><tbody>`;
    fields.forEach(([k, l]) => {
      h += `<tr><td>${l}</td>${fams.map(([id, t]) => {
        const v = D.families[id][t][k];
        return `<td class="cell-n">${isMoney(k) ? money(v, D.meta[id].sym) : v}</td>`;
      }).join('')}</tr>`;
    });
    const pathRows = [
      ['Real net income growth, %/yr (p50 · top5)', (p) => `${p.g[0]} · ${p.g[1]}`],
      ['Extra tax for ageing by 2050, pt of gross', (p) => p.drag],
      ['Real wealth growth, %/yr', (p) => `${p.wealthG[0]} · ${p.wealthG[1]}`],
      ['Change in paid hours by 2050', (p) => p.hours + '%'],
      ['Pension replacement 2050 cohort', (p) => `${p.rep[0]} · ${p.rep[1]}`],
    ];
    h += `<tr><th colspan="${fams.length + 1}">Paths to 2050 (current scenario per country)</th></tr>`;
    pathRows.forEach(([l, fn]) => {
      h += `<tr><td>${l}</td>${fams.map(([id, t]) => (t === 'p50' ? `<td class="cell-n" colspan="2">${fn(D.familyPaths[id][sc(id)])}</td>` : '')).join('')}</tr>`;
    });
    h += `<tr><td>Housing / health cost growth above income, pt</td>${IDS.map((id) => `<td class="cell-n" colspan="2">${D.familyPaths[id].housingPrem} / ${D.familyPaths[id].healthPrem}</td>`).join('')}</tr>`;
    h += `<tr><td>PPP factor (LCU per $)</td>${IDS.map((id) => `<td class="cell-n" colspan="2">${D.meta[id].ppp}</td>`).join('')}</tr>`;
    h += '</tbody>';
    $('#assumptions').innerHTML = h;
  }
  function renderSources() {
    $('#sources').innerHTML = D.sources.map(([t, u]) => `<li><a href="${u}">${t}</a></li>`).join('');
  }

  // ---- the war section -------------------------------------------------------------------

  function renderWar() {
    const imp = {};
    IDS.forEach((id) => (imp[id] = withWar(true, () => M.warImpact(id))));
    const debts = {};
    IDS.forEach((id) => (debts[id] = [withWar(false, () => debt2050(id)), withWar(true, () => debt2050(id))]));
    const people = (n) => (n >= 1e6 ? (n / 1e6).toFixed(1) + 'M' : n >= 1e3 ? Math.round(n / 1e3) + 'k' : n < 50 ? '—' : Math.round(n).toString());
    const rows = [
      ['Role', (w) => w.role],
      ['GDP per head, first war year', (w) => (w.gdpHit > 0 ? '−' : '+') + Math.abs(w.gdpHit).toFixed(1) + '%'],
      ['Still lost in 2050', (w) => (w.scar > 0 ? '−' : '+') + Math.abs(w.scar).toFixed(1) + '%'],
      ['Defence spending in the war', (w) => w.defence.toFixed(1) + '% of GDP'],
      ['Inflation in the war', (w) => w.inflation.toFixed(0) + '% a year'],
      ['Debt in 2050', (w, id) => `${debts[id][1].toFixed(0)}% <span class="faded">(${debts[id][0].toFixed(0)}% without)</span>`],
      ['Deaths', (w) => people(w.deaths)],
      ['Refugees arriving', (w) => people(w.refugees)],
      ['Emigrants leaving', (w) => people(w.emigrants)],
      ['Births not born', (w) => people(w.birthsLost)],
      ['Men born ~2010 who serve', (w) => (w.served > 0 ? w.served.toFixed(0) + '%' : '—')],
      ['Of them, killed', (w) => (w.maleDeathProb > 0.0005 && w.served > 0 ? ((w.maleDeathProb / (w.served / 100)) * 100).toFixed(1) + '%' : '—')],
    ];
    let h = `<table class="data"><thead><tr><th></th>${IDS.map((id) => `<th class="cell-n" ${ink(id)}>${SHORT[id]}</th>`).join('')}</tr></thead><tbody>`;
    rows.forEach(([l, fn]) => {
      h += `<tr><td>${l}</td>${IDS.map((id) => `<td class="cell-n" style="white-space:normal">${fn(imp[id], id)}</td>`).join('')}</tr>`;
    });
    h += '</tbody></table>';
    $('#war-table').innerHTML = h;
    $('#war-status').innerHTML = `A ${M.war.years}-year war from ${M.war.start}; the US ${D.war.us[M.war.us].label}; China ${D.war.china[M.war.china].label}. ` +
      (M.war.on ? '<b>Applied to the whole page.</b>' : 'Shown in this chapter only; switch it on to apply it to the whole page.');
    $('#war-caption').textContent = 'Deaths are military and civilian, over the whole war. Russia\'s figure follows the rate of its war in Ukraine, scaled up for a war against NATO.';

    // GDP deviation
    const series = IDS.map((id) => {
      const withW = withWar(true, () => M.gdpPath(id, sc(id)));
      const noW = withWar(false, () => M.gdpPath(id, sc(id)));
      return {
        id, label: SHORT[id], hist: [],
        proj: withWar(true, () => { const out = []; for (let y = 2026; y <= 2050; y++) out.push([y, (M.warFactor(id, y) - 1) * 100]); return out; }),
        rawText: (x) => `$${C.interp(withW, x).toFixed(0)}k a head (no war $${C.interp(noW, x).toFixed(0)}k)`,
      };
    });
    C.lineChart($('#fig-war-gdp .fig-body'), {
      series, x0: 2026, x1: 2050, refLine: 0, height: 260,
      fmt: (v) => v.toFixed(0) + '%', fmtTip: (v) => (v >= 0 ? '+' : '') + v.toFixed(1) + '%',
      xTicks: [2026, 2030, 2035, 2040, 2045, 2050],
    });

    // families with and without
    const [title, get, fmt] = WAR_FAM[warFamMetric];
    $('#fig-war-fam-title').textContent = title + ', 2050, without and with the war';
    const frows = families().map(([id, t]) => {
      const a = withWar(false, () => get(M.family(id, t, 2050)));
      const b = withWar(true, () => get(M.family(id, t, 2050)));
      return { id, label: famLabel(id, t), a, b,
        tipA: `<b>${famLabel(id, t)}</b>, no war: ${fmt(a)}`,
        tipB: `<b>${famLabel(id, t)}</b>, with the war: ${fmt(b)} (${change(a, b)})` };
    });
    const vals = frows.flatMap((r) => [r.a, r.b]);
    C.dumbbell($('#fig-war-fam .fig-body'), { rows: frows, fmt, fmtV: fmt, min: warFamMetric === 'kin' ? 8 : 0, max: Math.max(...vals) * 1.08, labelW: 150, rowH: 30 });
  }
  const WAR_FAM = {
    free: ['Money left after essentials (PPP)', (f) => Math.max(f.ppp.free, 0), money],
    net: ['Disposable income (PPP)', (f) => f.ppp.net, money],
    wealth: ['Net worth (PPP)', (f) => f.ppp.wealth, money],
    rep: ['Expected pension replacement', (f) => f.replacement, (v) => v.toFixed(0) + '%'],
    kin: ['Living relatives of the child', (f) => f.kin.total, (v) => v.toFixed(1)],
  };
  let warFamMetric = 'free';
  function buildWarFamControls() {
    $('#fig-war-fam-controls').appendChild(choice('', [['free', 'left over'], ['net', 'income'], ['wealth', 'net worth'], ['rep', 'pension'], ['kin', 'relatives']],
      warFamMetric, (v) => { warFamMetric = v; renderWar(); }).el);
  }

  // ---- the AI section ------------------------------------------------------------------------

  const AI_FAM = {
    free: ['Money left after essentials (PPP)', (f) => Math.max(f.ppp.free, 0), money],
    net: ['Disposable income (PPP)', (f) => f.ppp.net, money],
    wealth: ['Net worth (PPP)', (f) => f.ppp.wealth, money],
    hours: ['Paid hours, both parents', (f) => f.hours, (v) => v.toFixed(0)],
    life: ['Life expectancy', (f) => f.lifeExp, (v) => v.toFixed(1)],
  };
  let aiFamMetric = 'free';
  function buildAIControls() {
    $('#fig-ai-fam-controls').appendChild(choice('', [['free', 'left over'], ['net', 'income'], ['wealth', 'net worth'], ['hours', 'hours'], ['life', 'life expectancy']],
      aiFamMetric, (v) => { aiFamMetric = v; renderAI(); }).el);
  }

  function renderAI() {
    const p = aiPreview();
    const preview = M.ai.path === 'none';
    $('#ai-status').innerHTML = preview
      ? `This chapter shows AI improving itself from ${M.ai.rsiYear}. Pick a path above to apply one to the whole page.`
      : '<b>Applied to the whole page.</b>';

    const usEnd = (path) => withAI(path, () => M.gdpPath('us', sc('us')).slice(-1)[0][1]);
    const rows = IDS.map((id) => withAI(p, () => {
      const q = M.aiParams(id);
      const g = M.gdpPath(id, sc(id)).slice(-1)[0][1];
      const g0 = withAI('none', () => M.gdpPath(id, sc(id)).slice(-1)[0][1]);
      return { id, q, b35: M.aiBoost(id, 2035), b45: M.aiBoost(id, 2045), g, g0, rel: (100 * g) / usEnd(p), rel0: (100 * g0) / usEnd('none') };
    }));
    let h = `<table class="data"><thead><tr><th></th>${IDS.map((id) => `<th class="cell-n" ${ink(id)}>${SHORT[id]}</th>`).join('')}</tr></thead><tbody>`;
    const line = (label, fn) => { h += `<tr><td>${label}</td>${rows.map((r) => `<td class="cell-n">${fn(r)}</td>`).join('')}</tr>`; };
    line('Share of the frontier gain it realises', (r) => pct(100 * r.q.capture));
    line('Years behind the frontier', (r) => r.q.lag.toFixed(1));
    line('Share of the gain paid abroad as rents', (r) => (r.q.leak > 0 ? pct(100 * r.q.leak) : r.id === 'us' ? '<span class="faded">earns them</span>' : '—'));
    line('Extra growth a year, 2035', (r) => '+' + r.b35.toFixed(1) + ' pt');
    line('Extra growth a year, 2045', (r) => '+' + r.b45.toFixed(1) + ' pt');
    line('GDP per head 2050', (r) => `$${r.g.toFixed(0)}k <span class="faded">($${r.g0.toFixed(0)}k)</span>`);
    line('… as % of the US', (r) => (r.id === 'us' ? '—' : `${r.rel.toFixed(0)}% <span class="faded">(${r.rel0.toFixed(0)}%)</span>`));
    h += '</tbody></table>';
    $('#ai-table').innerHTML = h;

    // GDP per head against the path without the AI shock
    const series = IDS.map((id) => {
      const withA = withAI(p, () => M.gdpPath(id, sc(id)));
      const noA = withAI('none', () => M.gdpPath(id, sc(id)));
      return {
        id, label: SHORT[id], hist: [],
        proj: withA.map(([y, v], i) => [y, (v / noA[i][1] - 1) * 100]),
        rawText: (x) => `$${C.interp(withA, x).toFixed(0)}k a head (without $${C.interp(noA, x).toFixed(0)}k)`,
      };
    });
    C.lineChart($('#fig-ai-gdp .fig-body'), {
      series, x0: 2026, x1: 2050, refLine: 0, height: 300,
      fmt: (v) => '+' + v.toFixed(0) + '%', fmtTip: (v) => (v >= 0 ? '+' : '') + v.toFixed(0) + '%',
      xTicks: [2026, 2030, 2035, 2040, 2045, 2050],
    });

    // two centuries relative to the US, extended with the model
    const hseries = ['uk', 'de', 'at', 'ru', 'cn'].map((id) => {
      const hist = D.history[id];
      const last = hist[hist.length - 1];
      const own = withAI(p, () => M.gdpPath(id, sc(id)));
      const us = withAI(p, () => M.gdpPath('us', sc('us')));
      const own0 = withAI('none', () => M.gdpPath(id, sc(id)));
      const us0 = withAI('none', () => M.gdpPath('us', sc('us')));
      const rel = (o, u, y) => (C.interp(o, y) / o[0][1]) / (C.interp(u, y) / u[0][1]);
      const proj = [last].concat([2026, 2030, 2035, 2040, 2045, 2050].map((y) => [y, last[1] * rel(own, us, y)]));
      const lo = [last].concat([2026, 2030, 2035, 2040, 2045, 2050].map((y) => [y, last[1] * rel(own0, us0, y)]));
      return { id, label: SHORT[id], hist, proj, lo, hi: lo.map(([y, v], i) => [y, Math.max(v, proj[i][1])]).map(([y, v], i) => [y, v]),
        rawText: (x) => (x > 2022 ? `(${(C.interp(lo, x)).toFixed(0)}% without the AI shock)` : '') };
    });
    hseries.forEach((s) => { s.hi = s.lo.map(([y, v], i) => [y, Math.max(v, s.proj[i][1])]); s.lo = s.lo.map(([y, v], i) => [y, Math.min(v, s.proj[i][1])]); });
    C.lineChart($('#fig-ai-history .fig-body'), {
      series: hseries, x0: 1820, x1: 2050, y0: 0, refLine: 100, height: 360, eras: D.eras,
      fmt: (v) => v.toFixed(0) + '%', fmtTip: (v) => v.toFixed(0) + '% of the US',
      xTicks: [1820, 1850, 1870, 1900, 1913, 1950, 1973, 2000, 2026, 2050], now: 2026,
    });

    // can Europe catch up?  every strategy under the shown path, both access regimes
    const strategies = Object.keys(D.ai.strategies);
    let g = `<table class="data"><thead><tr><th>2050 GDP per head, % of the US</th>${strategies.map((k) => `<th class="cell-n">${D.ai.strategies[k].label}</th>`).join('')}</tr></thead><tbody>`;
    const keep = { europe: M.ai.europe, access: M.ai.access };
    ['at', 'de', 'uk'].forEach((id) => {
      [['open', 'US shares'], ['tiered', 'US rations'], ['commodity', 'open weights keep pace']].forEach(([acc, accLabel]) => {
        g += `<tr><td><span class="sw" ${ink(id)}></span>${NAME(id)} <span class="faded small">${accLabel}</span></td>`;
        strategies.forEach((k) => {
          M.ai.europe = k; M.ai.access = acc;
          const v = withAI(p, () => (100 * M.gdpPath(id, sc(id)).slice(-1)[0][1]) / M.gdpPath('us', sc('us')).slice(-1)[0][1]);
          const on = k === keep.europe && acc === keep.access;
          g += `<td class="cell-n"${on ? ' style="font-weight:700;text-decoration:underline"' : ''}>${v.toFixed(0)}%</td>`;
        });
        g += '</tr>';
      });
    });
    M.ai.europe = keep.europe; M.ai.access = keep.access;
    const base0 = (id) => withAI('none', () => (100 * M.gdpPath(id, sc(id)).slice(-1)[0][1]) / M.gdpPath('us', sc('us')).slice(-1)[0][1]);
    g += `</tbody></table>`;
    $('#ai-strategies').innerHTML = g;
    // how much of the ground lost to the US each choice wins back, for Germany
    const deAt = (europe, access) => {
      const k = { europe: M.ai.europe, access: M.ai.access };
      M.ai.europe = europe; M.ai.access = access;
      const v = withAI(p, () => (100 * M.gdpPath('de', sc('de')).slice(-1)[0][1]) / M.gdpPath('us', sc('us')).slice(-1)[0][1]);
      Object.assign(M.ai, k);
      return v;
    };
    const d0 = base0('de'), dRent = deAt('rent', 'open'), dBoth = deAt('both', 'open'), dComm = deAt('both', 'commodity');
    const won = (v) => Math.max(0, Math.round((100 * (v - dRent)) / (d0 - dRent)));
    $('#ai-strategies-caption').textContent = `Without any AI shock: Austria ${base0('at').toFixed(0)}%, Germany ${base0('de').toFixed(0)}%, UK ${base0('uk').toFixed(0)}%. Today: Austria 83%, Germany 83%, UK 72% (IMF, PPP). Underlined: the current setting.`;
    $('#ai-catchup').innerHTML = `In the model, with ${p === 'rsi' ? 'self-improvement from ' + M.ai.rsiYear : 'AI as a normal technology'}, Germany ends at ${dRent.toFixed(0)}% of American GDP per head if it rents, against ${d0.toFixed(0)}% without the AI shock. Building and adopting wins back ${won(dBoth)}% of that lost ground. If open weights also keep pace, so that the rents are competed away, it wins back ${won(dComm)}%. ${p === 'rsi' ? 'Neither closes the gap.' : 'Under a normal technology the differences are a few points.'}`;

    // families with and without
    const [title, get, fmt] = AI_FAM[aiFamMetric];
    $('#fig-ai-fam-title').textContent = title + ', 2050, without and with the AI shock';
    const frows = families().map(([id, t]) => {
      const a = withAI('none', () => get(M.family(id, t, 2050)));
      const b = withAI(p, () => get(M.family(id, t, 2050)));
      return { id, label: famLabel(id, t), a, b,
        tipA: `<b>${famLabel(id, t)}</b>, without: ${fmt(a)}`,
        tipB: `<b>${famLabel(id, t)}</b>, with the AI shock: ${fmt(b)} (${change(a, b)})` };
    });
    const vals = frows.flatMap((r) => [r.a, r.b]);
    const lo = aiFamMetric === 'life' ? 65 : aiFamMetric === 'hours' ? 2000 : 0;
    C.dumbbell($('#fig-ai-fam .fig-body'), { rows: frows, fmt, fmtV: fmt, min: lo, max: Math.max(...vals) * 1.06, labelW: 150, rowH: 28 });
  }

  // ---- Russia and Austria ----------------------------------------------------------------------

  const ATK_CASES = [['none', null, 'not targeted'], ['hybrid', 'neutral', 'hybrid, stays neutral'], ['hybrid', 'nato', 'hybrid, joins NATO'],
    ['strikes', 'neutral', 'strikes, stays neutral'], ['strikes', 'nato', 'strikes, joins NATO']];

  function renderAustria() {
    const cur = M.atk.mode === 'none' ? null : `${M.atk.mode}|${M.atk.after}`;
    $('#atk-status').innerHTML = M.atk.mode === 'none'
      ? `The table shows all cases from ${M.atk.year}. Pick an attack above to apply it to the whole page.`
      : '<b>Applied to the whole page.</b>';
    const cases = ATK_CASES.map(([mode, after, label]) => withAtk(mode, after || 'neutral', () => {
      const w = M.atkImpact();
      const g = M.gdpPath('at', sc('at')).slice(-1)[0][1];
      const p50 = M.family('at', 'p50', 2050), top = M.family('at', 'top5', 2050);
      return { mode, after, label, w, g, debt: M.debtPath('at', sc('at')).slice(-1)[0][1], p50, top };
    }));
    const g0 = cases[0].g;
    const people = (n) => (!n ? '—' : n >= 1000 ? Math.round(n / 1000) + 'k' : String(n));
    let h = `<table class="data"><thead><tr><th>Austria in 2050</th>${cases.map((c) => `<th class="cell-n"${cur === `${c.mode}|${c.after}` ? ' style="text-decoration:underline"' : ''}>${c.label}</th>`).join('')}</tr></thead><tbody>`;
    const line = (label, fn) => { h += `<tr><td>${label}</td>${cases.map((c) => `<td class="cell-n" style="white-space:normal">${fn(c)}</td>`).join('')}</tr>`; };
    line('GDP per head', (c) => `$${c.g.toFixed(1)}k`);
    line('… against not targeted', (c) => { if (!c.w) return '—'; const v = 100 * (c.g / g0 - 1); return (v >= 0 ? '+' : '−') + Math.abs(v).toFixed(1) + '%'; });
    line('Worst year', (c) => (c.w ? '−' + c.w.gdpHit.toFixed(1) + '%' : '—'));
    line('Defence afterwards', (c) => (c.w ? c.w.postDefence.toFixed(1) + '% of GDP' : D.defence.at[sc('at')].toFixed(1) + '% of GDP'));
    line('Public debt', (c) => c.debt.toFixed(0) + '% of GDP');
    line('Deaths', (c) => people(c.w && c.w.deaths));
    line('People who leave', (c) => people(c.w && c.w.emigrants));
    line('p50 family: left after essentials', (c) => money(c.p50.ppp.free));
    line('p50 family: extra tax', (c) => money(c.p50.drag, '€'));
    line('p50 family: pension replacement', (c) => pct(Math.round(c.p50.replacement)));
    line('Top-5% family: net worth', (c) => money(c.top.ppp.wealth));
    h += '</tbody></table>';
    $('#atk-table').innerHTML = h;

    const keys = ['k1', 'k2', 'k3', 'k4'];
    const series = ATK_CASES.slice(1).map(([mode, after, label], i) => {
      const withA = withAtk(mode, after, () => M.gdpPath('at', sc('at')));
      const noA = withAtk('none', null, () => M.gdpPath('at', sc('at')));
      return {
        id: keys[i], label, hist: [],
        proj: withA.map(([y, v], j) => [y, (v / noA[j][1] - 1) * 100]),
        rawText: (x) => `$${C.interp(withA, x).toFixed(1)}k a head (untargeted $${C.interp(noA, x).toFixed(1)}k)`,
      };
    });
    C.lineChart($('#fig-atk-gdp .fig-body'), {
      series, x0: 2026, x1: 2050, refLine: 0, height: 280,
      fmt: (v) => v.toFixed(0) + '%', fmtTip: (v) => (v >= 0 ? '+' : '') + v.toFixed(1) + '%',
      xTicks: [2026, 2030, 2035, 2040, 2045, 2050],
    });
  }

  // ---- the outlook: what is most likely ---------------------------------------------------

  const odds = Object.assign({}, D.outlook.odds);

  // run fn in a given world without disturbing what the reader has set
  function inWorld(w, fn) {
    const save = { sc: Object.assign({}, M.scenario), ai: Object.assign({}, M.ai), war: Object.assign({}, M.war), atk: Object.assign({}, M.atk) };
    try {
      IDS.forEach((id) => (M.scenario[id] = (w.sc && w.sc[id]) || 'base'));
      Object.assign(M.ai, D.ai.defaults, { path: w.ai });
      Object.assign(M.war, D.war.defaults, { on: w.war });
      Object.assign(M.atk, D.austria.defaults, { mode: w.atk || 'none' });
      return fn();
    } finally {
      Object.assign(M.scenario, save.sc); Object.assign(M.ai, save.ai); Object.assign(M.war, save.war); Object.assign(M.atk, save.atk);
    }
  }

  function outlookFor(id) {
    const aiW = { none: Math.max(0, 100 - odds.rsi - odds.gpt) / 100, gpt: odds.gpt / 100, rsi: odds.rsi / 100 };
    const atkW = id === 'at' ? { none: Math.max(0, 100 - odds.hybrid - odds.strikes) / 100, hybrid: odds.hybrid / 100, strikes: odds.strikes / 100 } : { none: 1 };
    const combos = [];
    for (const [s, ps] of Object.entries(D.outlook.scenarioWeights)) for (const [ai, pa] of Object.entries(aiW)) for (const war of [false, true]) for (const [atk, pk] of Object.entries(atkW)) {
      const p = ps * pa * (war ? odds.war / 100 : 1 - odds.war / 100) * pk;
      if (p <= 0) continue;
      inWorld({ sc: { [id]: s }, ai, war, atk }, () => {
        const f = M.family(id, 'p50', 2050);
        combos.push({ p, s, ai, war, atk, g: M.gdpPath(id, s).slice(-1)[0][1], free: f.ppp.free });
      });
    }
    const total = combos.reduce((a, c) => a + c.p, 0);
    combos.forEach((c) => (c.p /= total));
    const ev = (k) => combos.reduce((a, c) => a + c.p * c[k], 0);
    const q = (k, pr) => { const xs = combos.slice().sort((a, b) => a[k] - b[k]); let acc = 0; for (const c of xs) { acc += c.p; if (acc >= pr) return c[k]; } return xs[xs.length - 1][k]; };
    // the most probable setting of each factor under the current odds
    const top = (w) => Object.entries(w).sort((a, b) => b[1] - a[1])[0][0];
    const cw = { ai: top(aiW), war: odds.war > 50, atk: top(atkW) };
    const central = inWorld(cw, () => {
      const f = M.family(id, 'p50', 2050), t = M.family(id, 'top5', 2050);
      const g = M.gdpPath(id, 'base').slice(-1)[0][1];
      return { g, rel: (100 * g) / M.gdpPath('us', 'base').slice(-1)[0][1], f, t,
        pens: M.series('pensionSpend', id, 'base').proj.slice(-1)[0][1], debt: M.debtPath(id, 'base').slice(-1)[0][1], oadr: D.oadr[id].base[2] };
    });
    // what moves the outcome: each factor alone, everything else at its most probable setting
    const gAt = (w) => inWorld(Object.assign({}, cw, w), () => M.gdpPath(id, (w.sc && w.sc[id]) || 'base').slice(-1)[0][1]);
    const swings = {
      scenario: [gAt({ sc: { [id]: 'bear' } }), gAt({ sc: { [id]: 'bull' } })],
      ai: [gAt({ ai: 'none' }), gAt({ ai: 'rsi' })],
      war: [gAt({ war: !cw.war }), null],
      atk: id === 'at' ? [gAt({ atk: 'strikes' }), gAt({ atk: 'none' })] : null,
    };
    return { combos, ev: ev('g'), evFree: ev('free'), lo: q('g', 0.1), hi: q('g', 0.9), freeLo: q('free', 0.1), freeHi: q('free', 0.9), central, swings };
  }

  function buildOutlookControls() {
    const host = $('#outlook-odds');
    const items = [
      ['war', 'European war by 2040', 0, 50],
      ['rsi', 'AI improves itself (RSI)', 0, 90],
      ['gpt', 'AI as a normal technology', 0, 100],
      ['hybrid', 'Hybrid campaign on Austria', 0, 100],
      ['strikes', 'Direct strikes on Austria', 0, 30],
    ];
    items.forEach(([k, label, min, max]) => {
      const l = C.html('label', {}, host);
      l.appendChild(document.createTextNode(label));
      const r = C.html('input', { type: 'range', min, max, step: 1, value: odds[k] }, l);
      const w = C.html('span', { class: 'val' }, l, odds[k] + '%');
      r.addEventListener('input', () => {
        odds[k] = +r.value;
        if (k === 'rsi' || k === 'gpt') { const o = k === 'rsi' ? 'gpt' : 'rsi'; if (odds.rsi + odds.gpt > 100) { odds[o] = 100 - odds[k]; host.querySelector(`[data-k="${o}"]`).value = odds[o]; host.querySelector(`[data-w="${o}"]`).textContent = odds[o] + '%'; } }
        if (k === 'hybrid' || k === 'strikes') { const o = k === 'hybrid' ? 'strikes' : 'hybrid'; if (odds.hybrid + odds.strikes > 100) { odds[o] = 100 - odds[k]; host.querySelector(`[data-k="${o}"]`).value = odds[o]; host.querySelector(`[data-w="${o}"]`).textContent = odds[o] + '%'; } }
        w.textContent = odds[k] + '%';
        keepScroll(renderOutlook);
      });
      r.dataset.k = k; w.dataset.w = k;
    });
  }

  function renderOutlook() {
    const res = {};
    IDS.forEach((id) => (res[id] = outlookFor(id)));
    const none = Math.max(0, 100 - odds.rsi - odds.gpt);
    $('#outlook-odds-note').textContent = `AI already in the base rates: ${none}%. Austria not targeted: ${Math.max(0, 100 - odds.hybrid - odds.strikes)}%. The war is the default one: from 2030, four years, the US supporting, China neutral. These odds apply to this chapter only.`;

    // dot strip: every world, sized by its probability
    const host = $('#fig-outlook .fig-body');
    host.innerHTML = '';
    const W = host.clientWidth || 780, rowH = 46, m = { t: 26, r: 24, b: 10, l: 90 };
    const H = m.t + m.b + rowH * IDS.length;
    const root = C.svg('svg', { class: 'chart', viewBox: `0 0 ${W} ${H}` }, host);
    const lx = (v) => Math.log(v);
    const x = C.scale(lx(25), lx(450), m.l, W - m.r);
    [25, 50, 75, 100, 150, 200, 300, 400].forEach((t) => {
      C.svg('line', { style: C.look.grid, x1: x(lx(t)), x2: x(lx(t)), y1: m.t - 6, y2: H - m.b }, root);
      C.svg('text', { x: x(lx(t)), y: 12, 'text-anchor': 'middle' }, root).textContent = '$' + t + 'k';
    });
    IDS.forEach((id, i) => {
      const r = res[id], cy = m.t + rowH * i + rowH / 2;
      const lab = C.svg('text', { x: m.l - 12, y: cy + 5, 'text-anchor': 'end', class: 'label' }, root);
      lab.textContent = SHORT[id];
      lab.style.fill = C.ink(id);
      C.svg('line', { style: `stroke: ${C.ink(id)}; stroke-width: 6; opacity: 0.18; stroke-linecap: round`, x1: x(lx(r.lo)), x2: x(lx(r.hi)), y1: cy, y2: cy }, root);
      r.combos.forEach((c) => {
        const dot = C.svg('circle', { cx: x(lx(c.g)), cy: cy + (c.war ? 9 : 0), r: Math.max(1.5, Math.sqrt(c.p) * 13), style: `fill: ${C.ink(id)}`, opacity: 0.45 }, root);
        const desc = `${c.s} case · ${c.ai === 'none' ? 'AI in base rates' : c.ai === 'gpt' ? 'AI as normal tech' : 'RSI'} · ${c.war ? 'European war' : 'no war'}${id === 'at' && c.atk !== 'none' ? ' · ' + D.austria.modes[c.atk].label : ''}`;
        dot.addEventListener('mousemove', (ev) => C.tip(`<b>${SHORT[id]}</b> · $${c.g.toFixed(0)}k<br><span class="mono">${desc}<br>probability ${(100 * c.p).toFixed(1)}%</span>`, ev));
        dot.addEventListener('mouseleave', () => C.tip(null));
      });
      // today and the expected value
      C.svg('line', { x1: x(lx(D.gdpcap2026[id])), x2: x(lx(D.gdpcap2026[id])), y1: cy - 13, y2: cy + 13, style: 'stroke: var(--faded-color); stroke-width: 1.5; stroke-dasharray: 2 2' }, root);
      C.svg('line', { x1: x(lx(r.ev)), x2: x(lx(r.ev)), y1: cy - 14, y2: cy + 14, style: `stroke: ${C.ink(id)}; stroke-width: 2.5` }, root);
    });

    // what moves the outcome
    const pc = (v, c) => { if (v == null) return ''; const d = 100 * (v / c - 1); return (d >= 0 ? '+' : '−') + Math.abs(d).toFixed(0) + '%'; };
    let t = '<table class="data"><thead><tr><th>2050 GDP per head against the most probable setting</th><th class="cell-n">own scenario<br>bear / bull</th><th class="cell-n">AI<br>base rates / RSI</th><th class="cell-n">European<br>war</th><th class="cell-n">Austria<br>struck / spared</th></tr></thead><tbody>';
    IDS.forEach((id) => {
      const r = res[id], c = r.central.g, s = r.swings;
      const cell = (pair) => (pair ? `${pc(pair[0], c)}${pair[1] != null ? ' / ' + pc(pair[1], c) : ''}` : '—');
      const spans = { scenario: Math.abs(s.scenario[1] - s.scenario[0]), ai: Math.abs(s.ai[1] - s.ai[0]), war: Math.abs(c - s.war[0]), atk: s.atk ? Math.abs(s.atk[1] - s.atk[0]) : 0 };
      const biggest = Object.entries(spans).sort((a, b) => b[1] - a[1])[0][0];
      const td = (k, pair) => `<td class="cell-n"${k === biggest ? ' style="font-weight:700"' : ''}>${cell(pair)}</td>`;
      t += `<tr><td><span class="sw" ${ink(id)}></span>${NAME(id)} <span class="faded small">$${c.toFixed(0)}k</span></td>${td('scenario', s.scenario)}${td('ai', s.ai)}${td('war', s.war)}${td('atk', s.atk)}</tr>`;
    });
    t += '</tbody></table>';
    $('#outlook-swings').innerHTML = t;

    // each country in numbers
    let o = '<table class="data"><thead><tr><th>Weighted by the odds</th><th class="cell-n">GDP per head<br>2050</th><th class="cell-n">middle 80%</th><th class="cell-n">p50 family<br>left over</th><th class="cell-n">middle 80%</th></tr></thead><tbody>';
    IDS.forEach((id) => {
      const r = res[id];
      o += `<tr><td><span class="sw" ${ink(id)}></span>${NAME(id)} <span class="faded small">today $${D.gdpcap2026[id].toFixed(0)}k</span></td>` +
        `<td class="cell-n">$${r.ev.toFixed(0)}k</td><td class="cell-n faded">$${r.lo.toFixed(0)}–${r.hi.toFixed(0)}k</td>` +
        `<td class="cell-n">${money(r.evFree)}</td><td class="cell-n faded">${money(r.freeLo)}–${money(r.freeHi)}</td></tr>`;
    });
    $('#outlook-countries').innerHTML = o + '</tbody></table>';
  }

  // ---- wiring ------------------------------------------------------------------------------

  function renderAll() {
    renderMacro(); renderStats(); renderIndic();
    renderDeps(); renderAI(); renderWar(); renderAustria(); renderFamily(); renderKin(); renderRatio(); renderGap(); renderSlope(); renderScore(); renderAssumptions();
  }

  function init() {
    WhatIf.inks(D.colors);
    buildMenu();
    buildInline();
    buildMacroControls(); buildIndicControls(); buildPensionFacts(); buildDepControls();
    buildOutlookControls(); buildAIControls(); buildWarFamControls(); buildFamilyControls(); buildKinControls(); buildRatioControls(); buildGapControls(); buildSlopeControls(); buildWeights();
    renderSources();
    renderAll();
    renderOutlook();
    M.onChange(() => { refreshControls(); keepScroll(renderAll); });

    let t = null, lastW = window.innerWidth;
    window.addEventListener('resize', () => {
      // on the blog, the site may have swapped this page out (htmx)
      if (!document.getElementById('fig-macro')) return;
      if (window.innerWidth === lastW) return;
      lastW = window.innerWidth;
      clearTimeout(t);
      t = setTimeout(() => keepScroll(() => { renderAll(); renderOutlook(); }), 120);
    });

  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
