// Chronicle service worker. Cache version = md5(index.html + NUL + en/index.html)[0:8];
// regenerate on sync (generate-language-pages.py does it when sw.js is beside the copy).
// On sync, change only CACHE below. CACHE_PREFIX must stay version-free:
// putting the version in it is what once stopped old caches from being deleted.
const CACHE_PREFIX = 'wombat-chronicle-';
const CACHE = 'wombat-chronicle-8f37a4a2';
const CORE = ['./', './index.html', './manifest.json', './icon-192.png', './icon-512.png', './apple-touch-icon.png',
  './assets/accordion-icon-closed.webp', './assets/accordion-icon-open.webp',
  './assets/accordion-icon-closed-feather.webp', './assets/accordion-icon-open-feather.webp',
  './assets/hero-yawn-nose-ear.webp', './assets/timeline-poster.webp', './en/', './en/index.html', './assets/timeline-poster-en.webp'];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  // Only this page's own old versions. Chronicle / universe / connect share
  // one origin, so deleting anything wider would wipe the other pages.
  e.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys
      .filter((k) => k.startsWith(CACHE_PREFIX) && k !== CACHE)
      .map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});
// Cache.put rejects or misbehaves on some responses, and an error page must
// never replace a good copy: store plain 200s only (206 partial content and
// Vary: * are excluded, as are opaque responses).
function isCacheable(r) {
  if (!r || r.status !== 200) return false;
  if (r.type === 'opaque' || r.type === 'opaqueredirect') return false;
  const vary = r.headers && r.headers.get('vary');
  return !(vary && vary.split(',').some((v) => v.trim() === '*'));
}
self.addEventListener('fetch', (e) => {
  // Everything outside this page goes straight to the network, untouched:
  // non-GET, range requests, other origins, and the sibling pages' scopes.
  // Dynamic APIs (the contact Worker) are cross-origin, so they never reach the cache.
  if (e.request.method !== 'GET') return;
  if (e.request.headers && e.request.headers.has('range')) return;
  const url = new URL(e.request.url);
  if (url.origin !== self.location.origin) return;
  const scope = new URL(self.registration.scope).pathname;
  if (!url.pathname.startsWith(scope)) return;
  // Japanese and English documents share this scope and cache, but never
  // each other's cache entry: each URL maps to its own document key.
  const documents = {};
  documents[scope] = './index.html';
  documents[scope + 'index.html'] = './index.html';
  documents[scope + 'en/'] = './en/index.html';
  documents[scope + 'en/index.html'] = './en/index.html';
  const documentKey = documents[url.pathname];
  if (e.request.mode === 'navigate' && !documentKey) return;
  // Read and write this version's cache only: caches.match() would also search
  // the sibling pages' caches and any old version still on the device.
  if (documentKey) {
    e.respondWith((async () => {
      const cache = await caches.open(CACHE);
      try {
        const r = await fetch(e.request);
        if (isCacheable(r)) e.waitUntil(cache.put(documentKey, r.clone()).catch(() => {}));
        return r;
      } catch (err) {
        const hit = await cache.match(documentKey);
        if (hit) return hit;
        throw err;
      }
    })());
    return;
  }
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const hit = await cache.match(e.request);
    if (hit) return hit;
    const r = await fetch(e.request);
    if (isCacheable(r)) e.waitUntil(cache.put(e.request, r.clone()).catch(() => {}));
    return r;
  })());
});
