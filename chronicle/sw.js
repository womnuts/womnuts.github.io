// Chronicle is no longer a PWA (removed 2026-12-13). This service worker
// exists only so devices that registered the old one can clean up: on
// activation it deletes this page's own caches, unregisters itself,
// and reloads open pages in this scope from the network. Do not delete
// this file -- without it, old devices would stay stuck on old caches.
// Chronicle / universe / connect share one origin, so only caches with
// this page's own prefix are touched.
const CACHE_PREFIX = 'wombat-chronicle-';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys
      .filter((k) => k.startsWith(CACHE_PREFIX))
      .map((k) => caches.delete(k)));
    await self.registration.unregister();
    const clients = await self.clients.matchAll({ type: 'window' });
    clients.forEach((client) => client.navigate(client.url));
  })());
});
