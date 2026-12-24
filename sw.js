/* Table Aids — service worker.
   Saves the whole site on first visit so it works with no signal at the table.
   After you change ANY file, bump VERSION so devices pick up the new copy. */
var VERSION = 'v5-2026-12-25';
var CACHE = 'tableaids-' + VERSION;

var GAMES = ['forest-shuffle', 'world-wonders', 'heat', 'nemesis-lockdown', 'skull',
  'magical-athlete', 'faraway', 'sub-terra-2', 'long-shot', 'king-of-tokyo', 'agricola', 'unfathomable', 'dune-uprising', 'critter-kitchen'];
var THAI = ['critter-kitchen', 'dune-uprising', 'unfathomable', 'nemesis-lockdown', 'agricola'];   // games with a Thai page
var STEPS = [1, 2, 3, 4, 5, 6, 7, 8, 9];

var FILES = ['./', 'index.html', 'manifest.webmanifest',
  'assets/app.css', 'assets/app.js', 'assets/icon.svg', 'assets/icon-192.png', 'assets/apple-touch-icon.png']
  .concat(GAMES.map(function (g) { return g + '.html'; }))
  .concat(GAMES.map(function (g) { return 'data/' + g + '.js'; }))
  .concat(GAMES.map(function (g) { return 'assets/art/' + g + '.svg'; }))
  .concat(THAI.map(function (g) { return g + '-th.html'; }))
  .concat(THAI.map(function (g) { return 'data/' + g + '-th.js'; }))
  .concat(STEPS.map(function (n) { return 'assets/art/unfathomable-setup-' + n + '.svg'; }))
  .concat(STEPS.map(function (n) { return 'assets/art/dune-uprising-setup-' + n + '.svg'; }))
  .concat(['setup-6p', 'setup-ally', 'setup-commander', 'turn', 'arrows', 'influence'].map(function (n) { return 'assets/art/dune-uprising-' + n + '.svg'; }))
  .concat(STEPS.map(function (n) { return 'assets/art/critter-kitchen-setup-' + n + '.svg'; }))
  .concat(['assets/art/unfathomable-setup-table.svg', 'assets/art/critter-kitchen-setup-table.svg',
    'assets/art/critter-kitchen-queue.svg', 'assets/art/critter-kitchen-leftovers.svg']);

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { 
    // one missing file must not stop the rest being saved
    return Promise.all(FILES.map(function (f) { return c.add(f).catch(function () {}); }));
  }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k.indexOf('tableaids-') === 0 && k !== CACHE; })
      .map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

/* Stale-while-revalidate: answer instantly from the cache, refresh it in the background. */
self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(function (cache) {
    return cache.match(req, { ignoreSearch: true }).then(function (hit) {
      var net = fetch(req).then(function (res) {
        if (res && res.ok) cache.put(req.url.split('?')[0].split('#')[0], res.clone());
        return res;
      }).catch(function () { return hit; });
      return hit || net;
    });
  }));
});
