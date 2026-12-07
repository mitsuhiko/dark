# What-if pages

Interactive essays under `/what-if/`: a long text with figures that are
computed in the browser from a small model, and a menu of controls that
change the model while you read.  They are pages, not posts: they have no
date, so they are not in the entries, the archive, the feeds or the tags.
They are listed on `/what-if/` (`blog/what-if/index.md`, template
`what-if-index.html`), which the navigation links as "what if?".  The
index lists every page under `blog/what-if/` by title with its summary,
and is rebuilt whenever one of them is.  Its introduction says that the
pages are heavily AI generated and not meant to be read as real.

Every what-if page (and the index) gets a social card like a blog post
(`/social/what-if-SLUG-social.png`, from the title and summary), and ends
with the shared AI disclaimer `generator/templates/_what-if-disclaimer.html`
(styled by `.wi-disclaimer` in `style.css`), which links back to the index.

There are two: `/what-if/2050/` (six countries and twelve families in
2050) and `/what-if/europe-at-war/` (the European war of the 2050 page,
played out year by year to 2050, with what can follow the armistice).

## What the site provides and what a page provides

The site's layout stays as it is (header, navigation, footer, fonts,
palette, theme selector, and the width of the text): a what-if page looks
like any post.  The template `generator/templates/what-if.html` adds one
thing, a **bar** at the top of the text that sticks to the top of the
window once you scroll.  It has the section links (the current one is
underlined) and a **menu button** on the right.  The menu drops down from
the bar with the page's controls and a line saying what is switched on.
In a window wide enough (1600px) it opens in the right margin instead and
covers nothing; otherwise it covers the right of the text and closes with a
click elsewhere, the button or Escape.  The button gets a dot when the
reader has changed anything.

There is no stylesheet of its own.  The few styles every what-if page needs
(the bar and menu, word-button controls, figure titles, `table.data`,
`.stats`, slider rows, the tooltip, chart text) are a block at the end of
`blog/static/style.css`, built on the site's colour variables.  Everything
else a page draws, it styles inline from its scripts: the charts draw
their own look, and colours come from `--c-ID` variables.

| File | What |
|---|---|
| `generator/templates/what-if.html` | The page: bar, menu, content, head scripts, social card, disclaimer. |
| `generator/templates/what-if-index.html` | The index at `/what-if/`: the Markdown of `blog/what-if/index.md`, then the list of pages. |
| `generator/templates/_what-if-disclaimer.html` | The AI disclaimer at the end of every page. |
| `blog/static/style.css` | The what-if block at the end. |
| `blog/static/what-if/charts.js` | `window.Charts`: SVG line charts, dumbbells, bars, slopegraph, tooltip, element helpers.  Series are coloured `var(--c-ID)` by their id. |
| `blog/static/what-if/core.js` | `window.WhatIf`: `panel()`, `status(text, changed)`, `inks(colours)`, `keepScroll(fn)`, `barHeight()`, `topInset()`; the scroll spy and the menu. |
| `blog/what-if/SLUG.md` | The page: frontmatter and HTML. |
| `blog/static/what-if/SLUG/` | The page's own data, model and scripts. |

## Adding a page

`blog/what-if/example.md`:

```markdown
---
title: "What if …"
summary: "One sentence for the description and the social cards."
template: what-if.html
format: html
controls_label: scenarios
sections:
  - countries
  - {id: ai, label: AI}
scripts:
  - /static/what-if/example/data.js
  - /static/what-if/example/main.js
---
<h1>What if …</h1>
<p class="date">…</p>

<h2 id="countries">…</h2>
<figure class="fig" id="fig-something">
  <div class="fig-title">…</div>
  <div class="controls" id="fig-something-controls"></div>
  <div class="fig-body"></div>
  <figcaption>…</figcaption>
</figure>
```

- `format: html` passes the body through as it is (no Markdown, no
  SmartyPants), so write the HTML with curly quotes where you want them.
