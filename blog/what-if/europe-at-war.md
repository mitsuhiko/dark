---
title: "Europe Goes to War"
summary: "Russia attacks NATO in 2030. The EU, Germany, Austria, the United Kingdom, Russia, the United States and China, year by year to 2050: what happens, what it costs, what comes after the armistice, whether it happens again, and what AI changes."
template: what-if.html
format: html
controls_label: scenario
sections:
  - start
  - before
  - {id: war, label: the war}
  - after
  - {id: long-run, label: long run}
  - {id: again, label: "again?"}
  - {id: end, label: "2050"}
  - method
scripts:
  - /static/what-if/europe-at-war/data.js
  - /static/what-if/europe-at-war/model.js
  - /static/what-if/europe-at-war/main.js
---
<h1>Europe Goes to War</h1>
<p class="date">Russia, the EU, Germany, Austria, the United Kingdom, the United States and China, year by year to 2050, as of December 2026</p>

<p class="lede">In this scenario Russia attacks NATO in March 2030, and an armistice is signed in February 2034. The fighting takes four years. Paying for it takes the sixteen after that, and for all sixteen nobody knows whether the armistice will hold.</p>

<p>The <a href="/what-if/2050/">2050 page</a> asks what a European war would change by 2050. This page plays the same war forward one year at a time, for seven actors: the <span style="color: var(--c-eu)">European Union</span> as a whole, and inside it <span style="color: var(--c-de)">Germany</span>, the rear base, and <span style="color: var(--c-at)">Austria</span>, which is neutral; the <span style="color: var(--c-uk)">United Kingdom</span>, which fights from the first day; <span style="color: var(--c-ru)">Russia</span>; and the two powers whose choices decide much of what the war costs, the <span style="color: var(--c-us)">United States</span> and <span style="color: var(--c-cn)">China</span>. Each year says what happens and what it does to output, prices, people, trade and the things Europe cannot make for itself. A panel at the top of the playbook keeps the main numbers in view, for the year you are reading.</p>

<p>It is a scenario, not a forecast. The timing of the war follows what European intelligence services say Russia could be ready to do and when, and its dates are fixed. Six things are not, and each is a switch, in the <em>scenario</em> menu and in the text where it matters: what the United States does, what China does, whether Russia also strikes Austria, what AI does, and, after the armistice, whether it holds as a cold peace, breaks in a second war or gives way to a thaw, and whether China blockades Taiwan. The numbers come from a small model whose assumptions are at the end. For Germany, Austria, the UK, Russia, the US and China the war is the one on the 2050 page, with the same parameters. Nuclear weapons are not used; if they were, none of this would hold.</p>

<!-- ======================================================================= -->
<h2 id="start">The starting line</h2>

<p>In December 2026 the full-scale invasion of Ukraine is in its fifth year. Ukraine, the United States and the large European governments say they are ready for peace talks and are waiting for Moscow to name a date. Russia is preparing for what comes after. It plans to spend ₽17.1 trillion on its military in 2027, 27% more than it had budgeted, and has raised the authorised strength of its armed forces four times this year, to 1.55 million soldiers. In November two missiles and a drone crossed into Poland. In September a Russian frigate fired flares at a Danish military helicopter. Denmark's military intelligence service judges that Russia, if it thought the United States would not help, could fight a local war against a neighbour within six months, a regional war around the Baltic within two years and a large war in Europe within five. Germany's army chief says the allies agree it could attack a member by 2029.</p>

<p>Europe is rearming, from a low base. EU members spent €454 billion on defence this year, about 2.4% of their GDP and nearly twice what they spent in 2022. The Bundeswehr has 190,600 soldiers, and its brigade in Lithuania is at 80% of its planned strength. Britain spends 2.6% of GDP, Austria about 1%. The United States has cut its combat forces in Europe back to roughly where they were before 2022, and has postponed a review that could cut them further.</p>

<p>Europe is also short of energy again. The war in the Middle East that began in February closed the Strait of Hormuz and has cost Europe an extra €127 billion this year; German gas storage is below half full going into winter, and euro-area inflation peaked at 4% in October. From 1 January 2027 the EU stops importing Russian LNG, and the last Russian pipeline gas ends on 30 September. After that Europe's gas comes from Norway and by ship, most of it from the United States. Its magnets, battery materials and many drone parts come from China, whose export controls on rare earths are suspended until 10 January 2027. Its software, cloud and AI are American: the US has about three quarters of the world's AI computing power, the EU about 5%.</p>

<p>Russia sells most of its oil to China and India, buys almost half of its imports from China, and pays for its war more and more with taxes: oil and gas brought in 18.5% of federal revenue in the first nine months of this year, against 22.7% in 2025. Its VAT now raises more than twice as much as oil and gas.</p>

<p>The United States has just fought a war of its own. Its strikes on Iran this year used more than a thousand Tomahawk cruise missiles and a large part of its interceptors, and the Center for Strategic and International Studies does not expect the Tomahawk stockpile to be back to its pre-war level before 2031. The administration has asked for $1.5 trillion for defence in 2027, the most in a single year since the Second World War. American inflation is back near 4%. China is the other way round: prices rose 0.7% in the year to October, its defence budget grew 7% to ¥1.91 trillion, and its share of American imports has fallen from 21% in 2017 to about 8%. Xi Jinping has told the People’s Liberation Army to be able to take Taiwan by 2027; American officials say that is a date for the capability, not for a decision, and do not expect an attack next year.</p>

<figure class="fig" id="fig-start">
  <div class="fig-title">The seven in 2026</div>
  <div class="fig-body table-scroll" id="start-table"></div>
  <figcaption>GDP per head in 2026 international dollars at purchasing-power parity. Energy is net imports or exports of fuel and power as a share of GDP. The EU's China share is of imports from outside the EU; China has none.</figcaption>
</figure>

<p>The model treats the EU as one economy, and shows Germany and Austria separately because the war reaches them differently. Germany is the corridor through which NATO reinforces its east: its plan foresees up to 800,000 allied soldiers and 200,000 vehicles crossing the country within six months. Austria is a neutral surrounded by the alliance. The front-line states, Poland, Finland and the three Baltic states, are inside the EU's figures, and carry much of its losses. The United States and China are there because the war changes them less than it changes Europe, but what they do changes the war more than anything Europe does.</p>

<h3>What is left open</h3>

<p><strong>The United States.</strong> By default it supports the war with weapons, satellites, intelligence, aircraft and ships, but sends few ground troops. It can also fight alongside Europe, which makes the worst of it shorter, or stay out, which leaves Europe needing about 300,000 more soldiers and €250 billion more a year (Kiel Institute, Bruegel).</p>
<p><strong>China.</strong> By default it stays neutral: it buys Russia's oil and keeps selling to Europe. Or it backs Russia openly, and Europe loses most of its magnets, batteries and drone parts at the moment it needs them most.</p>
<p><strong>Austria.</strong> By default it stays neutral and is not attacked. Russia can also strike it, in February 2031. After the war it can stay neutral or join NATO.</p>
<p><strong>After the armistice.</strong> By default it holds as a cold peace, like the Korean armistice of 1953: no treaty, a guarded line, sanctions, and defence budgets that stay high. It can also break: Russia tries again in 2041, seven years later, which is how long it waited between the Minsk agreement of 2015 and the invasion of 2022. Or Russia changes: after the presidential election of 2036 a new leadership settles, as Russia reformed after its defeats in Crimea in 1856 and in Afghanistan in 1989. What the research says about how armistices end is in <a href="#again">its own chapter</a>.</p>
<p><strong>Taiwan.</strong> By default it stays calm. Or China blockades it in 2037, when American stocks are emptied by the European war, and the world loses most of its leading-edge chips for most of a year.</p>
<p><strong>AI.</strong> By default AI is a normal technology that adds a little growth every year and keeps spreading, as on the 2050 page. It can also stay in the base growth rates, or start improving itself. Europe can rent it from the United States, adopt it fast, build its own, or adopt and build.</p>

<div class="controls" id="setup-controls"></div>
<p class="controls" id="setup-status"></p>

<p>From here on the page moves one year at a time; where little changes, a step covers several years. The panel that sticks to the top shows the year you are reading. Its tabs switch between the economy, people, trade, dependencies and AI. Each column heading can be clicked to draw that measure from 2026 to 2050 in the last column, and each year on the timeline to jump there.</p>

<!-- ======================================================================= -->
<div id="playbook">
<div id="dash"></div>

<h2 id="before">Before the war, 2027–2029</h2>

<p>Three years in which Russia rebuilds an army and Europe tries to build one. Little of it shows in the economy. Most of it shows in budgets, factories and the sea around the Baltic states.</p>

<section class="step" data-year="2027" data-phase="before the war">
<h3><span>2027</span>An armistice, not a peace</h3>
<p>In the spring the guns in Ukraine fall silent along the line of contact. It is an armistice and not a peace treaty: Russia keeps the land it holds, Ukraine keeps its army, and a few European brigades stay in western Ukraine to make clear that a second invasion would hit them too. The United States lifts some of its sanctions. The EU keeps its own.</p>
<p>Russia does not demobilise. The armistice frees divisions, and they move north, to the Leningrad and Moscow military districts that were re-created in 2024 to face Finland and the Baltic states. The military budget of ₽17.1 trillion is spent in full. The factories that made shells for Ukraine keep making them, and for the first time since 2022 Russia's stocks grow instead of shrinking.</p>
<dl class="effects">
  <dt>Economy</dt><dd>Europe grows by about 1.4%, as the European Commission forecast, and inflation comes down from the Hormuz shock as oil gets cheaper. Interest rates stay high. Defence orders pour in: €150 billion of EU loans under the SAFE programme, Germany's €139.6 billion defence budget, Britain at 2.7% of GDP.</dd>
  <dt>Trade</dt><dd>On 1 January the ban on Russian LNG takes effect; on 30 September the last Russian pipeline gas stops. Europe now buys its gas from Norway and by ship, about half of the ships from the US. On 10 January China extends the pause on its rare-earth export controls once more, for one year, which reminds everyone that it can end it.</dd>
  <dt>AI</dt><dd>The large labs automate more of their own research. European firms use AI about as much as American ones, but the models, chips and data centres are American. Armies draw their lesson from Ukraine, where drones now cause most of the casualties on both sides, and order autonomous systems by the tens of thousands.</dd>
</dl>
<ul class="actors">
  <li data-a="de">The new military service is voluntary, but every 18-year-old man has to fill in a questionnaire about his fitness and willingness to serve. Enough volunteer to meet the first year's target.</li>
  <li data-a="at">Conscripts now serve nine months instead of six. The first counter-drone systems arrive; medium-range air defence will not be there before the end of the decade. The defence budget is €5.3 billion, about 1% of GDP.</li>
  <li data-a="uk">Spends 2.7% of GDP on defence and keeps a brigade in Estonia, where it leads NATO's forward land forces.</li>
  <li data-a="ru">Inflation falls to about <span data-n="ru:infl:2027"></span>, but the key rate stays in double digits and the civilian economy barely grows. Defence takes <span data-n="ru:def:2027"></span> of GDP.</li>
  <li data-a="us">Lifts some of its sanctions on Russia and spends about <span data-n="us:def:2027"></span> of GDP on defence, most of it to rebuild the missiles and interceptors it fired at Iran. Its LNG terminals now supply half of the ships that bring gas to Europe.</li>
  <li data-a="cn">The PLA turns a hundred in August, and the Party Congress in October gives Xi Jinping a fourth term. Neither brings the attack on Taiwan that some had predicted for 2027. Defence: <span data-n="cn:def:2027"></span> of GDP by the official count.</li>
</ul>
<p class="callout small lives">In Linz, Lena is seventeen and wants to be a nurse. In Kassel, Jonas is seventeen and wants to be an electrician. In Yekaterinburg, Artyom is seventeen; his father's metallurgical plant runs on defence orders.</p>
</section>

