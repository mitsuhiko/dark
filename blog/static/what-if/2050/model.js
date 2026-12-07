// The projection model.  Small on purpose: every number on the page can be
// traced back to a line in data.js and a line here.
window.Model = (function () {
  const D = window.DATA;
  const IDS = D.ids;
  const YEARS = 24; // 2026 -> 2050

  // scenario per country; the page can set them independently
  const scenario = {};
  IDS.forEach((id) => (scenario[id] = 'base'));
  const listeners = [];
  function setScenario(id, sc) {
    if (id === '*') IDS.forEach((c) => (scenario[c] = sc));
    else scenario[id] = sc;
    listeners.forEach((fn) => fn());
  }
  function onChange(fn) { listeners.push(fn); }

  // ---- a European war --------------------------------------------------------

  const war = Object.assign({}, D.war.defaults);
  function setWar(patch) {
    Object.assign(war, patch);
    listeners.forEach((fn) => fn());
  }

  // effective war parameters for a country, given US role, China stance and
  // duration.  Things that accumulate (deaths, refugees, debt) scale with
  // years; lasting damage scales less than linearly.
  function warImpact(id) {
    const W = D.war;
    const p = Object.assign({}, W.countries[id]);
    const usR = W.us[war.us], cnR = W.china[war.china];
    const europe = id === 'at' || id === 'uk' || id === 'de';
    if (id === 'us') Object.assign(p, usR.us);
    if (id === 'cn') Object.assign(p, cnR.cn);
    if (europe) {
      ['gdpHit', 'scar', 'support'].forEach((k) => (p[k] *= usR.europe));
      p.defence = p.defence * (war.us === 'out' ? 1.2 : war.us === 'full' ? 0.9 : 1);
      p.scar += cnR.europeScar;
      p.inflation += cnR.europeInfl + (war.us === 'out' ? 2 : 0);
      p.wealthHit = p.wealthHit.map((w) => w * (war.us === 'out' ? 1.25 : 1) * (war.china === 'backs' ? 1.15 : 1));
      if (id === 'uk' || id === 'de') { p.deaths *= usR.ukDeaths; if (war.us === 'out') p.served += 10; }
    }
    if (id === 'us' && war.china === 'backs') p.scar += cnR.usScar;
    if (id === 'ru') {
      // for the aggressor the same switches work the other way round
      p.scar += usR.russia.scar + cnR.russiaScar;
      p.deaths *= usR.russia.deaths;
      if (war.china === 'backs') p.gdpHit -= 2;
    }

    const yrs = war.years;
    const dur = Math.pow(yrs / 4, 0.6);
    const sc = scenario[id];
    const pop = D.population[id].hist[3] * 1e6;
    const baseDef = D.defence[id].now;
    const scar = p.scar * dur;
    // deficit per war year, % of GDP; then debt added by the end of the war
    const deficit = (p.defence - baseDef) + p.support + 0.5 * Math.max(0, p.gdpHit);
    const added = deficit * yrs;
    const startDebt = D.debt[id].now;
    const erosion = startDebt * (1 - Math.pow(1 / (1 + Math.max(0, p.inflation - 2) / 100), yrs)) * 0.5;
    const debtAdded = Math.max(0, added - erosion);
    const deaths = (p.deaths / 1e5) * pop * yrs;
    const refugees = (p.refugees / 1e3) * pop * yrs;
    const birthsLost = (p.birthDrop / 100) * (D.war.birthRate[id] / 1e3) * pop * yrs * 0.6;
    const emigrants = ((p.emigration || 0) / 1e3) * pop * yrs;
    const popDelta = (-deaths + refugees * 0.6 - emigrants * 0.7 - birthsLost) / 1e6;
    // chance a man of the 2005-2015 cohort dies: 80% of military deaths fall on ~11.5% of the population
    const maleDeathProb = Math.min(0.5, ((p.deaths * 0.8) / 1e5) * yrs / 0.115);
    // a neutral conscript army serves anyway; belligerents mobilise more the longer it lasts
    const served = id === 'at' ? p.served : Math.min(90, p.served * Math.min(1.3, 0.6 + yrs / 6));
    const dragAdd = Math.max(0, p.postDefence - D.defence[id][sc]) + debtAdded * 0.02;
    return {
      role: p.role, gdpHit: p.gdpHit, scar, defence: p.defence, postDefence: p.postDefence, inflation: p.inflation,
      deficit, debtAdded, deaths, refugees, emigrants, birthsLost, popDelta, maleDeathProb, served, dragAdd,
      wealthHit: p.wealthHit.map((w) => Math.min(60, w * Math.pow(yrs / 4, 0.5))),
      repCut: p.repCut * Math.min(1.5, dur), retire: yrs >= 3 ? p.retire : 0,
      oldDeaths: p.oldDeaths * yrs / 100, birthDrop: p.birthDrop,
      housingMult: 1 + 1.5 * (refugees * 0.6) / pop,
      years: yrs, start: war.start, end: war.start + yrs,
    };
  }

  // GDP per head relative to the no-war path in year y
  function warFactor(id, y) {
    if (!war.on || y < war.start) return 1;
    const w = warImpact(id);
    const end = war.start + war.years;
    if (y < end) {
      const k = y - war.start;
      return 1 - (w.gdpHit * (k === 0 ? 1 : 0.85 + 0.03 * k)) / 100;
    }
    const hitEnd = w.gdpHit * (0.85 + 0.03 * war.years);
    const h = w.scar + (hitEnd - w.scar) * Math.pow(0.6, y - end + 1);
    return 1 - h / 100;
  }

  // extra debt, % of GDP, in year y
  function warDebt(id, y) {
    if (!war.on || y < war.start) return 0;
    const w = warImpact(id);
    const end = war.start + war.years;
    const t = Math.min(1, (y - war.start + 1) / war.years);
    const extra = w.debtAdded * t;
    // a lower GDP raises the ratio; post-war defence above plan is half debt-financed
    const post = y > end ? (Math.max(0, w.postDefence - D.defence[id].now) * (y - end)) * 0.3 : 0;
    return extra + post;
  }

  // ---- AI: the frontier, and how much of it each country gets ----------------

  const ai = Object.assign({}, D.ai.defaults);
  function setAI(patch) {
    Object.assign(ai, patch);
    listeners.forEach((fn) => fn());
  }

  // extra growth per head at the frontier, percentage points a year, in two
  // parts: the normal-technology part, which diffuses, and the self-improving
  // part, which compounds for whoever owns it
  function frontierParts(y) {
    if (ai.path === 'none' || y <= 2026) return { gpt: 0, rsi: 0 };
    const g = D.ai.gpt;
    const gpt = g.max * Math.min(1, (y - 2026) / (g.full - 2026));
    const rsi = ai.path === 'rsi' && y >= ai.rsiYear ? D.ai.rsi.max * (1 - Math.exp(-(y - ai.rsiYear + 1) / D.ai.rsi.tau)) : 0;
    return { gpt, rsi };
  }
  function frontier(y) {
    const f = frontierParts(y);
    return f.gpt + f.rsi;
  }

  function aiParams(id) {
    const A = D.ai, rsi = ai.path === 'rsi';
    const europe = A.europeIds.includes(id);
    let capture = A.capture[id] * (rsi ? A.rsiCapture[id] : 1);
    let lag = A.lag[id];
    let leak = europe ? 0 : A.leak[id][rsi ? 1 : 0];
    let cost = 0, lateBonus = 0;
    if (europe) {
      const st = A.strategies[ai.europe];
      capture += st.capture * (rsi ? A.rsiCapture[id] : 1);
      lag = Math.max(0.5, lag + st.lag);
      leak = st.leak[rsi ? 1 : 0];
      cost = st.cost;
      lateBonus = st.lateBonus;
      if (ai.access === 'tiered') {
        capture -= A.tiered[id] * (rsi ? 1.5 : 1);
        lag += A.tiered[id] * 5;
      }
    }
    let inflow = id === 'us' ? A.usRentInflow : 0;
    if (ai.access === 'commodity') {
      if (id === 'us') inflow = A.commodity.usInflow;
      else { capture += A.commodity.capture * (rsi ? A.rsiCapture[id] : 1); leak *= A.commodity.leakFactor; }
    }
    return { capture: Math.max(0.05, capture), lag, leak, cost, lateBonus, inflow };
  }

  // growth per head added in year y, counting only income that stays in the country
  function aiBoost(id, y) {
    if (ai.path === 'none') return 0;
    const p = aiParams(id);
    const cap = p.capture + (y >= 2032 ? p.lateBonus : 0);
    const f = frontierParts(y - p.lag);
    // the normal-technology part diffuses: followers converge over two decades
    const conv = D.ai.convergeTo[id];
    const capG = cap + Math.max(0, conv - cap) * Math.min(1, Math.max(0, y - 2026) / 22);
    let b = (f.gpt * capG + f.rsi * cap) * (1 - p.leak) + frontier(y) * p.inflow;
    if (y >= 2027 && y <= 2034) b -= p.cost;
    return b;
  }

  function aiFactor(id, y) {
    if (ai.path === 'none') return 1;
    let v = 1;
    for (let t = 2027; t <= y; t++) v *= 1 + aiBoost(id, t) / 100;
    return v;
  }

  // ---- Russia goes after Austria ---------------------------------------------

  const atk = Object.assign({}, D.austria.defaults);
  function setAtk(patch) {
    Object.assign(atk, patch);
    listeners.forEach((fn) => fn());
  }

  function atkImpact(mode, after) {
    mode = mode || atk.mode;
    after = after || atk.after;
    if (mode === 'none') return null;
    const p = D.austria.modes[mode], a = D.austria.after[after];
    const scar = p.scar + a.scar;
    const postDefence = a.postDefence[mode];
    const planned = D.defence.at[scenario.at];  // the base path already raises defence to this
    const debtAdded = p.deficit * p.years + Math.max(0, p.defence - planned) * p.years;
    const dragAdd = Math.max(0, postDefence - D.defence.at[scenario.at]) + debtAdded * 0.02;
    return {
      mode, after, label: p.label, afterLabel: a.label, years: p.years, start: atk.year, end: atk.year + p.years,
      gdpHit: p.gdpHit, scar, defence: p.defence, postDefence, debtAdded, dragAdd, inflation: p.inflation,
      deaths: p.deaths, emigrants: p.emigrants, wealthHit: p.wealthHit, repCut: p.repCut, served: p.served, security: p.security,
    };
  }

  // Austria's GDP per head against the untargeted path
  function atkFactor(id, y, mode, after) {
    if (id !== 'at') return 1;
    const w = atkImpact(mode, after);
    if (!w || y < w.start) return 1;
    if (y < w.end) {
      // strikes hit at once; a hybrid campaign builds up
      const k = y - w.start;
      const hit = w.mode === 'strikes' ? (k === 0 ? w.gdpHit : w.gdpHit * 0.5) : w.gdpHit * Math.min(1, (k + 1) / 3);
      return 1 - hit / 100;
    }
    const last = w.mode === 'strikes' ? w.gdpHit * 0.5 : w.gdpHit;
    const h = w.scar + (last - w.scar) * Math.pow(0.6, y - w.end + 1);
    return 1 - h / 100;
  }

  function atkDebt(id, y) {
    if (id !== 'at') return 0;
    const w = atkImpact();
    if (!w || y < w.start) return 0;
    const t = Math.min(1, (y - w.start + 1) / w.years);
    const post = y > w.end ? Math.max(0, w.postDefence - D.defence.at[scenario.at]) * (y - w.end) * 0.3 : 0;
    return w.debtAdded * t + post;
  }

  // ---- macro series ---------------------------------------------------------

  function series(key, id, sc) {
    const s = D[key][id];
    const pts = D.histYears.map((y, i) => [y, s.hist[i]]);
    let proj = D.projYears.map((y, i) => [y, s[sc][i]]);
    if (war.on && key === 'population') {
      const w = warImpact(id);
      proj = proj.map(([y, v]) => [y, v + (y >= w.end ? w.popDelta : y > war.start ? (w.popDelta * (y - war.start)) / war.years : 0)]);
    }
    if (id === 'at' && atk.mode !== 'none' && key === 'pensionSpend') {
      proj = proj.map(([y, v]) => [y, v / atkFactor(id, y)]);
    }
    if (id === 'at' && atk.mode !== 'none' && key === 'population') {
      const w = atkImpact();
      proj = proj.map(([y, v]) => [y, v - (y >= w.end ? w.emigrants / 1e6 : 0)]);
    }
    if (ai.path !== 'none' && (key === 'pensionSpend')) {
      proj = proj.map(([y, v]) => [y, v / Math.pow(aiFactor(id, y), 0.6)]);
    }
    if (war.on && key === 'pensionSpend') {
      // the same pensions over a smaller economy, minus the cuts
      proj = proj.map(([y, v]) => [y, (v / warFactor(id, y)) * (y >= war.start ? 1 - warImpact(id).repCut / 100 : 1)]);
    }
    return { hist: pts, proj: [pts[pts.length - 1]].concat(proj) };
  }

  function popIndex(id, sc) {
    const s = series('population', id, sc);
    const base = D.population[id].hist[3];
    const f = (p) => [p[0], (p[1] / base) * 100];
    return { hist: s.hist.map(f), proj: s.proj.map(f) };
  }

  function gdpPath(id, sc) {
    const [g0, g1] = D.gdpGrowth[id][sc];
    let v = D.gdpcap2026[id];
    const out = [[2026, v]];
    for (let y = 2027; y <= 2050; y++) {
      const g = g0 + ((g1 - g0) * (y - 2027)) / (2050 - 2027);
      v *= 1 + g / 100;
      out.push([y, v]);
    }
    return out.map(([y, x]) => [y, x * warFactor(id, y) * aiFactor(id, y) * atkFactor(id, y)]);
  }

  function debtPath(id, sc) {
    const d = D.debt[id];
    const pts = [[2026, d.now], [2030, d[sc][0]], [2040, d[sc][1]], [2050, d[sc][2]]];
    if (!war.on && ai.path === 'none' && (id !== 'at' || atk.mode === 'none')) return pts;
    const out = [];
    for (let y = 2026; y <= 2050; y++) {
      let i = 1;
      while (pts[i][0] < y) i++;
      const [xa, ya] = pts[i - 1], [xb, yb] = pts[i];
      const base = ya + ((yb - ya) * (y - xa)) / (xb - xa);
      const w = war.on ? base / warFactor(id, y) + warDebt(id, y) : base;
      const a = id === 'at' && atk.mode !== 'none' ? w / atkFactor(id, y) + atkDebt(id, y) : w;
      out.push([y, a / Math.pow(aiFactor(id, y), 0.8)]);
    }
    return out;
  }

  // ---- survival: a Gompertz law fitted to period life expectancy ------------

  const B = 0.1;
  function gompS(x, a) { return Math.exp((-a / B) * (Math.exp(B * x) - 1)); }
  const aCache = new Map();
  function gompA(le) {
    const k = le.toFixed(2);
    if (aCache.has(k)) return aCache.get(k);
    let lo = 1e-7, hi = 1e-2;
    for (let i = 0; i < 60; i++) {
      const mid = Math.sqrt(lo * hi);
      let e = 0;
      for (let x = 0; x < 120; x += 0.5) e += 0.5 * gompS(x + 0.25, mid);
      if (e > le) lo = mid; else hi = mid;
    }
    const a = Math.sqrt(lo * hi);
    aCache.set(k, a);
    return a;
  }
  // probability that someone alive at 20 is alive at x
  function alive(x, le) {
    const a = gompA(le);
    return gompS(x, a) / gompS(20, a);
  }

  // ---- kinship --------------------------------------------------------------

  function kidsFor(id, tier, year) {
    const f = D.families[id][tier];
    if (year === 2026) return f.kids;
    const sc = scenario[id];
    return f.kids * Math.pow(D.tfr[id][sc] / D.tfr[id].now, 0.7);
  }

  function kin(id, tier, year) {
    const sc = scenario[id];
    const fam = D.families[id][tier];
    const k = year === 2026 ? D.kin[id].y2026 : D.kin[id].y2050;
    const pc = year === 2026 ? k.pc : D.tfr[id][sc] * 1.02;
    const lePeriod = year === 2026 ? D.lifeExp[id].now : D.lifeExp[id][sc];
    // grandparents of a top-5% family are on average better off too
    const le = lePeriod + (tier === 'top5' ? D.familyPaths[id].lifePrem[1] / 2 : 0);

    const sibsOfParent = Math.max(0, k.gp - 1 + k.v);
    const auntsUncles = 2 * sibsOfParent;
    const cousins = auntsUncles * pc;
    const kids = kidsFor(id, tier, year);
    const siblings = Math.max(0, kids - 1);
    const need = (age) => (age >= 85 ? 1 : age >= 75 ? 0.5 : age >= 65 ? 0.15 : 0);
    const gpAge = fam.parents + k.gap1;
    const ggpAge = gpAge + k.gap0;
    // half the ancestors are men: a few years older, a few years less to live
    // and older cohorts lived harder lives than today's period table says
    const both = (age, l) => 0.5 * alive(age, l + 2.4) + 0.5 * alive(age + 3, l - 2.4);
    const grandparents = 4 * both(gpAge, le - 1);
    const greatGrandparents = 8 * both(ggpAge, le - 3);
    let au = auntsUncles, co = cousins, ggp = greatGrandparents;
    if (war.on && year === 2050) {
      const w = warImpact(id);
      // half the aunts and uncles are men of the fighting cohort; births lost
      // in the war years are only partly made up; the very old die in cold winters
      au = auntsUncles * (1 - w.maleDeathProb * 0.5);
      co = cousins * (1 - w.maleDeathProb * 0.5) * (1 - 0.25 * (w.birthDrop / 100) * Math.min(w.years, 10) / 10);
      ggp = greatGrandparents * (1 - w.oldDeaths);
    }
    return finishKin({ kids, siblings, auntsUncles: au, cousins: co, grandparents, greatGrandparents: ggp, gpAge, ggpAge, need });
  }

  function finishKin(k) {
    const { kids, siblings, auntsUncles, cousins, grandparents, greatGrandparents, gpAge, ggpAge, need } = k;
    const total = 2 + siblings + grandparents + greatGrandparents + auntsUncles + cousins;
    const careLoad = (grandparents * need(gpAge) + greatGrandparents * need(ggpAge)) / (2 + auntsUncles);
    const eldersPerAdult = (grandparents + greatGrandparents) / (2 + auntsUncles);
    return {
      kids, siblings, auntsUncles, cousins, grandparents, greatGrandparents,
      gpAge, ggpAge, total, careLoad, eldersPerAdult,
    };
  }

  // ---- families -------------------------------------------------------------

  const BUDGET_KEYS = ['housing', 'kids', 'food', 'transport', 'health', 'other', 'elder'];

  function family(id, tier, year) {
    const f = D.families[id][tier];
    const ppp = D.meta[id].ppp;
    const sc = scenario[id];
    const path = D.familyPaths[id];
    const ti = tier === 'p50' ? 0 : 1;
    const kinInfo = kin(id, tier, year);
    const kids = kinInfo.kids;

    let r;
    if (year === 2026) {
      r = {
        gross: f.gross, net: f.net, drag: 0,
        housing: f.housing,
        kids: f.perKid * kids,
        food: f.foodAdults + f.foodPerKid * kids,
        transport: f.transport, health: f.health, other: f.other, elder: f.elder,
        wealth: f.wealth, sqm: f.sqm, hours: f.hours, leave: f.leave,
        replacement: f.replacement, retireAge: f.retireAge,
        lifeExp: D.lifeExp[id].now + path.lifePrem[ti],
      };
    } else {
      const p = path[sc];
      const g = p.g[ti];
      const grow = (rate) => Math.pow(1 + rate / 100, YEARS);
      const inc = grow(g);
      const gross = f.gross * inc;
      const drag = (p.drag / 100) * gross;
      const k26 = kin(id, tier, 2026);
      const elderScale = k26.careLoad > 0 ? kinInfo.careLoad / k26.careLoad : 1;
      const sqmGrowth = 1 + 0.15 * ((g * YEARS) / 100) + (id === 'cn' ? 0.15 : 0);
      r = {
        gross, drag,
        net: f.net * inc - drag,
        housing: f.housing * grow(g + path.housingPrem),
        kids: f.perKid * kids * grow(g + path.kidPrem),
        food: (f.foodAdults + f.foodPerKid * kids) * grow(g * 0.5),
        transport: f.transport * grow(g * 0.5),
        health: f.health * grow(g + path.healthPrem),
        other: f.other * grow(g * 0.6),
        elder: f.elder * inc * elderScale,
        wealth: f.wealth * grow(p.wealthG[ti]),
        sqm: f.sqm * sqmGrowth,
        hours: f.hours * (1 + p.hours / 100),
        leave: f.leave + (sc === 'bull' ? 4 : sc === 'base' ? 2 : 0) + (id === 'cn' ? 2 : 0),
        replacement: p.rep[ti],
        retireAge: p.retire - (tier === 'top5' ? 2 : 0),
        lifeExp: D.lifeExp[id][sc] + path.lifePrem[ti],
      };
    }
    if (year === 2050 && war.on) {
      const w = warImpact(id);
      const lvl = 1 - w.scar / 100;
      const scale = ['gross', 'net', 'drag', 'housing', 'kids', 'food', 'transport', 'health', 'other', 'elder'];
      scale.forEach((k) => (r[k] *= lvl));
      const warDrag = (w.dragAdd / 100) * r.gross;
      r.drag += warDrag;
      r.net -= warDrag;
      r.warDrag = warDrag;
      r.housing *= w.housingMult;
      r.wealth *= 1 - w.wealthHit[ti] / 100;
      r.replacement = Math.max(10, r.replacement - w.repCut);
      r.retireAge += w.retire;
      r.served = w.served;
    }
    if (year === 2050 && id === 'at' && atk.mode !== 'none') {
      const w = atkImpact();
      const lvl = 1 - w.scar / 100;
      ['gross', 'net', 'drag', 'housing', 'kids', 'food', 'transport', 'health', 'other', 'elder'].forEach((k) => (r[k] *= lvl));
      if (r.warDrag) r.warDrag *= lvl;
      const extra = (w.dragAdd / 100) * r.gross;
      r.drag += extra;
      r.net -= extra;
      r.atkDrag = extra;
      r.other += w.security;
      r.wealth *= 1 - w.wealthHit[ti] / 100;
      r.replacement = Math.max(10, r.replacement - w.repCut);
      if (w.served) r.servedAtk = w.served;
    }
    if (year === 2050 && ai.path !== 'none') {
      const A = D.ai, rsi = ai.path === 'rsi';
      const G = aiFactor(id, 2050);
      let share = A.share[ai.path][ti];
      if (ti === 0) share = Math.min(1, share + A.redistribution[id]);
      const inc = Math.pow(G, share);
      ['gross', 'net', 'drag'].forEach((k) => (r[k] *= inc));
      if (r.warDrag) r.warDrag *= inc;
      r.housing *= Math.pow(G, 0.5 * share);
      r.health *= Math.pow(G, 0.3 * share);
      r.wealth *= Math.pow(G, ti === 0 ? 0.5 : 1.2);
      r.hours *= 1 + A.hours[ai.path];
      const cap = aiParams(id).capture;
      r.lifeExp += rsi ? 3 * Math.min(1, cap / 0.8) + (ti === 1 ? 1 : 0) : 0.5;
      r.aiFactor = G;
    }
    r.essentials = BUDGET_KEYS.reduce((s, k) => s + r[k], 0);
    r.free = r.net - r.essentials;
    r.people = 2 + kids;
    r.sqmPerPerson = r.sqm / r.people;
    r.kin = kinInfo;
    r.kidsCount = kids;
    r.id = id; r.tier = tier; r.year = year; r.scenario = year === 2026 ? 'now' : sc;
    // PPP versions (2026 international dollars)
    r.ppp = {};
    ['gross', 'net', 'drag', 'essentials', 'free', 'wealth'].concat(BUDGET_KEYS)
      .forEach((k) => (r.ppp[k] = r[k] / ppp));
    r.freePerHour = r.ppp.free / r.hours;
    return r;
  }

  // ---- composite well-being -------------------------------------------------

  const clamp = (x) => Math.max(0, Math.min(1, x));
  const DIMENSIONS = [
    ['money', 'Money left over', 30],
    ['security', 'Old-age security', 20],
    ['time', 'Time', 15],
    ['health', 'Health & lifespan', 15],
    ['family', 'Family network', 10],
    ['space', 'Space', 5],
    ['resilience', 'Country resilience', 5],
  ];

  function avgDep(id, year) {
    const d = year === 2026 ? D.deps[id].now : D.deps[id].y2050;
    const vals = Object.values(d);
    return vals.reduce((a, b) => a + b, 0) / vals.length;
  }

  function dimensions(fam) {
    const id = fam.id;
    const stress = fam.year === 2026 ? D.pensionStress[id].now : D.pensionStress[id][scenario[id]];
    const debt = fam.year === 2026 ? D.debt[id].now : debtPath(id, scenario[id]).slice(-1)[0][1];
    const perAdult = fam.hours / 2;
    return {
      money: clamp((Math.log(Math.max(fam.ppp.free, 0) + 4000) - Math.log(4000)) / (Math.log(250000) - Math.log(4000))),
      security: clamp(
        (0.55 * clamp((fam.replacement - 15) / 65) + 0.45 * clamp((Math.log10(Math.max(fam.ppp.wealth, 1e4)) - 4) / 3))
        * (1 - stress / 25)),
      time: clamp(0.7 * clamp((2500 - perAdult) / 1200) + 0.3 * clamp(fam.leave / 40)),
      health: clamp((fam.lifeExp - 75) / 18),
      family: clamp(0.6 * clamp((fam.kin.total - 4) / 18) + 0.4 * clamp(1 - fam.kin.careLoad / 1.2)),
      space: clamp((Math.log(fam.sqmPerPerson) - Math.log(15)) / (Math.log(90) - Math.log(15))),
      resilience: clamp((1 - avgDep(id, fam.year) / 10) * 0.75 + 0.25 * clamp((220 - debt) / 160)),
    };
  }

  function composite(fam, weights) {
    const d = dimensions(fam);
    let s = 0, w = 0;
    DIMENSIONS.forEach(([k]) => { s += d[k] * weights[k]; w += weights[k]; });
    return w ? (100 * s) / w : 0;
  }

  return {
    scenario, setScenario, onChange, series, popIndex, gdpPath, debtPath,
    kin, family, dimensions, composite, DIMENSIONS, BUDGET_KEYS, avgDep, alive,
    war, setWar, warImpact, warFactor, warDebt,
    ai, setAI, frontier, aiParams, aiBoost, aiFactor,
    atk, setAtk, atkImpact, atkFactor, atkDebt,
  };
})();
