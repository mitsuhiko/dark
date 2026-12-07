// Run the model of /what-if/2050/ in node and print what it says, to check
// a change to the data or the model before looking at the page.
//
//   node scripts/what-if-2050.js            the outlook per country
//   node scripts/what-if-2050.js families   the twelve families, 2026 and 2050
global.window = global;
const dir = __dirname + '/../blog/static/what-if/2050/';
require(dir + 'data.js');
require(dir + 'model.js');
const M = window.Model, D = window.DATA;
const k = (v) => '$' + (v / 1e3).toFixed(0) + 'k';

function families() {
  for (const id of D.ids) for (const t of ['p50', 'top5']) for (const y of [2026, 2050]) {
    const f = M.family(id, t, y);
    console.log(`${id} ${t.padEnd(4)} ${y}  net ${k(f.ppp.net)}  left over ${k(f.ppp.free)}  wealth ${k(f.ppp.wealth)}  kin ${f.kin.total.toFixed(1)}  pension ${Math.round(f.replacement)}%`);
  }
}

// the probability-weighted outlook, with the page's default odds
function outlook() {
  const o = D.outlook.odds;
  const aiW = { none: (100 - o.rsi - o.gpt) / 100, gpt: o.gpt / 100, rsi: o.rsi / 100 };
  for (const id of D.ids) {
    const combos = [];
    for (const [s, ps] of Object.entries(D.outlook.scenarioWeights)) for (const [ai, pa] of Object.entries(aiW)) for (const war of [false, true]) {
      const atks = id === 'at' ? [['none', (100 - o.hybrid - o.strikes) / 100], ['hybrid', o.hybrid / 100], ['strikes', o.strikes / 100]] : [['none', 1]];
      for (const [atk, pk] of atks) {
        D.ids.forEach((c) => (M.scenario[c] = c === id ? s : 'base'));
        M.ai.path = ai; M.war.on = war; M.atk.mode = atk;
        combos.push({ p: ps * pa * (war ? o.war / 100 : 1 - o.war / 100) * pk, g: M.gdpPath(id, s).slice(-1)[0][1] });
      }
    }
    const ev = combos.reduce((a, c) => a + c.p * c.g, 0);
    D.ids.forEach((c) => (M.scenario[c] = 'base'));
    M.ai.path = D.outlook.central.ai; M.war.on = false; M.atk.mode = id === 'at' ? D.outlook.central.atk : 'none';
    const g = M.gdpPath(id, 'base').slice(-1)[0][1], f = M.family(id, 'p50', 2050);
    console.log(`${id}  GDP per head today $${D.gdpcap2026[id]}k, 2050 most likely $${g.toFixed(0)}k, expected $${ev.toFixed(0)}k;  p50 left over ${k(f.ppp.free)}`);
  }
}

(process.argv[2] === 'families' ? families : outlook)();