<section class="step" data-year="2028" data-phase="before the war">
<h3><span>2028</span>Testing</h3>
<p>Russia spends 2028 finding out what NATO will do. Undersea cables in the Baltic and the North Sea are cut faster than they can be repaired. A rail depot in Saxony burns down. GPS is jammed over the Gulf of Finland for weeks at a time, and drones close the airports of Munich and Copenhagen for days. In June Russian warships escort shadow-fleet tankers through Estonian waters and declare a "security zone" in the Gulf of Finland. Estonia, which stopped boarding tankers in its own waters in 2026 because Russian warships patrol them, protests and does nothing more. Nobody is killed, and nobody is sure what NATO's Article 5 would cover.</p>
<p>In November the United States elects a president. <span data-when="us=partial">The review of American forces in Europe concludes that Europeans should provide most of their own conventional defence. One armoured brigade leaves; the aircraft, ships, satellites and intelligence stay.</span><span data-when="us=full">The new administration stops the cuts, keeps its forces in Europe and tells Moscow so.</span><span data-when="us=out">The new administration keeps its bases in Germany but says it will not fight Russia over "border disputes in the Baltic". Two of its three combat brigades in Europe go home.</span></p>
<dl class="effects">
  <dt>Economy</dt><dd>Growth holds at about 1.3% and inflation is back near 2%. Defence reaches <span data-n="eu:def:2028"></span> of GDP in the EU and <span data-n="de:def:2028"></span> in Germany, where it is exempt from the debt brake. Much of it is borrowed, and bond yields drift up.</dd>
  <dt>Trade</dt><dd>Insurers raise war-risk premiums for ships in the Baltic. Russia's Baltic oil ports, Primorsk and Ust-Luga, ship under naval escort. China extends its rare-earth pause again, and European arms makers stockpile magnets while they can still buy them.</dd>
  <dt>AI</dt><dd>Cyberattacks on European utilities and hospitals are written with AI, and so is the disinformation around each incident. <span data-when="ai=rsi">The American labs' automated AI researchers start to work: from 2030, in this branch, AI does most of the work of improving AI.</span><span data-when="ai!=rsi">AI research gets faster, but not runaway.</span></dd>
</dl>
<ul class="actors">
  <li data-a="de">The Bundeswehr has about <span data-n="de:arms:2028"></span> soldiers, and the brigade in Lithuania becomes, as planned, the army's most ready.</li>
  <li data-a="at">The defence budget rises to €5.43 billion. The debate about neutrality is louder than at any time since 1955, and changes nothing.</li>
  <li data-a="uk">Moves more aircraft to the north and starts to rebuild its stocks of air-defence missiles.</li>
  <li data-a="ru">Rotates units from Ukraine to the Baltic border and keeps <span data-n="ru:arms:2028"></span> men in uniform.</li>
  <li data-a="us">The campaign is about Iran, prices and China more than about the Baltic. Defence reaches <span data-n="us:def:2028"></span> of GDP.</li>
  <li data-a="cn">Taiwan elects a president in January. Beijing had hoped for a friendlier government, holds the largest exercise around the island so far when it does not get one, and goes back to waiting.</li>
</ul>
<p class="callout small lives">Emir, nineteen, does his nine months with the Bundesheer. In Kassel, Jonas fills in the Bundeswehr's questionnaire and ticks "no".</p>
</section>

<section class="step" data-year="2029" data-phase="before the war">
<h3><span>2029</span>The warning year</h3>
<p>In September Russia and Belarus hold Zapad-2029, the exercise they hold every four years. The last one, in 2025, officially had about 100,000 troops. This one is larger, and when it ends many of the units stay: in Belarus, around Pskov, in Kaliningrad. The intelligence services that had said "by 2029" now say "within months". Germany and Austria both hold elections this year, and in both the war that has not started dominates the campaign.</p>
<p>Europe moves, late. Poland, Finland and the Baltic states call up reservists. Germany calls up its own and turns the rail timetables of its plan for moving allied troops into working schedules. Britain sends a second brigade to Estonia. Governments buy gas at any price to fill storage to the brim. <span data-when="us=full">Two American divisions deploy to Poland and the Baltic states. It does not deter.</span><span data-when="us=out">Washington says it will sell weapons for cash and send no troops.</span> <span data-when="china=backs">China signs the long-delayed Power of Baikal pipeline deal at Russia's price, and quietly stops licensing magnet exports to European arms makers.</span></p>
<dl class="effects">
  <dt>Economy</dt><dd>Firms stop investing until they know what happens. GDP per head falls <span data-n="eu:gap:2029" data-fmt="abs"></span> below where it would otherwise be in the EU, <span data-n="de:gap:2029" data-fmt="abs"></span> in Germany. Defence reaches <span data-n="de:def:2029"></span> of GDP in Germany and <span data-n="eu:def:2029"></span> across the EU.</dd>
  <dt>Trade</dt><dd>Ships avoid the Baltic where they can. Gas costs more because everyone is buying it at once; Europe's energy bill rises back to <span data-n="eu:energy:2029" data-fmt="abs"></span> of GDP. Russia moves oil exports from the Baltic to its Arctic and Black Sea ports and stockpiles Chinese machine tools and chips.</dd>
  <dt>AI</dt><dd>Along the eastern border the EU builds what it calls a drone wall: sensors, software that fuses their data with AI, and interceptor drones by the tens of thousands. In the model drones and autonomous systems take about <span data-n="eu:drones:2029"></span> of European defence spending, up from <span data-n="eu:drones:2026"></span> in 2026.</dd>
</dl>
<ul class="actors">
  <li data-a="eu">In uniform: <span data-n="eu:arms:2029"></span>, up from <span data-n="eu:arms:2026"></span> in 2026.</li>
  <li data-a="at">The government reminds everyone of two things that are both true: a neutral may not let the troops of a party to a war cross its territory, and Article 23j of the constitution lets Austria take full part in the EU's common security policy. The militia is called up for exercises.</li>
  <li data-a="ru">The economy runs hot: inflation rises to <span data-n="ru:infl:2029"></span> and defence to <span data-n="ru:def:2029"></span> of GDP.</li>
  <li data-a="us"><span data-when="us!=out">Pre-positions munitions in Poland and Germany and moves tankers and surveillance aircraft to Britain.</span><span data-when="us=out">Sells Patriot batteries and shells to whoever pays first, and moves a carrier group from the Mediterranean to the Pacific.</span></li>
  <li data-a="cn"><span data-when="china=neutral">Tells Moscow privately that it will not risk its European market, and tells Brussels publicly that it is not a party to any conflict.</span><span data-when="china=backs">Buys Russian gas and oil years in advance, and quietly moves its foreign reserves out of euros.</span></li>
</ul>
<p class="callout small lives">Lena starts nursing school in Linz. Jonas is an apprentice electrician. Artyom studies engineering in Yekaterinburg; his deferment runs out next year.</p>
</section>

<h2 id="war">The war, 2030–2033</h2>

<p>Four years of high-intensity war on NATO's eastern flank, with missiles and drones reaching across Europe. The worst year for the economy is the first full one, 2031. The deaths are spread over all four.</p>

<section class="step" data-year="2030" data-phase="war, first year">
<h3><span>2030</span>The first night</h3>
<p>A week after Russia's presidential election in March, after weeks of staged incidents on the Estonian border and claims that Russian speakers in Narva are in danger, Russia attacks. Hundreds of missiles and thousands of drones hit air bases, ports and rail junctions from Tallinn to Rzeszów, the LNG terminals at Świnoujście and Klaipėda, the floating terminals at Wilhelmshaven, undersea cables and power stations. Russian forces cross into Estonia and Latvia, and from Belarus and Kaliningrad they try to close the Suwałki gap, the strip of land that connects the Baltic states with Poland. Finland is attacked in the north.</p>
<p>NATO invokes Article 5 within hours, and the EU its own mutual-defence clause, Article 42(7). The British brigade in Estonia and the German brigade in Lithuania fight on the first day. Moscow says any country that lets NATO forces through is a party to the war, and that nuclear weapons remain an option.</p>
<p data-when="us=partial">American aircraft, satellites, tankers and intelligence are there from the first day, American ground troops hardly at all. NATO wins control of the air over the Baltic in about six weeks, and the Russian advance stops short of Tartu and Daugavpils.</p>
<p data-when="us=full">American air power and two armoured divisions join in the first week. The Russian advance stops within days.</p>
<p data-when="us=out">The United States condemns the attack and stays out. Without American satellites, tankers and long-range strike, Europe takes months to win the air. Russian forces reach the outskirts of Tallinn and close the Suwałki gap for three weeks.</p>
<p class="controls" data-switch="us china"></p>
<dl class="effects">
  <dt>Economy</dt><dd>Stock markets fall by a quarter in a week and gas prices triple. The EU suspends its fiscal rules and borrows jointly for defence, as it did for the pandemic; the ECB buys bonds to keep the gaps between governments' borrowing costs in check. Over the ten months of war this year, GDP per head is <span data-n="eu:gap:2030" data-fmt="abs"></span> below the no-war path in the EU, <span data-n="de:gap:2030" data-fmt="abs"></span> in Germany and <span data-n="ru:gap:2030" data-fmt="abs"></span> in Russia.</dd>
  <dt>Trade</dt><dd>The Baltic closes to merchant shipping. German railways give priority to the military, which moves allied soldiers and vehicles east on the same lines that carry car parts. What was left of Europe's trade with Russia ends. Russia's oil leaves through the Arctic, the Black Sea and the pipelines to China, at deeper discounts. <span data-when="china=neutral">China calls for restraint and keeps selling to both sides.</span><span data-when="china=backs">China blames NATO enlargement, buys all the oil Russia can send it, and stops exporting magnets and drone parts to Europe.</span></dd>
  <dt>AI</dt><dd>It is the first war between powers that both use AI at scale: drones that pick their own targets once jamming cuts the link to their pilot, software that fuses the eastern flank's sensors into one picture, propaganda written in every European language. Cyberattacks hit the power grids. Europe's governments, hospitals and armies run on American clouds; <span data-when="us!=out">with the US on Europe's side, that is an asset.</span><span data-when="us=out">with the US staying out, that is a risk, because the American government can decide who uses them.</span></dd>
</dl>
<ul class="actors">
  <li data-a="eu">In uniform: <span data-n="eu:arms:2030"></span>. People driven from their homes this year: <span data-n="eu:moved:2030"></span>, most of them in the Baltic states and eastern Poland.</li>
  <li data-a="de">Within weeks military service becomes compulsory. Drones and missiles hit Bremerhaven, the rail yards on the way east and the Rhine bridges. About <span data-n="de:moved:2030"></span> refugees arrive.</li>
  <li data-a="at">Declares its neutrality. Its airspace and railways are closed to Russia, which is easy, and stay open to the supplies of its EU partners under Article 23j, which is not. Moscow calls Austria a party to the war; Vienna answers that it is meeting its obligations as a member of the EU and will not fight. The militia is mobilised: <span data-n="at:arms:2030"></span> in uniform.</li>
  <li data-a="uk">At war from the first day: the brigade in Estonia, the RAF over the Baltic, the Royal Navy in the North Atlantic and over the cables.</li>
  <li data-a="ru">Every remaining Russian bank is cut off, and buyers of Russian oil face American and European sanctions. Russia has <span data-n="ru:arms:2030"></span> men in uniform by the end of the year.</li>
  <li data-a="us"><span data-when="us=partial">Sends weapons, satellites, aircraft and ships, and pays for it with a war supplemental; inflation rises to <span data-n="us:infl:2030"></span>.</span><span data-when="us=full">At war for the first time with a nuclear power. Two divisions fight in the Baltic states, and the draft is debated in Congress for the first time since 1973.</span><span data-when="us=out">Stays out. Europe’s savings flow to New York, and the dollar has its best year since 2022.</span></li>
  <li data-a="cn"><span data-when="china=neutral">Sells to both sides and buys Russia’s oil at a discount. Its output is <span data-n="cn:gap:2030"></span> against the path without the war, a small gain.</span><span data-when="china=backs">The EU and the United States sanction its largest banks. Its exports are <span data-n="cn:exp:2030" data-fmt="abs"></span> below their path within the year.</span></li>
