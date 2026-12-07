// Europe at war: every input the page computes from.  Figures for 2026 are
// measured (the source is in the list at the end); everything after is the
// scenario.  The war is the one on /what-if/2050/ (Russia against European
// NATO members, from 2030, four years, no nuclear use), with the same
// parameters for Germany, Austria, the UK and Russia, and the EU added as a
// whole.  The United States and China are on the 2050 page too, and come
// with its parameters.  The dates of the war are fixed; what the US, China,
// Austria and AI do is not, nor what follows the armistice (a cold peace, a
// second war, a thaw) or whether China blockades Taiwan.

window.DATA = {
  asOf: 'December 2026',
  ids: ['eu', 'de', 'at', 'uk', 'ru', 'us', 'cn'],
  europe: ['eu', 'de', 'at', 'uk'],
  meta: {
    eu: { name: 'EU', long: 'European Union (27)', short: 'EU' },
    de: { name: 'Germany', long: 'Germany', short: 'DE' },
    at: { name: 'Austria', long: 'Austria', short: 'AT' },
    uk: { name: 'UK', long: 'United Kingdom', short: 'UK' },
    ru: { name: 'Russia', long: 'Russia', short: 'RU' },
    us: { name: 'US', long: 'United States', short: 'US' },
    cn: { name: 'China', long: 'China', short: 'CN' },
  },

  // The fixed timeline.  The war starts in March 2030 and the armistice is
  // signed in February 2034, so 2030 is a part year and 2034 starts with war.
  war: { start: 2030, years: 4 },

  // ------------------------------------------------------------------------
  // The path without the war (the base case of /what-if/2050/).  Keyed by
  // year and interpolated in between.
  // ------------------------------------------------------------------------
  base: {
    // millions
    pop: {
      eu: { 2026: 452.0, 2030: 452.5, 2040: 450.5, 2050: 446.5 },
      de: { 2026: 83.5, 2030: 83.6, 2040: 83.2, 2050: 82.0 },
      at: { 2026: 9.20, 2030: 9.28, 2040: 9.35, 2050: 9.33 },
      uk: { 2026: 69.5, 2030: 70.8, 2040: 72.6, 2050: 73.6 },
      ru: { 2026: 146.0, 2030: 144.0, 2040: 139.0, 2050: 133.0 },
      us: { 2026: 342.0, 2030: 345, 2040: 352, 2050: 356 },
      cn: { 2026: 1405, 2030: 1383, 2040: 1320, 2050: 1240 },
    },
    // GDP per head 2026, thousand international dollars (PPP).  The EU from
    // Germany's 116% of the EU average in PPS (Eurostat).
    gdpcap: { eu: 67.8, de: 78.7, at: 78.8, uk: 68.5, ru: 52.6, us: 95.2, cn: 31.8 },
    // real growth per head, % a year, linear from 2027 to 2050
    growth: { eu: [1.2, 1.0], de: [0.8, 0.9], at: [0.7, 1.0], uk: [1.1, 1.1], ru: [1.0, 1.2], us: [1.7, 1.2], cn: [4.4, 1.9] },
    // consumer prices, % a year
    infl: {
      eu: { 2026: 3.3, 2027: 3.2, 2028: 2.3, 2030: 2.0 },
      de: { 2026: 3.0, 2027: 2.9, 2028: 2.2, 2030: 2.0 },
      at: { 2026: 3.5, 2027: 3.0, 2028: 2.3, 2030: 2.0 },
      uk: { 2026: 3.6, 2027: 3.0, 2028: 2.3, 2030: 2.0 },
      ru: { 2026: 7.0, 2027: 5.0, 2028: 4.2, 2030: 4.0 },
      us: { 2026: 3.6, 2027: 3.0, 2028: 2.5, 2030: 2.2 },
      cn: { 2026: 0.9, 2027: 1.0, 2030: 1.5 },
    },
    // defence, % of GDP: the plans as they stand (NATO's 3.5% core by 2035;
    // Russia demobilises slowly after a freeze in Ukraine)
    def: {
      eu: { 2026: 2.4, 2030: 2.9, 2035: 3.3 },
      de: { 2026: 2.8, 2029: 3.5 },
      at: { 2026: 1.05, 2028: 1.05, 2032: 1.5, 2040: 1.8 },
      uk: { 2026: 2.6, 2027: 2.7, 2030: 3.0, 2035: 3.5 },
      ru: { 2026: 7.5, 2027: 7.0, 2028: 6.0, 2030: 5.0, 2032: 4.5 },
      us: { 2026: 3.4, 2028: 3.6, 2035: 3.2, 2050: 3.0 },
      cn: { 2026: 1.7, 2035: 2.0, 2050: 2.2 },
    },
    // general government debt, % of GDP
    debt: {
      eu: { 2026: 83.0, 2030: 86, 2040: 92, 2050: 98 },
      de: { 2026: 64.6, 2030: 72, 2040: 80, 2050: 88 },
      at: { 2026: 82.4, 2030: 84, 2040: 89, 2050: 95 },
      uk: { 2026: 102.0, 2030: 103, 2040: 115, 2050: 135 },
      ru: { 2026: 19.3, 2030: 25, 2040: 35, 2050: 45 },
      us: { 2026: 126.8, 2030: 133, 2040: 150, 2050: 168 },
      cn: { 2026: 104.4, 2030: 120, 2040: 145, 2050: 165 },
    },
    // thousands in uniform, active (plus conscripts in service)
    arms: {
      eu: { 2026: 1470, 2030: 1540, 2035: 1600 },
      de: { 2026: 190.6, 2029: 215, 2035: 260 },
      at: { 2026: 24, 2030: 26 },
      uk: { 2026: 138.7, 2030: 142 },
      ru: { 2026: 1550, 2028: 1450, 2032: 1300 },
      us: { 2026: 1330, 2030: 1340 },
      cn: { 2026: 2035, 2030: 2000, 2040: 1950 },
    },
    // net energy trade, % of GDP: negative is a bill, positive an income
    energy: {
      eu: { 2026: -2.0, 2027: -1.8, 2030: -1.5, 2035: -1.3, 2040: -1.0, 2050: -0.6 },
      de: { 2026: -2.4, 2027: -2.1, 2030: -1.8, 2040: -1.1, 2050: -0.6 },
      at: { 2026: -2.8, 2027: -2.5, 2030: -2.2, 2040: -1.4, 2050: -0.8 },
      uk: { 2026: -1.4, 2030: -1.2, 2040: -0.8, 2050: -0.4 },
      ru: { 2026: 10.5, 2030: 9.0, 2040: 7.5, 2050: 6.0 },
      us: { 2026: 0.5, 2030: 0.6, 2040: 0.5, 2050: 0.3 },
      cn: { 2026: -2.0, 2030: -1.7, 2040: -1.2, 2050: -0.8 },
    },
    // China's share of goods imports, % (the EU: of imports from outside the
    // EU).  None for China itself.
    china: {
      eu: { 2026: 21, 2030: 22, 2040: 21, 2050: 20 },
      de: { 2026: 12, 2030: 12, 2050: 11 },
      at: { 2026: 6.6, 2030: 7, 2050: 7 },
      uk: { 2026: 11, 2030: 11, 2050: 10 },
      ru: { 2026: 47, 2030: 47, 2050: 45 },
      us: { 2026: 8, 2030: 7, 2050: 6 },
    },
    birthRate: { eu: 8.2, de: 8.3, at: 8.2, uk: 9.5, ru: 8.4, us: 10.8, cn: 5.6 },   // per 1000
  },

  // ------------------------------------------------------------------------
  // The war, with the US supporting (weapons, intelligence, air and sea) and
  // China neutral.  Same parameters as /what-if/2050/ where they exist.
  // pre*: the build-up of 2027-2029.  gdpHit: GDP per head below the no-war
  // path in the first full war year (%); scar: still lost in 2050.
  // defence: % of GDP in the war; post: after it.  support: other war
  // deficits (energy subsidies, refugees, repairs), % of GDP a year.
  // inflation: average in the war, % a year.  deaths: military and civilian,
  // per 100,000 people per war year.  refugees: people arriving (Russia:
  // emigrating) per 1000 inhabitants per war year; for the EU, people driven
  // from their homes, inside or into the EU (ext: from outside).
  // birthDrop: % fewer births.  served: % of men born 2005-2015 who serve.
  // exp/imp: exports and imports below the no-war path, first full year and
  // lasting.  energy: extra energy bill in the worst year, % of GDP (Russia:
  // lost income).  arms: thousands in uniform per war year, and after.
  // ------------------------------------------------------------------------
  params: {
    eu: { role: 'Front line and rear', preHit: 0.7, preInfl: 0.8, preDef: 0.6, preArms: 200,
          gdpHit: 7.5, scar: 3.5, defence: 5.5, post: 3.8, support: 2.5, inflation: 9,
          deaths: 10, refugees: 3, ext: 1, birthDrop: 10, served: 25,
          exp: [10, 4], imp: [6, 2], energy: 2.8, arms: [2300, 2900, 3100, 3200], armsPost: 2000 },
    de: { role: 'Rear base and transit', preHit: 0.8, preInfl: 0.8, preDef: 0.6, preArms: 25,
          gdpHit: 8, scar: 4.0, defence: 6, post: 4.0, support: 3, inflation: 9,
          deaths: 8, refugees: 6, birthDrop: 10, served: 35,
          exp: [14, 5], imp: [7, 2], energy: 3.0, arms: [330, 420, 450, 460], armsPost: 300 },
    at: { role: 'Neutral, affected', preHit: 0.6, preInfl: 0.8, preDef: 0.4, preArms: 4,
          gdpHit: 7, scar: 3.0, defence: 3.5, post: 2.5, support: 2.5, inflation: 8,
          deaths: 1, refugees: 8, birthDrop: 8, served: 55,
          exp: [12, 4], imp: [8, 2], energy: 3.4, arms: [45, 55, 55, 55], armsPost: 30 },
    uk: { role: 'At war from the start', preHit: 0.5, preInfl: 0.8, preDef: 0.5, preArms: 6,
          gdpHit: 6, scar: 3.5, defence: 8, post: 4.5, support: 3, inflation: 10,
          deaths: 30, refugees: 2, birthDrop: 14, served: 30,
          exp: [8, 3], imp: [5, 1.5], energy: 2.2, arms: [175, 215, 300, 330], armsPost: 190 },
    ru: { role: 'Attacker', preHit: 0.5, preInfl: 2.0, preDef: 3.0, preArms: 250,
          gdpHit: 11, scar: 10, defence: 10, post: 6, support: 3, inflation: 16,
          deaths: 160, refugees: -3, birthDrop: 15, served: 45,
          exp: [30, 15], imp: [25, 10], energy: 3.0, arms: [2300, 2600, 2600, 2500], armsPost: 1800 },
    // the US supplies the war and earns from it (energy: a negative bill is
    // a gain, from LNG); China sells to both sides and buys Russia's oil cheap
    us: { role: 'Arsenal, air and sea power', preHit: 0, preInfl: 0.3, preDef: 0.3, preArms: 20,
          gdpHit: 1.0, scar: 0.5, defence: 5.0, post: 3.6, support: 0.5, inflation: 5,
          deaths: 2, refugees: 0.3, birthDrop: 3, served: 4,
          exp: [-3, -1], imp: [2, 0.5], energy: -0.6, arms: [1450, 1550, 1600, 1600], armsPost: 1420 },
    cn: { role: 'Sells to both sides', preHit: 0, preInfl: 0, preDef: 0.1, preArms: 0,
          gdpHit: -0.5, scar: -0.8, defence: 2.6, post: 2.4, support: 0.3, inflation: 2,
          deaths: 0, refugees: 0, birthDrop: 0, served: 0,
          exp: [-3, -1], imp: [-2, -1], energy: -0.3, arms: [2050, 2100, 2100, 2100], armsPost: 2050 },
  },
  // how a war year compares with the first full one (2031); 2030 starts in March
  shape: {
    pre: { 2027: 0.1, 2028: 0.35, 2029: 0.8 },
    gdp: [0.75, 1.0, 0.92, 0.88],
    infl: [0.95, 1.45, 1.0, 0.6],
    inflAfter: [0.35, 0.15, 0.05],
    inflAfterRu: [0.6, 0.4, 0.25, 0.1],
    deaths: [0.22, 0.30, 0.26, 0.22],
    refugees: [0.6, 1.3, 1.1, 1.0],
    births: { 2030: 0.15, 2031: 0.6, 2032: 0.6, 2033: 0.6, 2034: 0.35, 2035: 0.1 },
    energy: [0.8, 1.0, 0.7, 0.45],
    energyAfter: [0.2, 0.05],
  },

  // what the switches do
  us: {
    // self: what it does to the United States (the 2050 page)
    full: { label: 'fights alongside', europe: 0.8, defence: 0.9, deaths: 0.8,
            ru: { scar: 4, deaths: 1.3 },
            self: { role: 'Fights alongside', gdpHit: 1.5, scar: 1.0, defence: 6.5, deaths: 6, served: 10, inflation: 6, birthDrop: 6,
                    arms: [1700, 2000, 2100, 2100], armsPost: 1500 } },
    partial: { label: 'supports: weapons, intelligence, air and sea', europe: 1.0, defence: 1.0, deaths: 1.0,
               ru: { scar: 0, deaths: 1 }, self: {} },
    out: { label: 'stays out', europe: 1.35, defence: 1.2, deaths: 1.6, inflation: 2, served: 10,
           arms: { eu: 300, de: 60, at: 0, uk: 40 },
           ru: { scar: -3, deaths: 0.8 },
           self: { role: 'Bystander, and a haven for European capital', gdpHit: -0.5, scar: -0.5, defence: 3.6, post: 3.4,
                   deaths: 0, served: 0, inflation: 3, birthDrop: 0, refugees: 0.6, exp: [-1, 0], energy: -0.8,
                   arms: [1350, 1360, 1370, 1370], armsPost: 1350 } },
  },
  china: {
    neutral: { label: 'stays neutral and sells to both' },
    backs: { label: 'backs Russia and cuts off Europe', europeScar: 1.5, europeInfl: 3,
             exp: [6, 3], imp: [6, 2],
             share: { eu: 8, de: 5, at: 3, uk: 5 },   // China's share of imports once cut off
             ru: { scar: -3, gdpHit: -2, exp: [-12, -6], imp: [-15, -6], share: 18, energy: 1.2 },
             // China itself: Europe closes its market, the US sanctions its banks
             self: { role: 'Backs Russia, cut off by the West', gdpHit: 5, scar: 4, inflation: 4, defence: 3.5, post: 3.0,
                     exp: [18, 8], imp: [10, 4], energy: -0.6 },
             us: { scar: 0.5, share: 3 } },
  },
  // Russia strikes Austria in February 2031 (Baumgarten, the Danube power
  // plants, the rail yards in Linz and Villach); the overlay of /what-if/2050/
  austria: {
    year: 2031,
    struck: { years: 2, gdpHit: 6, scar: 2.5, defence: 3.0, deficit: 4.0, inflation: 7,
              deaths: 400, emigrants: 15000, exp: 4 },
    after: { neutral: { label: 'stays neutral', scar: 0.8, post: 2.5, armsPost: 30 },
             nato: { label: 'joins NATO', scar: -0.8, post: 3.0, armsPost: 36, year: 2035 } },
  },

  // ------------------------------------------------------------------------
  // After the armistice.  What follows is a switch: a cold peace (the
  // default, like Korea after 1953), a second war (Russia tries again seven
  // years later, as it did between Minsk in 2015 and 2022), or a thaw (a new
  // leadership after the election of 2036 settles, as Russia reformed after
  // the Crimean War and after Afghanistan).  hit: output lost in the worst
  // year, %; scar: still lost in 2050; deaths per 100,000 in the worst year;
  // refugees (Russia: emigrants) per 1000; defence: extra % of GDP in the
  // worst year, and extra afterwards (post).
  // ------------------------------------------------------------------------
  peace: {
    cold: { label: 'a cold peace' },
    second: { label: 'a second war in 2041', year: 2041,
      shape: { 2040: 0.12, 2041: 1, 2042: 0.45 },
      hit: { eu: 3.5, de: 3.5, at: 2.5, uk: 3.0, ru: 7, us: 0.6, cn: -0.3 },
      scar: { eu: 0.8, de: 0.8, at: 0.5, uk: 0.7, ru: 3.5, us: 0.2, cn: 0 },
      deaths: { eu: 3, de: 2, at: 0.2, uk: 6, ru: 35, us: 0.5, cn: 0 },
      refugees: { eu: 1, de: 1.5, at: 2, uk: 0.5, ru: -1.5, us: 0, cn: 0 },
      ext: 0.3,
      birthDrop: 4,
      inflation: { europe: 3, ru: 7, us: 1, cn: 0.5 },
      defence: { eu: 1.5, de: 1.5, at: 0.8, uk: 1.5, ru: 2.5, us: 0.6, cn: 0.2 },
      post: { eu: 0.4, de: 0.4, at: 0.3, uk: 0.4, ru: 0, us: 0.2, cn: 0 },
      arms: { eu: 600, de: 90, at: 15, uk: 60, ru: 450, us: 60, cn: 0 },
      support: 1.2,
      exp: { eu: [4, 1], de: [5, 1], at: [4, 1], uk: [3, 1], ru: [10, 3], us: [-1, 0], cn: [-1, 0] },
      energy: { europe: 1.0, ru: 0.5 } },
    thaw: { label: 'a thaw after 2036', from: 2038,
      // Russia: lasting loss shrinks by up to 3.5 points, defence and the
      // army fall back to the plan of before the war (4.5% of GDP) by 2046,
      // a fifth of the emigrants come home, some trade returns
      ruScar: -3.5, ruDefence: 4.5, ruReturn: 0.2, ruExp: 0.5, ruEnergy: 0.7, ruChina: -8,
      europeScar: -0.3, europePost: -0.4 },
  },

  // China blockades Taiwan in spring 2037, for about eight months; the
  // first-year losses for China and the US are Bloomberg Economics'
  // blockade case (Feb 2026): China −8.9%, the US −3.2%, the world −5.3%;
  // the others are scaled from the world figure.  It is in both worlds, with
  // and without the European war, so the gap still shows only the war.
  taiwan: {
    calm: { label: 'stays calm' },
    blockade: { label: 'China blockades it in 2037', year: 2037,
      hit: { eu: 5.0, de: 6.0, at: 5.0, uk: 3.5, ru: 1.5, us: 3.2, cn: 8.9 },
      after: 0.35,
      scar: { eu: 0.7, de: 0.9, at: 0.7, uk: 0.5, ru: 0.3, us: 0.6, cn: 3.0 },
      inflation: { europe: 3, ru: 2, us: 3, cn: 1 },
      defence: { us: [1.0, 0.5], cn: [1.0, 0.8], eu: [0.2, 0.1], de: [0.2, 0.1], uk: [0.3, 0.1] },
      china: { eu: -5, de: -3, at: -2, uk: -3, us: -3, ru: 4 },
      deficit: 1.0,
      ai: [0.5, 0.75] },
  },

  // after the war births rise for a few years, as they did after 1918 and
  // 1945, and make up part of what was lost
  rebound: { years: [2036, 2039], europe: 0.3, ru: 0.1, us: 0.3, cn: 0 },

  // ------------------------------------------------------------------------
  // AI.  The frontier and the shares each country realises are those of
  // /what-if/2050/; the war takes some of it away while it lasts.
  // ------------------------------------------------------------------------
  ai: {
    gpt: { max: 0.8, full: 2036 },
    rsi: { max: 3.0, tau: 3 },
    capture: { eu: 0.5, de: 0.5, at: 0.45, uk: 0.6, ru: 0.25, us: 1.0, cn: 0.85 },
    rsiCapture: { eu: 0.9, de: 0.9, at: 0.9, uk: 0.9, ru: 0.7, us: 1.0, cn: 0.9 },
    lag: { eu: 1.5, de: 1.5, at: 2, uk: 1, ru: 3, us: 0, cn: 0.5 },
    convergeTo: { eu: 0.85, de: 0.85, at: 0.85, uk: 0.85, ru: 0.4, us: 1.0, cn: 0.9 },
    // share of the gains paid abroad [normal, self-improving]; the US earns
    // rents from everyone else instead (usInflow, of its own gains)
    leak: { ru: [0.15, 0.2], us: [0, 0], cn: [0.05, 0.08] },
    usInflow: 0.05,
    strategies: {
      rent:  { label: 'rents it', capture: 0, lag: 0, leak: [0.2, 0.3], cost: 0, lateBonus: 0 },
      adopt: { label: 'adopts fast', capture: 0.15, lag: -1, leak: [0.2, 0.3], cost: 0, lateBonus: 0 },
      build: { label: 'builds its own stack', capture: 0, lag: 0.5, leak: [0.08, 0.12], cost: 0.15, lateBonus: 0.12 },
      both:  { label: 'adopts and builds', capture: 0.15, lag: -0.5, leak: [0.1, 0.15], cost: 0.2, lateBonus: 0.1 },
    },
    // a US that stays out of the war also rations compute and models
    tiered: { eu: 0.06, de: 0.05, at: 0.12, uk: 0.03 },
    // in the war years power, capital and engineers go elsewhere and data
    // centres are targets; afterwards war-built autonomy spills into industry
    warCapture: { europe: 0.75, ru: 0.5, us: 0.95, cn: 1.0, cnBacks: 0.85 },
    afterBonus: 0.05,
    // share of the world's AI compute, %: [2026, 2030, 2035, 2050]
    compute: {
      rent: { eu: [4.8, 4.5, 4.0, 3.5], uk: [1.5, 1.4, 1.3, 1.2] },
      build: { eu: [4.8, 5.5, 8.0, 10.0], uk: [1.5, 1.8, 2.4, 3.0] },
      share: { de: 0.28, at: 0.015 },        // of the EU's
      ru: [0.4, 0.35, 0.3, 0.25],
      us: [74, 73, 71, 68],                  // less what Europe builds, plus what concentrates
      cn: [15, 16, 17, 18],
    },
    // drones and autonomous systems, % of defence spending
    drones: {
      eu: { 2026: 4, 2029: 9, 2031: 22, 2034: 25, 2040: 30, 2050: 35 },
      de: { 2026: 3, 2029: 9, 2031: 24, 2034: 26, 2040: 30, 2050: 35 },
      at: { 2026: 2, 2029: 6, 2031: 20, 2034: 22, 2040: 26, 2050: 30 },
      uk: { 2026: 5, 2029: 10, 2031: 20, 2034: 24, 2040: 30, 2050: 35 },
      ru: { 2026: 9, 2029: 15, 2031: 26, 2034: 28, 2040: 30, 2050: 32 },
      us: { 2026: 3, 2029: 6, 2031: 11, 2034: 15, 2040: 24, 2050: 32 },
      cn: { 2026: 4, 2029: 8, 2031: 12, 2034: 16, 2040: 24, 2050: 32 },
    },
    defaults: { path: 'gpt', rsiYear: 2030, europe: 'rent' },
  },

  // ------------------------------------------------------------------------
  // Dependencies: 0 (self-sufficient, or the supplier) to 10 (one cut-off
  // away from not working).  Judgement, from trade shares and how hard it is
  // to switch supplier, raised in the years the supply is under attack.
  // ------------------------------------------------------------------------
  depCategories: [
    ['energy', 'energy', 'Oil, gas and power: how much is imported, from how few places, and how exposed the pipes and terminals are.'],
    ['minerals', 'minerals', 'Rare earths, magnets, battery and refined metals: nearly all of it processed in China.'],
    ['chips', 'chips', 'Leading-edge and mid-range chips: Taiwan, Korea and the US, and Chinese legacy chips.'],
    ['cloud', 'cloud & AI', 'Cloud, models and AI compute: mostly American hyperscalers for Europe, Chinese for Russia.'],
    ['arms', 'weapons', 'Weapons and ammunition that have to be bought abroad, mostly from the US (Russia: shells and drones from North Korea and Iran).'],
    ['shield', 'protection', 'The guarantee behind the army: for Europe the American nuclear umbrella and enablers (satellites, tankers, intelligence). The US, China and Russia have their own.'],
    ['markets', 'markets', 'Export markets: how much of what it earns depends on a few buyers.'],
  ],
  // keyframes for the default switches: [2026, 2029, 2031, 2034, 2040, 2050]
  depYears: [2026, 2029, 2031, 2034, 2040, 2050],
  deps: {
    eu: { energy: [6, 6, 9, 7, 5, 4], minerals: [9, 9, 9, 9, 8, 7], chips: [8, 8, 9, 8, 7, 6], cloud: [8, 8, 9, 8, 8, 8],
          arms: [6, 5, 8, 5, 4, 3], shield: [8, 8, 9, 7, 6, 6], markets: [6, 6, 8, 7, 6, 6] },
    de: { energy: [7, 7, 9, 7, 5, 4], minerals: [9, 9, 9, 9, 8, 7], chips: [7, 7, 9, 7, 6, 6], cloud: [8, 8, 9, 8, 8, 8],
          arms: [5, 4, 7, 4, 3, 3], shield: [8, 8, 9, 7, 6, 6], markets: [7, 7, 9, 8, 7, 6] },
    at: { energy: [7, 7, 9, 7, 5, 4], minerals: [9, 9, 9, 9, 8, 8], chips: [8, 8, 9, 8, 7, 7], cloud: [9, 9, 9, 9, 8, 8],
          arms: [8, 8, 9, 7, 6, 6], shield: [7, 7, 8, 7, 7, 7], markets: [8, 8, 9, 8, 8, 7] },
    uk: { energy: [5, 5, 8, 6, 4, 3], minerals: [9, 9, 9, 9, 8, 8], chips: [8, 8, 9, 8, 8, 7], cloud: [9, 9, 9, 9, 8, 8],
          arms: [6, 6, 8, 6, 5, 5], shield: [8, 8, 9, 8, 7, 7], markets: [5, 5, 6, 5, 5, 5] },
    ru: { energy: [0, 0, 1, 0, 0, 0], minerals: [3, 3, 4, 3, 3, 3], chips: [9, 9, 10, 9, 8, 8], cloud: [5, 5, 6, 5, 5, 5],
          arms: [2, 2, 3, 2, 2, 2], shield: [0, 0, 0, 0, 0, 0], markets: [8, 8, 9, 9, 8, 8] },
    // the 2050 page's scores for the two, on this page's categories
    us: { energy: [1, 1, 1, 1, 1, 1], minerals: [8, 8, 8, 7, 6, 5], chips: [6, 6, 6, 5, 4, 3], cloud: [0, 0, 0, 0, 0, 0],
          arms: [0, 0, 1, 0, 0, 0], shield: [0, 0, 0, 0, 0, 0], markets: [3, 3, 3, 3, 3, 3] },
    cn: { energy: [6, 6, 5, 5, 5, 4], minerals: [2, 2, 2, 2, 2, 2], chips: [7, 7, 7, 6, 4, 3], cloud: [1, 1, 1, 1, 1, 1],
          arms: [0, 0, 0, 0, 0, 0], shield: [0, 0, 0, 0, 0, 0], markets: [6, 6, 6, 6, 6, 6] },
  },

  // ------------------------------------------------------------------------
  // Colours.  The page sets each as --c-KEY (light and dark theme in one).
  // ------------------------------------------------------------------------
  colors: {
    eu: 'light-dark(#28507a, #82b1e0)',
    de: 'light-dark(#3d3a36, #cfc8bc)',
    at: 'light-dark(#a8321f, #f07a62)',
    uk: 'light-dark(#2f6b52, #79c7a2)',
    ru: 'light-dark(#6a3d8f, #c49be6)',
    cn: 'light-dark(#b07a0c, #e8b84a)',
    us: 'light-dark(#13808c, #5ccfd9)',
    up: 'light-dark(#2f6b52, #79c7a2)',
    down: 'light-dark(#a8321f, #f07a62)',
    heat: 'light-dark(#a8321f, #f07a62)',
  },

  sources: [
    ['Danish Defence Intelligence Service, Assessment of the threat from Russia (Sept 2026)', 'https://www.fe-ddis.dk/globalassets/fe/dokumenter/2026/trusselsvurderinger/-assessment-of-the-threat-from-russia-.pdf'],
    ['POLITICO, Germany\'s army chief: allies agree Russia could attack by 2029 (June 2026)', 'https://www.politico.eu/article/we-must-be-ready-to-fight-germany-army-chief-christian-freuding-warns-of-rising-russia-threat'],
    ['ISW, The Russian military campaign against Europe: defining the threat (Sept 2026)', 'https://understandingwar.org/research/defense-of-europe/the-russian-military-campaign-against-europe-defining-the-threat'],
    ['Al Jazeera, Putin raises authorised military strength to 1,550,500 (Sept 2026)', 'https://www.aljazeera.com/news/2026/9/29/why-has-putin-added-15000-new-soldiers-to-russias-army'],
    ['Kyiv Independent / Reuters, Russia to spend ₽17.1tn on its military in 2027', 'https://kyivindependent.com/russia-to-raise-military-spending-by-27-in-2027-highest-level-in-war-so-far-media-reports'],
    ['Reuters, Poland condemns Russian "provocation" after three airspace violations (Nov 2026)', 'https://www.reuters.com/5f374b32b07b/business/aerospace-defense/polish-army-investigates-report-unknown-objects-near-ukraine-border-2026-11-20/'],
    ['Kyiv Post, Ukraine, US and Europe urge Russia to set a date for peace talks (Dec 2026)', 'https://www.kyivpost.com/post/92134'],
    ['FDD, Pentagon delays Europe force posture review after a year of cuts (Dec 2026)', 'https://www.fdd.org/analysis/pentagon-delays-europe-force-posture-review-after-year-of-unpredictable-cuts/'],
    ['Reuters, Finnish court convicts Fitburg captain over Baltic cable damage (Nov 2026)', 'https://www.reuters.com/world/europe/finland-court-convicts-fitburg-captain-crew-member-over-baltic-sea-cable-damage-2026-11-05'],
    ['Großwald, Baltic Sea security tracker (Dec 2026)', 'https://www.grosswald.org/baltic-sea-security-tracker'],
    ['EDA, EU defence spending €418bn in 2025, €454bn projected for 2026', 'https://eda.europa.eu/news-and-events/press-office/latest-press-releases/2026/07/16/eu-defence-spending---418-billion-in-2025--projected-to--454-billion-in-2026'],
    ['European Commission, Autumn 2026 Economic Forecast', 'https://economy-finance.ec.europa.eu/economic-forecast-and-surveys/economic-forecasts/autumn-2026-economic-forecast-shows-continued-growth-amid-higher-inflation_en'],
    ['Euronews, Eurozone inflation drops to 3.7% (Dec 2026)', 'https://www.euronews.com/2026/12/01/eurozone-inflation-drops-to-37-where-did-inflation-ease-most'],
    ['Bank of England, Bank Rate increased to 4% (Nov 2026)', 'https://www.bankofengland.co.uk/monetary-policy-summary-and-minutes/2026/november-2026'],
    ['Statistics Austria, Inflation flash estimate November 2026', 'https://www.statistik.at/fileadmin/announcement/2026/11/20261201VPIFlashEstimateNovember2026EN.pdf'],
    ['Fortune, The Hormuz closure has cost Europe an extra $142bn (Nov 2026)', 'http://www.fortune.com/2026/11/03/europe-strait-hormuz-closure-costs-energy-142-billion/'],
    ['ECB, Higher oil prices from the war in the Middle East (Economic Bulletin 4/2026)', 'https://www.ecb.europa.eu/press/economic-bulletin/focus/2026/html/ecb.ebbox202604_04~9b6a4036fc.en.html'],
    ['Eurostat, EU imports of energy products decreased again in 2025', 'https://ec.europa.eu/eurostat/web/products-eurostat-news/w/ddn-20260325-3'],
    ['Öko-Institut, Energy imports to Germany and the EU (Oct 2026)', 'https://www.oeko.de/fileadmin/oekodoc/Analyse-Energieimporte-2026-gesamt.pdf'],
    ['European Commission, LNG: 45% of EU gas imports; Russian LNG out by 1 Jan 2027, pipeline gas by 30 Sept 2027', 'https://energy.ec.europa.eu/topics/carbon-management-and-fossil-fuels/liquefied-natural-gas_en'],
    ['Euronews, EU\'s Russian LNG bill hits €10bn as import ban looms (Dec 2026)', 'https://www.euronews.com/2026/12/02/eus-russian-lng-bill-hits-10bn-as-import-ban-looms'],
    ['DW, German gas storage below half full (Dec 2026)', 'https://www.dw.com/de/deutschlands-gasspeicher-nicht-einmal-mehr-halb-voll/a-80149574'],
    ['S&P Global, China extends rare earth export suspension to January 2027', 'https://www.spglobal.com/energy/en/news-research/latest-news/metals/110926-china-extends-rare-earth-export-suspension-to-january-2027'],
    ['OSW, China hits Europe\'s defence industry (July 2026)', 'https://www.osw.waw.pl/en/publikacje/analyses/2026-07-27/china-hits-europes-defence-industry-response-to-eus-21st-sanctions'],
    ['Eurostat, International trade in goods: deficit with China €372bn (2025)', 'http://ec.europa.eu/eurostat/statistics-explained/index.php?title=International_trade_in_goods_-_selected_topics'],
    ['Deryugina & Shepotylo, China\'s support for Russia (econ4ua, Sept 2026)', 'https://econ4ua.org/wp-content/uploads/2026/09/Chinas-Support-for-Russia-Final.pdf'],
    ['Destatis, China again Germany\'s most important trading partner in 2025', 'https://www.destatis.de/EN/Press/2026/02/PE26_056_51.htm'],
    ['Statistics Austria, International trade 2025', 'https://www.statistik.at/fileadmin/announcement/2026/10/20261015Aussenhandel2025EN.pdf'],
    ['Gaidar Institute, Outcomes of Russia\'s foreign trade in 2025', 'https://www.iep.ru/en/monitoring/outcomes-of-russia-s-foreign-trade-in-2025.html'],
    ['Gaidar Institute, Russia\'s foreign trade January–July 2026 (China $82bn of $174bn imports)', 'https://www.iep.ru/ru/doc/44358/russia-s-foreign-trade-in-january-july-2026-23-228-october-2026.pdf'],
    ['Warbalance, Russia\'s oil and gas revenue: 18.5% of federal revenue in 2026', 'https://warbalance.org/russia-oil-gas-revenue'],
    ['KSE Institute, Russian oil tracker (Nov 2026)', 'https://institute.kse.ua/wp-content/uploads/2026/12/rot-november_eng_december_2026.pdf'],
    ['Kiel Report No. 9, Endgame: the state of the Russian economy (June 2026)', 'https://www.kielinstitut.de/fileadmin/Dateiverwaltung/IfW-Publications/fis-import/3d87c36f-c2f7-46a6-aedb-8c03627a224a-Endgame_The-State-of-the-Russian-Economy-Kiel_Report_No_9-english-Version.pdf'],
    ['CEPA, Managing Russia\'s military-industrial degradation (Nov 2026)', 'https://cepa.org/comprehensive-reports/managing-russias-military-industrial-degradation/'],
    ['Bank of Russia, Medium-term forecast (Nov 2026)', 'https://www.cbr.ru/eng/dkp/mp_dec/decision_key_rate/comment_05112026/'],
    ['Meduza / Mediazona, Russian military deaths by Sept 2026', 'https://meduza.io/en/feature/2026/11/23/more-than-700-000-russian-troops-died-in-the-war-in-ukraine-by-late-september-2026-meduza-and-mediazona-estimate'],
    ['The Bell, Russia\'s 650,000 wartime émigrés', 'https://en.thebell.io/russias-650-000-wartime-emigres'],
    ['Reuters, Power of Siberia 2 renamed Power of Baikal (Sept 2026)', 'https://www.reuters.com/business/energy/russias-putin-renames-planned-power-siberia-2-pipeline-power-baikal-pipeline-2026-09-02'],
    ['Bundeswehr, Operationsplan Deutschland (800,000 allied soldiers in six months)', 'https://www.bundeswehr.de/de/organisation/operatives-fuehrungskommando-der-bundeswehr/auftrag-und-aufgaben/operationsplan-deutschland'],
    ['Sicherheit & Verteidigung, Bundeswehr at 190,600 soldiers (Nov 2026)', 'https://suv.report/mehr-bewerbungen-und-einstellungen-bundeswehr-ueber-zielkorridor/'],
    ['Bundestag, Defence spending to rise to €139.6bn in 2027', 'https://www.bundestag.de/dokumente/textarchiv/2026/kw37-de-verteidigung-1194766'],
    ['Bundestag, Brigade Lithuania staffed at 80% (Nov 2026)', 'https://www.bundestag.de/presse/hib/kurzmeldungen-1233850'],
    ['Bundesheer, Defence budget €5.30bn in 2027 and €5.43bn in 2028', 'https://www.bmlv.gv.at/cms/artikel.php?ID=12198'],
    ['RIS, Federal Constitutional Law Art. 23j (Austria in the EU\'s common security policy)', 'https://www.ris.bka.gv.at/eli/bgbl/1930/1/A23j/NOR40119812'],
    ['Bundeskanzleramt, Wehrdienst reform: 6 → 9 months (July 2026)', 'https://www.bundeskanzleramt.gv.at/bundeskanzleramt/nachrichten-der-bundesregierung/2026/07/bundesregierung-beschliesst-reform-des-wehrdienstes.html'],
    ['UK Parliament, Defence at 2.6% of GDP in 2026-27, 2.7% to 2029-30, 3% in 2030', 'https://questions-statements.parliament.uk/written-questions/detail/2026-11-02/40106'],
    ['UK MoD, Quarterly service personnel statistics, 1 Oct 2026', 'https://www.gov.uk/government/statistics/quarterly-service-personnel-statistics-2026/quarterly-service-personnel-statistics-1-october-2026'],
    ['IISS, European defence production: four years later (Sept 2026)', 'https://www.iiss.org/publications/strategic-dossiers/the-defence-of-europe-in-a-new-era-an-assessment/chapter-one-four-years-later-european-defence-production-demand--increases-and-challenges'],
    ['Atlantic Council, A year of the Defence Readiness Roadmap 2030 (Oct 2026)', 'https://www.atlanticcouncil.org/in-depth-research-reports/issue-brief/measuring-europes-rearmament-a-year-of-the-defence-readiness-roadmap-2030'],
    ['Kiel Institute, Defending Europe without the US (2025)', 'https://www.kielinstitut.de/media/news/europe-would-have-to-mobilize-300000-soldiers-to-defend-itself-against-russia-without-the-usa'],
    ['Bruegel, Defending Europe without the US: first estimates', 'https://www.bruegel.org/analysis/defending-europe-without-us-first-estimates-what-needed'],
    ['NATO, The Hague Summit Declaration (5% commitment)', 'https://www.nato.int/en/about-us/official-texts-and-resources/official-texts/2025/06/25/the-hague-summit-declaration'],
    ['Bruegel, How can Europe address its AI compute shortfall? (Oct 2026)', 'http://www.bruegel.org/policy-brief/how-can-europe-address-its-pressing-ai-compute-infrastructure-shortfall'],
    ['Epoch AI, The US hosts the majority of GPU cluster performance', 'https://epoch.ai/data-insights/ai-supercomputers-performance-share-by-country'],
    ['METR, AI R&D acceleration at Anthropic (Nov 2026)', 'https://metr.org/blog/2026-11-05-anthropic-ai-rd-acceleration-assessment'],
    ['Forecasting Research Institute, How close is recursive self-improvement? (Nov 2026)', 'https://forecastingresearch.org/research/recursive-self-improvement'],
    ['Eurostat, Population on 1 January 2026: 452.0 million', 'https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Population_and_population_change_statistics'],
    ['Eurostat, Temporary protection for people fleeing Ukraine (Sept 2026)', 'http://ec.europa.eu/eurostat/en/web/products-eurostat-news/w/ddn-20261110-1'],
    ['IMF, Ukraine first EFF review (2022 GDP −29.1%)', 'https://www.elibrary.imf.org/view/journals/002/2023/248/article-A001-en.xml'],
    ['Bruhin et al., Economic impact of the invasion of Ukraine on European countries (2026)', 'https://onlinelibrary.wiley.com/doi/10.1111/roie.70064'],
    ['OBR, 300 years of UK public finance data', 'https://articles.obr.uk/300-years-of-uk-public-finance-data/'],
    // the United States and China
    ['BBC, Is the US running out of weapons? (more than 1,000 Tomahawks fired, stocks back by 2031) (July 2026)', 'https://www.bbc.co.uk/news/articles/c0qvnk2ezp7o'],
    ['Atlantic Council, What shrinking US missile stocks mean for allies and adversaries (Aug 2026)', 'https://www.atlanticcouncil.org/dispatches/what-shrinking-us-missile-stocks-means-for-allies-and-adversaries-around-the-world'],
    ['CSIS, Unpacking the $1.5 trillion FY2027 defense budget topline (Apr 2026)', 'https://www.csis.org/analysis/unpacking-15-trillion-fy-2027-defense-budget-topline'],
    ['Reuters, US consumer prices rise briskly for third straight month (Nov 2026)', 'https://www.reuters.com/5f374b32b07b/world/us/us-consumer-prices-rise-above-expectations-october-2026-11-10/'],
    ['Social Security Trustees, 2026 report summary', 'https://www.ssa.gov/oact/trsum/'],
    ['NBS China, Consumer prices in October 2026 (+0.7%)', 'https://www.stats.gov.cn/english/PressRelease/202611/t20261111_1965808.html'],
    ['Reuters, China lifts military budget 7% (Mar 2026)', 'https://www.reuters.com/world/asia-pacific/china-lifts-military-budget-modernize-weapons-defence-technology-2026-03-10'],
    ['Stanford FSI, China\'s share of US imports has plunged (Oct 2026)', 'https://sccei.fsi.stanford.edu/china-briefs/chinas-share-us-imports-has-plunged-its-value-added-has-proven-stickier'],
    ['Reuters, US sees Chinese invasion of Taiwan unlikely next year (Oct 2026)', 'https://www.reuters.com/world/china/us-sees-chinese-invasion-taiwan-unlikely-next-year-despite-2027-timeline-sources-2026-10-01'],
    ['Takshashila, China\'s Taiwan tryst and the 2027 question (Sept 2026)', 'https://takshashila.org.in/content/publications/China-Taiwan-2027-20260903.html'],
    ['Bloomberg Economics, The $10 trillion fight: modeling a US-China war over Taiwan (Feb 2026)', 'https://www.insurancejournal.com/news/international/2026/02/12/857770.htm'],
    ['Forecasting Research Institute (LEAP), Regional share of frontier AI chip manufacturing', 'https://leap.forecastingresearch.org/forecasts/frontier-ai-chip-manufacturing'],
    // after the armistice
    ['Fortna, Interstate peacekeeping: causal mechanisms and empirical effects (World Politics, 2004)', 'http://www.columbia.edu/~vpf4/WP%20pk%20text.pdf'],
    ['HCSS, How wars end (2022): 37% of negotiated agreements 1975-2018 broke down', 'https://hcss.nl/wp-content/uploads/2022/05/How-Wars-End-HCSS-2022.pdf'],
    ['RAND, Guidelines for designing a ceasefire in the Russia-Ukraine war (2025)', 'https://www.rand.org/pubs/research_reports/RRA3987-1.html'],
    ['Kofman, The next Russia threat: Moscow\'s military power after Ukraine (Foreign Affairs, June 2026)', 'https://www.foreignaffairs.com/russia/next-russia-threat-michael-kofman'],
    ['War on the Rocks, The imperial trap: Russia\'s war and the lessons of failed conquests (Dec 2025)', 'https://warontherocks.com/the-imperial-trap-russias-war-in-ukraine-and-the-lessons-of-failed-conquests'],
    ['Novaya Gazeta Europe, How veterans of the war in Ukraine are reshaping Russia\'s crime statistics (Feb 2026)', 'https://novayagazeta.eu/articles/2026/02/03/coming-home-to-roost-en'],
    ['FIIA, Veterans of Russia\'s war of aggression: failed reintegration as a threat to the post-Putin era (2025)', 'https://fiia.fi/wp-content/uploads/2025/09/BP416_Veterans-of-Russias-war-of-aggression.pdf'],
    ['Galeotti, Trouble at home: Russia\'s looming demobilisation challenge (GI-TOC, 2025)', 'https://globalinitiative.net/wp-content/uploads/2025/06/Mark-Galeotti-Trouble-at-Home-Russias-looming-demobilization-challenge-GI-TOC-June-2025.pdf'],
    ['RAND, Invisible wounds of war (2008)', 'https://www.rand.org/pubs/monographs/MG720.html'],
    ['OECD, Ukraine veteran support (June 2026): 1.4 million registered veterans', 'https://www.oecd.org/en/publications/2026/06/ukraine-veteran-support_c5eaafb8/full-report/component-3.html'],
    ['MHHRI, Ukraine\'s veteran mental health crisis (Apr 2026)', 'https://www.hhri.org/news/ukraines-veteran-mental-health-crisis-a-somatic-path-to-recovery'],
    ['IMF, Wars impose lasting economic costs (World Economic Outlook, April 2026)', 'https://www.imf.org/en/Blogs/Articles/2026/04/08/wars-impose-lasting-economic-costs-while-more-defense-spending-means-hard-choices'],
    ['World Bank, Conflict and poverty (2020), on Organski and Kugler\'s phoenix factor', 'https://documents1.worldbank.org/curated/en/519741603804458786/pdf/Conflict-and-Poverty.pdf'],
    ['Peacock & Wiseman, The growth of public expenditure in the United Kingdom (NBER, 1961)', 'https://www.nber.org/books-and-chapters/growth-public-expenditure-united-kingdom'],
    ['Reinhart & Sbrancia, The liquidation of government debt (NBER, 2011)', 'https://www.nber.org/papers/w16893'],
    ['European Commission, EU borrowing: NextGenerationEU repaid by 2058', 'https://commission.europa.eu/strategy-and-policy/eu-budget/eu-borrower-investor-relations_en'],
    ['Van Bavel & Reher, The baby boom and its causes (Population and Development Review, 2013)', 'https://onlinelibrary.wiley.com/doi/full/10.1111/j.1728-4457.2013.00591.x'],
    ['Reuters, France to boost its nuclear arsenal and involve European allies (Mar 2026)', 'https://www.reuters.com/world/europe/macron-says-france-will-increase-size-its-nuclear-arsenal-2026-03-02/'],
    ['BBC, France to extend deterrence to European allies; L\'Invincible to launch in 2036 (Mar 2026)', 'https://www.bbc.co.uk/news/articles/cj4zlnezrl7o'],
    ['New York Times, Nuclear arms control era comes to an end as New START expires (Feb 2026)', 'https://www.nytimes.com/2026/02/05/us/politics/new-start-nuclear-arms-control.html'],
  ],
};
