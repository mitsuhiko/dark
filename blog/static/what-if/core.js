// What-if pages: the chrome every page shares (see WHAT-IF.md).
//
//   WhatIf.panel()               the menu below the bar to build the controls into
//   WhatIf.status(text, changed) the summary at the top of the menu; `changed`
//                                marks the menu button when the reader has
//                                moved away from the defaults
//   WhatIf.inks({id: colour})    sets --c-ID on the page, for colours by series
//   WhatIf.keepScroll(fn)        run fn (which re-renders figures) without moving
//                                what the reader is looking at
//   WhatIf.topInset()            how much of the top of the window is covered:
//                                the bar, and a panel marked .wi-stick while it
//                                is stuck below the bar
//
// It also marks the section being read in the bar and opens and closes the menu.
window.WhatIf = (function () {
  const root = () => document.querySelector('.what-if');
  const bar = () => document.querySelector('.wi-bar');

  function panel() {
    return document.getElementById('wi-panel');
  }

  function status(text, changed) {
    const el = document.getElementById('wi-status');
    if (el) el.textContent = text;
    const toggle = document.getElementById('wi-toggle');
    if (toggle) {
      toggle.classList.toggle('changed', !!changed);
      toggle.title = text;
    }
  }

  function inks(map) {
    const el = root();
    if (el) for (const k in map) el.style.setProperty('--c-' + k, map[k]);
  }

  function barHeight() {
    const b = bar();
    return b ? b.offsetHeight : 0;
  }

  // a page can keep a panel in view below the bar (position: sticky, class
  // wi-stick); while it is stuck there it covers the text like the bar does
  function topInset() {
    let h = barHeight();
    const el = root();
    if (!el) return h;
    el.querySelectorAll('.wi-stick').forEach((s) => {
      const r = s.getBoundingClientRect();
      if (r.height && r.top <= h + 1 && r.bottom > h) h = r.bottom;
    });
    return h;
  }

  // Re-rendering replaces figures, which moves everything below them.  Pin
  // whatever is under the reader's eye: remember the element at the reading
  // line and its ancestors, and scroll back so the first of them that still
  // exists stays exactly where it was.  The bar, its menu and a stuck panel
  // do not count.
  function keepScroll(fn) {
    const content = root();
    if (!content) return fn();
    const rect = content.getBoundingClientRect();
    const y = Math.min(window.innerHeight * 0.3, 300) + topInset();
    const x = rect.left + Math.min(rect.width / 2, 300);
    let el = document.elementsFromPoint(x, y).find((e) => !bar().contains(e) && !e.closest('.wi-stick'));
    const chain = [];
    while (el && el !== content && content.contains(el)) {
      chain.push([el, el.getBoundingClientRect().top]);
      el = el.parentElement;
    }
    const result = fn();
    for (const [node, top] of chain) {
      if (node.isConnected) {
        const d = node.getBoundingClientRect().top - top;
        if (Math.abs(d) > 0.5) window.scrollBy(0, d);
        break;
      }
    }
    return result;
  }

  // the section being read is underlined in the bar, and kept in view there
  function scrollSpy() {
    const b = bar();
    const list = b.querySelector('ul');
    const links = new Map();
    b.querySelectorAll('a[href^="#"]').forEach((a) => links.set(a.getAttribute('href').slice(1), a));
    const heads = [...root().querySelectorAll('[id]')].filter((h) => links.has(h.id));
    let ticking = false, current = null;
    function update() {
      ticking = false;
      if (!b.isConnected) return;
      const line = topInset() + 40;
      let cur = null;
      heads.forEach((h) => { if (h.getBoundingClientRect().top <= line) cur = h.id; });
      if (cur === current) return;
      current = cur;
      links.forEach((a, id) => a.classList.toggle('on', id === cur));
      const a = links.get(cur);
      if (a) {
        const left = a.offsetLeft - list.offsetLeft;
        if (left < list.scrollLeft || left + a.offsetWidth > list.scrollLeft + list.clientWidth) {
          list.scrollLeft = Math.max(0, left - 24);
        }
      }
    }
    window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    update();
  }

  // The menu opens below the bar, or in the right margin when there is room.
  // It closes with Escape or the button, and with a click elsewhere only
  // when it covers the text.
  function menu() {
    const toggle = document.getElementById('wi-toggle');
    const p = panel();
    const open = (on) => { p.hidden = !on; toggle.setAttribute('aria-expanded', String(on)); };
    const covers = () => p.getBoundingClientRect().left < root().getBoundingClientRect().right;
    toggle.addEventListener('click', () => open(p.hidden));
    document.addEventListener('keydown', (ev) => {
      if (ev.key === 'Escape' && p.isConnected && !p.hidden) { open(false); toggle.focus(); }
    });
    document.addEventListener('click', (ev) => {
      if (p.isConnected && !p.hidden && covers() && !p.contains(ev.target) && !toggle.contains(ev.target)) open(false);
    });
  }

  function init() {
    if (!root()) return;
    scrollSpy();
    menu();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

  return { panel, status, inks, keepScroll, barHeight, topInset };
})();
