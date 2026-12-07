// The model behind /what-if/europe-at-war/.  Small on purpose: it turns the
// inputs in data.js into one series per actor and measure for 2026-2050,
// once with the war and once without, and every number on the page is read
// from those.  The war curves are the ones of /what-if/2050/, spread out
// year by year and extended to trade, people, dependencies and AI.  After
// the armistice three overlays can follow: a second war, a thaw in Russia,
// and a Chinese blockade of Taiwan (the last in both worlds).
window.Model = (function () {
  const D = window.DATA;
  const IDS = D.ids;
  const Y0 = 2026, Y1 = 2050;
  const YEARS = [];
  for (let y = Y0; y <= Y1; y++) YEARS.push(y);
  const S = D.war.start, L = D.war.years, E = S + L;   // war in 2030-2033, armistice in 2034
  const SH = D.shape;

  // ---- the switches ----------------------------------------------------------

  const defaults = { us: 'partial', china: 'neutral', at: 'spared', atAfter: 'neutral',
    peace: 'cold', taiwan: 'calm',
    ai: D.ai.defaults.path, rsiYear: D.ai.defaults.rsiYear, europe: D.ai.defaults.europe };
  const settings = Object.assign({}, defaults);
  const listeners = [];
  let cache = new Map();
  function set(patch) {
    Object.assign(settings, patch);
    listeners.forEach((fn) => fn());
  }
  function onChange(fn) { listeners.push(fn); }

  // ---- helpers ---------------------------------------------------------------

  // value of keyframes {year: value} in year y, linear in between
  function key(k, y) {
    const ks = Object.keys(k).map(Number).sort((a, b) => a - b);
    if (y <= ks[0]) return k[ks[0]];
    for (let i = 1; i < ks.length; i++) {
      if (y <= ks[i]) { const a = ks[i - 1], b = ks[i]; return k[a] + ((k[b] - k[a]) * (y - a)) / (b - a); }
    }
    return k[ks[ks.length - 1]];
  }
  const keys = (years, vals) => Object.fromEntries(years.map((y, i) => [y, vals[i]]));
  const isEurope = (a) => D.europe.includes(a);
  const pre = (y) => SH.pre[y] || 0;
  const inWar = (y) => y >= S && y < E;
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

  // ---- the war, per actor, under the switches -------------------------------------

  function params(a, s) {
    s = s || settings;
    const p = JSON.parse(JSON.stringify(D.params[a]));
    const us = D.us[s.us], cn = D.china[s.china];
    if (isEurope(a)) {
      ['gdpHit', 'scar', 'support'].forEach((k) => (p[k] *= us.europe));
      p.defence *= us.defence;
      if (a !== 'at') p.deaths *= us.deaths;        // a neutral does not fight
      p.inflation += us.inflation || 0;
      if (s.us === 'out') {
        if (a !== 'at') p.served += us.served;
        p.arms = p.arms.map((v) => v + (us.arms[a] || 0));
        p.exp = p.exp.map((v) => v * 1.1);
      }
      if (s.china === 'backs') {
        p.scar += cn.europeScar;
        p.inflation += cn.europeInfl;
        p.exp = p.exp.map((v, i) => v + cn.exp[i]);
        p.imp = p.imp.map((v, i) => v + cn.imp[i]);
      }
    }
    if (a === 'us') {
      Object.assign(p, JSON.parse(JSON.stringify(us.self)));
      if (s.china === 'backs') p.scar += cn.us.scar;
    }
    if (a === 'cn' && s.china === 'backs') Object.assign(p, JSON.parse(JSON.stringify(cn.self)));
    if (a === 'ru') {
      // the same switches, the other way round
      p.scar += us.ru.scar;
      p.deaths *= us.ru.deaths;
      if (s.china === 'backs') {
        p.scar += cn.ru.scar;
        p.gdpHit += cn.ru.gdpHit;
        p.exp = p.exp.map((v, i) => v + cn.ru.exp[i]);
        p.imp = p.imp.map((v, i) => v + cn.ru.imp[i]);
      }
    }
    if (a === 'at') {
      const after = D.austria.after[s.atAfter];
      p.post = after.post;
      p.armsPost = after.armsPost;
    }
    // things that accumulate over the war
    const pop = D.base.pop[a][2026] * 1e6;
    p.deathsTotal = (p.deaths / 1e5) * pop * L;
    p.maleDeathProb = Math.min(0.5, ((p.deaths * 0.8) / 1e5) * L / 0.115);
    p.served = a === 'at' ? p.served : Math.min(90, p.served * Math.min(1.3, 0.6 + L / 6));
    return p;
  }

  // GDP per head below the no-war path in year y, % (positive is a loss)
  function warLoss(p, y) {
    if (y <= Y0) return 0;
    if (y < S) return p.preHit * pre(y);
    if (y < E) return p.gdpHit * SH.gdp[y - S];
    const hitEnd = p.gdpHit * SH.gdp[L - 1];
    return p.scar + (hitEnd - p.scar) * Math.pow(0.6, y - E + 1);
  }
  // the same shape for exports and imports
  function tradeLoss(hit, scar, preHit, y) {
    if (y <= Y0) return 0;
    if (y < S) return preHit * pre(y);
    if (y < E) return hit * SH.gdp[y - S];
    const end = hit * SH.gdp[L - 1];
    return scar + (end - scar) * Math.pow(0.6, y - E + 1);
  }
  // Russia strikes Austria: the extra loss, and Austria's choice afterwards
  function austriaLoss(s, y) {
    const A = D.austria, after = A.after[s.atAfter];
    if (s.at !== 'struck') {
      // without strikes, joining NATO lowers the risk premium a little from 2035
      return s.atAfter === 'nato' && y >= after.year ? -0.5 * Math.min(1, (y - after.year + 1) / 3) : 0;
    }
    const st = A.struck, y0 = A.year, end = y0 + st.years;
    if (y < y0) return 0;
    const scar = st.scar + after.scar;
    if (y < end) return y === y0 ? st.gdpHit : st.gdpHit * 0.5;
    const last = st.gdpHit * 0.5;
    return scar + (last - scar) * Math.pow(0.6, y - end + 1);
  }

  // ---- after the armistice ---------------------------------------------------------

  const P2 = D.peace.second, TH = D.peace.thaw, TW = D.taiwan.blockade;
  const ramp = (y, from, years) => Math.min(1, Math.max(0, (y - from) / years));
  // a second war in 2041: output lost in year y, %
  function secondLoss(a, s, y) {
    if (s.peace !== 'second' || y < 2040) return 0;
    const h = P2.hit[a] * (isEurope(a) ? D.us[s.us].europe : 1);
    if (P2.shape[y] != null) return h * P2.shape[y];
    const last = h * P2.shape[2042], scar = P2.scar[a] * (isEurope(a) ? D.us[s.us].europe : 1);
    return scar + (last - scar) * Math.pow(0.6, y - 2042);
  }
  // in 2041 and the year after: how hard the second war is
  const secondK = (s, y) => (s.peace === 'second' ? (y === P2.year ? 1 : y === P2.year + 1 ? 0.45 : 0) : 0);
  // a thaw: output regained in year y, %
  function thawGain(a, s, y) {
    if (s.peace !== 'thaw') return 0;
    if (a === 'ru') return -TH.ruScar * ramp(y, TH.from, 10);
    if (isEurope(a)) return -TH.europeScar * ramp(y, TH.from + 2, 8);
    return 0;
  }
  // a blockade of Taiwan in 2037: output lost in year y, %
  function taiwanLoss(a, s, y) {
    if (s.taiwan !== 'blockade' || y < TW.year) return 0;
    const h = TW.hit[a];
    if (y === TW.year) return h;
    const last = h * TW.after;
    if (y === TW.year + 1) return last;
    return TW.scar[a] + (last - TW.scar[a]) * Math.pow(0.6, y - TW.year - 1);
  }
  const twK = (s, y) => (s.taiwan === 'blockade' ? (y === TW.year ? 1 : y === TW.year + 1 ? TW.after : 0) : 0);

  // ---- AI ---------------------------------------------------------------------------

  function frontierParts(y, s) {
    if (s.ai === 'none' || y <= Y0) return { gpt: 0, rsi: 0 };
    const g = D.ai.gpt;
    const gpt = g.max * Math.min(1, (y - Y0) / (g.full - Y0));
    const rsi = s.ai === 'rsi' && y >= s.rsiYear ? D.ai.rsi.max * (1 - Math.exp(-(y - s.rsiYear + 1) / D.ai.rsi.tau)) : 0;
    return { gpt, rsi };
  }

  function aiParams(a, s, war) {
    const A = D.ai, rsi = s.ai === 'rsi';
    let capture = A.capture[a] * (rsi ? A.rsiCapture[a] : 1);
    let lag = A.lag[a], leak = A.leak[a] ? A.leak[a][rsi ? 1 : 0] : 0, cost = 0, lateBonus = 0;
    if (isEurope(a)) {
      const st = A.strategies[s.europe];
      capture += st.capture * (rsi ? A.rsiCapture[a] : 1);
      lag = Math.max(0.5, lag + st.lag);
      leak = st.leak[rsi ? 1 : 0];
      cost = st.cost;
      lateBonus = st.lateBonus;
    }
    if (a === 'ru' && war && s.china === 'backs') capture += 0.1;
    if (a === 'cn' && war && s.china === 'backs') capture -= 0.1;
    return { capture, lag, leak, cost, lateBonus };
  }

  // growth per head that AI adds in year y, points, net of rents paid abroad
  function aiBoost(a, s, war, y) {
    if (s.ai === 'none') return 0;
    const A = D.ai, q = aiParams(a, s, war), rsi = s.ai === 'rsi';
    let cap = q.capture + (y >= 2032 ? q.lateBonus : 0);
    let lag = q.lag;
    if (war && isEurope(a) && s.us === 'out' && y >= S) {
      cap -= A.tiered[a] * (rsi ? 1.5 : 1);
      lag += A.tiered[a] * 5;
    }
    if (war && isEurope(a) && y >= E && y < E + 4) cap += A.afterBonus;
    cap = Math.max(0.05, cap);
    const f = frontierParts(y - lag, s);
    const conv = A.convergeTo[a];
    const capG = cap + Math.max(0, conv - cap) * Math.min(1, Math.max(0, y - Y0) / 22);
    let b = (f.gpt * capG + f.rsi * cap) * (1 - q.leak);
    if (war && inWar(y)) {
      const wc = A.warCapture;
      b *= isEurope(a) ? wc.europe : a === 'cn' ? (s.china === 'backs' ? wc.cnBacks : wc.cn) : wc[a];
    }
    // the second war takes some of it away again, and a blockade of Taiwan
    // cuts everyone off from most of the leading-edge chips for a year
    if (war && isEurope(a)) b *= 1 - 0.15 * secondK(s, y);
    if (s.taiwan === 'blockade' && y >= TW.year && y <= TW.year + 1) b *= TW.ai[y - TW.year];
    if (y >= 2027 && y <= 2034) b -= q.cost;
    return b;
  }

  function computeShare(a, s, war, y) {
    const C = D.ai.compute, build = s.europe === 'build' || s.europe === 'both';
    const yrs = [2026, 2030, 2035, 2050];
    let v;
    if (a === 'ru') {
      v = key(keys(yrs, C.ru), y);
      if (war && s.china === 'backs' && y >= S) v *= 1.8;
      if (war && inWar(y)) v *= 0.8;
      return v;
    }
    if (a === 'cn') {
      v = key(keys(yrs, C.cn), y);
      // backing Russia brings tighter controls on chips and tools
      if (war && s.china === 'backs' && y >= S) v *= 1 - 0.15 * Math.min(1, (y - S + 1) / 3);
      if (s.ai === 'rsi' && y > s.rsiYear) v *= 1 - 0.15 * Math.min(1, (y - s.rsiYear) / 8);
      if (s.taiwan === 'blockade' && y >= TW.year) v *= 0.9;
      return v;
    }
    if (a === 'us') {
      // what the others do not have; Europe building its own comes out of it
      v = key(keys(yrs, C.us), y);
      const others = ['eu', 'uk', 'cn', 'ru'].reduce((t, b) => t + computeShare(b, s, war, y), 0);
      const base = ['eu', 'uk', 'cn', 'ru'].reduce((t, b) => t + computeShare(b, defaults, false, y), 0);
      return Math.max(30, v - (others - base));
    }
    const tab = build ? C.build : C.rent;
    v = a === 'uk' ? key(keys(yrs, tab.uk), y) : key(keys(yrs, tab.eu), y) * (C.share[a] || 1);
    // under self-improvement compute concentrates where the frontier is
    if (s.ai === 'rsi' && !build && y > s.rsiYear) v *= 1 - 0.25 * Math.min(1, (y - s.rsiYear) / 8);
    if (war && inWar(y)) v *= y === S ? 0.9 : 0.8;
    if (war && s.us === 'out' && y >= S && !build) v *= 0.9;
    return v;
  }

  // ---- dependencies ------------------------------------------------------------------

  const fade = (y) => (y >= E ? Math.max(0.5, 1 - (y - E) / 16) : 1);
  function dep(a, cat, s, war, y) {
    const yrs = D.depYears, vals = D.deps[a][cat];
    // without the war the spikes of 2031 and 2034 are not there
    let v = war ? key(keys(yrs, vals), y)
      : key({ 2026: vals[0], 2029: vals[1], 2040: vals[4], 2050: vals[5] }, y);
    // without the war Europe moves off imported fuel and foreign weapons more slowly
    if (!war && isEurope(a) && (cat === 'energy' || cat === 'arms') && y > E) v += Math.min(1, (y - E) / 6);
    // a blockade of Taiwan: chips run out for everyone, in both worlds
    if (s.taiwan === 'blockade' && y >= TW.year && cat === 'chips') {
      const peak = a === 'cn' ? 8 : a === 'us' ? 9 : 10;
      const k = y === TW.year ? 1 : y === TW.year + 1 ? 0.6 : Math.max(0, 0.3 - (y - TW.year - 2) * 0.05);
      v = v + (peak - v) * k;
    }
    if (!war || y < S) return clamp(Math.round(v * 10) / 10, 0, 10);
    const after = y >= E;
    if (isEurope(a) && secondK(s, y) > 0) {
      const k = secondK(s, y);
      if (cat === 'energy' || cat === 'arms' || cat === 'markets') v += 1.5 * k;
      if (cat === 'shield') v += 1 * k;
    }
    if (a === 'ru' && s.peace === 'thaw' && y >= TH.from && (cat === 'chips' || cat === 'markets')) v -= 1.5 * ramp(y, TH.from, 8);
    if (a === 'us' && s.china === 'backs' && cat === 'minerals') v += 1 * fade(y);
    if (a === 'cn' && s.china === 'backs') {
      if (cat === 'markets') v += 3 * fade(y);
      if (cat === 'chips') v += 1 * fade(y);
      if (cat === 'energy') v -= 1;
    }
    if (isEurope(a)) {
      if (s.china === 'backs') {
        if (cat === 'minerals') v += 1 * fade(y);
        if (cat === 'chips' || cat === 'markets') v += 1 * fade(y);
      }
      if (s.us === 'out') {
        if (cat === 'shield') v = after ? Math.max(v, 9 - 2 * Math.min(1, (y - E) / 16)) : 10;
        if (cat === 'arms') v += after ? (y < 2040 ? 1 : 0) : 2;
      }
      if (s.us === 'full' && cat === 'shield' && !after) v += 1;
      if (cat === 'cloud' && (s.europe === 'build' || s.europe === 'both') && y >= E) {
        v -= (a === 'uk' ? 3 : 2.5) * Math.min(1, (y - E) / 16);
      }
      if (a === 'at' && s.at === 'struck' && y >= 2031 && y <= 2032) {
        if (cat === 'energy') v = 10;
        if (cat === 'shield') v = Math.max(v, 9);
      }
      if (a === 'at' && s.atAfter === 'nato' && cat === 'shield' && y >= 2035) v -= 2 * Math.min(1, (y - 2034) / 2);
    }
    if (a === 'ru' && s.china === 'backs') {
      if (cat === 'chips') v -= 2;
      if (cat === 'cloud') v -= 1;
      if (cat === 'markets') v += 1;
    }
    return clamp(Math.round(v * 10) / 10, 0, 10);
  }

  // ---- one actor, every year ----------------------------------------------------------

  function actor(a, s, war) {
    const B = D.base, p = params(a, s), A = D.austria;
    const out = {};
    const metrics = ['gap', 'gdp', 'gdpcap', 'infl', 'def', 'debt', 'arms', 'dead', 'moved', 'births', 'pop',
      'exp', 'imp', 'energy', 'china', 'ai', 'rents', 'compute', 'drones'];
    metrics.forEach((m) => (out[m] = []));
    out.dep = {};
    D.depCategories.forEach(([c]) => (out.dep[c] = []));

    const [g0, g1] = B.growth[a];
    const eu = isEurope(a);
    const second = war && s.peace === 'second', thaw = war && s.peace === 'thaw';
    const tw = s.taiwan === 'blockade';
    let plain = 100, aiF = 1, extra = 0, dead = 0, moved = 0, births = 0, popAdj = 0, lostBirths = 0, emigrated = 0;
    for (const y of YEARS) {
      if (y > Y0) plain *= 1 + (g0 + ((g1 - g0) * (y - 2027)) / (2050 - 2027)) / 100;
      if (y > Y0) aiF *= 1 + aiBoost(a, s, war, y) / 100;
      const k = y - S;
      const popBase = key(B.pop[a], y) * 1e6;
      const k2 = second ? secondK(s, y) : 0, kt = twK(s, y);

      // output: the war and what follows it against the world without the
      // war (the gap); a blockade of Taiwan hits both worlds
      let loss = war ? warLoss(p, y) : 0;
      if (war && a === 'at') loss = 100 - (100 - loss) * (1 - austriaLoss(s, y) / 100);
      if (war) loss += secondLoss(a, s, y) - thawGain(a, s, y);
      const lvl = (1 - loss / 100) * (1 - taiwanLoss(a, s, y) / 100);
      out.gap.push(-loss);
      out.gdp.push(plain * lvl * aiF);
      out.gdpcap.push((D.base.gdpcap[a] * plain * lvl * aiF) / 100);

      // prices
      const bi = key(B.infl[a], y);
      let infl = bi;
      if (war) {
        if (y < S) infl += p.preInfl * pre(y);
        else if (y < E) infl = bi + (p.inflation - bi) * SH.infl[k];
        else {
          const tail = a === 'ru' ? SH.inflAfterRu : SH.inflAfter;
          if (y - E < tail.length) infl = bi + (p.inflation - bi) * tail[y - E];
        }
        if (a === 'at' && s.at === 'struck') infl += y === A.year ? 3 : y === A.year + 1 ? 1.5 : 0;
        if (k2) infl += (eu ? P2.inflation.europe : P2.inflation[a]) * k2;
      }
      if (kt) infl += (eu ? TW.inflation.europe : TW.inflation[a]) * kt;
      out.infl.push(infl);

      // defence
      const bd = key(B.def[a], y);
      let def = bd;
      if (war) {
        if (y < S) def = bd + p.preDef * pre(y);
        else if (y < E) {
          const full = Math.max(bd, p.defence);
          const before = key(B.def[a], S - 1) + p.preDef * pre(S - 1);
          def = y === S ? before + (full - before) * 0.8 : full;
        } else {
          let post = Math.max(bd, a === 'at' && y < D.austria.after.nato.year ? D.austria.after.neutral.post : p.post);
          if (second && y >= P2.year) post += P2.post[a];
          if (thaw && a === 'ru') post = Math.max(bd, post + (TH.ruDefence - post) * ramp(y, TH.from, 8));
          if (thaw && eu) post = Math.max(bd, post + TH.europePost * ramp(y, TH.from + 4, 6));
          const end = Math.max(bd, p.defence);
          def = post + (end - post) * Math.pow(0.5, y - E + 1);
        }
        if (a === 'at' && s.at === 'struck' && y >= A.year && y < A.year + A.struck.years) def = Math.max(def, A.struck.defence);
        if (second) def += P2.defence[a] * (y === 2040 ? 0.3 : k2);
      }
      if (tw && TW.defence[a] && y >= TW.year) def += y <= TW.year + 2 ? TW.defence[a][0] : TW.defence[a][1];
      out.def.push(def);

      // debt: what the war adds, eroded by its inflation, over a smaller economy
      const bdebt = key(B.debt[a], y);
      if (war && y > Y0) {
        const dd = def - bd;
        let deficit;
        if (y < S) deficit = dd * 0.7 + 0.5 * loss;
        else if (y < E) deficit = dd + p.support * (y === S ? 0.8 : 1) + 0.5 * loss;
        else deficit = dd * 0.5 + p.support * Math.pow(0.5, y - E + 1) + 0.1 * loss;
        if (a === 'at' && s.at === 'struck' && y >= A.year && y < A.year + A.struck.years) deficit += A.struck.deficit;
        // a second war is borrowed in full, like the first
        if (k2) deficit += P2.defence[a] * k2 * 0.5 + P2.support * k2 * Math.abs(Math.sign(P2.hit[a])) + 0.4 * secondLoss(a, s, y);
        if (a === 'ru') deficit *= 0.6;      // the rest is the wealth fund and the printing press
        extra = extra * 1.01 + deficit;
        extra -= ((bdebt + extra) * Math.max(0, infl - bi)) / 100 * 0.5;
      }
      // a blockade: stimulus and lost taxes, with or without the war
      if (kt) extra += (TW.deficit + 0.4 * taiwanLoss(a, s, y)) * kt;
      out.debt.push((bdebt + extra) / lvl / Math.pow(aiF, 0.8));

      // people
      const ba = key(B.arms[a], y);
      let arms = ba;
      if (war) {
        if (y < S) arms = ba + p.preArms * pre(y);
        else if (y < E) arms = Math.max(ba, p.arms[k]);
        else {
          const post = Math.max(ba, a === 'at' && y < D.austria.after.nato.year ? D.austria.after.neutral.armsPost : p.armsPost);
          arms = post + (p.arms[L - 1] - post) * Math.pow(0.4, y - E + 1);
          if (thaw && a === 'ru') arms -= (post - ba) * ramp(y, TH.from, 8);
        }
        if (second) arms += P2.arms[a] * (y === 2040 ? 0.3 : y > P2.year + 1 ? 0.25 : k2);
      }
      out.arms.push(arms * 1000);

      let lost = 0, arrived = 0, left = 0, unborn = 0;
      if (war && inWar(y)) {
        lost = p.deathsTotal * SH.deaths[k];
        const flow = (p.refugees / 1000) * popBase * SH.refugees[k];
        moved += flow;
        if (flow > 0) arrived = a === 'eu' ? (p.ext / 1000) * popBase * SH.refugees[k] : flow;
        else left = -flow;
      }
      if (war && a === 'at' && s.at === 'struck' && y >= A.year && y < A.year + 2) {
        lost += y === A.year ? A.struck.deaths * 0.75 : A.struck.deaths * 0.25;
        left += A.struck.emigrants / 2;
      }
      if (k2) {
        const usK = eu && a !== 'at' ? D.us[s.us].deaths : a === 'us' ? { full: 3, partial: 1, out: 0 }[s.us] : 1;
        lost += (P2.deaths[a] / 1e5) * popBase * k2 * usK;
        const flow = (P2.refugees[a] / 1000) * popBase * k2;
        moved += flow;
        if (flow > 0) arrived += a === 'eu' ? (P2.ext / 1000) * popBase * k2 : flow;
        else left += -flow;
      }
      if (war) {
        unborn = (p.birthDrop / 100) * (B.birthRate[a] / 1000) * popBase * (SH.births[y] || 0);
        if (k2) unborn += (P2.birthDrop / 100) * (B.birthRate[a] / 1000) * popBase * 0.6 * k2;
        lostBirths += unborn;
        // after the war some of the births that were put off come
        const [r0, r1] = D.rebound.years;
        if (y >= r0 && y <= r1) unborn -= (lostBirths * (eu ? D.rebound.europe : D.rebound[a] || 0)) / (r1 - r0 + 1);
      }
      emigrated += left;
      // in a thaw a fifth of the people who left Russia come home
      if (thaw && a === 'ru' && y >= TH.from + 1 && y <= TH.from + 7) arrived += (emigrated * TH.ruReturn) / 7;
      dead += lost;
      births += unborn;
      popAdj += -lost + arrived * 0.6 - left * 0.7 - unborn;
      out.dead.push(dead);
      out.moved.push(moved);
      out.births.push(births);
      out.pop.push((popBase + popAdj) / 1e6);

      // trade, against the world without the war
      const preT = p.preHit * 1.5;
      let ex = war ? tradeLoss(p.exp[0], p.exp[1], preT, y) : 0;
      let im = war ? tradeLoss(p.imp[0], p.imp[1], preT * 0.6, y) : 0;
      if (war && a === 'at' && s.at === 'struck' && y >= A.year) ex += y === A.year ? A.struck.exp : y === A.year + 1 ? A.struck.exp / 2 : 1;
      if (second && y >= P2.year) {
        const [h, sc] = P2.exp[a];
        ex += y === P2.year ? h : y === P2.year + 1 ? h * 0.5 : sc;
        im += (y === P2.year ? h : y === P2.year + 1 ? h * 0.5 : sc) * 0.6;
      }
      if (thaw && a === 'ru' && y >= E) { ex -= p.exp[1] * TH.ruExp * ramp(y, TH.from + 1, 7); im -= p.imp[1] * TH.ruExp * ramp(y, TH.from + 1, 7); }
      out.exp.push(-ex);
      out.imp.push(-im);

      let en = key(B.energy[a], y);
      if (war) {
        const sign = a === 'ru' || a === 'us' ? 1 : -1;
        if (y < S) en += (a === 'ru' ? 0.2 : a === 'us' ? 0.1 : a === 'cn' ? 0 : -0.3) * pre(y);
        else if (y < E) en -= p.energy * SH.energy[k];
        else if (y - E < SH.energyAfter.length) en -= p.energy * SH.energyAfter[y - E];
        if (a === 'ru' && y >= E) en -= 1.5 * Math.min(1, (y - E + 1) / 3);   // Europe is gone as a customer
        if (a === 'ru' && s.china === 'backs' && y >= S) en += D.china.backs.ru.energy;
        // the war speeds up the move away from imported fuel
        if (sign < 0 && eu && y > E) en += 0.3 * Math.min(1, (y - E) / 8);
        if (a === 'us' && y >= E) en += 0.2 * Math.min(1, (y - E + 1) / 3);   // Europe's long LNG contracts
        if (a === 'at' && s.at === 'struck' && y === A.year) en -= 1.0;
        if (k2) en -= (eu ? P2.energy.europe : a === 'ru' ? P2.energy.ru : 0) * k2;
        if (thaw && a === 'ru') en += TH.ruEnergy * ramp(y, TH.from + 2, 8);
      }
      out.energy.push(en);

      // China's share of imports (none for China itself)
      let cn = NaN;
      if (B.china[a]) {
        const bc = key(B.china[a], y);
        cn = bc;
        if (war && y >= S) {
          if (s.china === 'neutral') {
            if (a === 'ru') cn += y < E ? 10 : 8;
            else if (a === 'us') cn += 0;
            else cn += y < E ? 1.5 * (y === S ? 0.6 : 1) : -Math.min(1, (y - E + 1) / 3);
          } else if (a === 'ru') {
            cn += y < E ? D.china.backs.ru.share : D.china.backs.ru.share - 3;
          } else {
            const cut = a === 'us' ? D.china.backs.us.share : D.china.backs.share[a];
            if (y === S) cn = bc + (cut - bc) * 0.5;
            else if (y < E) cn = cut;
            else cn = cut + (bc - cut) * 0.6 * Math.min(1, (y - E) / 10);
          }
          if (thaw && a === 'ru') cn += TH.ruChina * ramp(y, TH.from + 2, 8);
        }
        if (tw && y >= TW.year) cn = Math.max(1, cn + TW.china[a] * Math.min(1, (y - TW.year + 1) / 2));
      }
      out.china.push(cn);

      // AI
      out.ai.push((aiF - 1) * 100);
      const q = aiParams(a, s, war);
      out.rents.push(a === 'us' ? -(aiF - 1) * 100 * D.ai.usInflow : ((aiF - 1) * 100 * q.leak) / (1 - q.leak));
      out.compute.push(computeShare(a, s, war, y));
      let dr = war ? key(D.ai.drones[a], y)
        : key({ 2026: D.ai.drones[a][2026], 2029: D.ai.drones[a][2029], 2040: D.ai.drones[a][2040] * 0.75, 2050: D.ai.drones[a][2050] * 0.8 }, y);
      if (s.ai === 'rsi' && y > s.rsiYear) dr += 5 * Math.min(1, (y - s.rsiYear) / 10) + 5 * Math.min(1, Math.max(0, y - 2040) / 10);
      out.drones.push(dr);

      D.depCategories.forEach(([c]) => out.dep[c].push(dep(a, c, s, war, y)));
    }
    out.params = p;
    return out;
  }

  // every actor, with or without the war, under the current switches (cached)
  function run(war = true, s = settings) {
    const k = JSON.stringify([war, s]);
    if (!cache.has(k)) {
      if (cache.size > 64) cache = new Map();
      const r = {};
      IDS.forEach((a) => (r[a] = actor(a, s, war)));
      cache.set(k, r);
    }
    return cache.get(k);
  }

  // one number: actor, measure (dep.CAT for a dependency), year
  function value(a, m, y, war = true, s = settings) {
    const r = run(war, s)[a];
    const i = clamp(Math.round(y), Y0, Y1) - Y0;
    if (m.startsWith('dep.')) return r.dep[m.slice(4)][i];
    return r[m][i];
  }
  function series(a, m, war = true, s = settings) {
    const r = run(war, s)[a];
    const v = m.startsWith('dep.') ? r.dep[m.slice(4)] : r[m];
    return YEARS.map((y, i) => [y, v[i]]);
  }

  return { D, IDS, YEARS, Y0, Y1, S, L, E, settings, defaults, set, onChange, params, run, value, series, aiParams };
})();
