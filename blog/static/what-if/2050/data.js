// Everything the page computes from.  Figures up to 2026 are measured (the
// source is noted); everything after is a projection, by scenario.
// Money is in local currency of 2026 unless said otherwise; comparisons use
// the World Bank's 2025 PPP factors for household consumption.

window.DATA = {
  asOf: 'December 2026',
  ids: ['at', 'us', 'uk', 'cn'],
  scenarios: ['bear', 'base', 'bull'],

  meta: {
    at: { name: 'Austria', adj: 'Austrian', sym: '€', ppp: 0.750 },
    us: { name: 'United States', adj: 'American', sym: '$', ppp: 1.0 },
    uk: { name: 'United Kingdom', adj: 'British', sym: '£', ppp: 0.702 },
    cn: { name: 'China', adj: 'Chinese', sym: '¥', ppp: 3.46 },
  },

  // ------------------------------------------------------------------------
  // Macro series.  hist: 2000, 2010, 2020, 2025.  proj: 2030, 2040, 2050.
  // ------------------------------------------------------------------------
  histYears: [2000, 2010, 2020, 2025],
  projYears: [2030, 2040, 2050],

  population: { // millions
    at: { hist: [8.01, 8.36, 8.90, 9.20], base: [9.28, 9.35, 9.33], bear: [9.22, 9.10, 8.95], bull: [9.40, 9.70, 9.95] },
    us: { hist: [282.2, 309.3, 331.5, 342.0], base: [345, 352, 356], bear: [341, 340, 336], bull: [350, 367, 382] },
    uk: { hist: [58.9, 62.8, 67.1, 69.5], base: [70.8, 72.6, 73.6], bear: [70.2, 70.8, 70.5], bull: [71.8, 75.5, 78.5] },
    cn: { hist: [1267, 1341, 1412, 1405], base: [1383, 1320, 1240], bear: [1378, 1295, 1190], bull: [1388, 1340, 1285] },
  },

  oadr: { // people 65+ per 100 people aged 20-64
    at: { hist: [25.0, 28.6, 30.5, 33.9], base: [39.4, 46.6, 49.4], bear: [40.0, 48.5, 53.0], bull: [38.8, 44.5, 46.5] },
    us: { hist: [21.1, 21.8, 28.2, 31.4], base: [35.5, 40.5, 43.0], bear: [36.0, 42.0, 46.0], bull: [35.0, 39.0, 41.0] },
    uk: { hist: [26.6, 27.5, 31.5, 33.0], base: [36.0, 41.5, 45.0], bear: [36.5, 43.0, 48.0], bull: [35.5, 40.0, 42.5] },
    cn: { hist: [11.5, 13.5, 20.9, 25.4], base: [30.5, 43.0, 52.0], bear: [31.0, 45.0, 56.0], bull: [30.0, 42.0, 50.0] },
  },

  pensionSpend: { // public pension spending, % of GDP
    at: { hist: [12.2, 13.2, 13.6, 14.3], base: [15.0, 14.6, 14.0], bear: [15.4, 15.6, 15.8], bull: [14.8, 14.0, 13.2] },
    us: { hist: [4.1, 4.8, 5.0, 5.2], base: [5.8, 6.1, 6.0], bear: [5.9, 6.4, 6.6], bull: [5.7, 5.9, 5.7] },
    uk: { hist: [3.9, 4.5, 4.8, 5.0], base: [5.2, 5.8, 6.2], bear: [5.3, 6.2, 6.8], bull: [5.1, 5.5, 5.7] },
    cn: { hist: [2.0, 2.6, 5.1, 5.3], base: [6.3, 8.5, 10.5], bear: [6.6, 9.8, 12.5], bull: [6.1, 7.8, 9.0] },
  },

  // real GDP per head growth, % a year: linear from `from` (2027) to `to` (2050)
  gdpcap2026: { at: 78.8, us: 95.2, uk: 68.5, cn: 31.8 }, // IMF WEO Oct 2026, thousand intl $
  gdpGrowth: {
    at: { bear: [0.4, 0.2], base: [0.7, 1.0], bull: [1.0, 1.6] },
    us: { bear: [1.3, 0.3], base: [1.7, 1.2], bull: [2.0, 2.2] },
    uk: { bear: [0.8, 0.3], base: [1.1, 1.1], bull: [1.3, 2.0] },
    cn: { bear: [3.5, 0.5], base: [4.4, 1.9], bull: [4.8, 3.0] },
  },

  debt: { // general government gross debt, % GDP.  2026 from IMF; then 2030/2040/2050
    at: { now: 82.4, base: [84, 89, 95], bear: [86, 100, 120], bull: [83, 82, 80] },
    us: { now: 126.8, base: [133, 150, 168], bear: [136, 165, 200], bull: [130, 135, 135] },
    uk: { now: 102.0, base: [103, 115, 135], bear: [106, 130, 170], bull: [101, 104, 108] },
    cn: { now: 104.4, base: [120, 145, 165], bear: [125, 165, 200], bull: [116, 130, 140] },
  },

  // net migration per 1000 inhabitants; foreign-born share %; TFR; life expectancy
  migration: {
    at: { now: 3.3, base: 3.5, bear: 2.0, bull: 5.0 },
    us: { now: -1.8, base: 2.5, bear: 0.5, bull: 3.5 },
    uk: { now: 1.1, base: 2.5, bear: 1.2, bull: 4.0 },
    cn: { now: -0.2, base: -0.2, bear: -0.4, bull: 0.0 },
  },
  foreignBorn: {
    at: { now: 22, base: 29, bear: 27, bull: 32 },
    us: { now: 15, base: 15.5, bear: 13.5, bull: 18 },
    uk: { now: 17.5, base: 20, bear: 18.5, bull: 23 },
    cn: { now: 0.1, base: 0.2, bear: 0.1, bull: 0.3 },
  },
  tfr: {
    at: { now: 1.29, base: 1.35, bear: 1.20, bull: 1.50 },
    us: { now: 1.57, base: 1.55, bear: 1.40, bull: 1.70 },
    uk: { now: 1.41, base: 1.40, bear: 1.25, bull: 1.60 },
    cn: { now: 0.95, base: 1.00, bear: 0.80, bull: 1.20 },
  },
  lifeExp: {
    at: { now: 82.4, base: 86.0, bear: 85.0, bull: 87.0 },
    us: { now: 79.0, base: 81.5, bear: 80.0, bull: 83.0 },
    uk: { now: 81.2, base: 84.5, bear: 83.3, bull: 85.5 },
    cn: { now: 79.3, base: 83.5, bear: 82.0, bull: 85.0 },
  },
  medianAge: {
    at: { now: 43.5, base: 48.0, bear: 49.5, bull: 46.5 },
    us: { now: 39.1, base: 42.5, bear: 44.0, bull: 41.5 },
    uk: { now: 40.7, base: 44.0, bear: 45.5, bull: 43.0 },
    cn: { now: 40.2, base: 51.0, bear: 52.5, bull: 49.5 },
  },
  defence: { // % GDP
    at: { now: 1.05, base: 1.8, bear: 1.3, bull: 2.0 },
    us: { now: 3.2, base: 3.0, bear: 3.6, bull: 2.8 },
    uk: { now: 2.4, base: 3.5, bear: 3.0, bull: 3.5 },
    cn: { now: 1.7, base: 2.2, bear: 3.0, bull: 2.0 },
  },
  // 0 = relaxed, 10 = system in crisis
  pensionStress: {
    at: { now: 6, base: 6, bear: 8, bull: 5 },
    us: { now: 5, base: 5, bear: 7, bull: 4 },
    uk: { now: 4, base: 5, bear: 7, bull: 4 },
    cn: { now: 8, base: 8, bear: 9, bull: 6 },
  },

  pensionFacts: {
    at: [
      'Pay-as-you-go, earnings-related, 22.8% contribution rate, 14 payments a year.  Average new pension in 2025: €2,704/month for men, €1,856 for women.',
      'Public pension spending 13.7% of GDP (2022) peaking at 15.1% in 2032 (EU Ageing Report 2024).  The federal budget tops up the gap: 3.6% of GDP in 2022, 4.9% at the 2032 peak.',
      'Federal transfer to the statutory scheme: €20.3bn in 2026, rising to €24.8bn by 2030 (Parliamentary Budget Office), before civil-service pensions.',
      'Corridor pension raised from 62 to 63 from 2026; women\'s retirement age reaches 65 in 2033; partial pension and a sustainability mechanism added in 2025.',
    ],
    us: [
      'Social Security costs 5.2% of GDP.  2025: income $1.45tn, outgo $1.61tn, reserves $2.56tn and falling.',
      '2026 Trustees: OASI reserves run out in 2032, combined OASDI in 2034.  After that, payroll tax covers roughly 80% of scheduled benefits.',
      'The public tier replaces ~40% of median earnings; the rest is 401(k)s, which about half of private workers do not have.',
      'Full retirement age is 67.  The fix is arithmetically small (a few points of payroll) and politically very hard.',
    ],
    uk: [
      'State pension ~£138bn, around 5% of GDP (2024-25), triple-locked; the lock has cost about three times what was expected (OBR).',
      'Pension age rises to 67 by 2028 and to 68 between 2044 and 2046.  OBR sees state pension spending near 7.7% of GDP by the early 2070s.',
      'Private DC savings are large (£3.2tn, 114% of GDP) but auto-enrolment contributions of 8% are too low; the Pensions Commission (May 2026) warns of undersaving.',
      'Low public cost, low public replacement: the median earner relies on workplace pensions and owning a home.',
    ],
    cn: [
      'Three schemes: civil servants (avg ≈ ¥6,600/month), enterprise workers (≈ ¥3,500), and urban/rural residents (minimum ¥163/month in 2026, about $1 a day at market rates).',
      'Enterprise fund 2025: contributions ¥4.81tn, outlays ¥5.24tn; the ¥427bn gap and more is covered by ¥873bn of subsidies.  CASS warned of fund exhaustion by 2035.',
      'Retirement age rising from 2025 over 15 years: men 60→63, women 50/55→55/58.  Minimum contribution years rise from 15 to 20 starting in 2030.',
      'Pensions cost 5.3% of GDP today with one of the youngest retirement ages among large economies and an old-age ratio set to double by 2050.',
    ],
  },

  // ------------------------------------------------------------------------
  // Dependencies.  0 = autonomous, 10 = fully dependent on others.
  // ------------------------------------------------------------------------
  depCategories: [
    ['energy', 'Energy'],
    ['food', 'Food'],
    ['minerals', 'Rare earths & critical minerals'],
    ['chips', 'Leading-edge semiconductors'],
    ['manufacturing', 'Manufactured goods & inputs'],
    ['pharma', 'Pharma & medical inputs'],
    ['software', 'Software & operating systems'],
    ['cloud', 'Cloud & AI compute'],
    ['defence', 'Defence & security guarantee'],
    ['finance', 'Payments, currency & finance'],
    ['markets', 'Export market access'],
  ],
  deps: {
    at: {
      now: { energy: 7, food: 3, minerals: 9, chips: 8, manufacturing: 6, pharma: 5, software: 9, cloud: 9, defence: 7, finance: 5, markets: 7 },
      y2050: { energy: 5, food: 3, minerals: 8, chips: 7, manufacturing: 6, pharma: 4, software: 8, cloud: 8, defence: 6, finance: 4, markets: 7 },
    },
    us: {
      now: { energy: 1, food: 1, minerals: 8, chips: 6, manufacturing: 6, pharma: 7, software: 0, cloud: 0, defence: 0, finance: 1, markets: 3 },
      y2050: { energy: 1, food: 1, minerals: 5, chips: 3, manufacturing: 5, pharma: 5, software: 0, cloud: 0, defence: 0, finance: 2, markets: 3 },
    },
    uk: {
      now: { energy: 6, food: 5, minerals: 9, chips: 8, manufacturing: 7, pharma: 5, software: 9, cloud: 9, defence: 6, finance: 2, markets: 5 },
      y2050: { energy: 4, food: 5, minerals: 8, chips: 8, manufacturing: 7, pharma: 4, software: 8, cloud: 8, defence: 5, finance: 3, markets: 5 },
    },
    cn: {
      now: { energy: 6, food: 5, minerals: 2, chips: 7, manufacturing: 1, pharma: 3, software: 4, cloud: 1, defence: 0, finance: 5, markets: 6 },
      y2050: { energy: 4, food: 5, minerals: 2, chips: 3, manufacturing: 1, pharma: 2, software: 2, cloud: 1, defence: 0, finance: 4, markets: 6 },
    },
  },
  depNotes: {
    at: {
      energy: 'Russian gas stopped on 1 January 2025; supply now comes west via Germany and Italy (Norwegian pipeline gas, LNG).  Roughly two thirds of gross energy is imported.  Hydro gives a strong base for electricity.',
      food: 'Largely self-sufficient in dairy, meat and grain; imports fruit, vegetables, feed protein.',
      minerals: 'No meaningful mining or refining of critical minerals.  Like the rest of the EU, it relies on China for ~94% of permanent magnets (IEA).',
      chips: 'Infineon Villach makes power semiconductors, ams-OSRAM makes sensors; no leading-edge logic.  Everything from phones to car ECUs uses chips from Taiwan and Korea.',
      manufacturing: 'Deeply embedded in German supply chains, especially automotive.  It exports machinery and car parts and imports intermediate goods from Asia.',
      pharma: 'Sandoz Kundl is Europe\'s last vertically integrated penicillin maker, a genuine asset.  Most other generics depend on Indian/Chinese APIs.',
      software: 'Government, schools and companies run on Microsoft, Google and Apple.  Domestic strengths are niche (industrial software).',
      cloud: 'US hyperscalers hold ~70% of the European cloud market and European providers ~15% (Synergy).  Under the US CLOUD Act, that is a sovereignty question.',
      defence: 'Neutral, spending ~1% of GDP (2025) against an EU average of 2.2%.  Austria joined European Sky Shield and is protected in practice by NATO neighbours.',
      finance: 'Uses the euro, which is good.  Card payments run on Visa/Mastercard, and the digital euro is still pending.',
      markets: 'Germany buys roughly 30% of exports, so Austria\'s cycle is Germany\'s cycle with a lag.',
    },
    us: {
      energy: 'Net energy exporter thanks to shale oil and gas.  The power grid, not fuel, is the constraint for AI data centres.',
      food: 'Major agricultural exporter.',
      minerals: 'This is the soft underbelly.  China supplied ~94% of sintered magnets in 2024, and the October 2025 export-control package is only suspended until January 2027.',
      chips: 'Designs most leading-edge chips but makes few: TSMC Taiwan is the single point of failure.  Arizona fabs reduce but do not remove the risk.',
      manufacturing: 'Consumer goods, electronics assembly and many components come from China, Mexico and Southeast Asia.',
      pharma: 'Most generic drug APIs come from India and China.',
      software: 'It owns the global stack: operating systems, productivity software and developer tools.',
      cloud: 'AWS, Azure and Google host most of the world\'s cloud workloads.  Hyperscaler capex runs at ~$700bn in 2026.',
      defence: 'It is the guarantor for others, not dependent on anyone.',
      finance: 'Issues the reserve currency and runs the payment rails, but borrows heavily from abroad: about a third of Treasuries are held by foreigners.',
      markets: 'Has a large domestic market and moderate export dependency.',
    },
    uk: {
      energy: 'North Sea output is falling.  Roughly 40% of energy is imported, and gas sets the power price.  Offshore wind is a real strength.',
      food: 'Produces ~60% of its food by value.',
      minerals: 'Like the EU, it has no refining capacity to speak of.',
      chips: 'Strong in design (Arm, now US/Japanese-owned) but has no leading-edge fabrication.',
      manufacturing: 'Industrial base has been hollowed out, and it imports most manufactured goods.',
      pharma: 'AstraZeneca and GSK give real domestic capability, though generics depend on imported APIs.',
      software: 'Like the EU, it runs on US software.',
      cloud: 'AWS and Microsoft dominate.  The CMA found the market is not working well (July 2025).',
      defence: 'A nuclear power, but Trident missiles are drawn from a shared US pool.  Spending is set to rise to 3.5% of GDP by 2035.',
      finance: 'The City is a global hub and sterling is its own currency.  Gilt markets have proved twitchy (2022).',
      markets: 'Services exports are strong.  Goods trade with the EU still carries post-Brexit friction.',
    },
    cn: {
      energy: 'Imports ~70% of its crude oil and a large share of its gas.  Coal, renewables and EVs are steadily shrinking that exposure.',
      food: 'Self-sufficient in grains, but imports ~85% of its soybeans (Brazil, US).',
      minerals: 'It is the dominant supplier: ~60% of magnet rare-earth mining, ~90% of refining and 94% of magnets.  It uses this as leverage (export controls 2023-25).',
      chips: 'Chip imports cost $362bn in January–July 2026, twice the crude oil bill.  Self-sufficiency is ~70% by volume but only ~33% by value.  EUV and EDA are still controlled from abroad.',
      manufacturing: 'The world\'s factory, with ~30% of global manufacturing output.',
      pharma: 'Large API base, though it still imports innovative drugs and devices.',
      software: 'Windows/Android dependency is shrinking (HarmonyOS, Kylin).  Industrial software and EDA lag.',
      cloud: 'Has its own hyperscalers (Alibaba, Huawei, Tencent) and its own AI models.  It is short on the highest-end compute.',
      defence: 'Self-reliant.',
      finance: 'Earns and holds dollars and is exposed to sanctions risk.  CIPS and the e-CNY are hedges.',
      markets: 'Exports are the growth engine.  The goods surplus is above $1tn and depends on others tolerating it.',
    },
  },

  // ------------------------------------------------------------------------
  // The families.  Couples with children; p50 = the middle two-parent family,
  // top5 = a family around the 96th-97th percentile of household income.
  // China is urban China.  All money per year, local currency, 2026.
  // ------------------------------------------------------------------------
  families: {
    at: {
      p50: {
        parents: 40, kids: 1.7, net: 79000, gross: 112000,
        housing: 18000, perKid: 1500, foodAdults: 5500, foodPerKid: 2500, transport: 6500, health: 1000, other: 9500, elder: 0,
        wealth: 90000, sqm: 92, hours: 2950, leave: 38, replacement: 75, retireAge: 66,
      },
      top5: {
        parents: 43, kids: 2.0, net: 165000, gross: 280000,
        housing: 32000, perKid: 7000, foodAdults: 9000, foodPerKid: 3500, transport: 12000, health: 4000, other: 20000, elder: 0,
        wealth: 1900000, sqm: 165, hours: 3400, leave: 38, replacement: 55, retireAge: 65,
      },
    },
    us: {
      p50: {
        parents: 40, kids: 1.9, net: 114000, gross: 142000,
        housing: 26000, perKid: 3500, foodAdults: 8000, foodPerKid: 3000, transport: 12500, health: 10500, other: 10000, elder: 1000,
        wealth: 160000, sqm: 180, hours: 3500, leave: 19, replacement: 45, retireAge: 67,
      },
      top5: {
        parents: 43, kids: 2.3, net: 305000, gross: 430000,
        housing: 60000, perKid: 12000, foodAdults: 14000, foodPerKid: 4500, transport: 20000, health: 13000, other: 25000, elder: 3000,
        wealth: 2600000, sqm: 320, hours: 4000, leave: 24, replacement: 30, retireAge: 64,
      },
    },
    uk: {
      p50: {
        parents: 40, kids: 1.75, net: 61000, gross: 79000,
        housing: 16000, perKid: 2500, foodAdults: 5500, foodPerKid: 1700, transport: 6000, health: 500, other: 8000, elder: 300,
        wealth: 130000, sqm: 88, hours: 3100, leave: 33, replacement: 50, retireAge: 68,
      },
      top5: {
        parents: 43, kids: 2.2, net: 140000, gross: 230000,
        housing: 36000, perKid: 9000, foodAdults: 9000, foodPerKid: 2500, transport: 10000, health: 3000, other: 16000, elder: 1000,
        wealth: 1300000, sqm: 160, hours: 3700, leave: 33, replacement: 30, retireAge: 63,
      },
    },
    cn: {
      p50: {
        parents: 40, kids: 1.3, net: 160000, gross: 190000,
        housing: 36000, perKid: 18000, foodAdults: 22000, foodPerKid: 6000, transport: 12000, health: 8000, other: 14000, elder: 9000,
        wealth: 1000000, sqm: 90, hours: 4700, leave: 18, replacement: 45, retireAge: 63,
      },
      top5: {
        parents: 43, kids: 1.7, net: 620000, gross: 800000,
        housing: 100000, perKid: 60000, foodAdults: 40000, foodPerKid: 12000, transport: 40000, health: 25000, other: 45000, elder: 30000,
        wealth: 10000000, sqm: 180, hours: 4800, leave: 18, replacement: 30, retireAge: 60,
      },
    },
  },

  // How the family economy moves to 2050, by scenario.
  // g: real growth of net income (%/yr).  drag: extra taxes/contributions by
  // 2050 for ageing, in points of gross income.  housingPrem / healthPrem:
  // growth of those costs above income growth.  wealthG: real wealth growth.
  // hours: change in paid hours by 2050 (%).  rep / retire: what the 2050
  // parents can expect when they retire (~2075).
  familyPaths: {
    at: {
      bear: { g: [0.2, 0.6], drag: 4.0, wealthG: [0.7, 1.2], hours: -2, rep: [55, 42], retire: 69 },
      base: { g: [0.8, 1.1], drag: 2.0, wealthG: [1.5, 2.0], hours: -6, rep: [63, 48], retire: 68 },
      bull: { g: [1.3, 1.6], drag: 1.0, wealthG: [2.0, 2.6], hours: -12, rep: [68, 52], retire: 67 },
      housingPrem: 0.2, healthPrem: 0.6, kidPrem: 0.3, lifePrem: [0, 4],
    },
    us: {
      bear: { g: [0.3, 1.0], drag: 3.5, wealthG: [0.8, 1.8], hours: -2, rep: [40, 26], retire: 70 },
      base: { g: [1.0, 1.9], drag: 2.0, wealthG: [1.8, 2.8], hours: -6, rep: [48, 30], retire: 69 },
      bull: { g: [1.6, 2.8], drag: 1.0, wealthG: [2.4, 3.6], hours: -12, rep: [55, 34], retire: 68 },
      housingPrem: 0.3, healthPrem: 1.2, kidPrem: 0.4, lifePrem: [0, 7],
    },
    uk: {
      bear: { g: [0.3, 0.8], drag: 4.0, wealthG: [0.5, 1.4], hours: -2, rep: [44, 26], retire: 70 },
      base: { g: [0.9, 1.3], drag: 2.5, wealthG: [1.3, 2.2], hours: -6, rep: [50, 30], retire: 69 },
      bull: { g: [1.5, 2.0], drag: 1.5, wealthG: [2.0, 2.8], hours: -12, rep: [55, 34], retire: 68 },
      housingPrem: 0.4, healthPrem: 0.5, kidPrem: 0.3, lifePrem: [0, 5],
    },
    cn: {
      bear: { g: [1.5, 2.0], drag: 5.0, wealthG: [0.5, 1.2], hours: -2, rep: [30, 22], retire: 66 },
      base: { g: [3.0, 3.4], drag: 3.0, wealthG: [1.8, 2.5], hours: -8, rep: [38, 26], retire: 65 },
      bull: { g: [4.0, 4.5], drag: 2.0, wealthG: [2.8, 3.5], hours: -14, rep: [45, 30], retire: 64 },
      housingPrem: -1.5, healthPrem: 1.0, kidPrem: 0.5, lifePrem: [0, 4],
    },
  },

  // Kinship model inputs.  gp: completed fertility of the grandparents'
  // cohort (gives the parents' siblings).  pc: fertility of the parents'
  // cohort (gives cousins); for 2050 the scenario TFR is used.  v: variance
  // to mean ratio of family size.  gap1 / gap0: mother's age at birth one and
  // two generations up.
  kin: {
    at: { y2026: { gp: 1.70, pc: 1.55, v: 0.55, gap1: 27, gap0: 25 }, y2050: { gp: 1.60, v: 0.55, gap1: 30, gap0: 27 } },
    us: { y2026: { gp: 2.05, pc: 1.90, v: 0.75, gap1: 26, gap0: 24 }, y2050: { gp: 1.95, v: 0.75, gap1: 28, gap0: 26 } },
    uk: { y2026: { gp: 1.95, pc: 1.80, v: 0.65, gap1: 27, gap0: 25 }, y2050: { gp: 1.85, v: 0.65, gap1: 30, gap0: 27 } },
    cn: { y2026: { gp: 1.25, pc: 1.25, v: 0.30, gap1: 25, gap0: 24 }, y2050: { gp: 1.20, v: 0.45, gap1: 28, gap0: 25 } },
  },

  // Words for each family.  Numbers in the page are computed; these are
  // the lives behind them in the base case.
  vignettes: {
    at: {
      p50: {
        y2026: {
          who: 'Sandra (40), part-time admin at a hospital, and Markus (42), service technician for an elevator company, outside Linz. Two kids, 7 and 10.',
          text: 'A 92 m² apartment from a housing cooperative. A ten-year-old Škoda and a climate ticket. Kindergarten was almost free; the Volksschule has afternoon care. Two weeks in Croatia every summer. Both sets of grandparents are in their late sixties, retired since their early sixties, and do two pickups a week. Nobody thinks much about the pension, because the state will pay roughly three quarters of their last net income.',
        },
        y2050: {
          who: 'Their daughter Lena (40), a nurse working 32 hours, and her partner Emir (41), whose parents came from Bosnia. One child, 8, and maybe a second.',
          text: 'Real income is about a fifth higher than her parents had, but contributions are higher and the pension she will draw at 68 replaces less. Sandra and Markus are 64 and 66, Markus still working. Great-grandma is 92, in care paid by Pflegegeld and a carer from Slovakia who is getting hard to find. The summers are hotter than anything in the 2020s, the house is heated by a heat pump, and the family\'s phones, cloud, AI tutor and medical records all live on servers they do not control.',
        },
      },
      top5: {
        y2026: {
          who: 'Katharina (43), senior physician, and Florian (45), partner at a tax advisory firm, in Wien-Döbling. Two kids, 9 and 12.',
          text: 'An inherited share of a Gründerzeit building plus a mortgage on their own place. Gymnasium is free, with tutoring on top. Ski week in Tyrol, a summer house in Carinthia. Taxes take half of every additional euro, but property and capital are lightly taxed and there is no inheritance tax. The ceiling on pension contributions means their state pension will be generous, not lavish.',
        },
        y2050: {
          who: 'Their son (43), a software lead for a German industrial group, and his wife (41), an architect. Two kids.',
          text: 'Two estates landed on one only child of only children: grandparents\' flats, a share of the summer house. Wealth matters more than salary now. Income has grown faster than for the median, but not dramatically, because Austria still taxes labour heavily and leaves wealth alone. Holidays are in the mountains in July, because the Adriatic in August is too hot.',
        },
      },
    },
    us: {
      p50: {
        y2026: {
          who: 'Jess (39), a dental hygienist, and Mike (41), an electrician, in suburban Columbus, Ohio. Two kids, 6 and 9.',
          text: 'A 1,900 sq ft house bought in 2019 at a 3.6% mortgage rate they will never give up. Two cars, 40 minutes of driving a day. $7,500 a year in health premiums plus a deductible. Summer camp costs as much as a vacation, so they take one long weekend instead. Mike\'s union pension is a rarity; Jess has a 401(k). Grandparents are 66-70, one is still working because of the health insurance.',
        },
        y2050: {
          who: 'Their son Tyler (40), an HVAC and battery-storage installer, and his wife (38), a paralegal whose job AI has reshaped. Two kids.',
          text: 'Real income is up about a quarter. Health costs grow faster than income, eating most of the gain. Social Security was patched in the 2030s with a mix of tax increases and a later full retirement age of 69. The house is worth more, the climate-insurance premium is new, and the family travels less abroad because the dollar is weaker. Mom and Dad are 64 and 66; there is one great-grandmother left.',
        },
      },
      top5: {
        y2026: {
          who: 'Priya (42), engineering director at a SaaS company, and Dan (44), an orthopedic surgeon, in Montclair, NJ. Two kids plus a third, 4, 8 and 11.',
          text: 'Combined $430k before tax; a third disappears to federal, state and payroll taxes. The house was bought for the school district. RSUs, a 529 for each kid, a brokerage account. They outsource everything: nanny, cleaner, meal kits. Four weeks of vacation, but two of them are spent half-working. The life-expectancy gap to the median family is close to a decade.',
        },
        y2050: {
          who: 'Their daughter (42), a partner at an AI-native biotech, and her husband (44). Two kids.',
          text: 'The distance from the median keeps growing. Capital income and equity are worth more than ever in an economy where AI returns accrue to owners. Private schools, concierge medicine, a house on higher ground. Kids are fewer and later; both grandmothers are alive, healthy and wealthy, so childcare is family and money flows down, not up.',
        },
      },
    },
    uk: {
      p50: {
        y2026: {
          who: 'Amy (40), a primary school teacher, and Raj (41), an operations manager at a logistics firm, in Leicester. Two kids, 5 and 8.',
          text: 'A three-bed semi bought with a mortgage that resets in 2027 at a higher rate. Thirty funded childcare hours helped, but holiday clubs still cost a fortune. Council tax, energy and the car eat the rest. Two weeks in Spain. They both have workplace pensions, but at 8% contributions they are not saving enough. Amy\'s parents are in Leicester; Raj\'s are in Birmingham and help with school runs.',
        },
        y2050: {
          who: 'Their son (40), an NHS physiotherapist, and his partner (39), a data analyst. Two kids, the second one a surprise.',
          text: 'Income is up about a quarter in real terms; the triple lock is gone, replaced by an earnings link, and the state pension age is 69. They bought late, at 36, with help from grandparents. The NHS still works but with long waits, so a private health plan has become normal for the middle. Energy is cheaper and cleaner thanks to the North Sea wind. Fewer cousins at Christmas than in their childhood.',
        },
      },
      top5: {
        y2026: {
          who: 'Charlotte (43), a barrister, and James (45), a director at an asset manager, in Clapham. Two kids, 9 and 12.',
          text: 'High London earners in the 60% tax trap. VAT on private school fees since 2025 has pushed them to consider grammar schools and moving to Surrey. Large mortgage on a £1.6m house. Pension contributions are maxed out. Skiing in the Alps, summers in Cornwall. Plenty of money, little time, and a lingering sense that the country is not working.',
        },
        y2050: {
          who: 'Their daughter (43), a partner at a London AI law firm, and her husband (45), an engineer at a fusion start-up. Two kids.',
          text: 'London still trades on English law, finance and universities, and some of that has turned into AI and biotech wealth. The inheritance is a house in south London worth far more than any salary could buy, which is the real divider in British life. Taxes on wealth are higher than in 2026, but the top-5% family is still the one that can buy time.',
        },
      },
    },
    cn: {
      p50: {
        y2026: {
          who: 'Wang Li (39), an accountant at a state-owned bank branch, and Chen Hao (41), an engineer at an EV component supplier, in Hefei. One son, 9.',
          text: 'A 90 m² apartment bought in 2019 near the peak; it has lost a fifth of its value and the mortgage has not. Both are only children, so their son has one cousin. Weekends go to tutoring, which is officially banned and continues anyway. Chen works 996-lite. Four grandparents, aged 63-68, two with enterprise pensions and two from the countryside on a few hundred yuan a month, so the couple sends money home.',
        },
        y2050: {
          who: 'Their son Chen Yu (40), a robotics technician, and his wife (38), a hospital administrator. One daughter.',
          text: 'Income is roughly twice his parents\' in real terms, which is the largest gain of the four countries. But he is the only child of two only children: four grandparents\' apartments will eventually come to him, and before that four elderly people will lean on him. Housing is cheap now because cities are shrinking. He will retire at 65 on a pension replacing perhaps a third of his wage. His daughter has no siblings and one cousin.',
        },
      },
      top5: {
        y2026: {
          who: 'Zhang Wei (43), founder of a battery-materials trading firm, and Liu Fang (41), a partner at a law firm, in Shanghai. Two kids, 6 and 11.',
          text: 'Two apartments in Shanghai and one in Hangzhou, worth less than at the 2021 peak. International school for the older one, a backup plan of Singapore or Canada. Domestic helper, driver. Their incomes are high, but much of their wealth is in property that is hard to sell. They watch policy closely because the state can, and does, change the rules for the rich.',
        },
        y2050: {
          who: 'Their daughter (43), head of AI at a Shenzhen robotics champion, and her husband (44). One child, perhaps two.',
          text: 'China at the technological frontier in batteries, robotics and most of the chip stack. Wealth is concentrated in two-generation estates. Day to day it feels like Singapore: excellent infrastructure, expensive schools, comfortable, watched. The risk is political, not economic.',
        },
      },
    },
  },

  // ------------------------------------------------------------------------
  // A protracted European war: Russia against European NATO states, front
  // in the Baltics / Poland / Finland, long-range strikes on infrastructure
  // across Europe, no nuclear use.  Parameters are for a 4-year war with
  // the US in a supporting role and China neutral; the model scales them.
  // gdpHit: GDP per head below the no-war path in the first war year (%).
  // scar: permanent loss still there in 2050 (%).  defence: % GDP during
  // the war; postDefence: after it.  support: other war-related deficit
  // (energy subsidies, refugees, reconstruction), % GDP a year.  deaths:
  // military and civilian deaths per 100k inhabitants per war year.
  // refugees: arrivals per 1000 inhabitants per war year.  birthDrop: % fall
  // in births during the war.  served: % of men born 2005-2015 who serve.
  // wealthHit: [p50, top5] real loss of net worth (inflation, financial
  // repression, asset prices, levies).  repCut: pension replacement cut, pt.
  // ------------------------------------------------------------------------
  war: {
    defaults: { on: false, start: 2030, years: 4, us: 'partial', china: 'neutral' },
    countries: {
      at: { role: 'Neutral, affected', gdpHit: 7, scar: 3.0, defence: 3.5, postDefence: 2.5, support: 2.5, inflation: 8,
            deaths: 1, refugees: 8, birthDrop: 8, served: 55, wealthHit: [12, 25], repCut: 5, retire: 1, oldDeaths: 3 },
      us: { role: 'Weapons and air power', gdpHit: 1.0, scar: 0.5, defence: 5.0, postDefence: 3.6, support: 0.5, inflation: 5,
            deaths: 2, refugees: 0.3, birthDrop: 3, served: 4, wealthHit: [5, 5], repCut: 2, retire: 0, oldDeaths: 0 },
      uk: { role: 'At war from the start', gdpHit: 6, scar: 3.5, defence: 8, postDefence: 4.5, support: 3, inflation: 10,
            deaths: 30, refugees: 2, birthDrop: 14, served: 30, wealthHit: [15, 30], repCut: 6, retire: 1, oldDeaths: 3 },
      cn: { role: 'Supplies both sides', gdpHit: -0.5, scar: -0.8, defence: 2.6, postDefence: 2.4, support: 0.3, inflation: 2,
            deaths: 0, refugees: 0, birthDrop: 0, served: 0, wealthHit: [0, 0], repCut: 0, retire: 0, oldDeaths: 0 },
    },
    // how the United States engages
    us: {
      full: { label: 'fights alongside', europe: 0.8, ukDeaths: 0.8,
              us: { gdpHit: 1.5, scar: 1.0, defence: 6.5, deaths: 6, served: 10, inflation: 6, wealthHit: [8, 8], repCut: 3, birthDrop: 6 } },
      partial: { label: 'weapons, intelligence, air and sea', europe: 1.0, ukDeaths: 1.0, us: {} },
      out: { label: 'stays out', europe: 1.35, ukDeaths: 1.6,
             us: { gdpHit: -0.5, scar: -0.5, defence: 3.6, deaths: 0, served: 0, inflation: 3, wealthHit: [0, 0], repCut: 0, birthDrop: 0, refugees: 0.6, role: 'Bystander, and a haven for European capital' } },
    },
    // what China does
    china: {
      neutral: { label: 'neutral, sells to both', europeScar: 0, europeInfl: 0, cn: {} },
      backs: { label: 'backs Russia, cuts off Europe', europeScar: 1.5, europeInfl: 3,
               cn: { gdpHit: 5, scar: 4, inflation: 4, defence: 3.5, wealthHit: [10, 20], repCut: 3 }, usScar: 0.5 },
    },
    birthRate: { at: 8.2, us: 10.8, uk: 9.5, cn: 5.6 }, // births per 1000
    vignettes: {
      at: {
        p50: 'Lena was 20 when the war began in the Baltics. Emir did his nine months with the Bundesheer and then spent two winters in a Miliz air-defence unit guarding the Danube power plants against drones. Austria never fought, but the war came anyway: gas rationing in the winter of 2031, eleven per cent inflation, 70,000 refugees in a single year, half of them in Vienna, and the German car plants that Linz supplied converted to trucks and shells. Their savings lost a fifth in real terms. The pension commission raised the retirement age again "to share the burden".',
        top5: 'The family business, a supplier to a German automotive group, survived by switching to drone and vehicle components. That made money, but the solidarity levy on large estates, a modern Lastenausgleich, took a slice of the inherited flats every year for a decade. Neutrality held legally and collapsed politically: by 2036 Austria was in a European defence union in all but name.',
      },
      us: {
        p50: 'Tyler\'s unit never deployed, but two friends from high school did, and one did not come back. The war was far away and close at the same time. Gasoline was dear, the factories in Ohio ran three shifts building munitions, and wages rose. So did prices and taxes. The deficit doubled, and the Social Security fix was postponed twice.',
        top5: 'For capital, the war was a good decade. Defence and energy stocks soared and Europe\'s savings fled to New York. The daughter\'s biotech pivoted to battlefield medicine. The family felt richer and more ashamed of it.',
      },
      uk: {
        p50: 'The son was 21 when National Service came back in 2032. He spent eighteen months in the Royal Logistic Corps in Poland and came home with a bad knee and a job offer. His cousin, a Royal Marine, did not come home. Drones hit the Humber refineries twice; there were rolling blackouts. Inflation hit fourteen per cent, the mortgage was fixed, and real wages fell for four years. Debt went past 160 per cent of GDP and the 2040s were a decade of paying for it.',
        top5: 'A war-profits tax, a temporary 50% top rate that became permanent, and a one-off wealth levy on London property paid for a third of the war. The house in south London is still worth a fortune, but now it is taxed like one. The daughter\'s firm writes the contracts for European reconstruction.',
      },
      cn: {
        p50: 'For Chen Yu the war was mostly a news story and a boom. His robotics plant ran double shifts supplying everyone who could pay, and Siberian gas got cheaper. If Beijing had backed Moscow outright, the boom would have been the opposite: Europe closed its market, the US sanctioned the banks, and his factory lost half its orders.',
        top5: 'The daughter\'s company sold industrial robots to Germany and, through intermediaries, components that ended up in Russian drones. Both were profitable until the secondary sanctions. Whether the family is richer for the war depends almost entirely on which side Beijing chose.',
      },
    },
  },

  sources: [
    ['Statistics Austria, Population projection 2026 (25 Nov 2026)', 'https://www.statistik.at/fileadmin/announcement/2026/11/20261125Bevoelkerungsprognose2026EN.pdf'],
    ['Statistics Austria, Demography 2025 (population, TFR, foreign nationals)', 'https://www.statistik.at/fileadmin/announcement/2026/08/20260629DemographieEN.pdf'],
    ['Statistics Austria, Migration & Integration 2026', 'https://www.statistik.at/fileadmin/publications/Migration-und-Integration_2026_EN.pdf'],
    ['Statistics Austria, EU-SILC 2025 table volume (household incomes by type)', 'https://www.statistik.at/fileadmin/pages/338/Tabellenband_EUSILC_2025.pdf'],
    ['European Commission, 2024 Ageing Report, Austria country fiche', 'https://economy-finance.ec.europa.eu/document/download/f2f1044a-26b3-41f3-b654-6ea82364f707_en?filename=2024-ageing-report-country-fiche-Austria.pdf'],
    ['Fiskalrat, quick assessment (23 Oct 2026)', 'https://www.fiskalrat.at/dam/jcr:13a7bcd1-6e93-4fa6-9a3b-44545d613118/20261023_Pressetext_Schnellsch%C3%A4tzung_FISK-B%C3%BCro.pdf'],
    ['Parliamentary Budget Office, UG 22 Pension insurance 2027/28', 'https://www.parlament.gv.at/dokument/budgetdienst/untergliederungsanalysen/BD-UG-22-Pensionsversicherung-Budgets-2027-und-2028.pdf'],
    ['WIFO, Economic outlook 2026-2027', 'https://www.wifo.ac.at/en/news/industry-drives-the-recovery-energy-prices-dampen-purchasing-power'],
    ['EcoAustria, defence and security sector study 2026', 'https://ecoaustria.ac.at/wp-content/uploads/2026/11/EcoAustria_Studieenbericht_Verteidigungs_Sicherheitssektor_2026.pdf'],
    ['US Census Bureau, Income in the United States: 2025', 'http://www.census.gov/library/publications/2026/demo/p60-289.html'],
    ['Social Security Trustees, 2026 report summary', 'https://www.ssa.gov/oact/trsum/'],
    ['CRS, Social Security\'s funding shortfall (2026)', 'https://www.congress.gov/crs-product/IF10522'],
    ['CBO, Long-Term Budget Outlook 2025-2055', 'https://www.cbo.gov/publication/61187'],
    ['Brookings, Immigration flows 2025-2028, December 2026 update', 'https://www.brookings.edu/articles/macroeconomic-implications-of-immigration-flows-2025-2028-december-2026-update/'],
    ['CDC/NCHS, Births: final data for 2024; life expectancy 2024', 'https://www.cdc.gov/nchs/fastats/life-expectancy.htm'],
    ['KFF, Employer Health Benefits Survey 2026', 'https://www.kff.org/ehbs'],
    ['Child Care Aware of America, price of care 2025', 'https://info.childcareaware.org/price-and-supply-2025'],
    ['NAR, existing-home sales October 2026', 'https://www.nar.realtor/newsroom/existing-home-sales-decreased-5-5-percent-october-nar-report'],
    ['Federal Reserve, Survey of Consumer Finances 2022', 'https://www.federalreserve.gov/publications/october-2023-changes-in-us-family-finances-from-2019-to-2022.htm'],
    ['ONS, Household disposable income FYE 2025', 'https://www.ons.gov.uk/peoplepopulationandcommunity/personalandhouseholdfinances/incomeandwealth/bulletins/householddisposableincomeandinequality/financialyearending2025'],
    ['ONS, Long-term international migration, YE June 2026', 'https://www.ons.gov.uk/peoplepopulationandcommunity/populationandmigration/internationalmigration/bulletins/longterminternationalmigrationprovisional/yearendingjune2026'],
    ['ONS, Births in England and Wales 2024', 'https://www.ons.gov.uk/peoplepopulationandcommunity/birthsdeathsandmarriages/livebirths'],
    ['ONS, Household total wealth in Great Britain 2020-2022', 'https://www.ons.gov.uk/peoplepopulationandcommunity/personalandhouseholdfinances/incomeandwealth/bulletins/totalwealthingreatbritain/april2020tomarch2022'],
    ['OBR, Fiscal risks and sustainability, July 2025', 'https://obr.uk/fiscal-risks-and-sustainability-july-2025'],
    ['OBR, Economic and fiscal outlook, October 2026', 'https://obr.uk/efo/economic-and-fiscal-outlook-october-2026/'],
    ['UK Pensions Commission, Interim report (May 2026)', 'http://www.gov.uk/government/publications/pensions-2050-evidence-and-future-priorities-interim-report'],
    ['CMA, Cloud services market investigation, final decision', 'https://assets.publishing.service.gov.uk/media/688b20e6ff8c05468cb7b120/summary_of_final_decision.pdf'],
    ['NBS China, Households\' income and consumption 2025', 'https://www.stats.gov.cn/english/PressRelease/202601/t20260120_1962356.html'],
    ['NBS China, Statistical communiqué 2025', 'https://www.stats.gov.cn/english/PressRelease/202602/t20260228_1962661.html'],
    ['NPC, Decision on gradually raising the retirement age (Sept 2024)', 'http://www.npc.gov.cn/npc/c2/kgfb/202409/t20240913_439541.html'],
    ['SharpPost, China\'s pension divide in numbers (Oct 2026)', 'https://ruibao.news/china-pension-benefit-gap-en'],
    ['MERICS, China\'s pension system (2025)', 'https://merics.org/en/comment/too-little-too-late-demographic-and-structural-challenges-hobble-chinas-pension-system'],
    ['IMF, Local government finances in China (DP 26/19)', 'https://www.imf.org/-/media/files/publications/dp/2026/english/lgfcea.pdf'],
    ['YuWa Population Research, cost of raising children (2024)', 'https://www.reuters.com/world/china/chinas-childcare-costs-among-highest-world-think-tank-2024-02-21'],
    ['IMF, World Economic Outlook October 2026 (GDP per head PPP, growth, debt)', 'https://www.imf.org/external/datamapper/PPPPC@WEO'],
    ['World Bank, PPP conversion factors for household consumption 2025', 'http://data.worldbank.org/indicator/PA.NUS.PRVT.PP'],
    ['IEA, Rare earth elements: pathways to secure supply chains (2026)', 'https://www.iea.org/reports/rare-earth-elements'],
    ['S&P Global, China extends rare earth export suspension to Jan 2027', 'https://www.spglobal.com/energy/en/news-research/latest-news/metals/110926-china-extends-rare-earth-export-suspension-to-january-2027'],
    ['Synergy Research, European cloud providers\' share (2025)', 'https://www.srgresearch.com/articles/european-cloud-providers-local-market-share-now-holds-steady-at-15'],
    ['Alburez-Gutierrez et al., Projections of human kinship for all countries, PNAS 2023', 'https://www.pnas.org/doi/10.1073/pnas.2315722120'],
    ['Eberstadt & Verdery, China\'s revolution in family structure (AEI 2023)', 'https://www.aei.org/wp-content/uploads/2023/02/Chinas-Revolution-in-Family-Structure.pdf'],
    ['Danish Defence Intelligence Service, Assessment of the threat from Russia (Sept 2026)', 'https://www.fe-ddis.dk/globalassets/fe/dokumenter/2026/trusselsvurderinger/-assessment-of-the-threat-from-russia-.pdf'],
    ['POLITICO, Germany\'s army chief: allies agree Russia could attack by 2029 (June 2026)', 'https://www.politico.eu/article/we-must-be-ready-to-fight-germany-army-chief-christian-freuding-warns-of-rising-russia-threat'],
    ['Russia–Ukraine peace talks tracker (Dec 2026)', 'https://militaryspend.org/russia-ukraine-peace-talks'],
    ['Kiel Institute, Defending Europe without the US (2025)', 'https://www.kielinstitut.de/media/news/europe-would-have-to-mobilize-300000-soldiers-to-defend-itself-against-russia-without-the-usa'],
    ['Bruegel, Defending Europe without the US: first estimates', 'https://www.bruegel.org/analysis/defending-europe-without-us-first-estimates-what-needed'],
    ['NATO, The Hague Summit Declaration (5% commitment)', 'https://www.nato.int/en/about-us/official-texts-and-resources/official-texts/2025/06/25/the-hague-summit-declaration'],
    ['OSW, China hits Europe\'s defence industry (July 2026)', 'https://www.osw.waw.pl/en/publikacje/analyses/2026-07-27/china-hits-europes-defence-industry-response-to-eus-21st-sanctions'],
    ['Bundeskanzleramt, Wehrdienst reform: 6 → 9 months (July 2026)', 'https://www.bundeskanzleramt.gv.at/bundeskanzleramt/nachrichten-der-bundesregierung/2026/07/bundesregierung-beschliesst-reform-des-wehrdienstes.html'],
    ['UK MoD, Quarterly service personnel statistics, 1 Oct 2026', 'https://www.gov.uk/government/statistics/quarterly-service-personnel-statistics-2026/quarterly-service-personnel-statistics-1-october-2026'],
    ['Eurostat, Temporary protection for people fleeing Ukraine (Sept 2026)', 'http://ec.europa.eu/eurostat/en/web/products-eurostat-news/w/ddn-20261110-1'],
    ['IMF, Ukraine first EFF review (2022 GDP −29.1%)', 'https://www.elibrary.imf.org/view/journals/002/2023/248/article-A001-en.xml'],
    ['OBR, 300 years of UK public finance data', 'https://articles.obr.uk/300-years-of-uk-public-finance-data/'],
    ['Bruhin et al., Economic impact of the invasion of Ukraine on European countries (2026)', 'https://onlinelibrary.wiley.com/doi/10.1111/roie.70064'],
    ['Bank of Russia, medium-term forecast (Nov 2026)', 'https://www.cbr.ru/eng/dkp/mp_dec/decision_key_rate/comment_05112026/'],
  ],
};

