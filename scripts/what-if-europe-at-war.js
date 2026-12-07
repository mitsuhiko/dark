// Run the model of /what-if/europe-at-war/ in node and print what it says,
// to check a change to the data or the model before looking at the page.
//
//   node scripts/what-if-europe-at-war.js                  key years, default switches
//   node scripts/what-if-europe-at-war.js us=out china=backs at=struck
//   node scripts/what-if-europe-at-war.js peace=second taiwan=blockade
//   node scripts/what-if-europe-at-war.js all              every measure, every year
global.window = global;
const dir = __dirname + '/../blog/static/what-if/europe-at-war/';
require(dir + 'data.js');
require(dir + 'model.js');
const M = window.Model;

const args = process.argv.slice(2);
const all = args.includes('all');
const patch = Object.fromEntries(args.filter((a) => a.includes('=')).map((a) => a.split('=')).map(([k, v]) => [k, /^\d+$/.test(v) ? +v : v]));
M.set(patch);
console.log('switches', JSON.stringify(M.settings));

const years = all ? M.YEARS : [2026, 2028, 2029, 2030, 2031, 2032, 2033, 2034, 2035, 2037, 2040, 2045, 2050];
const metrics = ['gap', 'gdp', 'infl', 'def', 'debt', 'arms', 'dead', 'moved', 'births', 'pop', 'exp', 'imp', 'energy', 'china', 'ai', 'rents', 'compute', 'drones'];
const f = (m, v) => (['arms', 'dead', 'moved', 'births'].includes(m) ? (v / 1e3).toFixed(0) + 'k' : v.toFixed(m === 'compute' ? 2 : 1));
for (const a of M.IDS) {
  console.log(`\n== ${a}   (${M.params(a).role})`);
  console.log('metric  ' + years.map((y) => String(y).padStart(7)).join(''));
  for (const m of metrics) console.log(m.padEnd(8) + years.map((y) => f(m, M.value(a, m, y)).padStart(7)).join(''));
  console.log('no war: gdp ' + f('gdp', M.value(a, 'gdp', 2050, false)) + '  debt ' + f('debt', M.value(a, 'debt', 2050, false)) + '  pop ' + f('pop', M.value(a, 'pop', 2050, false)));
  for (const [c] of M.D.depCategories) console.log(('dep.' + c).padEnd(14) + years.map((y) => M.value(a, 'dep.' + c, y).toFixed(0).padStart(4)).join(''));
}