</ul>
<p class="callout small lives">Lena is twenty and in her second year of nursing school; the hospital in Linz clears beds for casualties flown in from the east. Jonas is twenty, and in June he gets his call-up. He spends two years in a logistics battalion moving NATO convoys east from Bremerhaven. In Columbus, Ohio, Tyler is twenty and an apprentice in heating and air conditioning; <span data-when="us=partial">his National Guard unit is put on alert and never deploys.</span><span data-when="us=full">his National Guard unit is mobilised in the autumn.</span><span data-when="us=out">nobody he knows is going anywhere.</span></p>
</section>

<section class="step" data-year="2031" data-phase="war, second year">
<h3><span>2031</span>The first winter</h3>
<p><span data-when="us=partial">By spring the front has settled. NATO has pushed Russia back towards the border, but Russia holds Narva and a strip of eastern Latvia.</span><span data-when="us=full">By spring Russian forces are back behind the border, and the war moves into the air and onto Russian territory.</span><span data-when="us=out">The Suwałki gap is open again, but Russia holds most of eastern Estonia, and the front stays there.</span> The Suwałki corridor is the most heavily defended strip of land in Europe.</p>
<p>The winter is the hardest. Missiles and drones hit power stations, gas compressors and refineries. Germany has rolling blackouts, Germany and Austria ration gas for industry, and drones hit the Humber refineries in England twice. Inflation peaks at <span data-n="de:infl:2031"></span> in Germany, <span data-n="at:infl:2031"></span> in Austria, <span data-n="uk:infl:2031"></span> in the UK and <span data-n="ru:infl:2031"></span> in Russia. Russia announces a second, larger mobilisation, and several hundred thousand men leave the country before the borders close.</p>
<p data-when="at=struck">On a February night, cruise missiles and drones hit the Baumgarten gas hub, two Danube power plants and the rail yards in Linz and Villach. Moscow calls them "military logistics of a non-neutral state". Seventy people die that night, most of them in Linz, and about four hundred in the months of strikes and sabotage that follow. Linz has no heating for five days. The EU invokes Article 42(7) for Austria, and German and Italian air defence units arrive within a week.</p>
<p class="controls" data-switch="at"></p>
<dl class="effects">
  <dt>Economy</dt><dd>The worst year. GDP per head is <span data-n="eu:gap:2031" data-fmt="abs"></span> below the no-war path in the EU, <span data-n="de:gap:2031" data-fmt="abs"></span> in Germany, <span data-n="at:gap:2031" data-fmt="abs"></span> in Austria, <span data-n="uk:gap:2031" data-fmt="abs"></span> in the UK and <span data-n="ru:gap:2031" data-fmt="abs"></span> in Russia. Car plants switch to trucks, drones and shells. Governments cap energy prices and borrow to pay for it; debt reaches <span data-n="eu:debt:2031"></span> of GDP in the EU and <span data-n="uk:debt:2031"></span> in the UK.</dd>
  <dt>Trade</dt><dd>Germany's exports are <span data-n="de:exp:2031" data-fmt="abs"></span> below their path: it sells less abroad and sends more to its own army. Europe's energy bill reaches <span data-n="eu:energy:2031" data-fmt="abs"></span> of GDP, close to the peak of 2022. Every missile and drone Europe builds needs Chinese magnets. <span data-when="china=neutral">China keeps selling them, at higher prices and under licences it can withdraw; its share of the EU's imports rises to <span data-n="eu:china:2031"></span>, because nobody else can supply them.</span><span data-when="china=backs">China has stopped selling them. Drone and missile production stalls for half a year, until stocks, recycling and supplies from Australia, the US and Japan catch up. China's share of the EU's imports falls from a fifth to <span data-n="eu:china:2031"></span>.</span></dd>
  <dt>AI</dt><dd>AI loses to heat and shells. Power is rationed, data centres are targets and engineers are drafted, and the building of data centres stops for two years. Europe's share of the world's AI computing falls to <span data-n="eu:compute:2031"></span>. On the battlefield drones and autonomous systems reach <span data-n="eu:drones:2031"></span> of European defence spending.</dd>
</dl>
<ul class="actors">
  <li data-a="eu">People driven from their homes so far: <span data-n="eu:moved:2031"></span>. War dead so far: <span data-n="eu:dead:2031"></span>.</li>
  <li data-a="de">Refugees so far: <span data-n="de:moved:2031"></span>. Rolling blackouts in the first winter.</li>
  <li data-a="at">About <span data-n="at:moved:2031" data-minus="2030"></span> refugees arrive in a single year, half of them in Vienna. The German car plants that factories around Linz supply convert to trucks and shells.</li>
  <li data-a="uk">Rolling blackouts after the refinery strikes. Defence takes <span data-n="uk:def:2031"></span> of GDP.</li>
  <li data-a="ru">War dead so far: <span data-n="ru:dead:2031"></span>. Emigrants since the war began: <span data-n="ru:moved:2031"></span>.</li>
  <li data-a="us">The munitions plants in Ohio, Arkansas and Pennsylvania run three shifts, and Europe pays for much of what they make. Defence takes <span data-n="us:def:2031"></span> of GDP and inflation reaches <span data-n="us:infl:2031"></span>; LNG sold to Europe brings in <span data-n="us:energy:2031"></span> of GDP, net.</li>
  <li data-a="cn"><span data-when="china=neutral">Its factories make the drones and their parts for both sides, through intermediaries in Central Asia and Turkey for the Russian side. It supplies <span data-n="ru:china:2031"></span> of Russia’s imports.</span><span data-when="china=backs">Supplies <span data-n="ru:china:2031"></span> of Russia’s imports and loses much of Europe: its output is <span data-n="cn:gap:2031" data-fmt="abs"></span> below the path without the war.</span></li>
</ul>
<p class="callout small lives">Artyom is twenty-one when the second mobilisation comes, and spends three years as a sapper. Emir spends this winter and the next in a militia air-defence unit, guarding the Danube power plants against drones.<span data-when="at=struck"> After the strikes his company is called up for eight months to guard substations.</span> Aylin's brother is wounded with the German brigade in Lithuania.</p>
</section>

<section class="step" data-year="2032" data-phase="war, third year">
<h3><span>2032</span>A war of factories</h3>
<p>The front hardly moves, and the war becomes a contest of production: shells, drones, interceptors, and the people to run them. Europe's capacity to make artillery shells, which grew fivefold between 2022 and 2026, doubles again. Russia used up the last of its Soviet stocks in the mid-2020s and now depends on what it makes and on what North Korea and Iran send. NATO's aircraft and long-range drones strike Russian refineries, railways and arms plants.</p>
<p>Britain brings back national service: eighteen months, for men and women born from 2011. With it the armed forces reach <span data-n="uk:arms:2032"></span>, more than twice what they were in 2026. In November the United States elects a president again. <span data-when="us=partial">The winner keeps the weapons flowing.</span><span data-when="us=full">The war is the issue of the campaign, and the winner keeps American forces in it.</span><span data-when="us=out">The winner promises to keep America out. Europe stops hoping.</span></p>
<dl class="effects">
  <dt>Economy</dt><dd>Output stays <span data-n="eu:gap:2032" data-fmt="abs"></span> below its path in the EU. Wages lag prices for the third year. Taxes rise: war surcharges in Germany and Austria, a tax on war profits in Britain. Debt reaches <span data-n="de:debt:2032"></span> of GDP in Germany and <span data-n="uk:debt:2032"></span> in the UK.</dd>
  <dt>Trade</dt><dd>Europe imports more weapons from the US and South Korea and exports fewer cars and machines. Russia sells its oil to China and India at whatever price they offer: its net energy income falls to <span data-n="ru:energy:2032"></span> of GDP, from <span data-n="ru:energy:2026"></span> before the war. China supplies <span data-n="ru:china:2032"></span> of Russia's imports.</dd>
  <dt>AI</dt><dd>Design cycles for drones and electronic warfare shrink from years to weeks, and both sides use AI to write the software and test it. <span data-when="ai=rsi">In this branch AI has been improving itself since <span data-v="rsiYear"></span>. The side with access to the frontier models has an edge in jamming, targeting and logistics, and Europe has access through American companies, on American terms.</span><span data-when="ai!=rsi">The advantage goes to whoever can produce and update fastest, not to whoever has the best model.</span></dd>
</dl>
<ul class="actors">
  <li data-a="eu">Children not born because of the war, so far: <span data-n="eu:births:2032"></span>.</li>
  <li data-a="at">Steyr, Hirtenberger, Schiebel and Rheinmetall's vehicle plant in Vienna run three shifts. A solidarity levy on large estates, modelled on West Germany's Lastenausgleich of 1952, is passed for ten years.</li>
  <li data-a="uk">Drones hit the Humber refineries again. Inflation stays at <span data-n="uk:infl:2032"></span>, and real wages fall for the third year in a row.</li>
  <li data-a="ru">Inflation of <span data-n="ru:infl:2032"></span>, rationing in all but name, and another wave of emigration: <span data-n="ru:moved:2032"></span> people have left since the war began.</li>
  <li data-a="us">Has sent Europe so many interceptors and long-range missiles that the Indo-Pacific Command warns Congress it could not fight China for long. Debt: <span data-n="us:debt:2032"></span> of GDP.</li>
  <li data-a="cn">Taiwan elects a president again. Beijing watches how fast the United States can produce missiles, and how slowly.</li>
</ul>
<p class="callout small lives">In Leicester, Amy and Raj's son is twenty-one when national service comes back. He spends eighteen months in the Royal Logistic Corps in Poland. His cousin, a Royal Marine, does not come home. In Hefei, Chen Yu is twenty-two and studies robotics; <span data-when="china=neutral">the plant where he does his internship cannot hire fast enough.</span><span data-when="china=backs">the plant where he does his internship has lost its German customers and lays people off.</span></p>
</section>

<section class="step" data-year="2033" data-phase="war, fourth year">
<h3><span>2033</span>Exhaustion</h3>
<p>By the fourth year both sides are running out of something. Russia is running out of men. It has lost <span data-n="ru:dead:2033"></span> people in this war, on top of those it lost in Ukraine; the regions that supplied soldiers for Ukraine have few left to give, and a third mobilisation is postponed twice. Europe is running out of patience. Its governments are losing elections to parties that promise to end the war on almost any terms.</p>
<p>A last Russian offensive in the spring gains a few villages. Talks begin in the autumn, in <span data-when="at=spared">Vienna, which is what Austria's neutrality was for</span><span data-when="at=struck">Geneva; after the strikes Vienna is no longer neutral ground</span>.</p>
<dl class="effects">
  <dt>Economy</dt><dd>Economies adapt to war: inflation falls to <span data-n="de:infl:2033"></span> in Germany and <span data-n="ru:infl:2033"></span> in Russia. GDP per head is still <span data-n="eu:gap:2033" data-fmt="abs"></span> below the no-war path in the EU. Debt reaches <span data-n="eu:debt:2033"></span> of GDP in the EU and <span data-n="ru:debt:2033"></span> in Russia, where it was <span data-n="ru:debt:2026"></span> in 2026.</dd>
  <dt>Trade</dt><dd>Escorted convoys cross the Baltic again. Europe's energy bill falls to <span data-n="eu:energy:2033" data-fmt="abs"></span> of GDP as demand drops and new wind, solar and LNG capacity arrives. Russia's imports are <span data-n="ru:imp:2033" data-fmt="abs"></span> below their path, and most of what it does import comes from China.</dd>
  <dt>AI</dt><dd>Both sides use AI to analyse the satellite and drone images that will be used to monitor a ceasefire line. The armies that end this war spend <span data-n="eu:drones:2033"></span> (Europe) and <span data-n="ru:drones:2033"></span> (Russia) of their budgets on drones and autonomous systems.</dd>