// ==========================================================================
// Germany and Russia.  Kept together here so the two additions read as one;
// the structure is the same as for the other countries above.
// ==========================================================================
(function (D) {
  D.ids = ['at', 'de', 'uk', 'us', 'ru', 'cn'];
  D.meta.de = { name: 'Germany', adj: 'German', sym: '€', ppp: 0.719 };
  D.meta.ru = { name: 'Russia', adj: 'Russian', sym: '₽', ppp: 30.75 };

  D.population.de = { hist: [82.2, 81.8, 83.2, 83.5], base: [83.6, 83.2, 82.0], bear: [82.8, 80.5, 77.5], bull: [84.5, 85.5, 86.0] };
  D.population.ru = { hist: [146.6, 142.8, 146.7, 146.0], base: [144.0, 139.0, 133.0], bear: [142.5, 134.0, 125.0], bull: [145.0, 142.0, 138.0] };
  D.oadr.de = { hist: [26.8, 33.7, 36.9, 40.0], base: [46.0, 52.0, 53.0], bear: [47.0, 54.0, 57.0], bull: [45.0, 50.0, 50.0] };
  D.oadr.ru = { hist: [18.5, 19.5, 25.5, 29.0], base: [32.0, 34.0, 40.0], bear: [33.0, 36.0, 43.0], bull: [31.5, 33.0, 38.0] };
  D.pensionSpend.de = { hist: [10.4, 10.0, 10.3, 10.5], base: [11.0, 11.5, 11.6], bear: [11.2, 12.2, 12.6], bull: [10.8, 11.1, 11.0] };
  D.pensionSpend.ru = { hist: [5.0, 8.5, 7.3, 5.2], base: [5.4, 6.0, 6.5], bear: [5.6, 6.6, 7.5], bull: [5.3, 5.8, 6.0] };
  D.gdpcap2026.de = 78.7;
  D.gdpcap2026.ru = 52.6;
  D.gdpGrowth.de = { bear: [0.3, 0.2], base: [0.8, 0.9], bull: [1.2, 1.6] };
  D.gdpGrowth.ru = { bear: [0.0, 0.5], base: [1.0, 1.2], bull: [1.8, 2.0] };
  D.debt.de = { now: 64.6, base: [72, 80, 88], bear: [75, 92, 110], bull: [70, 72, 70] };
  D.debt.ru = { now: 19.3, base: [25, 35, 45], bear: [30, 50, 70], bull: [22, 28, 32] };
  D.migration.de = { now: 2.8, base: 3.0, bear: 1.5, bull: 4.5 };
  D.migration.ru = { now: 0.5, base: 1.5, bear: 0.0, bull: 3.0 };
  D.foreignBorn.de = { now: 19.5, base: 25, bear: 23, bull: 28 };
  D.foreignBorn.ru = { now: 8, base: 8, bear: 7, bull: 10 };
  D.tfr.de = { now: 1.32, base: 1.38, bear: 1.20, bull: 1.55 };
  D.tfr.ru = { now: 1.37, base: 1.35, bear: 1.20, bull: 1.55 };
  D.lifeExp.de = { now: 81.4, base: 84.3, bear: 83.3, bull: 85.3 };
  D.lifeExp.ru = { now: 71.3, base: 75.0, bear: 72.0, bull: 77.0 };
  D.medianAge.de = { now: 45.0, base: 47.5, bear: 49.0, bull: 46.5 };
  D.medianAge.ru = { now: 40.7, base: 44.0, bear: 45.5, bull: 43.0 };
  D.defence.de = { now: 2.8, base: 3.5, bear: 3.0, bull: 3.5 };
  D.defence.ru = { now: 7.5, base: 4.5, bear: 7.0, bull: 3.0 };
  D.pensionStress.de = { now: 6, base: 7, bear: 8, bull: 5 };
  D.pensionStress.ru = { now: 6, base: 6, bear: 8, bull: 5 };

  D.pensionFacts.de = [
    'Pay-as-you-go statutory scheme. The contribution rate is 18.6%, projected at 19.9% in 2030 and 21.0% in 2040 (Rentenversicherungsbericht 2026).',
    'The replacement floor (Haltelinie) holds the pension level at 48% of average earnings until 2031; it then falls to 46.4% by 2040.',
    'Federal money flowing into the scheme was about €117bn in 2025, roughly a quarter of the federal budget. Civil-service pensions come on top.',
    'Statutory spending is 10.2% of GDP (2022), projected at 11.0–11.4% to 2070 (Ageing Report 2024). The retirement age reaches 67 in 2031; whether it then follows life expectancy is the unanswered question.',
  ];
  D.pensionFacts.ru = [
    'Average pension ₽25,480 a month (October 2026), roughly a quarter of the average wage.',
    'Retirement age rising until 2028 to 65 for men and 60 for women; in 2026 it is 64 and 59. Male life expectancy fell to 65.3 in 2025, so many men barely reach it.',
    'Pensions run through the Social Fund at about 5% of GDP. Wartime inflation has kept that ratio down by eroding benefits.',
    'The National Wealth Fund is down to about 5.6% of GDP (November 2026) after paying for war deficits, so the buffer for the ageing of the 2030s is thin.',
  ];

  D.deps.de = {
    now: { energy: 7, food: 3, minerals: 9, chips: 7, manufacturing: 4, pharma: 5, software: 8, cloud: 8, defence: 6, finance: 3, markets: 7 },
    y2050: { energy: 5, food: 3, minerals: 8, chips: 6, manufacturing: 4, pharma: 4, software: 7, cloud: 7, defence: 4, finance: 3, markets: 6 },
  };
  D.deps.ru = {
    now: { energy: 0, food: 1, minerals: 3, chips: 9, manufacturing: 7, pharma: 6, software: 5, cloud: 4, defence: 0, finance: 7, markets: 8 },
    y2050: { energy: 0, food: 1, minerals: 3, chips: 8, manufacturing: 7, pharma: 5, software: 4, cloud: 4, defence: 0, finance: 6, markets: 8 },
  };
  D.depNotes.de = {
    energy: 'No Russian gas since 2022. 2025 imports came from Norway (44%), the Netherlands (24%) and Belgium (21%), much of it LNG. Fossil fuels are still about 77% of primary energy.',
    food: 'Largely self-sufficient in staples; a net importer of fruit, vegetables and feed.',
    minerals: 'Like Austria it relies on China for magnets, battery materials and many refined metals, and the car industry feels it first.',
    chips: 'Strong in power and automotive chips (Infineon, Bosch). The TSMC-led fab in Dresden helps with mid-range nodes, but there is no leading-edge production.',
    manufacturing: 'Still Europe\'s industrial core, but more and more inputs and whole components come from China.',
    pharma: 'Strong research industry, but generic APIs are imported.',
    software: 'SAP is the one European software giant. Everything else, from office software to phones, is American.',
    cloud: 'SAP, T-Systems and Schwarz Digits offer sovereign cloud, but the hyperscalers dominate.',
    defence: 'The Bundeswehr is rebuilding fast (190,600 soldiers, target 260,000 plus 200,000 reserves by 2035). The nuclear umbrella is American.',
    finance: 'Uses the euro and has deep savings, but its banks are weak.',
    markets: 'The most export-dependent large economy of the six. The US and China are its two largest markets outside the EU, and both are turning protectionist.',
  };
  D.depNotes.ru = {
    energy: 'A major exporter of oil, gas, coal and uranium. Energy is its leverage, not its weakness.',
    food: 'The world\'s largest wheat exporter.',
    minerals: 'Mines most of what it needs (nickel, palladium, titanium, rare-earth deposits) but has little refining for some, and that refining runs through China.',
    chips: 'Almost no modern fabrication. China supplied about 90% of its sanctioned technology imports in 2025.',
    manufacturing: 'Cars, machine tools and electronics now come overwhelmingly from China. "Import substitution" mostly means substituting Chinese imports for Western ones.',
    pharma: 'Domestic generics, imported substances and equipment.',
    software: 'Domestic substitutes (Astra Linux, 1C, Yandex) are real but thin; pirated Western software fills the gaps.',
    cloud: 'Its own providers (Yandex Cloud, VK, Sber) are far behind in AI compute.',
    defence: 'Self-reliant, buying drones and shells from Iran and North Korea at the margin.',
    finance: 'Cut off from SWIFT and the dollar system, it settles trade in yuan through a handful of Chinese banks that can stop at any time.',
    markets: 'Its oil goes to China and India at a discount. It sells to the few buyers who are willing.',
  };

  D.families.de = {
    p50: {
      parents: 40, kids: 1.7, net: 66000, gross: 95000,
      housing: 17500, perKid: 1500, foodAdults: 5500, foodPerKid: 2400, transport: 6500, health: 700, other: 9000, elder: 0,
      wealth: 95000, sqm: 95, hours: 2950, leave: 39, replacement: 55, retireAge: 67,
    },
    top5: {
      parents: 43, kids: 2.0, net: 150000, gross: 250000,
      housing: 32000, perKid: 6000, foodAdults: 9000, foodPerKid: 3200, transport: 12000, health: 4500, other: 19000, elder: 0,
      wealth: 1800000, sqm: 170, hours: 3400, leave: 39, replacement: 40, retireAge: 65,
    },
  };
  D.families.ru = {
    p50: {
      parents: 38, kids: 1.8, net: 1600000, gross: 1840000,
      housing: 420000, perKid: 70000, foodAdults: 260000, foodPerKid: 100000, transport: 130000, health: 50000, other: 190000, elder: 40000,
      wealth: 4500000, sqm: 60, hours: 3900, leave: 34, replacement: 35, retireAge: 65,
    },
    top5: {
      parents: 42, kids: 2.0, net: 7000000, gross: 8100000,
      housing: 1500000, perKid: 600000, foodAdults: 600000, foodPerKid: 200000, transport: 450000, health: 250000, other: 800000, elder: 150000,
      wealth: 60000000, sqm: 120, hours: 4300, leave: 34, replacement: 15, retireAge: 63,
    },
  };
  D.familyPaths.de = {
    bear: { g: [0.1, 0.5], drag: 4.5, wealthG: [0.7, 1.2], hours: -2, rep: [45, 34], retire: 69 },
    base: { g: [0.7, 1.0], drag: 2.5, wealthG: [1.5, 2.0], hours: -6, rep: [50, 38], retire: 68 },
    bull: { g: [1.2, 1.6], drag: 1.5, wealthG: [2.0, 2.6], hours: -12, rep: [53, 40], retire: 67 },
    housingPrem: 0.3, healthPrem: 0.5, kidPrem: 0.3, lifePrem: [0, 5],
  };
  D.familyPaths.ru = {
    bear: { g: [0.0, 0.8], drag: 3.0, wealthG: [0.0, 1.0], hours: 0, rep: [25, 12], retire: 67 },
    base: { g: [1.0, 1.6], drag: 1.5, wealthG: [1.5, 2.5], hours: -4, rep: [30, 15], retire: 66 },
    bull: { g: [2.0, 2.6], drag: 1.0, wealthG: [2.5, 3.5], hours: -8, rep: [35, 18], retire: 65 },
    housingPrem: 0.3, healthPrem: 0.8, kidPrem: 0.3, lifePrem: [0, 6],
  };
  D.kin.de = { y2026: { gp: 1.60, pc: 1.55, v: 0.55, gap1: 28, gap0: 26 }, y2050: { gp: 1.55, v: 0.55, gap1: 30, gap0: 28 } };
  D.kin.ru = { y2026: { gp: 1.85, pc: 1.60, v: 0.45, gap1: 24, gap0: 23 }, y2050: { gp: 1.60, v: 0.45, gap1: 27, gap0: 24 } };

  D.vignettes.de = {
    p50: {
      y2026: {
        who: 'Julia (39), an industrial clerk at a supplier to the car industry, and Tobias (41), a train driver at Deutsche Bahn, in Kassel. Two kids, 6 and 9.',
        text: '€1,150 a month in rent for 92 m², a VW Golf and two Deutschlandtickets. Kita fees were modest, and the primary school offers all-day care from 2026. Holidays on the Baltic or Mallorca. Julia\'s job feels less safe every year because the car suppliers keep cutting. The statutory pension promises 48% of average earnings, which everyone knows is not enough, and Riester never took off. Both sets of grandparents are nearby and retired.',
      },
      y2050: {
        who: 'Their son Jonas (40), a grid and heat-pump technician, and Aylin (38), a teacher whose grandparents came from Turkey. Two kids.',
        text: 'Real income is up about a fifth. Contributions for pension, health and long-term care take a much bigger bite, and the retirement age is 68 and climbing. Jonas did his Wehrdienst at 18, and the Bundeswehr is a normal employer now. Power is mostly renewable and cheaper than in the 2020s. The car industry is smaller and partly Chinese-owned. The grandparents are in their late sixties and healthy; the care-home bill for great-grandma is the family\'s biggest worry.',
      },
    },
    top5: {
      y2026: {
        who: 'Christina (43), a partner at a Munich law firm, and Stefan (45), a director at Siemens, in Munich-Bogenhausen. Two kids, 10 and 13.',
        text: 'A €1.9m flat with a large mortgage, private health insurance, Gymnasium plus tutors. Taxes and contributions take over 40% but cap out, and capital gains are taxed at a flat 25%. The real wealth plan is the inheritance from parents in Baden-Württemberg, because German inheritance tax largely spares family homes and businesses.',
      },
      y2050: {
        who: 'Their daughter (43), CTO of a defence-AI company in Munich, and her husband (45), a cardiologist. Two kids.',
        text: 'Munich became Europe\'s defence and deep-tech hub, and equity in that boom is where top-end wealth came from. Two inheritances landed on one person. The political fight of the 2040s was whether Germany would finally tax wealth to pay for ageing. It did, mildly.',
      },
    },
  };
  D.vignettes.ru = {
    p50: {
      y2026: {
        who: 'Anna (37), a nurse, and Dmitry (39), a foreman at a metallurgical plant in Yekaterinburg. Two kids, 5 and 11.',
        text: 'A 60 m² flat on a subsidised family mortgage, with maternity capital as the down payment. Wartime labour shortages pushed wages up fast; prices followed, and the key rate reached 21%. Dmitry\'s plant runs on defence orders. Holidays in Sochi or Turkey, because Europe is out of reach. His cousin signed a contract for the front for the bonus and did not come back. The grandparents get about ₽25,000 a month and help with the children.',
      },
      y2050: {
        who: 'Their son Artyom (40), an engineer at a plant assembling Chinese-designed machinery, and his wife (37), an accountant. One child, maybe two.',
        text: 'Russia is poorer than it would have been, older, and dependent on China, but stable the way tired countries are. Male life expectancy recovered only slowly; many of Artyom\'s classmates lost their fathers young. The pension will replace about a third of his wage, from age 66. The inherited flat is the family\'s real safety net.',
      },
    },
    top5: {
      y2026: {
        who: 'Ekaterina (40), product director at a Moscow fintech, and Alexei (42), a lawyer for state energy companies, in Moscow. Two kids, 8 and 12.',
        text: 'Top-tier incomes in a booming wartime capital: a large flat, a dacha, a private school, a driver. Savings are in rubles and yuan, because dollar and euro accounts became dangerous. They have a second passport they do not talk about. Their wealth depends on staying on the right side of the state.',
      },
      y2050: {
        who: 'Their son (42), who runs a logistics company on the China trade, and his wife (40). Two kids.',
        text: 'Moscow is rich, with Russian and Chinese money mixed together; the rest of the country much less so. Assets were seized and redistributed twice in his lifetime, so the family keeps property in several places and keeps its head down. Nowhere else on this page is the top 5% further from the middle.',
      },
    },
  };

  // war
  D.war.countries.de = { role: 'Rear base and transit', gdpHit: 8, scar: 4.0, defence: 6, postDefence: 4.0, support: 3, inflation: 9,
    deaths: 8, refugees: 6, birthDrop: 10, served: 35, wealthHit: [14, 28], repCut: 5, retire: 1, oldDeaths: 2 };
  D.war.countries.ru = { role: 'Attacker', gdpHit: 11, scar: 10, defence: 10, postDefence: 6, support: 3, inflation: 15,
    deaths: 160, refugees: 0, emigration: 3, birthDrop: 15, served: 45, wealthHit: [25, 40], repCut: 8, retire: 1, oldDeaths: 4 };
  D.war.us.full.russia = { scar: 4, deaths: 1.3 };
  D.war.us.partial.russia = { scar: 0, deaths: 1 };
  D.war.us.out.russia = { scar: -3, deaths: 0.8 };
  D.war.china.neutral.russiaScar = 0;
  D.war.china.backs.russiaScar = -3;
  D.war.birthRate.de = 8.3;
  D.war.birthRate.ru = 8.4;
  D.war.vignettes.de = {
    p50: 'Jonas was 20 when the war began. Within months the voluntary Wehrdienst became compulsory, and he spent two years in a logistics battalion moving NATO convoys east from Bremerhaven. Drones hit rail yards and the Rhine bridges, there were rolling blackouts the first winter, and inflation reached twelve per cent. Aylin\'s brother was wounded with the armoured brigade in Lithuania. The 2040s were the decade of paying it back: a war surcharge on income tax, and the pension at 69.',
    top5: 'Defence was Germany\'s growth industry and Munich its capital; the daughter\'s company tripled in size during the war. A levy on large estates and a higher top rate took much of that back. The family house is intact. Its faith in the old Germany of peace and exports is not.',
  };
  D.war.vignettes.ru = {
    p50: 'Artyom was 21 when the second, bigger mobilisation came, and he spent three years as a sapper. His best friend and his uncle did not come back. At home there was rationing in all but name, inflation above twenty per cent, and another wave of emigration. The war ended without a victory parade, and the sanctions stayed.',
    top5: 'Half the family\'s assets were frozen in the West, and the other half taxed or "invited" into state projects. The son spent the war in Dubai and came back to run his father\'s business through Chinese partners. Moscow kept its restaurants open while the regions paid in sons.',
  };

  D.sources.push(
    ['Destatis, Birth rate 2025: 1.32 children per woman', 'https://www.destatis.de/DE/Presse/Pressemitteilungen/2026/07/PD26_230_12.html'],
    ['Destatis, Net immigration 2025: 235,000', 'https://www.destatis.de/DE/Presse/Pressemitteilungen/2026/06/PD26_184_12411.html'],
    ['Destatis, Old-age ratio (65+ per 100 aged 20–64)', 'https://www.destatis.de/DE/Themen/Querschnitt/Demografischer-Wandel/Aspekte/demografie-altenquotient.html'],
    ['Destatis, 16th coordinated population projection', 'https://www.destatis.de/DE/Themen/Gesellschaft-Umwelt/Bevoelkerung/Bevoelkerungsvorausberechnung/annahmen_ergebnisse_16te_kBv.html'],
    ['Destatis, Life expectancy 2025', 'https://www.destatis.de/DE/Presse/Pressemitteilungen/2026/07/PD26_236_12621.html'],
    ['BMAS, Rentenversicherungsbericht 2026', 'https://www.bmas.de/SharedDocs/Downloads/DE/Rente/rentenversicherungsbericht-2026.pdf'],
    ['European Commission, 2024 Ageing Report, Germany country fiche', 'https://economy-finance.ec.europa.eu/document/download/e8f41d38-6d27-45b4-8919-c9348720fcfc_en?filename=2024-ageing-report-country-fiche-Germany.pdf'],
    ['Bundesbank, Household wealth survey 2023 (median €103,200)', 'https://publikationen.bundesbank.de/publikationen-en/reports-studies/monthly-reports/household-wealth-and-finances-in-germany-results-of-the-2023-household-wealth-survey-954660'],
    ['European Commission, Autumn 2026 forecast for Germany', 'https://economy-finance.ec.europa.eu/economic-surveillance-eu-member-states/country-pages/germany/economic-forecast-germany_en'],
    ['Bundeswehr, Personnel figures (Oct 2026)', 'https://www.bundeswehr.de/de/organisation/zahlen-daten-fakten/personalzahlen-bundeswehr'],
    ['Reuters, Germany\'s gas supply in numbers (Feb 2026)', 'https://www.reuters.com/business/energy/germanys-gas-supply-numbers-2026-02-02/'],
    ['SIPRI, Military spending in Russia\'s budget for 2026', 'https://www.sipri.org/publications/2026/sipri-insights-peace-and-security/budget-fifth-year-war-military-spending-russias-budget-2026'],
    ['Meduza / Mediazona, Russian military deaths by Sept 2026', 'https://meduza.io/en/feature/2026/11/23/more-than-700-000-russian-troops-died-in-the-war-in-ukraine-by-late-september-2026-meduza-and-mediazona-estimate'],
    ['BBC, Russia\'s own figures show nearly 500,000 lost (Nov 2026)', 'https://www.bbc.co.uk/news/articles/cmx27g533zwyo'],
    ['bne IntelliNews, Russian male life expectancy falls to 65.3', 'http://www.intellinews.com/russian-men-s-life-expectancy-falls-to-65-3-years-as-war-deaths-deepen-labour-shortage-489141'],
    ['TASS, Average pension ₽25,480 (Oct 2026)', 'http://tass.ru/obschestvo/28295465'],
    ['BOFIT, Russia\'s military spending has depleted its savings (Nov 2026)', 'https://www.bofit.fi/en/monitoring/weekly/2026/vw202647_1'],
    ['Russian Ministry of Finance, National Wealth Fund (Nov 2026)', 'https://minfin.gov.ru/ru/perfomance/nationalwealthfund/news?id_57=317973-informatsionnoe_soobshchenie_o_rezultatakh'],
    ['The Bell, Russia\'s 650,000 wartime émigrés', 'https://en.thebell.io/russias-650-000-wartime-emigres'],
    ['DW, How China became Russia\'s economic lifeline (2026)', 'https://www.dw.com/en/china-russia-economy-trade-sanctions-iran-strait-of-hormuz-technology-oil/a-77193402'],
    ['Kiel Report No. 9, The state of the Russian economy (June 2026)', 'https://www.kielinstitut.de/fileadmin/Dateiverwaltung/IfW-Publications/fis-import/3d87c36f-c2f7-46a6-aedb-8c03627a224a-Endgame_The-State-of-the-Russian-Economy-Kiel_Report_No_9-english-Version.pdf'],
    ['Meduza, Family mortgage tied to number of children (Sept 2026)', 'https://meduza.io/en/news/2026/09/24/russia-ties-family-mortgage-rates-to-the-number-of-children-in-moscow-the-rate-for-one-child-families-doubles-to-12-on-october-1'],
  );
})(window.DATA);