- `sections` are the ids of headings (or any element) in the body; a plain
  string is used as both id and label.
- `scripts` are loaded after the shared ones, with `defer`, in order.  Scripts run after the document is parsed, so a page
  script can start right away (or wait for `DOMContentLoaded`).

In the page's script:

- call `WhatIf.inks({at: 'light-dark(#a8321f, #f07a62)', …})` first; it
  sets `--c-at` and so on on the page.  Series ids in the charts, and
  `style="color: var(--c-at)"` in the markup, use them.
- build the controls into `WhatIf.panel()`: `<h5>` for a group,
  `<div class="wi-row">` for a row (name, control, and for a slider a
  `<span class="val">`), word buttons for choices (`.on` underlines the
  current one; `--on` gives it a colour).
- set the line at the top of the menu with `WhatIf.status(text, changed)`.
- put the same switches in the text where a chapter explains them (a
  `.controls` block with word buttons and `<select>`s), and keep both in
  sync from the model, so the reader can explore without the menu.
- wrap every re-render that a control triggers in
  `WhatIf.keepScroll(() => …)` so the page does not jump.
- a panel that should stay in view while the reader scrolls (like the
  numbers in the playbook of `/what-if/europe-at-war/`) is
  `position: sticky` with `top: WhatIf.barHeight()` and the class
  `wi-stick`.  While it is stuck below the bar, the scroll spy and
  `keepScroll` treat it like the bar, and `WhatIf.topInset()` says how
  much of the window the two cover.  Keep its height the same whatever
  it shows, or the text under it moves.

Things that are easy to trip over:

- **Short class names collide with Pygments.**  The site loads
  `_pygments.css`, which styles `.p`, `.n`, `.k`, `.kp`, `.sd`, `.w` and so
  on with fixed colours.  Use hyphenated class names (`cell-n`).
- **Page styles go inline.**  Anything only one page draws (a heatmap, a
  family panel) gets `style` attributes from the script that builds it.
  If something is needed by every what-if page, add it to the block in
  `style.css`, and keep it short.
- **htmx.**  The site swaps pages with htmx.  The template sets
  `hx-boost="false"` on the page so in-page links behave normally, but when
  the reader navigates away the page's listeners stay; check that an
  element still exists before rendering into it (see the resize handler in
  `2050/main.js`).
- **Rebuilds.**  The builder only rebuilds a page when its `.md` is newer
  than the output.  After changing the template or the generator, run
  `make clean build`.  Static files are copied when they change.

## Checking a page

```sh
make build
(cd blog/_build && python3 -m http.server 8765 &)
node scripts/what-if-shot.mjs /tmp/shot.png 1500x900 light \
  "document.querySelector('#war').scrollIntoView()" \
  http://127.0.0.1:8765/what-if/2050/
```

`scripts/what-if-shot.mjs` loads the page in headless Chrome, runs the
given JavaScript (scroll, click controls, read values; whatever it returns
is printed) and saves a screenshot.  Try both themes, a narrow window
(e.g. `400x900`) and a wide one (`1700x900`, the menu in the margin);
open the menu with `document.getElementById('wi-toggle').click()`.

For `/what-if/2050/`, `node scripts/what-if-2050.js` runs the model in node
and prints the outlook per country (`… families` prints the families), which
is quicker than the browser for checking a change to the data.  For
`/what-if/europe-at-war/`, `node scripts/what-if-europe-at-war.js` prints
every measure for the key years (`… all` for every year), and takes
switches as arguments: `us=out china=backs at=struck atAfter=nato
peace=second|thaw taiwan=blockade ai=rsi europe=build`.

## /what-if/2050/

`blog/static/what-if/2050/`:

| File | What |
|---|---|
| `data.js` | Every input (and the colours, at the end): measured data to 2026 with sources, scenario assumptions (bear/base/bull per country), the families, kinship inputs, the European war, AI paths, Russia against Austria, the outlook odds, the text of the country summaries.  Written December 2026. |
| `model.js` | The projection: GDP, debt, pensions and population paths, families, kinship, the war, AI and Austria overlays, composite score. |
| `main.js` | Figures, the menu and the switches in the chapters, the odds. |