</dl>
<ul class="actors">
  <li data-a="eu">War dead: <span data-n="eu:dead:2033"></span>, most of them Polish, Finnish and Baltic.</li>
  <li data-a="de">War dead: <span data-n="de:dead:2033"></span>. Refugees: <span data-n="de:moved:2033"></span>.</li>
  <li data-a="uk">War dead: <span data-n="uk:dead:2033"></span>. Debt: <span data-n="uk:debt:2033"></span> of GDP.</li>
  <li data-a="us">War dead: <span data-n="us:dead:2033"></span><span data-when="us=out">, none of them in this war</span>.</li>
  <li data-a="cn"><span data-when="china=neutral">Offers to mediate and is turned down by both sides.</span><span data-when="china=backs">Proposes a peace plan that freezes the front, which Moscow accepts and Europe rejects.</span></li>
</ul>
<p class="callout small lives">Jonas's two years end in the summer, and he goes back to his apprenticeship. Lena qualifies as a nurse and works double shifts. Artyom's best friend and his uncle are killed.</p>
</section>

<h2 id="after">After the war, 2034–2040</h2>

<p>The fighting stops, but most of the war's economic costs come after it: the debt, the taxes to service it, defence that stays high, and people who are missing. And from the first day of the armistice there is a second question, which nobody can answer for years: whether it holds.</p>

<p>The record is not reassuring. Of the 48 ceasefires between states after wars from 1946 to 1997 that Virginia Page Fortna studied, 21 broke down into another war between the same states. Peace lasted longer where monitors or peacekeepers stood between the armies, and after decisive victories; it was more fragile between states with a history of fighting each other, and where the balance of power shifted after the war. This armistice has monitors and a demilitarised zone, but no decisive victory, a long history, and a Russia that will rebuild. Russia itself fought again three years after the Khasavyurt accord ended its first war in Chechnya in 1996, and seven years after the Minsk agreement of 2015. Finland signed a peace with the Soviet Union in March 1940 and was at war with it again fifteen months later. The armistice in Korea, on the other hand, has held since 1953 without ever becoming a peace. The chapter <a href="#again">Does it happen again?</a> has the evidence; the switches decide which of the three paths the years below follow, and whether China moves on Taiwan while the West is exhausted.</p>

<p class="controls" data-switch="peace taiwan"></p>

<section class="step" data-year="2034" data-phase="armistice">
<h3><span>2034</span>Armistice</h3>
<p>The armistice is signed in February, in <span data-when="at=spared">Vienna</span><span data-when="at=struck">Geneva</span>. It is not a peace: a demilitarised zone thirty kilometres wide along the line of contact, unarmed observers from neutral states under the OSCE, a commission of officers from both sides that meets every week, an exchange of prisoners, and no treaty. <span data-when="us=partial">Russia withdraws from Latvia and keeps Narva under a "temporary administration" that NATO does not recognise.</span><span data-when="us=full">Russia withdraws to its border.</span><span data-when="us=out">Russia keeps most of eastern Estonia, which NATO does not recognise.</span> The sanctions stay. There is no victory parade in Moscow, and none in Brussels either. Each side tells itself a different story: Russia that it stopped NATO's advance at its border, Europe that it threw back an invasion. Both are true enough to be believed and neither settles anything.</p>
<p>The war killed about <span data-n="eu:dead:2034"></span> people in the EU, <span data-n="uk:dead:2034"></span> in Britain and <span data-n="ru:dead:2034"></span> in Russia<span data-when="us!=out">, and <span data-n="us:dead:2034"></span> Americans</span>. <span data-n="eu:moved:2034"></span> people in the EU were driven from their homes, and <span data-n="ru:moved:2034"></span> left Russia. About <span data-n="eu:births:2034"></span> children in the EU were not born.</p>
<dl class="effects">
  <dt>Economy</dt><dd>Soldiers come home and inflation falls below 5% in Europe. GDP per head recovers, but not to where it would have been: <span data-n="eu:gap:2034" data-fmt="abs"></span> short in the EU, <span data-n="de:gap:2034" data-fmt="abs"></span> in Germany, <span data-n="ru:gap:2034" data-fmt="abs"></span> in Russia. Debt stands at <span data-n="eu:debt:2034"></span> of GDP in the EU, <span data-n="de:debt:2034"></span> in Germany, <span data-n="at:debt:2034"></span> in Austria and <span data-n="uk:debt:2034"></span> in the UK.</dd>
  <dt>Trade</dt><dd>Europe does not go back to Russian energy, and Russia does not get its European customers back. Russia's exports stay <span data-n="ru:exp:2034" data-fmt="abs"></span> below their path, and China supplies <span data-n="ru:china:2034"></span> of its imports.</dd>
  <dt>AI</dt><dd>The autonomy built for the war moves into factories, ports and logistics, as radar and jet engines did after 1945. In the model it adds to how much of AI's gains Europe realises in the four years after the war. The demilitarised zone becomes the most closely watched strip of land in the world: sensors, drones and software that flags every vehicle that moves.</dd>
</dl>
<ul class="actors">
  <li data-a="eu">Defence falls back to <span data-n="eu:def:2034"></span> of GDP, and will not fall much further.</li>
  <li data-a="ru">Demobilises slowly: <span data-n="ru:arms:2036" data-minus="2033"></span> men leave the army in the first three years, to towns where the plants that made shells are cutting shifts. Defence stays at <span data-n="ru:def:2034"></span> of GDP and inflation at <span data-n="ru:infl:2034"></span>.</li>
  <li data-a="us"><span data-when="us!=out">Takes credit for the armistice and sends Europe the bill for the weapons still on order. Its defence spending falls to <span data-n="us:def:2034"></span> of GDP.</span><span data-when="us=out">Offers to lift its own sanctions on Russia if Europe pays more for American protection. Europe, which fought without it, declines.</span></li>
  <li data-a="cn"><span data-when="china=neutral">Has lost nothing and gained a customer: Russia now buys <span data-n="ru:china:2034"></span> of its imports from China and sells it oil at a discount that does not go away.</span><span data-when="china=backs">Comes out with Russia as a client state and Europe as an adversary. Its exports are still <span data-n="cn:exp:2034" data-fmt="abs"></span> below their path.</span></li>
</ul>
<p class="callout small lives">Artyom comes home with a medal he does not wear. Jonas finishes his apprenticeship. In Columbus, Tyler goes to two funerals in one month for friends from high school who had enlisted<span data-when="us=out">, one killed in a training accident and one by a drunk driver; the war he watched on television did not touch them</span>.</p>
</section>

<section class="step" data-year="2035" data-phase="after the war">
<h3><span>2035</span>The bill</h3>
<p>Peace has to be paid for. Germany adds a war surcharge to income tax and a levy on large estates. Britain keeps its tax on war profits, makes its temporary 50% top rate permanent and puts a one-off levy on London property, which together pay for about a third of its war. Austria's solidarity levy on large estates runs until 2042. The EU's joint war bonds will be repaid until the 2060s, as the pandemic bonds of 2021 are repaid until 2058. It is the year NATO's allies promised in 2025 to spend 5% of GDP on defence and security; this year every one of them does.</p>
<p>The taxes will stay. Economists have a name for it, the displacement effect: Alan Peacock and Jack Wiseman found in 1961 that British public spending rose in steps with each war and never fell back to where it had been, because voters who had accepted higher taxes for the war accepted them afterwards. Britain made the last payment on its loans from the Second World War in 2006. The other half of the bill is paid by savers. After 1945 Britain and the United States held interest rates below inflation for decades, and Carmen Reinhart and Belen Sbrancia estimate that this liquidated debt worth three to four per cent of GDP a year. Something like it happens now: the ECB keeps rates low while governments refinance.</p>
<p data-when="atAfter=nato">Austria decides it has had enough of being neutral. Parliament repeals the neutrality law of 1955 with a two-thirds majority, and Austria joins NATO in 2036. It commits to spend 3% of GDP on defence, and the premium investors demanded on its bonds and its property shrinks.</p>
<p data-when="atAfter=neutral">Austria stays neutral on paper and joins everything else: the EU's defence fund, its air and missile defence, its joint procurement. By 2036 it is in a European defence union in all but name.</p>
<p class="controls" data-switch="atAfter"></p>
<dl class="effects">
  <dt>Economy</dt><dd>Growth returns to its old rate, from a lower level. The EU sets up a reconstruction fund for the Baltic states and eastern Poland. Interest on the war debt competes with pensions for money: debt is <span data-n="eu:debt:2035"></span> of GDP in the EU, against <span data-n="eu:debt:2035:nowar"></span> without the war.</dd>
  <dt>Trade</dt><dd>Europe signs long-term LNG contracts with the US, Qatar and Canada and builds wind, solar, grids and, in some countries, nuclear faster than before the war. Its net energy bill falls to <span data-n="eu:energy:2035" data-fmt="abs"></span> of GDP.</dd>
  <dt>AI</dt><dd>Europe has to decide whether to keep renting its AI or to build some of it. <span data-when="europe=rent">In the current setting it keeps renting, and pays <span data-n="eu:rents:2035"></span> of GDP a year abroad in licences, cloud bills and the profits of foreign platforms, rising as AI does more.</span><span data-when="europe=adopt">In the current setting it adopts fast and rents the stack, realising more of the gains and paying a fifth to a third of them abroad.</span><span data-when="europe=build|both">In the current setting it builds its own models, chips and data centres. That has cost growth since 2027, and from now on it keeps more of the gains at home.</span></dd>
</dl>
<ul class="actors">
  <li data-a="de">Defence: <span data-n="de:def:2035"></span> of GDP, the Bundeswehr <span data-n="de:arms:2035"></span> soldiers.</li>
  <li data-a="at">Defence: <span data-n="at:def:2035"></span> of GDP. In uniform: <span data-n="at:arms:2035"></span>.</li>
  <li data-a="uk">Defence: <span data-n="uk:def:2035"></span> of GDP. National service ends; a reserve of 100,000 stays.</li>
  <li data-a="us">Social Security's trust fund ran out last year, as its trustees predicted in 2026, and Congress patches it with higher payroll taxes and a later retirement age. The war debt and the pension debt are argued about in the same budget.</li>
  <li data-a="cn">2035 is the year by which the PLA was to complete its modernisation. It declares that it has.</li>
</ul>
<p class="callout small lives">Lena and Emir's savings have lost a fifth of their value in real terms since 2030. Their parents' generation is told that pensions will rise more slowly, to share the burden.</p>
</section>