// ==========================================================================
// AI: recursive self-improvement, dependency and catching up.
// Everything here is an overlay on top of the base growth paths, which
// already assume AI is a modest tailwind (IMF-style).  'frontier' is the
// extra growth per head a country that owns and fully uses the technology
// would get, in percentage points a year.  Each country captures a share of
// that, with a lag; some of what it captures is paid abroad as rents.
// ==========================================================================
(function (D) {
  D.ai = {
    defaults: { path: 'none', rsiYear: 2030, europe: 'rent', access: 'open' },
    europeIds: ['at', 'de', 'uk'],
    gpt: { max: 0.8, full: 2036 },          // electricity-like: ramps to +0.8pp a year by 2036
    // a normal technology diffuses: followers' share converges on this by 2048
    convergeTo: { us: 1.0, cn: 0.9, uk: 0.85, de: 0.85, at: 0.85, ru: 0.4 },
    rsi: { max: 3.0, tau: 3 },              // on top, once AI improves AI: up to +3pp more
    capture: { us: 1.0, cn: 0.85, uk: 0.6, de: 0.5, at: 0.45, ru: 0.25 },
    rsiCapture: { us: 1.0, cn: 0.9, uk: 0.9, de: 0.9, at: 0.9, ru: 0.7 },   // compute scarcity bites followers
    lag: { us: 0, cn: 0.5, uk: 1, de: 1.5, at: 2, ru: 3 },                 // years behind the frontier
    leak: { us: [0, 0], cn: [0.05, 0.08], ru: [0.15, 0.2] },               // share of gains paid abroad [normal, RSI]
    usRentInflow: 0.05,                                                     // the owner earns rents from everyone else
    strategies: {
      rent:  { label: 'rent it', capture: 0, lag: 0, leak: [0.2, 0.3], cost: 0, lateBonus: 0 },
      adopt: { label: 'adopt fast', capture: 0.15, lag: -1, leak: [0.2, 0.3], cost: 0, lateBonus: 0 },
      build: { label: 'build its own stack', capture: 0, lag: 0.5, leak: [0.08, 0.12], cost: 0.15, lateBonus: 0.12 },
      both:  { label: 'build and adopt', capture: 0.15, lag: -0.5, leak: [0.1, 0.15], cost: 0.2, lateBonus: 0.1 },
    },
    // open weights keep pace: followers realise more and rents are competed away
    commodity: { capture: 0.15, leakFactor: 0.4, usInflow: 0.01 },
    tiered: { at: 0.12, de: 0.05, uk: 0.03 },   // capture lost if the US rations compute and models to allies (x1.5 under RSI)
    share: { gpt: [0.85, 1.1], rsi: [0.5, 1.3] },   // how much of the gain reaches the p50 / top-5% family
    redistribution: { at: 0.2, de: 0.2, uk: 0.1, us: 0, cn: 0.1, ru: -0.1 },
    hours: { gpt: -0.04, rsi: -0.15 },
  };

  // GDP per head relative to the United States, % (Maddison Project
  // Database 2023, 2011 dollars).  The page extends each line from 2022 with
  // the model's growth paths.
  D.history = {"uk": [[1820, 123.6], [1850, 119.3], [1870, 121.4], [1890, 102.7], [1913, 81.2], [1929, 73.4], [1950, 72.6], [1960, 76.3], [1973, 72.1], [1990, 70.8], [2000, 69.6], [2008, 72.1], [2019, 69.3], [2022, 65.7]], "de": [[1820, 76.3], [1850, 62.7], [1870, 61.0], [1890, 58.1], [1913, 57.5], [1929, 54.0], [1950, 40.6], [1960, 68.0], [1973, 71.7], [1990, 68.7], [2000, 72.7], [2008, 81.0], [2019, 82.8], [2022, 79.8]], "at": [[1820, 72.6], [1850, 72.4], [1870, 61.8], [1890, 58.4], [1913, 54.6], [1929, 49.3], [1950, 38.8], [1960, 57.5], [1973, 67.3], [1990, 72.8], [2000, 75.8], [2008, 81.5], [2019, 77.0], [2022, 74.9]], "ru": [[1870, 16.4], [1890, 11.5], [1913, 11.5], [1929, 10.9], [1950, 21.7], [1960, 30.8], [1973, 39.4], [1990, 33.5], [2000, 23.0], [2008, 42.9], [2019, 44.7], [2022, 43.5]], "cn": [[1820, 33.0], [1850, 23.6], [1870, 19.7], [1890, 14.5], [1913, 9.7], [1929, 8.4], [1950, 5.2], [1960, 5.9], [1973, 5.7], [1990, 8.1], [2000, 10.3], [2008, 16.3], [2019, 29.9], [2022, 32.9]]};
  D.eras = [
    { from: 1825, to: 1870, label: 'railways' },
    { from: 1880, to: 1930, label: 'electricity' },
    { from: 1950, to: 1973, label: 'post-war catch-up' },
    { from: 1995, to: 2010, label: 'ICT' },
    { from: 2023, to: 2050, label: 'AI' },
  ];

  D.sources.push(
    ['METR, Independent assessment of AI R&D acceleration at Anthropic (Nov 2026)', 'https://metr.org/blog/2026-11-05-anthropic-ai-rd-acceleration-assessment'],
    ['METR, Q4 2026 capability update (time horizons doubling every ~3.6 months)', 'https://metr.org/blog/2026-11-20-q4-2026-capability-update'],
    ['Forecasting Research Institute, How close is recursive self-improvement? (Nov 2026)', 'https://forecastingresearch.org/research/recursive-self-improvement'],
    ['The Register / Epoch AI, Chinese open-weight models about six months behind (Dec 2026)', 'https://www.theregister.com/ai-and-ml/2026/12/04/chinese-open-weight-models-now-about-six-months-behind-the-leaders/5314471'],
    ['European Commission, Europe\'s Industrial AI Opportunity (Nov 2026)', 'https://commission.europa.eu/document/download/7a11c4a5-aaa7-43e5-a857-f38b14b0f3df_en'],
    ['Epoch AI, The US hosts the majority of GPU cluster performance (2025)', 'https://epoch.ai/data-insights/ai-supercomputers-performance-share-by-country'],
    ['European Commission, 2027 European Macroeconomic Report (AI investment)', 'https://economy-finance.ec.europa.eu/document/download/bad019f3-3837-44c0-9845-be37eec4b8ad_en?filename=ip349_en.pdf'],
    ['OECD Economic Outlook 2026/2, Adopting AI', 'https://www.oecd.org/en/publications/oecd-economic-outlook-volume-2026-issue-2_7d1b78b8-en/full-report/adopting-artificial-intelligence-from-technological-promise-to-economic-gains_0eaa0e7c.html'],
    ['Federal Register, rescission of the AI Diffusion Rule and remote-access controls (Nov 2026)', 'https://www.govinfo.gov/content/pkg/FR-2026-11-19/html/2026-23529.htm'],
    ['RAND (Heim), Understanding the AI Diffusion Framework (2025)', 'https://www.rand.org/pubs/perspectives/PEA3776-1.html'],
    ['Reuters, Mistral hits $24 billion valuation (Sept 2026)', 'https://www.reuters.com/world/europe/french-ai-company-mistral-hits-24-billion-valuation-funding-round-2026-09-08'],
    ['Agence Europe, AI Gigafactories tender postponed again (Nov 2026)', 'https://agenceurope.eu/en/bulletin/article/13991/24/ai-gigafactories-eurohpc-postpones-tender-submission-deadline-to-30-december'],
    ['ACM, The ASML monopoly in EUV lithography (2026)', 'https://dl.acm.org/doi/full/10.1145/3838602'],
    ['Acemoglu, The simple macroeconomics of AI (Economic Policy, 2024)', 'https://academic.oup.com/economicpolicy/article/40/121/13/7728473'],
    ['Epoch AI, GATE: modeling the trajectory of AI and automation', 'http://epoch.ai/blog/announcing-gate'],
    ['Bolt & van Zanden, Maddison Project Database 2023', 'https://doi.org/10.34894/INZBF2'],
    ['David, The Dynamo and the Computer (AER 1990)', 'https://gwern.net/doc/economics/automation/1990-david.pdf'],
    ['van Ark, O\'Mahony & Timmer, The productivity gap between Europe and the US (JEP 2008)', 'https://www.aeaweb.org/articles?id=10.1257/jep.22.1.25'],
    ['Comin & Hobijn, An exploration of technology diffusion (AER 2010)', 'https://www.aeaweb.org/articles?id=10.1257/aer.100.5.2031'],
    ['Ding, Technology and the Rise of Great Powers (Princeton 2024)', 'https://press.princeton.edu/books/paperback/9780691260341/technology-and-the-rise-of-great-powers'],
    ['Gerschenkron, Economic Backwardness in Historical Perspective (1962)', 'https://archive.org/stream/in.ernet.dli.2015.132340/2015.132340.Economic-Backwardness-In-Historical-Perspective_djvu.txt'],
    ['Crafts, Social savings as a measure of the contribution of a new technology (LSE)', 'https://www.lse.ac.uk/asset-library/information/0604nickcrafts.pdf'],
  );
})(window.DATA);

