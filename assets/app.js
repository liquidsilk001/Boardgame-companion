/* =====================================================================
   Table Aids — shared behaviour for every page.
   Loaded at the END of <body> (not deferred), then the page's FAQ file
   (data/<slug>.js), then any page-specific tool script.

   Public API (window.TableAids):
     faq(slug, data)          register a game's FAQ (called by data/*.js)
     stepper(id, options)     wire a [−] value [+] counter, see below
     toast(text)              brief message at the bottom of the screen
     store.get(k, d) / set    localStorage helpers that never throw
   ===================================================================== */
(function () {
  'use strict';
  var doc = document, root = doc.documentElement, body = doc.body;
  var $ = function (s, el) { return (el || doc).querySelector(s); };
  var $$ = function (s, el) { return Array.prototype.slice.call((el || doc).querySelectorAll(s)); };

  var store = {
    get: function (k, d) { try { var v = localStorage.getItem('tableaids-' + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem('tableaids-' + k, JSON.stringify(v)); } catch (e) {} },
    del: function (k) { try { localStorage.removeItem('tableaids-' + k); } catch (e) {} }
  };

  var TA = window.TableAids = window.TableAids || {};
  TA.store = store;
  TA.faqs = TA.faqs || {};
  TA.faq = function (slug, data) { TA.faqs[slug] = data; if (TA._onFaq) TA._onFaq(slug, data); };

  /* ---------- interface text: English / Thai (pages set <html lang="th">) ---------- */
  var TH = root.lang === 'th';
  var T = TH ? {
    light: 'สว่าง', dark: 'มืด', toLight: 'เปลี่ยนเป็นธีมสว่าง', toDark: 'เปลี่ยนเป็นธีมมืด',
    wakeOff: 'เปิดหน้าจอค้างไว้', wakeOn: 'หน้าจอจะไม่ดับ แตะเพื่อปิด', willStay: 'หน้าจอจะไม่ดับ', canSleep: 'หน้าจอดับได้ตามปกติแล้ว',
    reset: 'เริ่มใหม่', allDone: 'เสร็จครบแล้ว ✓', done: function (n, m) { return 'เสร็จ ' + n + ' จาก ' + m; },
    all: 'ทั้งหมด', questions: function (n) { return n + ' คำถาม'; }, match: function (n, m) { return 'พบ ' + n + ' จาก ' + m; },
    offline: 'บันทึกไว้ใช้แบบออฟไลน์แล้ว ✓'
  } : {
    light: 'Light', dark: 'Dark', toLight: 'Switch to light theme', toDark: 'Switch to dark theme',
    wakeOff: 'Keep the screen on', wakeOn: 'Screen stays on — tap to allow sleep', willStay: 'Screen will stay on', canSleep: 'Screen can sleep again',
    reset: 'Reset', allDone: 'All done ✓', done: function (n, m) { return n + ' of ' + m + ' done'; },
    all: 'All', questions: function (n) { return n + ' questions'; }, match: function (n, m) { return n + ' of ' + m + ' match'; },
    offline: 'Saved for offline use ✓'
  };

  /* language button: <a class="iconbtn" data-lang-link href="skull-th.html">ไทย</a>. Keeps the open tab. */
  $$('[data-lang-link]').forEach(function (a) {
    a.addEventListener('click', function () { a.href = a.getAttribute('href').split('#')[0] + location.hash; });
  });

  /* ---------- toast ---------- */
  var toastEl, toastT;
  TA.toast = function (text) {
    if (!toastEl) { toastEl = doc.createElement('div'); toastEl.className = 'toast'; toastEl.setAttribute('role', 'status'); body.appendChild(toastEl); }
    toastEl.textContent = text;
    toastEl.classList.add('show');
    clearTimeout(toastT);
    toastT = setTimeout(function () { toastEl.classList.remove('show'); }, 2200);
  };

  function tap() { if (navigator.vibrate) try { navigator.vibrate(8); } catch (e) {} }

  /* ---------- theme ---------- */
  (function () {
    var btn = $('#themeBtn');
    var t = store.get('theme', null) || root.getAttribute('data-theme') ||
      (window.matchMedia && matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
    function apply(t) {
      root.setAttribute('data-theme', t);
      var bg = getComputedStyle(body).backgroundColor;
      $$('meta[name="theme-color"]').forEach(function (m) { m.setAttribute('content', bg); m.removeAttribute('media'); });
      if (btn) {
        btn.setAttribute('aria-label', t === 'dark' ? T.toLight : T.toDark);
        var l = $('.lbl', btn); if (l) l.textContent = t === 'dark' ? T.light : T.dark;
      }
    }
    apply(t);
    if (btn) btn.addEventListener('click', function () {
      t = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      store.set('theme', t);
      if (doc.startViewTransition) doc.startViewTransition(function () { apply(t); }); else apply(t);
    });
  })();

  /* ---------- keep screen awake (Screen Wake Lock API) ---------- */
  (function () {
    var btn = $('#wakeBtn');
    if (!btn) return;
    if (!('wakeLock' in navigator)) { btn.hidden = true; return; }
    btn.hidden = false;
    var lock = null, want = store.get('wake', false);
    function draw() {
      btn.setAttribute('aria-pressed', lock ? 'true' : 'false');
      btn.setAttribute('aria-label', lock ? T.wakeOn : T.wakeOff);
      btn.title = lock ? T.wakeOn : T.wakeOff;
    }
    function acquire(announce) {
      return navigator.wakeLock.request('screen').then(function (l) {
        lock = l; draw();
        if (announce) TA.toast(T.willStay);
        l.addEventListener('release', function () { lock = null; draw(); });
      }).catch(function () { lock = null; draw(); });
    }
    btn.addEventListener('click', function () {
      if (lock) { want = false; store.set('wake', false); lock.release(); lock = null; draw(); TA.toast(T.canSleep); }
      else { want = true; store.set('wake', true); acquire(true); }
    });
    doc.addEventListener('visibilitychange', function () { if (want && !lock && doc.visibilityState === 'visible') acquire(false); });
    if (want) acquire(false);
    draw();
  })();

  /* ---------- tabs ---------- */
  var tabs = $$('.tab');
  var showTab = function () {};
  if (tabs.length) (function () {
    body.classList.add('has-tabs');
    var bar = $('.tabs');
    var slug = body.getAttribute('data-game');
    var title = ($('h1') || {}).textContent || '';
    function set(id, opts) {
      opts = opts || {};
      var tab = $('#tab-' + id); if (!tab) return;
      var swap = function () {
        tabs.forEach(function (t) {
          var on = t === tab;
          t.setAttribute('aria-selected', on ? 'true' : 'false');
          t.tabIndex = on ? 0 : -1;
          var p = doc.getElementById(t.getAttribute('aria-controls'));
          if (p) p.hidden = !on;
        });
      };
      if (opts.animate && doc.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches) doc.startViewTransition(swap); else swap();
      if (slug) store.set('last', { slug: slug, file: slug + (TH ? '-th' : '') + '.html', title: title.trim(), tab: id, tabName: tab.textContent.trim().replace(/\s+/g, ' '), t: Date.now() });
      if (opts.scroll) {
        var narrow = matchMedia('(max-width: 699px)').matches;
        var anchor = narrow ? $('.panel:not([hidden])') : bar;
        var y = anchor.getBoundingClientRect().top + window.scrollY - (narrow ? 70 : 58);
        if (window.scrollY > y) window.scrollTo(0, y);
      }
    }
    showTab = set;
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () {
        var id = t.id.replace('tab-', '');
        if (history.replaceState) history.replaceState(null, '', location.pathname + location.search + '#' + id);
        set(id, { animate: true, scroll: true });
      });
      t.addEventListener('keydown', function (e) {
        var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
        if (!d) return;
        var n = tabs[(i + d + tabs.length) % tabs.length]; n.focus(); n.click(); e.preventDefault();
      });
    });
    // the tab that contains an element, e.g. #ref-noise lives in the "ref" panel
    function tabFor(el) {
      var p = el && el.closest && el.closest('.panel');
      return p ? p.id.replace('panel-', '') : null;
    }
    function jumpTo(el, animate) {
      var t = tabFor(el); if (!t) return false;
      set(t, { animate: animate });
      requestAnimationFrame(function () { el.scrollIntoView({ behavior: animate ? 'smooth' : 'auto', block: 'start' }); });
      return true;
    }
    function fromHash() {
      var h = decodeURIComponent((location.hash || '').replace('#', ''));
      if (!h) return false;
      if ($('#tab-' + h)) { set(h); return true; }
      return jumpTo(doc.getElementById(h), false);
    }
    if (!fromHash()) set(tabs[0].id.replace('tab-', ''));
    window.addEventListener('hashchange', fromHash);
    // links like <a href="#faq"> or <a href="#ref-noise"> inside the page switch tabs too
    doc.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[href^="#"]');
      if (!a) return;
      var id = a.getAttribute('href').slice(1);
      if (!id) return;
      if ($('#tab-' + id)) { e.preventDefault(); history.replaceState && history.replaceState(null, '', '#' + id); set(id, { animate: true, scroll: true }); return; }
      var el = doc.getElementById(id);
      if (el && tabFor(el)) { e.preventDefault(); history.replaceState && history.replaceState(null, '', '#' + id); jumpTo(el, true); }
    });
  })();

  /* ---------- setup checklists (saved per device) ---------- */
  $$('ul.checklist').forEach(function (list) {
    var key = 'chk-' + list.getAttribute('data-checklist');
    var state = store.get(key, {});
    var items = Array.prototype.slice.call(list.children);
    var bar = doc.createElement('div');
    bar.className = 'checkbar';
    bar.innerHTML = '<span class="checkbar__n"></span><span class="checkbar__meter" aria-hidden="true"><i></i></span><button type="button">' + T.reset + '</button>';
    list.parentNode.insertBefore(bar, list.nextSibling);
    function count() {
      var n = items.filter(function (li) { return li.classList.contains('done'); }).length;
      $('.checkbar__n', bar).textContent = n === items.length ? T.allDone : T.done(n, items.length);
      $('i', bar).style.width = (100 * n / items.length) + '%';
      $('button', bar).hidden = n === 0;
    }
    items.forEach(function (li, i) {
      var b = $('button', li); if (!b) return;
      if (state[i]) li.classList.add('done');
      b.setAttribute('aria-pressed', state[i] ? 'true' : 'false');
      b.addEventListener('click', function () {
        var on = li.classList.toggle('done');
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
        state[i] = on; store.set(key, state); count(); tap();
      });
    });
    $('button', bar).addEventListener('click', function () {
      state = {}; store.del(key);
      items.forEach(function (li) { li.classList.remove('done'); var b = $('button', li); if (b) b.setAttribute('aria-pressed', 'false'); });
      count();
    });
    count();
  });

  /* ---------- search helpers (shared by game FAQ + home search) ---------- */
  function norm(s) { return (s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[’‘]/g, "'"); }
  function strip(html) { var d = doc.createElement('div'); d.innerHTML = html; return d.textContent || ''; }
  function terms(q) { return norm(q).split(/\s+/).filter(function (w) { return w.length > 0; }); }
  // every term must appear at the START of a word, in any order ("own" finds "own", not "down")
  var reCache = {};
  function reEsc(t) { return t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
  function wordRe(t) { return reCache[t] || (reCache[t] = new RegExp((isThai(t) ? '' : '(?:^|[^a-z0-9])') + reEsc(t))); }
  function isThai(t) { return /[\u0e00-\u0e7f]/.test(t); }
  function matches(hay, ts) { for (var i = 0; i < ts.length; i++) if (!wordRe(ts[i]).test(hay)) return false; return true; }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function reFor(ts) {
    var parts = ts.filter(function (t) { return t.length > 1; }).map(function (t) { return (isThai(t) ? '' : '\\b') + reEsc(t); });
    return parts.length ? new RegExp('(' + parts.join('|') + ')', 'ig') : null;
  }
  // highlight inside text nodes only, so HTML in answers is never broken
  function highlight(el, re) {
    if (!re) return;
    var walker = doc.createTreeWalker(el, NodeFilter.SHOW_TEXT, null), nodes = [], n;
    while ((n = walker.nextNode())) nodes.push(n);
    nodes.forEach(function (node) {
      re.lastIndex = 0;
      if (!re.test(node.nodeValue)) return;
      var span = doc.createElement('span');
      span.innerHTML = esc(node.nodeValue).replace(re, '<mark>$1</mark>');
      node.parentNode.replaceChild(span, node);
    });
  }
  // Thai pages: browsers may split loanwords across lines; keep these whole
  var LOAN = /(แอ็กชัน|โทเคน|อัปเกรด|คอมพิวเตอร์|แคมเปญ)/g;
  function keepWords(el) {
    if (!TH) return;
    var walker = doc.createTreeWalker(el, NodeFilter.SHOW_TEXT, null), nodes = [], n;
    while ((n = walker.nextNode())) if (n.nodeValue.search(LOAN) !== -1 && !/^(SCRIPT|STYLE|OPTION|TITLE)$/.test(n.parentNode.tagName)) nodes.push(n);
    nodes.forEach(function (node) {
      var span = doc.createElement('span');
      span.innerHTML = esc(node.nodeValue).replace(LOAN, '<span class="nb">$1</span>');
      node.parentNode.replaceChild(span, node);
    });
  }
  if (TH) $$('.panel, .hero').forEach(keepWords);
  TA._search = { norm: norm, strip: strip, terms: terms, matches: matches, esc: esc, reFor: reFor, highlight: highlight };

  /* ---------- game FAQ ---------- */
  function initFaq() {
    var slug = body.getAttribute('data-game');
    var data = slug && TA.faqs[slug];
    var resEl = $('#faqResults');
    if (!data || !resEl) return;
    var chipsEl = $('#faqChips'), searchEl = $('#faqSearch'), countEl = $('#faqCount'), emptyEl = $('#faqEmpty');
    var active = null, total = 0;
    data.forEach(function (sec) { sec.items.forEach(function (it) { total++; it._hay = norm(it.q + ' ' + it.r + ' ' + strip(it.a) + ' ' + sec.c); }); });

    function chip(label, n, pressed, fn) {
      var c = doc.createElement('button');
      c.className = 'chip'; c.type = 'button';
      c.innerHTML = esc(label) + ' <span class="n">' + n + '</span>';
      c.setAttribute('aria-pressed', pressed ? 'true' : 'false');
      c.addEventListener('click', function () { $$('.chip', chipsEl).forEach(function (x) { x.setAttribute('aria-pressed', 'false'); }); c.setAttribute('aria-pressed', 'true'); fn(); render(); });
      chipsEl.appendChild(c);
    }
    chip(T.all, total, true, function () { active = null; });
    data.forEach(function (sec) { chip(sec.c, sec.items.length, false, function () { active = sec.c; }); });

    function render() {
      var q = searchEl.value.trim(), ts = terms(q), re = reFor(ts), shown = 0;
      resEl.innerHTML = '';
      data.forEach(function (sec) {
        if (active && sec.c !== active) return;
        var hits = sec.items.filter(function (it) { return !ts.length || matches(it._hay, ts); });
        if (!hits.length) return;
        var h = doc.createElement('p'); h.className = 'sectionhead'; h.textContent = sec.c; resEl.appendChild(h);
        hits.forEach(function (it) {
          shown++;
          var d = doc.createElement('details'); d.className = 'qcard';
          if (ts.length && q.length > 1) d.open = true;
          d.innerHTML = '<summary><span>' + esc(it.q) + '</span></summary><div class="qbody"><p class="ruling">' + esc(it.r) + '</p>' + it.a + '</div>';
          keepWords(d);
          highlight(d, re);
          resEl.appendChild(d);
        });
      });
      countEl.textContent = shown === total && !q ? T.questions(total) : T.match(shown, total);
      emptyEl.classList.toggle('show', shown === 0);
    }
    var deb;
    searchEl.addEventListener('input', function () { clearTimeout(deb); deb = setTimeout(render, 90); });
    searchEl.addEventListener('keydown', function (e) { if (e.key === 'Escape') { searchEl.value = ''; render(); } });
    $('#expandAll').addEventListener('click', function () { $$('.qcard', resEl).forEach(function (c) { c.open = true; }); });
    $('#collapseAll').addEventListener('click', function () { $$('.qcard', resEl).forEach(function (c) { c.open = false; }); });

    // ?q=… from the home-page search pre-fills the FAQ
    var pq = new URLSearchParams(location.search).get('q');
    if (pq) { searchEl.value = pq; showTab('faq'); }
    render();

    // "/" jumps to search, like most modern sites
    doc.addEventListener('keydown', function (e) {
      if (e.key === '/' && !/input|textarea/i.test((doc.activeElement || {}).tagName)) {
        e.preventDefault(); showTab('faq'); searchEl.focus();
      }
    });
  }

  /* ---------- stepper: [data-dec] [data-out] [data-inc] [data-reset] ----------
     TableAids.stepper('bidTool', {
       min: 0, max: 24, value: 0,
       key: 'skull-bid',              // optional: remember value on this device
       render: function (n) { return n + ' discs'; },   // HTML for [data-out]
       change: function (n, el) {}    // optional side-effects
     });
     Returns { get, set }.                                                    */
  TA.stepper = function (id, o) {
    var el = typeof id === 'string' ? doc.getElementById(id) : id;
    if (!el) return null;
    o = o || {};
    var min = o.min == null ? 0 : o.min, max = o.max == null ? Infinity : o.max;
    var start = o.value != null ? o.value : min;
    var n = o.key ? store.get('n-' + o.key, start) : start;
    var out = $('[data-out]', el);
    function draw() {
      if (out) out.innerHTML = o.render ? o.render(n) : String(n);
      var dec = $('[data-dec]', el), inc = $('[data-inc]', el);
      if (dec) dec.disabled = n <= min;
      if (inc) inc.disabled = n >= max;
      if (o.change) o.change(n, el);
    }
    function set(v) { n = Math.max(min, Math.min(max, v)); if (o.key) store.set('n-' + o.key, n); draw(); }
    $$('[data-dec]', el).forEach(function (b) { b.addEventListener('click', function () { tap(); set(n - (+b.getAttribute('data-dec') || 1)); }); });
    $$('[data-inc]', el).forEach(function (b) { b.addEventListener('click', function () { tap(); set(n + (+b.getAttribute('data-inc') || 1)); }); });
    $$('[data-reset]', el).forEach(function (b) { b.addEventListener('click', function () { set(start); }); });
    draw();
    return { get: function () { return n; }, set: set };
  };

  /* ---------- back to top ---------- */
  (function () {
    var b = $('#toTop'); if (!b) return;
    b.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
    var ticking = false;
    window.addEventListener('scroll', function () {
      if (ticking) return; ticking = true;
      requestAnimationFrame(function () { b.classList.toggle('show', window.scrollY > 900); ticking = false; });
    }, { passive: true });
  })();

  /* ---------- print: open every FAQ answer ---------- */
  window.addEventListener('beforeprint', function () { $$('.qcard').forEach(function (d) { d.open = true; }); });

  /* =====================================================================
     Landing page: finder (players / time), resume card, global search
     ===================================================================== */
  function initHome() {
    var cards = $$('.gamecard');
    var players = 0, time = 'any';
    var none = $('#noMatch');

    function filter() {
      var shown = 0;
      cards.forEach(function (c) {
        var lo = +c.getAttribute('data-min'), hi = +c.getAttribute('data-max'), mins = +c.getAttribute('data-time');
        var ok = (!players || (players >= lo && players <= hi && c.getAttribute('data-not') !== String(players))) &&
                 (time === 'any' || (time === 'short' && mins <= 45) || (time === 'mid' && mins > 45 && mins <= 90) || (time === 'long' && mins > 90));
        c.hidden = !ok; if (ok) shown++;
      });
      none.classList.toggle('show', shown === 0);
      store.set('filters', { players: players, time: time });
    }
    function seg(id, fn) {
      var el = doc.getElementById(id); if (!el) return;
      $$('button', el).forEach(function (b) {
        b.addEventListener('click', function () {
          $$('button', el).forEach(function (x) { x.setAttribute('aria-pressed', 'false'); });
          b.setAttribute('aria-pressed', 'true'); fn(b.getAttribute('data-v')); filter();
        });
      });
    }
    function press(id, v) { var el = doc.getElementById(id); if (!el) return; $$('button', el).forEach(function (x) { x.setAttribute('aria-pressed', x.getAttribute('data-v') === String(v) ? 'true' : 'false'); }); }
    seg('fPlayers', function (v) { players = +v; });
    seg('fTime', function (v) { time = v; });
    var saved = store.get('filters', null);
    if (saved) { players = saved.players || 0; time = saved.time || 'any'; press('fPlayers', players); press('fTime', time); }
    filter();
    $('#clearFilters') && $('#clearFilters').addEventListener('click', function () { players = 0; time = 'any'; press('fPlayers', 0); press('fTime', 'any'); filter(); });

    // pick up where you left off
    var last = store.get('last', null), resume = $('#resume');
    if (resume && last && last.slug && Date.now() - last.t < 1000 * 60 * 60 * 18) {
      resume.href = (last.file || last.slug + '.html') + '#' + last.tab;
      $('.resume__t', resume).textContent = last.title + ' — ' + last.tabName;
      $('img', resume).src = 'assets/art/' + last.slug + '.svg';
      resume.hidden = false;
    }

    // global FAQ search across every game
    var input = $('#gSearch'), out = $('#gResults'), grid = $('#gameGrid'), finder = $('#filters');
    if (!input) return;
    var names = {};
    cards.forEach(function (c) { names[c.getAttribute('data-slug')] = $('.gamecard__title', c).textContent.trim(); });
    var loaded = false;
    function load() {
      if (loaded) return; loaded = true;
      Object.keys(names).forEach(function (s) {
        if (TA.faqs[s]) return;
        var sc = doc.createElement('script'); sc.src = 'data/' + s + '.js'; sc.async = true; doc.body.appendChild(sc);
      });
    }
    TA._onFaq = function () { if (input.value.trim()) run(); };
    function run() {
      var q = input.value.trim(), ts = terms(q);
      if (!ts.length) { out.hidden = true; grid.hidden = false; finder.hidden = false; return; }
      var re = reFor(ts), hits = [];
      Object.keys(names).forEach(function (s) {
        var nm = norm(names[s]);
        (TA.faqs[s] || []).forEach(function (sec) {
          sec.items.forEach(function (it) {
            if (!it._ghay) it._ghay = norm(nm + ' ' + it.q + ' ' + it.r + ' ' + strip(it.a) + ' ' + sec.c);
            if (!matches(it._ghay, ts)) return;
            // rank: hits in the question beat hits in the answer
            var score = 0, qn = norm(it.q);
            ts.forEach(function (t) { if (wordRe(t).test(qn)) score += 3; if (wordRe(t).test(nm)) score += 1; });
            hits.push({ s: s, it: it, score: score });
          });
        });
      });
      hits.sort(function (a, b) { return b.score - a.score; });
      var max = 30;
      out.innerHTML = hits.length ? '' : '<p class="gresults__more">No answers match “' + esc(q) + '”. Try fewer words.</p>';
      hits.slice(0, max).forEach(function (h) {
        var a = doc.createElement('a'); a.className = 'ghit';
        a.href = h.s + '.html?q=' + encodeURIComponent(q) + '#faq';
        a.innerHTML = '<span class="ghit__game">' + esc(names[h.s]) + '</span><div class="ghit__q">' + esc(h.it.q) + '</div><div class="ghit__r">' + esc(h.it.r) + '</div>';
        highlight(a, re);
        out.appendChild(a);
      });
      if (hits.length > max) out.insertAdjacentHTML('beforeend', '<p class="gresults__more">' + (hits.length - max) + ' more — add a word to narrow it down.</p>');
      out.hidden = false; grid.hidden = true; finder.hidden = true; none.classList.remove('show');
    }
    var deb;
    input.addEventListener('focus', load);
    input.addEventListener('input', function () { load(); clearTimeout(deb); deb = setTimeout(run, 90); });
    input.addEventListener('keydown', function (e) { if (e.key === 'Escape') { input.value = ''; run(); filter(); } });
    input.addEventListener('search', function () { run(); if (!input.value) filter(); });
    doc.addEventListener('keydown', function (e) {
      if (e.key === '/' && doc.activeElement !== input) { e.preventDefault(); input.focus(); }
    });
  }

  if (body.getAttribute('data-page') === 'home') initHome();
  // FAQ data files load right after this script; render once the page is ready
  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', initFaq); else setTimeout(initFaq, 0);

  /* ---------- offline: service worker (only over http/https) ---------- */
  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    window.addEventListener('load', function () {
      var hadController = !!navigator.serviceWorker.controller;
      navigator.serviceWorker.register('sw.js').then(function (reg) {
        reg.addEventListener('updatefound', function () {
          var w = reg.installing; if (!w) return;
          w.addEventListener('statechange', function () {
            if (w.state === 'activated' && !hadController) TA.toast(T.offline);
          });
        });
      }).catch(function () {});
    });
  }
})();