<section class="step" data-year="2036" data-phase="after the war">
<h3><span>2036</span>Elections</h3>
<p>In March Russia elects a president. Vladimir Putin, who was re-elected a week before the war began, is 83. Whoever follows him inherits an economy that is smaller, older and more dependent on China than before the war, well over a million dead in two wars, sanctions that will stay as long as the armistice line does not move, and an army that wants to know what it fought for. Russian history offers two precedents for what follows a lost war. Defeat in Crimea in 1856 was followed by the emancipation of the serfs and the Great Reforms; defeat by Japan in 1905 by a revolution and a parliament; the war in Afghanistan by perestroika. But Germany after 1918 showed what a defeat that is not admitted can turn into.</p>
<p data-when="peace=cold">In this branch the successor comes from the security services and changes the faces, not the system. The new president calls the armistice a victory, keeps defence at <span data-n="ru:def:2037"></span> of GDP and promises that the "temporarily separated" territories will come home one day, without saying when. It is the Korean ending: no war, no peace, a line that both sides guard.</p>
<p data-when="peace=second">In this branch the successor is a general's candidate who campaigned against the "betrayal of 2034", the claim that the army was winning when the politicians signed. He promises that Russia will finish what it started, rebuilds the army along the lines of the last war, and tells every audience that NATO is weaker than it looks.</p>
<p data-when="peace=thaw">In this branch the successor is a technocrat who needs the sanctions to end more than he needs the territories. He releases political prisoners in an amnesty for the tenth anniversary of the war's end, lets the Bank of Russia raise rates without being blamed, and asks the OSCE to start talks about a peace treaty.</p>
<p>In November the United States elects a president, and in January Taiwan did. In March France launches <em>L'Invincible</em>, the first of its new missile submarines, announced in 2026 together with an offer to station French nuclear-capable aircraft with allies. After the war Poland, Germany and the Baltic states take up the offer, and Poland's parliament debates whether it needs bombs of its own.</p>
<dl class="effects">
  <dt>Economy</dt><dd>GDP per head grows at its old rate but stays <span data-n="eu:gap:2036" data-fmt="abs"></span> below the no-war path in the EU and <span data-n="ru:gap:2036" data-fmt="abs"></span> in Russia. The births that were put off during the war begin to come: as after 1918 and after 1945, couples who waited have children, and in the model the next four years make up about a third of the births the war cost Europe.</dd>
  <dt>Trade</dt><dd><span data-when="china=neutral">Europe reduces its reliance on China after seeing how close it came to running out of magnets: China's share of EU imports drifts down to <span data-n="eu:china:2036"></span>.</span><span data-when="china=backs">The market Europe closed to China in 2030 stays mostly closed. China's share of EU imports is <span data-n="eu:china:2036"></span>, against <span data-n="eu:china:2036:nowar"></span> without the war, and Europe pays more for what it makes itself.</span></dd>
  <dt>AI</dt><dd>Building data centres resumes. Europe's share of the world's AI computing is <span data-n="eu:compute:2036"></span>, the United States' <span data-n="us:compute:2036"></span> and China's <span data-n="cn:compute:2036"></span>.</dd>
</dl>
<ul class="actors">
  <li data-a="ru">Population: <span data-n="ru:pop:2036"></span>, against <span data-n="ru:pop:2036:nowar"></span> without the war. Imports from China: <span data-n="ru:china:2036"></span> of the total.</li>
  <li data-a="us">GDP per head <span data-n="us:gdp:2036"></span>, with 2026 at 100; the EU's is <span data-n="eu:gdp:2036"></span>. Part of the difference is the war.</li>
</ul>
<p class="callout small lives">Artyom is twenty-six and works at the metallurgical plant where his father worked; the defence orders are smaller now, and so is his pay. He votes, because the plant takes attendance.</p>
</section>

<section class="step" data-year="2037" data-phase="after the war">
<h3><span>2037</span>A European defence union</h3>
<p>The EU turns what it did in the war into a treaty: joint procurement, joint borrowing for defence, a common air and missile shield, and a single market for weapons. Britain joins the procurement as a partner. Munich, Warsaw and Helsinki are the centres of a European defence industry that did not exist ten years earlier.</p>
<p data-when="taiwan=calm">In Asia nothing happens, which is not the same as nothing changing. American stocks of long-range missiles are lower than before the war, the PLA is larger, and the share of the world's most advanced chips made in Taiwan is falling as factories in Arizona, Japan and Germany come online; forecasters expect it to drop from about three quarters in 2030 to half by 2040. Each of these makes a move on Taiwan cheaper or more tempting, and none of them makes it happen.</p>
<p data-when="taiwan=blockade">In April China declares that every ship and aircraft bound for Taiwan must be inspected by its coast guard, and its navy stands behind the coast guard. It is a blockade without the word. American stocks of long-range missiles and interceptors went to Europe for four years and are not yet rebuilt; Europe has nothing to send. The United States escorts a few convoys, sanctions China's banks and does not fire. Taiwan's fabs run out of imported chemicals and gas within weeks. Chip-making slows everywhere, car plants in Germany stop, phones and servers are rationed by price, and in the model output falls 8.9% below its path in China and 3.2% in the United States, Bloomberg Economics' estimates for such a blockade, and 5–6% in Europe. After eight months it ends with a face-saving agreement that changes Taiwan's status on paper less than in practice.</p>
<p class="controls" data-switch="taiwan"></p>
<dl class="effects">
  <dt>Economy</dt><dd>GDP per head is <span data-n="eu:gap:2037" data-fmt="abs"></span> below the no-war path in the EU. Defence stays at <span data-n="de:def:2037"></span> of GDP in Germany and <span data-n="uk:def:2037"></span> in the UK.<span data-when="taiwan=blockade"> Inflation jumps to <span data-n="eu:infl:2037"></span> in Europe and <span data-n="us:infl:2037"></span> in the United States, and debt rises again, to <span data-n="eu:debt:2037"></span> of GDP in the EU.</span></dd>
  <dt>Trade</dt><dd><span data-when="taiwan=calm">China's share of EU imports is <span data-n="eu:china:2037"></span>.</span><span data-when="taiwan=blockade">Europe and the United States put tariffs on Chinese goods as they did on Russian ones. China's share of EU imports falls to <span data-n="eu:china:2038"></span> by 2038 and of American imports to <span data-n="us:china:2038"></span>; Russia's share rises to <span data-n="ru:china:2038"></span>.</span></dd>
  <dt>AI</dt><dd>AI adds <span data-n="eu:ai:2037"></span> to the EU's GDP per head, <span data-n="us:ai:2037"></span> to the United States' and <span data-n="cn:ai:2037"></span> to China's.<span data-when="taiwan=blockade"> In the year of the blockade the frontier stalls for want of chips, and Europe's dependence on imported chips scores <span data-n="eu:dep.chips:2037"></span> out of 10.</span></dd>
</dl>
<ul class="actors">
  <li data-a="us"><span data-when="taiwan=calm">Defence: <span data-n="us:def:2037"></span> of GDP. Most of it goes to the Pacific now.</span><span data-when="taiwan=blockade">Defence rises back to <span data-n="us:def:2038"></span> of GDP in 2038, and Congress asks why the missiles were in Poland.</span></li>
  <li data-a="cn"><span data-when="taiwan=calm">Defence: <span data-n="cn:def:2037"></span> of GDP. Its population is <span data-n="cn:pop:2037"></span> and falling by six to eight million a year.</span><span data-when="taiwan=blockade">Loses more than it gains: output, a third of its Western trade and the trust of every neighbour. Defence rises to <span data-n="cn:def:2038"></span> of GDP and stays there.</span></li>
</ul>
<p class="callout small lives">Jonas and Aylin move in together. Aylin's brother walks with a stick.<span data-when="taiwan=blockade"> Jonas, an electrician at a supplier to the car plant in Kassel, is on short-time work for five months because there are no chips for the cars. In Hefei, Chen Yu's plant loses its American orders overnight.</span></p>
</section>

<section class="step" data-year="2038" data-phase="after the war">
<h3><span>2038</span>The men who came back</h3>
<p>Wars send home more wounded than dead, and many of the wounds do not show. A RAND study found that about one in five Americans who came back from Iraq and Afghanistan had post-traumatic stress or major depression. Ukraine had more than 1.4 million registered veterans by early 2026, and estimates there are that a fifth to two fifths of them need psychological help. In this war about <span data-n="eu:arms:2033"></span> people served in the armies of the EU at the peak, and Britain's national service put most of a generation in uniform. For the armies of Europe, which have not had to care for this many veterans since the 1950s, it is a new kind of budget line.</p>
<p>In Russia it is a social problem. By early 2026, Novaya Gazeta Europe had found about 8,000 criminal judgments against veterans of the war in Ukraine, and researchers agreed that Russia had become a more violent country since 2022. The veterans of Afghanistan supplied the gangs of the 1990s. Now several hundred thousand more men come home from a second war, to regions where the plants that employed them in the war are cutting shifts. <span data-when="peace=second">Some of them are recruited again before they find work.</span><span data-when="peace=thaw">The new government pays for retraining and lets veterans' associations run businesses, which keeps most of them in work and some of them in politics.</span></p>
<dl class="effects">
  <dt>Economy</dt><dd>The war's bill moves from the budget to the labour market. Many of the men born between 2005 and 2015 served; some of them died, more were wounded, and they are missing from workplaces in their late twenties. GDP per head is <span data-n="eu:gap:2038" data-fmt="abs"></span> below the no-war path in the EU.</dd>
  <dt>Trade</dt><dd>Europe's net energy bill is down to <span data-n="eu:energy:2038" data-fmt="abs"></span> of GDP. Russia's net energy income: <span data-n="ru:energy:2038"></span> of GDP, against <span data-n="ru:energy:2038:nowar"></span> without the war.</dd>
  <dt>AI</dt><dd>Hospitals and veterans' services use AI to triage the backlog of claims and therapy. In Russia it is used to watch the veterans.</dd>
</dl>
<ul class="actors">
  <li data-a="uk">The Ministry of Defence pays pensions and treatment to more veterans of working age than at any time since the Korean War.</li>
  <li data-a="ru">In uniform: <span data-n="ru:arms:2038"></span>. <span data-when="peace=thaw">Defence is falling: <span data-n="ru:def:2038"></span> of GDP.</span><span data-when="peace!=thaw">Defence: <span data-n="ru:def:2038"></span> of GDP.</span></li>
</ul>
<p class="callout small lives">Artyom does not sleep through the night. He drinks less than his uncle did after Afghanistan, which his mother counts as progress. In Leicester, Amy and Raj's son is training to be a physiotherapist; the knee he hurt in Poland still aches when it rains.</p>
</section>

<section class="step" data-year="2039" data-phase="after the war">
<h3><span>2039</span>The line</h3>
<p>Five years after the armistice the demilitarised zone has become a border in all but name: cameras every few hundred metres, drones over it day and night, minefields behind it, and incidents every month. A Russian drone falls on a farm in Latgale; Estonian border guards shoot a man who turns out to be a smuggler; a Finnish fishing boat is boarded in the Gulf of Finland. The commission meets every week and settles most of them. Fortna's data say that this is what such monitors do best: they stop accidents and skirmishes from becoming wars, and they make it harder for either side to claim that the other started one.</p>
<p data-when="peace=cold">The intelligence services publish what they published in 2025: Russia is rebuilding. Michael Kofman wrote in 2026 that it would take Russia five to seven years after the Ukraine war to rebuild an army that could threaten NATO, and that it could use force in more limited ways much sooner. After this war Russia has fewer men to rebuild with and Europe has a larger army to deter it, and the warnings are softer than in 2025. They do not stop.</p>
<p data-when="peace=second">The intelligence services publish what they published in 2025, in sharper words: Russia has rebuilt enough to try again. Its army has fewer men and more drones, it holds an exercise on the Baltic border every summer, and its new president says in public that the armistice line is not a border. The warnings are believed this time, and they are not enough.</p>
<p data-when="peace=thaw">In Vienna, Russian and NATO officers begin talks about thinning out the forces on both sides of the line. They take a year to agree on an agenda. Some of the sanctions on Russian banks are lifted in exchange for the release of prisoners.</p>
<dl class="effects">
  <dt>Economy</dt><dd>Defence: <span data-n="eu:def:2039"></span> of GDP in the EU, <span data-n="de:def:2039"></span> in Germany, <span data-n="uk:def:2039"></span> in the UK and <span data-n="ru:def:2039"></span> in Russia.</dd>
  <dt>Trade</dt><dd>Russia's exports are <span data-n="ru:exp:2039" data-fmt="abs"></span> below their path.</dd>
  <dt>AI</dt><dd>Drones and autonomous systems take <span data-n="eu:drones:2039"></span> of European defence spending and <span data-n="ru:drones:2039"></span> of Russia's. Most of the watching on the line is done by software.</dd>