// ==========================================================================
// Russia and Austria.  The rest of the page treats Austria as a bystander,
// even in the European war.  This overlay lets Russia target it: a sustained
// hybrid campaign, or limited direct strikes (missiles, drones, sabotage).
// A ground invasion is not modelled: Austria borders no Russian-held
// territory, and every route runs through NATO.
// gdpHit: peak loss of GDP per head (%); scar: still lost in 2050 before the
// aftermath; years: how long the pressure lasts; deficit: extra borrowing
// per year (% of GDP) for protection, repairs and support; defence: % of GDP
// while it lasts.  Aftermath: Austria stays neutral (risk premium, investors
// wary) or joins NATO (commits to more defence, risk premium falls).
// ==========================================================================
(function (D) {
  D.austria = {
    defaults: { mode: 'none', year: 2029, after: 'neutral' },
    modes: {
      none: { label: 'not targeted' },
      hybrid: { label: 'hybrid campaign', years: 6, gdpHit: 0.8, scar: 0.6, defence: 2.0, deficit: 0.4, inflation: 1,
                deaths: 8, emigrants: 0, wealthHit: [1, 3], repCut: 0, served: 0, security: 300 },
      strikes: { label: 'direct strikes', years: 2, gdpHit: 6, scar: 2.5, defence: 3.0, deficit: 4.0, inflation: 7,
                 deaths: 400, emigrants: 15000, wealthHit: [6, 12], repCut: 2, served: 60, security: 800 },
    },
    after: {
      neutral: { label: 'stays neutral', scar: 0.8, postDefence: { hybrid: 2.0, strikes: 2.3 } },
      nato: { label: 'joins NATO', scar: -0.8, postDefence: { hybrid: 3.0, strikes: 3.0 } },
    },
    vignettes: {
      hybrid: {
        p50: 'The campaign never had a single day you could point to. In its first winter the power went out in half of Upper Austria for a night, and nobody could say for certain why. Two years later hospital IT in Linz was down for a week. Fake evacuation texts, a railway signal fire on the Westbahn, drones over the Danube power plants. Lena\'s insurance now covers "hybrid events". Every election came with a flood of fabricated videos. The tax for the new Cyber and Drone Defence Corps is on every payslip.',
        top5: 'The firm moved its data out of Vienna to a Frankfurt data centre after the second ransomware attack and now pays for its own security team. Vienna is still beautiful and still full of diplomats, but international organisations have quietly moved departments to Geneva and The Hague.',
      },
      strikes: {
        p50: 'On a February night, cruise missiles and drones hit the Baumgarten gas hub, two Danube power plants and the rail yards in Linz and Villach. Moscow\'s statement called them "military logistics of a non-neutral state". Linz had no heating for five days. Emir\'s Miliz company was called up for eight months to guard substations. Seventy people died that first night, most of them in Linz; about four hundred over the months of strikes and sabotage that followed. The EU invoked Article 42.7 for the first time with real consequences: German and Italian air defence moved in within a week.',
        top5: 'Property prices in Vienna fell by a fifth in a year, and two family-owned firms in the network moved their holding companies to Munich. What came after mattered more than the attack: whether Austria stayed alone, with a risk premium on everything it borrowed, or joined the alliance that had defended its airspace anyway.',
      },
    },
  };
  D.sources.push(
    ['ORF, Austria expels four Russian diplomats (Oct 2026)', 'https://orf.at/stories/3445732'],
    ['Vindobona, Russian ambassador dismisses Austria\'s role; embassy in Kyiv damaged (Nov 2026)', 'https://www.vindobona.org/article/russian-ambassador-dismisses-austria-rsquo-s-role-as-a-mediator'],
    ['The Insider, One in six Russian diplomats in Austria tied to intelligence (Aug 2026)', 'https://theins.press/en/news/295890'],
    ['Reuters, Ex-intelligence officer Ott guilty of spying for Russia (May 2026)', 'https://www.reuters.com/world/austrian-court-finds-former-domestic-intelligence-officer-guilty-spying-2026-05-20'],
    ['EUobserver, Neutrality and apathy made Vienna a hub for Russian spies (2026)', 'https://euobserver.com/223717/interview-neutrality-and-apathy-made-vienna-into-hub-for-russia-spies-austrian-expert-says'],
    ['Militär Aktuell, Austrian Defence Monitor: 14 of 23 goals missed (Oct 2026)', 'https://militaeraktuell.at/en/austrian-defence-monitor-austria-falls-short-on-14-of-23-defense-goals'],
    ['Adria Defense, Austria\'s €2.5bn medium-range air defence decision (2026)', 'https://www.adriadefense.com/austrias-eur2-5b-air-defense-race-who-can-challenge-iris-t'],
    ['BMI, Whole-of-government drone protection strategy (Nov 2026)', 'https://www.bmi.gv.at/newsf38d.html'],
    ['Defense News, Austria torn over neutrality and NATO (transit figures)', 'https://www.defensenews.com/global/europe/2025/07/31/austria-is-torn-over-age-old-question-of-neutrality-and-nato/'],
    ['IISS, Russia\'s unconventional war on Europe: sabotage, deterrence and scenarios (Nov 2026)', 'https://www.iiss.org/research-paper/2026/11/russias-unconventional-war-on-europe-sabotage-deterrence-and-future-scenarios'],
    ['PISM, Breaking the dependency: a shift in Austria\'s policy towards Russia (Aug 2026)', 'https://pism.pl/publications/breaking-the-dependency-a-shift-in-austrias-policy-towards-russia'],
    ['Irish Times, EU considers NATO-style joint responses to hybrid attacks (Sept 2026)', 'https://www.irishtimes.com/world/europe/2026/09/28/eu-countries-consider-nato-style-joint-responses-to-russian-hybrid-attacks'],
    ['Nordic Journal of European Law, The EU\'s mutual defence clause, Article 42(7)', 'https://journals.lub.lu.se/njel/article/download/28035/24625/76783'],
  );
})(window.DATA);

