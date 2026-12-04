// Chronicle service worker. Cache version = md5(index.html)[0:8]; regenerate on sync.
const CACHE = 'wombat-chronicle-i658bcb5a';
const CORE = ['./', './index.html', './manifest.json', './icon-192.png', './icon-512.png', './apple-touch-icon.png',
  './assets/accordion-icon-closed.webp', './assets/accordion-icon-open.webp',
  './assets/accordion-icon-closed-feather.webp', './assets/accordion-icon-open-feather.webp',
  './assets/hero-yawn-nose-ear.webp', './assets/timeline-poster.png'];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k.startsWith('wombat-chronicle-i658bcb5a') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  // Only same-origin GET: the visitor counter / guestbook / contact Worker
  // (cross-origin) and all POSTs always go to the network, never cached.
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== self.location.origin) return;
  if (e.request.mode === 'navigate' || url.pathname.endsWith('/index.html') || url.pathname === '/') {
    e.respondWith(fetch(e.request).then((r) => {
      const copy = r.clone();
      caches.open(CACHE).then((c) => c.put('./index.html', copy));
      return r;
    }).catch(() => caches.match('./index.html')));
    return;
  }
  e.respondWith(caches.match(e.request).then((hit) => hit || fetch(e.request).then((r) => {
    const copy = r.clone();
    caches.open(CACHE).then((c) => c.put(e.request, copy));
    return r;
  })));
});
