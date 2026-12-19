---
sitemap: false
---
// Offline copy of /resistor-color-code/ only (scope = this folder).
// Network first, so the page is never stale online; the saved copy answers after 3 s or with no signal.
var CACHE = 'resistor-color-code';
var FILES = ['/resistor-color-code/', '/assets/css/main.css', '/assets/js/resistor-color-code.js',
  '/assets/img/site/header.jpg', '/assets/img/site/header-phone.jpg', '/assets/img/site/bar.gif'];

self.addEventListener('install', function (e) {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(function (c) {
    return c.addAll(FILES.map(function (f) { return new Request(f, { cache: 'reload' }); }));
  }));
});
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });

self.addEventListener('fetch', function (e) {
  var url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin || FILES.indexOf(url.pathname) < 0) return;
  var live = fetch(e.request).then(function (r) {
    if (r.ok) {
      var copy = r.clone();
      e.waitUntil(caches.open(CACHE).then(function (c) { return c.put(url.pathname, copy); }));
    }
    return r;
  });
  var saved = function () { return caches.open(CACHE).then(function (c) { return c.match(url.pathname); }); };
  var slow = new Promise(function (done) { setTimeout(done, 3000); }).then(saved).then(function (r) { return r || live; });
  e.respondWith(Promise.race([live, slow]).catch(function () {
    return saved().then(function (r) { return r || Response.error(); });
  }));
});