// ==========================================================================
// Putting odds on it: where the sliders start.  Round numbers, not a
// forecast; the reader sets them.
// ==========================================================================
(function (D) {
  D.outlook = {
    odds: { war: 10, rsi: 25, gpt: 50, hybrid: 50, strikes: 5 },   // per cent
    scenarioWeights: { bear: 0.25, base: 0.5, bull: 0.25 },
  };
})(window.DATA);

// ==========================================================================
// Colours.  The page sets each as --c-KEY (light and dark theme in one);
// text, charts and tables refer to them as var(--c-KEY).
// ==========================================================================
window.DATA.colors = {
  // one ink per country, chosen to sit on the paper
  at: 'light-dark(#a8321f, #f07a62)',
  us: 'light-dark(#28507a, #82b1e0)',
  uk: 'light-dark(#2f6b52, #79c7a2)',
  cn: 'light-dark(#b07a0c, #e8b84a)',
  de: 'light-dark(#3d3a36, #cfc8bc)',
  ru: 'light-dark(#6a3d8f, #c49be6)',
  // the Austria scenarios: shades of Austria's ink
  k1: 'light-dark(#d98a74, #f6b3a2)',
  k2: 'light-dark(#8f6a5e, #c8a79c)',
  k3: 'light-dark(#a8321f, #f07a62)',
  k4: 'light-dark(#4b2a1c, #e8d5b7)',
  // better and worse
  up: 'light-dark(#2f6b52, #79c7a2)',
  down: 'light-dark(#a8321f, #f07a62)',
  // the family budget
  housing: 'light-dark(#7a4a1e, #b98654)',
  kids: 'light-dark(#b97a3a, #d6a36d)',
  food: 'light-dark(#d5a96b, #8e6c46)',
  transport: 'light-dark(#a39377, #6d6253)',
  health: 'light-dark(#a8321f, #c4553f)',
  other: 'light-dark(#cbbd9f, #4c463d)',
  elder: 'light-dark(#5e3b18, #e3cba6)',
  free: 'light-dark(#2f6b52, #79c7a2)',
};