</dl>
<ul class="actors">
  <li data-a="at">In uniform: <span data-n="at:arms:2039"></span>. <span data-when="atAfter=nato">A NATO member for three years.</span><span data-when="atAfter=neutral">Still neutral, and still in every European defence project.</span></li>
  <li data-a="us">No treaty limits its nuclear weapons or Russia's, as none has since New START expired in February 2026. Both are building new ones, and so is China.</li>
</ul>
<p class="callout small lives">Emir, now twenty-nine, spends two weeks a year with the militia and the rest as a technician at the power plant on the Danube he once guarded.</p>
</section>

<section class="step" data-year="2040" data-phase="after the war">
<h3><span>2040</span>Paying it back</h3>
<p>The children not born in the war years start school, in classes noticeably smaller than the ones before them. Germany decides to raise the retirement age to 69 in the 2040s. Austria's pension commission raises it again, "to share the burden".</p>
<dl class="effects">
  <dt>Economy</dt><dd>The output gap settles at the war's lasting damage: <span data-n="eu:gap:2040" data-fmt="abs"></span> of GDP per head in the EU, <span data-n="de:gap:2040" data-fmt="abs"></span> in Germany, <span data-n="at:gap:2040" data-fmt="abs"></span> in Austria, <span data-n="uk:gap:2040" data-fmt="abs"></span> in the UK, <span data-n="ru:gap:2040" data-fmt="abs"></span> in Russia. It is capital that was destroyed, investment that went into munitions instead of machines, workers who are missing, and the interest on debt. Debt is <span data-n="eu:debt:2040"></span> of GDP in the EU against <span data-n="eu:debt:2040:nowar"></span> without the war.</dd>
  <dt>Trade</dt><dd>Europe's net energy bill is down to <span data-n="eu:energy:2040" data-fmt="abs"></span> of GDP. The war made imported energy so expensive and so dangerous that Europe replaced more of it than anyone had planned. Its dependence on Chinese minerals and on American chips and clouds has hardly changed.</dd>
  <dt>AI</dt><dd>AI fills some of the gaps the war left in the workforce. It adds <span data-n="eu:ai:2040"></span> to the EU's GDP per head, <span data-n="uk:ai:2040"></span> to the UK's, <span data-n="ru:ai:2040"></span> to Russia's, <span data-n="us:ai:2040"></span> to the United States' and <span data-n="cn:ai:2040"></span> to China's.<span data-when="europe=rent|adopt"> Europe pays <span data-n="eu:rents:2040"></span> of GDP a year for it abroad.</span></dd>
</dl>
<ul class="actors">
  <li data-a="eu">Births lost to the war, net of those made up after it: <span data-n="eu:births:2040"></span>.</li>
  <li data-a="ru">Population: <span data-n="ru:pop:2040"></span>, against <span data-n="ru:pop:2040:nowar"></span> without the war.</li>
  <li data-a="us">Debt: <span data-n="us:debt:2040"></span> of GDP, against <span data-n="us:debt:2040:nowar"></span> without the war.</li>
</ul>
<p class="callout small lives">Jonas pays the war surcharge on every payslip. Tyler installs heat pumps and home batteries in the suburbs of Columbus and has more work than he can do.</p>
</section>

<h2 id="long-run">The long run, 2041–2050</h2>

<p>The war is something people over thirty-five remember, and the numbers it left behind change slowly. What changes fast, if it changes, is whether there is another war.</p>

<section class="step" data-year="2041" data-phase="the long run">
<h3><span>2041</span>The seventh year</h3>
<p data-when="peace=cold">Seven years after the armistice, the interval between Minsk and the invasion of 2022, nothing happens. Russia holds its exercise on the Baltic border in September, as every year, and the units go home afterwards. Nobody can prove why. Perhaps the army is not ready, perhaps the president is not willing, perhaps deterrence works; the absence of a war leaves no evidence. In the research on armistices the risk of another war is highest in the first years and falls the longer peace lasts, and this one has lasted longer than Russia's last two.</p>
<p data-when="peace=second">In April Russia attacks again. It is a smaller war than the first and planned to stay small: missiles and drones on the ports of Tallinn, Riga and Klaipėda and on Finnish air bases, and a push across the demilitarised zone to take the rest of Estonia's north-east and cut the Baltic states' links to Finland. The new president says that Russia is only taking back what the armistice took from it, and that any country that answers is choosing a nuclear war. NATO answers. Its armies are larger than in 2030, its air defence denser and its stocks fuller, and within seven weeks the Russian forces are back behind the old line. A second armistice is signed in January 2042, on the same line, with more observers. In the model the second war kills <span data-n="ru:dead:2042" data-minus="2040"></span> more Russians, <span data-n="eu:dead:2042" data-minus="2040"></span> people in the EU and <span data-n="uk:dead:2042" data-minus="2040"></span> Britons.</p>
<p data-when="peace=thaw">In Geneva Russia and the European members of NATO sign a peace treaty. It is less than either side wanted: <span data-when="us=partial">Narva stays under Russian administration for twenty years, after which its people will vote</span><span data-when="us=full">the border is the border of 2029</span><span data-when="us=out">the line becomes a border, which Estonia accepts in exchange for guarantees and money</span>, the demilitarised zone stays, and the sanctions are lifted step by step as each part of the treaty is carried out. Russia's defence budget falls to <span data-n="ru:def:2041"></span> of GDP, and some of the people who left in the war come home.</p>
<p class="controls" data-switch="peace"></p>
<dl class="effects">
  <dt>Economy</dt><dd>GDP per head is <span data-n="eu:gap:2041" data-fmt="abs"></span> below the no-war path in the EU and <span data-n="ru:gap:2041" data-fmt="abs"></span> in Russia.<span data-when="peace=second"> Inflation rises to <span data-n="eu:infl:2041"></span> in Europe and <span data-n="ru:infl:2041"></span> in Russia, and defence to <span data-n="eu:def:2041"></span> of GDP in the EU.</span></dd>
  <dt>Trade</dt><dd><span data-when="peace=second">The Baltic closes to shipping again, for two months. Russia's exports fall to <span data-n="ru:exp:2041" data-fmt="abs"></span> below their path.</span><span data-when="peace!=second">Russia's exports are <span data-n="ru:exp:2041" data-fmt="abs"></span> below their path, and its net energy income is <span data-n="ru:energy:2041"></span> of GDP.</span></dd>
  <dt>AI</dt><dd><span data-when="peace=second">This war is fought by drones even more than the first. Both sides lose more machines than men, and Russia loses most of both.</span><span data-when="peace!=second">AI adds <span data-n="eu:ai:2041"></span> to the EU's GDP per head.</span></dd>
</dl>
<ul class="actors">
  <li data-a="eu">In uniform: <span data-n="eu:arms:2041"></span>. War dead since 2030: <span data-n="eu:dead:2042"></span>.</li>
  <li data-a="ru">In uniform: <span data-n="ru:arms:2041"></span>. War dead since 2030: <span data-n="ru:dead:2042"></span>.</li>
  <li data-a="us"><span data-when="peace=second"><span data-when="us=out">Stays out again.</span><span data-when="us!=out">Sends aircraft and missiles from the first week, and asks Europe to pay for them.</span></span><span data-when="peace!=second">Defence: <span data-n="us:def:2041"></span> of GDP.</span></li>
  <li data-a="cn"><span data-when="peace=second">Buys Russia's oil at a deeper discount than ever.</span><span data-when="peace=thaw">Watches its Russian client trade with Europe again, and sells it less.</span><span data-when="peace=cold">Supplies <span data-n="ru:china:2041"></span> of Russia's imports.</span></li>
</ul>
<p class="callout small lives"><span data-when="peace=second">Jonas is thirty-one and a reservist. His call-up comes in April; he spends the war moving convoys east from Bremerhaven again, on the same roads. Artyom's comes too, and he goes.</span><span data-when="peace=cold">Artyom's son is born in May. Jonas and Aylin's first child is born in the autumn.</span><span data-when="peace=thaw">Artyom's son is born in May. Artyom's cousin, who left for Tbilisi in 2031, comes back to Yekaterinburg to open a restaurant.</span></p>
</section>

<section class="step" data-year="2042-2043" data-phase="the long run">
<h3><span>2042–2043</span>What the next war costs</h3>
<p data-when="peace=second">The second armistice holds better than the first, because both sides have learnt what the first one could not tell them: Russia that NATO will fight, and NATO that Russia will try. The sanctions are tightened again, and Russia's lasting loss of output grows to <span data-n="ru:gap:2043" data-fmt="abs"></span>. Europe's defence settles at <span data-n="eu:def:2043"></span> of GDP, higher than after the first war, and nobody proposes lowering it. In Moscow the president who started the second war is replaced in a reshuffle that nobody outside the Kremlin understands.</p>
<p data-when="peace=cold">The cold peace becomes routine. Defence budgets stay where the war left them: <span data-n="eu:def:2043"></span> of GDP in the EU, <span data-n="ru:def:2043"></span> in Russia. Europe's governments argue every year about whether the money would do more in schools or in drones, and every year a drone falls on a farm somewhere along the line and settles the argument.</p>
<p data-when="peace=thaw">The peace dividend is smaller than the one after 1990, because Europe does not trust it. Its defence starts to fall, to <span data-n="eu:def:2043"></span> of GDP, and Russia's to <span data-n="ru:def:2043"></span>. Trade comes back slowly: Russia sells Europe fertiliser, metals and some oil, but no gas, and China's share of Russia's imports falls to <span data-n="ru:china:2043"></span>.</p>
<dl class="effects">
  <dt>Economy</dt><dd>Debt is <span data-n="eu:debt:2043"></span> of GDP in the EU and <span data-n="ru:debt:2043"></span> in Russia.</dd>
  <dt>Trade</dt><dd>Europe's net energy bill: <span data-n="eu:energy:2043" data-fmt="abs"></span> of GDP.</dd>
  <dt>AI</dt><dd>AI adds <span data-n="eu:ai:2043"></span> to the EU's GDP per head and <span data-n="us:ai:2043"></span> to the United States'.</dd>
</dl>
<p class="callout small lives">Lena's daughter is born in 2042. Lena works 32 hours a week, in a hospital where an AI writes the notes.</p>
</section>

<section class="step" data-year="2044-2045" data-phase="the long run">
<h3><span>2044–2045</span>The quiet years</h3>
<p>Debt falls slowly or not at all. Defence stays at about <span data-n="de:def:2045"></span> of GDP in Germany and <span data-n="uk:def:2045"></span> in the UK. The generation that fought is in its thirties, has children late, and starts to run things. Russia shrinks and ages, and <span data-when="peace!=thaw">its trade runs through China</span><span data-when="peace=thaw">its trade still runs mostly through China, though less than before</span>.</p>
<p data-when="ai=rsi">Unless AI is improving itself, which in this branch it is. By 2045 AI adds <span data-n="eu:ai:2045"></span> to the EU's GDP per head, <span data-n="us:ai:2045"></span> to the United States' and <span data-n="ru:ai:2045"></span> to Russia's. The gains go mostly to whoever owns the models and the computers, and Europe's share of the world's AI computing is <span data-n="eu:compute:2045"></span> against the United States' <span data-n="us:compute:2045"></span>.</p>
<p class="controls" data-switch="ai europe"></p>
<dl class="effects">
  <dt>Economy</dt><dd>Growth per head is back at its old rate everywhere. The levels are not: GDP per head is <span data-n="eu:gap:2045" data-fmt="abs"></span> below the no-war path in the EU and <span data-n="ru:gap:2045" data-fmt="abs"></span> in Russia.</dd>
  <dt>Trade</dt><dd>Europe's net energy bill: <span data-n="eu:energy:2045" data-fmt="abs"></span> of GDP. Russia's net energy income: <span data-n="ru:energy:2045"></span> of GDP, against <span data-n="ru:energy:2045:nowar"></span> without the war, because it lost Europe for good.</dd>
  <dt>AI</dt><dd>AI adds <span data-n="eu:ai:2045"></span> to the EU's GDP per head. Drones and autonomous systems take <span data-n="eu:drones:2045"></span> of European defence spending.</dd>