The page is written to walk the reader through: what is already decided,
the families, dependencies, then one chapter per uncertainty (AI, war,
Russia and Austria) with its switches in the text, then odds the reader
sets.  The text states what the sources and the model say and leaves the
judgement to the reader: no odds or verdicts of the author's.  Detail that
the walk does not need (country profiles, history, how each overlay works,
assumptions) is in `<details>` next to where it is used or under
Reference.

## /what-if/europe-at-war/

`blog/static/what-if/europe-at-war/`:

| File | What |
|---|---|
| `data.js` | Every input: the path without the war for the EU, Germany, Austria, the UK, Russia, the US and China (keyed by year), the war's parameters (the same as `/what-if/2050/` for the six countries, plus the EU), how a war year is shaped, what the switches do (the US, China, Russia striking Austria, Austria afterwards, what follows the armistice, a blockade of Taiwan), the rebound in births, AI, dependency scores, colours and sources.  Written December 2026. |
| `model.js` | One series per actor and measure for 2026–2050, with and without the war, under the switches: output, prices, defence, debt, people, trade, energy, China's share of imports (NaN for China), AI, dependencies.  The second war and the thaw are overlays on the path with the war only; the blockade of Taiwan is in both paths, so the gap (`gap`, `exp`, `imp`) shows only the European war.  `Model.value(actor, measure, year, war)` and `Model.series(…)`. |
| `main.js` | The switches (menu, the setup, and next to the text they change), the panel that sticks to the top of the playbook, the numbers and conditions in the text, the figures. |

The page is a playbook: the war has fixed dates (build-up 2027–2029, war
from March 2030, armistice in February 2034), and each year (or group of
quiet years) is a `<section class="step" data-year="2031"
data-phase="…">` in the markup, with an `<h3><span>year</span>title</h3>`,
paragraphs, a `<dl class="effects">` (economy, trade, AI), a `<ul
class="actors">` of `<li data-a="de">` (the name is added) and a
`<p class="callout small lives">` about the families of `/what-if/2050/`.
`main.js` styles them.  Years in a step that covers several are read off
how far through the step the reader is.

The sticky panel is kept short: one header line (year, phase over
title, the tabs), then the table.  On a wide panel the table's last
column is the timeline: its heading is the row of steps, each actor's row
draws the picked measure on the same axis with the year being read as a
line through all of them, and the footer has the years under the axis
and, to the left, the picked measure's description (as tall as the
longest description in the tab, so it neither jumps nor cuts off).  On a
narrow panel there are no small charts and the timeline sits under the
header line.

The text follows the model through three attributes:

- `<span data-n="de:infl:2031"></span>`: a number from the model (actor,
  measure, year), formatted for prose.  `:nowar` at the end reads the
  path without the war; `data-fmt="abs"` drops the sign (for "falls 8.0%
  below"); `data-minus="2030"` subtracts another year (for one year's
  flow out of a running total).
- `data-when="us=out"`, `"us!=out"`, `"europe=build|both"`, `"china=backs
  at=struck"` (all must hold): shown only when the switches say so.
- `<p class="controls" data-switch="us china"></p>`: the switches, next
  to the text they change.

After the armistice the switch `peace` picks a cold peace (default), a
second war in 2041 or a thaw in Russia after 2036, and `taiwan` adds a
Chinese blockade of Taiwan in 2037; the steps from 2034 carry a paragraph
per branch.  The chapter `#again` (outside the playbook) is the research
behind those branches: how often armistices fail, precedents, what lost
wars did to Russia, Taiwan, and whether economies recover.  A measure that
does not apply to an actor is NaN in the model and `—` on the page; charts
skip it.  The chart at the end lets the reader hide actors, because the US
and China flatten some of the European lines.