</dl>
<ul class="actors">
  <li data-a="us">GDP per head: <span data-n="us:gdpcap:2045"></span> in 2026 dollars, against the EU's <span data-n="eu:gdpcap:2045"></span>.</li>
  <li data-a="cn">GDP per head: <span data-n="cn:gdpcap:2045"></span>. Its population is <span data-n="cn:pop:2045"></span> and falling, its working-age population faster.</li>
</ul>
<p class="callout small lives">In Hefei, Chen Yu is a robotics technician and his daughter is in kindergarten, with no siblings and one cousin.</p>
</section>

<section class="step" data-year="2046-2047" data-phase="the long run">
<h3><span>2046–2047</span>The missing cohort</h3>
<p>The children who were not born in the war years are now in their teens. Schools in the Baltic states and eastern Poland merge classes, and in five years the armies of Europe will look for recruits among the smallest cohorts since the Second World War, the ones the war itself made smaller. Defence ministries plan for it now: more machines, longer service for those who serve, and in Germany a debate about bringing back compulsory service for women as well as men. Russia's planners have the same problem with fewer people: the war took its men, and its emigrants were young.</p>
<p>Politics has caught up with the war. The parties that promised in 2033 to end it on almost any terms have mostly gone; the European defence union has a budget, a parliament committee and a commissioner, and nobody under forty remembers an EU without it.</p>
<dl class="effects">
  <dt>Economy</dt><dd>Debt is <span data-n="de:debt:2047"></span> of GDP in Germany, <span data-n="uk:debt:2047"></span> in the UK and <span data-n="us:debt:2047"></span> in the United States.</dd>
  <dt>Trade</dt><dd>China's share of EU imports: <span data-n="eu:china:2047"></span>. Russia's imports from China: <span data-n="ru:china:2047"></span>.</dd>
  <dt>AI</dt><dd>Drones and autonomous systems take <span data-n="eu:drones:2047"></span> of European defence spending, <span data-n="us:drones:2047"></span> of American and <span data-n="cn:drones:2047"></span> of Chinese.</dd>
</dl>
<p class="callout small lives">The school in Linz where Lena trained as a nurse merges with the one next door; there are not enough sixteen-year-olds for both.</p>
</section>

<section class="step" data-year="2048-2050" data-phase="the long run">
<h3><span>2048–2050</span>Where it ends</h3>
<p>In 2050 GDP per head is <span data-n="eu:gap:2050" data-fmt="abs"></span> below where it would have been without the war in the EU, <span data-n="de:gap:2050" data-fmt="abs"></span> in Germany, <span data-n="at:gap:2050" data-fmt="abs"></span> in Austria, <span data-n="uk:gap:2050" data-fmt="abs"></span> in the UK and <span data-n="ru:gap:2050" data-fmt="abs"></span> in Russia; in the United States it is <span data-n="us:gap:2050"></span> and in China <span data-n="cn:gap:2050"></span>. Public debt is <span data-n="de:debt:2050"></span> of GDP in Germany against <span data-n="de:debt:2050:nowar"></span> without the war, <span data-n="at:debt:2050"></span> in Austria against <span data-n="at:debt:2050:nowar"></span>, and <span data-n="uk:debt:2050"></span> in the UK against <span data-n="uk:debt:2050:nowar"></span>. Russia has <span data-n="ru:pop:2050"></span> people, against <span data-n="ru:pop:2050:nowar"></span> without the war.</p>
<p>Everyone is still richer than in 2026, because twenty-four years of growth outweigh four years of war. GDP per head in 2050 is <span data-n="eu:gdp:2050"></span> in the EU, <span data-n="ru:gdp:2050"></span> in Russia, <span data-n="us:gdp:2050"></span> in the United States and <span data-n="cn:gdp:2050"></span> in China, with 2026 at 100. What the war decided is how much richer, how much of it goes to paying for the past, and how many people are not there to share it. What it did not decide is whether there will be another one: the armistice line of 2034 is still there, guarded on both sides, and <span data-when="peace=thaw">for the first time a treaty says it will not be crossed</span><span data-when="peace!=thaw">no treaty says it will not be crossed</span>.</p>
<p class="callout small lives">Lena, Jonas, Artyom, Tyler and Chen Yu are forty. Lena's daughter is eight; Jonas and Aylin have two children; Artyom has one and perhaps a second. Their families in 2050, and what the war took from them, are on the <a href="/what-if/2050/#families">2050 page</a> with the war switched on.</p>
</section>
</div>

<!-- ======================================================================= -->
<h2 id="again">Does it happen again?</h2>

<p>A war that ends in an armistice and not in a peace leaves the question it was fought over open. The playbook lets the reader pick what follows: a cold peace, a second war in 2041, or a thaw. This chapter is what the research says about which of them is more common, and what makes the difference. It does not say which one will happen; nobody can.</p>

<h3>How often armistices fail</h3>

<p>The most careful count is Virginia Page Fortna's. She followed every ceasefire between states after a war from 1946 to 1997, 48 of them counting each pair of enemies separately, and found that 21 ended in another war between the same states. A study of negotiated agreements from 1975 to 2018 for the Hague Centre for Strategic Studies found that almost four in ten broke down. When peace failed, it mostly failed early: the risk of another war was highest in the first years and fell the longer the peace lasted.</p>

<p>What made the difference, in Fortna's data, was less the terms than the circumstances. Peace lasted longer after decisive victories than after stalemates, and it was more fragile between states that had fought each other before. A shift in the balance of power after the war made another one more likely. Where international monitors or peacekeepers were present, the risk of another war was more than 85% lower than where the armies were left alone, mostly because they kept accidents and skirmishes from turning into wars and made it harder to blame the other side for one. The armistice of 2034 has some of what makes peace last and some of what breaks it:</p>

<ul>
  <li>For it: observers, a demilitarised zone and a joint commission, as in Korea. A NATO that is far stronger than in 2030, and a Russia that lost about <span data-n="ru:dead:2034"></span> people in four years, after losing hundreds of thousands in Ukraine. A war that was costly for both sides; in Fortna's data more deadly wars were, if anything, followed by more stable peace.</li>
  <li>Against it: no decisive victory and no treaty. Territory that one side holds and the other does not recognise<span data-when="us=full">, at least until Russia withdrew to its border</span>. A long history: Russia and its western neighbours have fought in every century. And a Russia that will rebuild, so that the balance shifts back over the years.</li>
</ul>

<figure class="fig" id="fig-precedents">
  <div class="fig-title">How some ceasefires ended</div>
  <div class="fig-body table-scroll">
    <table class="data">
      <thead><tr><th>War</th><th>Ended</th><th>What came next</th><th class="cell-n">Years</th></tr></thead>
      <tbody>
        <tr><td>Winter War (Finland, Soviet Union)</td><td>Moscow peace, March 1940</td><td>Finland fought the Soviet Union again from June 1941, alongside Germany, to take back what it had lost</td><td class="cell-n">1</td></tr>
        <tr><td>First Chechen War</td><td>Khasavyurt accord, August 1996</td><td>Russia invaded Chechnya again in 1999</td><td class="cell-n">3</td></tr>
        <tr><td>Donbas</td><td>Minsk II, February 2015, with OSCE monitors</td><td>Russia's full-scale invasion of Ukraine in 2022</td><td class="cell-n">7</td></tr>
        <tr><td>Russia and Georgia</td><td>Ceasefire, August 2008, with EU monitors</td><td>No new war with Georgia; Russia went to war with Ukraine in 2014</td><td class="cell-n">6*</td></tr>
        <tr><td>Arab-Israeli war</td><td>Armistices of 1949, with UN observers</td><td>Wars with Egypt in 1956, with Egypt, Syria and Jordan in 1967</td><td class="cell-n">7–18</td></tr>
        <tr><td>India and Pakistan</td><td>Ceasefire in Kashmir, 1949, with UN observers</td><td>Wars in 1965 and 1971</td><td class="cell-n">16</td></tr>
        <tr><td>Nagorno-Karabakh</td><td>Ceasefire, May 1994</td><td>Four-day war in 2016, Azerbaijan's war of 2020</td><td class="cell-n">22</td></tr>
        <tr><td>Korean War</td><td>Armistice, July 1953, with neutral supervisors</td><td>No war since, and no peace treaty</td><td class="cell-n">73+</td></tr>
        <tr><td>Iran-Iraq war</td><td>Ceasefire, August 1988, with UN observers</td><td>No new war between them</td><td class="cell-n">38+</td></tr>
      </tbody>
    </table>
  </div>
  <figcaption>Years until the next war between the same states, or since the ceasefire if there was none. * Until Russia's next war, with another neighbour.</figcaption>
</figure>

<p>Russia's own record since 1991 is the one most often quoted. The pauses between its wars were short: three years after Chechnya, six after Georgia, seven after Minsk. It is also the record of one regime under one leader, who in this scenario is gone by 2036. Michael Kofman, writing in Foreign Affairs in June 2026, expected Russia to need five to seven years after the Ukraine war to rebuild an army that could threaten NATO, and to be able to use force in more limited ways much sooner. A second round about seven years after the armistice is where the branch of a second war puts it.</p>

<h3>What a lost war does to Russia</h3>

<p>Russia has lost wars before, and what followed was rarely more of the same. Defeat in Crimea in 1856 was followed by the emancipation of the serfs. Defeat by Japan in 1905 forced the Tsar to accept a parliament. The First World War ended the empire. The war in Afghanistan was followed by perestroika and the end of the Soviet Union. Each time the defeat discredited the people who had led the country into it. But a defeat that is not admitted as one can do the opposite: Germany after 1918 told itself that its army had been betrayed, and went to war again twenty-one years later. The difference between the branches of the playbook is which of these stories Russia tells itself after 2034, and that depends on politics the model cannot see.</p>

<p>In either case the men who come home are part of the story. Russia demobilises several hundred thousand soldiers after 2034, on top of those who came back from Ukraine; by early 2026 Russian courts had already convicted about 8,000 veterans of the Ukraine war of crimes, and analysts at the Finnish Institute of International Affairs called failed reintegration a threat to whatever follows Putin. Veterans can be the base of a revanchist movement, of a reform, or of organised crime, as the veterans of Afghanistan were in the 1990s.</p>

<h3>The other war: Taiwan</h3>

<p>The second war that analysts worry about after a European war is not in Europe. A war with Russia uses the same weapons the United States would need against China: long-range missiles, interceptors, munitions that take years to make. American stocks were already low after the strikes on Iran in 2026, and a European war would empty them again. China's army set itself 2035 as the year its modernisation would be complete. A European war that ends in 2034 leaves a window, and the branch with a blockade of Taiwan has China use it. American officials thought in 2026 that a Chinese attack was unlikely in 2027, and nobody knows what they will think in 2037; a blockade, or a "quarantine" by the coast guard, is a move China's forces practise and one that is easier to step back from than an invasion.</p>

<p>Bloomberg Economics estimates that a year-long blockade would cost China 8.9% of its GDP in the first year, the United States 3.2% and the world 5.3%, mostly through chips: Taiwan makes most of the world's leading-edge logic chips. A war over Taiwan would cost about 10%, more than the financial crisis and the pandemic. By 2037 the blow would be smaller than today, because forecasters expect Taiwan's share of the most advanced chip manufacturing to fall from about three quarters in 2030 to half by 2040, but not small. The model puts the blockade in both worlds, with and without the European war, because it is not clear that one causes the other. The gap the playbook shows is still only the European war's.</p>

<h3>Do economies recover?</h3>

<p>Two bodies of research disagree. In 1977 A. F. K. Organski and Jacek Kugler found that the countries that fought the two world wars, losers as well as winners, were back on the path they would have followed within fifteen to twenty years; they called it the phoenix factor. The International Monetary Fund looked at conflicts from 1946 to 2024 in its World Economic Outlook of April 2026 and found the opposite for the average war: output in the countries where fighting takes place falls by about 3% at the start, keeps falling for years, and reaches cumulative losses of about 7% within five years, which persist; recovery, it found, depends on the peace holding. The world wars ended in complete victories, occupation, the Marshall Plan and open markets. This war ends in an armistice, sanctions and a guarded line. The model's lasting losses follow the IMF, and the thaw is the branch in which some of them are made up.</p>

<p>Two things come back faster than output. Births fall in wars and rise after them, as they did after 1918 and in the baby boom after 1945, though the boom had causes beyond the war; the model assumes Europe makes up a third of the births it lost in the four years after the armistice, Russia a tenth. And defence does not come back down at all. American defence spending stayed at about twice its share of GDP of 1950 for the rest of the decade after the Korean War, and in this scenario Europe's is <span data-n="eu:def:2045"></span> of GDP in 2045, against <span data-n="eu:def:2045:nowar"></span> without the war.</p>

<p class="controls" data-switch="peace taiwan"></p>

<!-- ======================================================================= -->
<h2 id="end">2050: what is left</h2>

<p>The chart follows one measure from 2026 to 2050 for all seven actors. The shaded band runs between the path with the war and the path without it, so its width is what the war did. Measures counted in people are per 1,000 inhabitants here, so that Austria, Russia and China can be compared. The United States and China make some of the European lines hard to read (China's growth, America's share of AI computing); click their names to hide them.</p>

<figure class="fig" id="fig-path">
  <div class="fig-title" id="fig-path-title"></div>
  <div class="controls" id="fig-path-controls"></div>
  <div class="fig-body"></div>
  <figcaption id="fig-path-caption"></figcaption>
</figure>

<figure class="fig" id="fig-end">
  <div class="fig-title">2050 with the war, and without it</div>
  <div class="fig-body table-scroll" id="end-table"></div>
  <figcaption>In brackets: the same world without the war. Money is in 2026 international dollars at purchasing-power parity.</figcaption>
</figure>

<p>What Europe depends on changes less than its economy does. The table scores each dependency from 0 (self-sufficient, or the supplier) to 10 (one cut-off away from not working), in the years that matter; the small numbers are the difference the war makes. The war forces Europe off imported energy and makes it build its own weapons. It does little about minerals, chips and clouds, which take longer than a war to replace, unless Europe decides to build its own AI.</p>

<figure class="fig" id="fig-deps">
  <div class="fig-title">Dependencies, 0 to 10</div>
  <div class="controls" id="fig-deps-controls"></div>
  <div class="fig-body table-scroll"></div>
  <figcaption>Judgement scores from trade shares and how hard it is to switch supplier, raised in the years a supply is under attack. Hover a row for what it covers.</figcaption>
</figure>

<p>Most of what the war costs is still there in 2050, and little of it is the fighting itself. Inflation, the energy shock and the drop in output come and go within five years. What lasts is capital that was destroyed or never built, workers who died, were wounded or were never born, debt and the taxes that service it, and defence budgets that never come back down. Germany's lasting loss is larger than Austria's because it was a target. Britain's debt is the heaviest because it started highest. Russia's lasting loss is the largest, because it fought the longest, lost the most people and lost its largest customer. The United States and China change least: the US pays for weapons it mostly sells and loses about half a per cent of output for good, and China, if it stays neutral, comes out slightly ahead, with Russia as its customer.</p>

<p>The switches move the result more than the details of the war do. A United States that stays out makes the war cost Europe about a third more and Russia less. A China that backs Russia adds a lasting loss of about 1.5% of GDP for Europe and softens the blow for Russia. For Austria, being struck directly costs almost as much again as the European war, and after a strike what it does next moves its 2050 income by more than a point: staying neutral keeps a risk premium on its bonds and property, joining NATO removes most of it and costs 3% of GDP a year on defence.</p>

<p>What follows the armistice matters as much as the war. A second war in 2041 is shorter and smaller than the first, and still adds almost a point to Europe's lasting loss and three and a half to Russia's, and keeps Europe's defence higher for good. A thaw gives Russia back about a third of what it lost and lets Europe's defence fall by half a point. A blockade of Taiwan costs Europe, in its one year, about two thirds as much as the worst year of the war, and China nearly 9% of its output; it does not change the gap, because the model puts it in both worlds.</p>

<h3>What the scenario leaves out</h3>
<ul>
  <li>Nuclear weapons. Russia threatens to use them throughout; if it did, none of these numbers would hold.</li>
  <li>A war over Taiwan at the same time as the European war, or an invasion instead of a blockade. Either would cut off Europe's chips and much of its trade with Asia for longer, and pull American forces away.</li>
  <li>A Russian collapse or a civil war. The thaw is the mildest version of what a lost war can do to Russia; the history in the chapter <a href="#again">Does it happen again?</a> has worse ones.</li>
  <li>A nuclear Poland or Germany, or a European deterrent built on France's. They are debated after the war, and the model does not price them.</li>
  <li>The war spreading to Moldova, the Balkans or the Arctic, or a second front in Ukraine.</li>
  <li>Where the war leaves European politics: which governments fall, and whether the EU is held together or pulled apart by it.</li>
</ul>

<h3>What the model cannot answer</h3>
<ul>
  <li>Does deterrence work? Every euro Europe spends before 2030 lowers the chance of this war, and every euro after 2034 the chance of the next one, and the model cannot say by how much.</li>
  <li>Which story does Russia tell itself about the war? That decides more about the 2040s than the numbers here, and it is not a number.</li>
  <li>Should Europe pay for its war with debt, which its grandchildren repay, with inflation, which savers pay, or with levies on wealth, which the people who own the most pay?</li>
  <li>How much of Europe's dependence on Chinese minerals and American clouds is worth paying to remove before a war, given that it costs growth every year there is no war?</li>
  <li>What does neutrality protect, for a country in the middle of an alliance that is at war?</li>
</ul>

<!-- ======================================================================= -->
<h2 id="method">How the model works</h2>

<p>Each actor has a path without the war: the base case of the 2050 page for Germany, Austria, the UK, Russia, the United States and China, and for the EU official projections for population, growth, debt and defence. The war is an overlay on that path. Every year of it has a loss of output, defence spending, other war deficits, inflation, deaths, refugees or emigrants, and a fall in births, shaped over the war years and the years after; the lasting loss is what is still there in 2050. Trade, energy, China's share of imports, dependencies and AI follow the same timeline. None of it is a forecast with error bars. It is a set of stated assumptions applied to data from 2026, and the switches show how much the result depends on them.</p>

<details>
  <summary>How the war is shaped over time</summary>
  <ul class="small">
    <li>The build-up (2027–2029) costs 10%, 35% and 80% of a small pre-war loss of output, defence above plan and higher inflation.</li>
    <li>2030 is a war of ten months: it carries 75% of the output loss of the first full year and 22% of the war's deaths. 2031 is the worst year for output and prices. The later war years carry 92% and 88% of the output loss as economies adapt.</li>
    <li>After the armistice the loss of output decays towards the lasting loss by 40% a year. Inflation falls back within two years in Europe and four in Russia. Defence falls halfway towards its new level each year and never below the plan.</li>
    <li>Debt adds up defence above plan, other war deficits and half the output loss (as lost taxes and higher spending), less what inflation above normal erodes. After the war, half of the extra defence is borrowed. Russia finances 40% of its deficits from its wealth fund, taxes and inflation instead of debt.</li>
    <li>Population loses the war dead and the children not born, gains 60% of the refugees who arrive (the rest go home) and loses 70% of the emigrants who leave. For the EU, only refugees from outside the EU count.</li>
    <li>Exports and imports follow the output curve with their own first-year and lasting losses. Europe's energy bill rises in the war, and its energy imports fall faster than planned afterwards. Russia permanently loses about 1.5% of GDP in energy income.</li>
    <li>AI follows the 2050 page: a frontier that adds growth, of which each country realises a share, with a lag, paying part of it abroad. In the war years Europe realises 25% less and Russia half; in the four years after it Europe realises five points more. A United States that stays out of the war also rations compute and models.</li>
    <li>Dependencies are judgement scores from 0 to 10, set for 2026, 2029, 2031, 2034, 2040 and 2050, and raised or lowered by the switches.</li>
    <li>The United States and China carry the 2050 page's parameters. The US supplies the war: it loses 1% of output in the worst year and 0.5% for good, spends 5% of GDP on defence, and earns from LNG and arms exports; fighting adds half to its losses and triples its deaths, staying out turns the losses into small gains. China stays neutral and gains a little, or backs Russia and loses 5% of output in the worst year and 4% for good. China's share of China's imports is not shown. The US earns AI rents from abroad instead of paying them.</li>
    <li>Births: after the war Europe and the United States make up 30% of the births they lost, spread over 2036–2039, and Russia 10%.</li>
  </ul>
</details>

<details>
  <summary>What follows the armistice</summary>
  <ul class="small">
    <li>A cold peace is the path above with nothing added.</li>
    <li>A second war: a build-up in 2040, a war of a few weeks in spring 2041 and its aftermath in 2042, with 7% of output lost in Russia's worst year, 3.5% in the EU's and Germany's, 3% in the UK's; 35 deaths per 100,000 in Russia and 3 in the EU; and a lasting loss of 3.5% for Russia and 0.8% for the EU. Defence rises by 1.5 points of GDP in Europe and 2.5 in Russia in 2041, and stays 0.4 higher in Europe afterwards. The US switch scales it for Europe, as for the first war.</li>
    <li>A thaw: from 2038 Russia's lasting loss shrinks by 3.5 points over ten years, its defence and its army fall back to the plan of before the war (4.5% of GDP) by 2046, some of the trade with Europe comes back, and a fifth of its emigrants return. Europe gains 0.3 points of output and lowers its defence by 0.4 points.</li>
    <li>A blockade of Taiwan: in 2037 output falls by Bloomberg Economics' estimates for a year-long blockade for China (8.9%) and the US (3.2%), and for the others by amounts scaled from its world figure of 5.3% (the EU 5%, Germany 6%, the UK 3.5%, Russia 1.5%), by 35% of that in 2038, and is still 0.5–1% lower for good in the West and 3% in China. Inflation rises by three points for a year, debt by a point of GDP plus 40% of the lost output, AI's gains halve for a year, and Europe and the US cut China's share of their imports by three to five points. It is in both worlds, with and without the European war.</li>
  </ul>
</details>

<details>
  <summary>The war's parameters, in the current scenario</summary>
  <div class="table-scroll"><table class="data" id="param-table"></table></div>
</details>

<details>
  <summary>Known simplifications</summary>
  <ul class="small">
    <li>The EU is one economy. Inside it, Poland, Finland and the Baltic states lose far more than the average, and Spain or Portugal far less.</li>
    <li>The front-line states' damage is in the EU's numbers and not shown on its own. A Baltic state on the front would lose output on the scale of Ukraine in 2022 (−29%).</li>
    <li>The war's length and dates are fixed. A United States that fights would probably also make it shorter, and one that stays out longer; the model only changes how hard each year is.</li>
    <li>Ukraine is not modelled. The armistice of 2027 holds through the war in this scenario, which is far from certain.</li>
    <li>What follows the armistice is a switch with three settings, not a probability. The research on armistices says how often each kind of ending happened, not which one this would be.</li>
    <li>The dependency, compute and drone numbers are judgements, not measurements, and are meant to show direction and rough size.</li>
  </ul>
</details>

<h3>Sources</h3>
<ol class="sources" id="sources"></ol>
