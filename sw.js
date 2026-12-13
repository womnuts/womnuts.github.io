/* ウォンバット探偵舎のサービスワーカー（ルートscope）。
   旧 /chronicle/ /universe/ /connect/ /nurture/ には一切応答しない
   （respondWith せずネットワークへ素通し。コネクトのSW・キャッシュと
   旧2経路の自己解除SWに干渉しない）。非GET・range・クロスオリジン
   （情報提供フォームのWorker・計測含む）も触らない。
   ネットワーク優先: オンラインでは常に新しい内容を返して自キャッシュを
   更新し、オフラインのときだけ見たことのあるページを返す。
   版数は生成器が生成物全体のハッシュから決める。手で替えず、この
   ファイルも消さない（消すと既存端末が旧キャッシュに張り付く）。 */
const CACHE_PREFIX = 'wombat-detective-';
const CACHE = 'wombat-detective-3db9b3e229ca';
const EXCLUDED = ['/chronicle/', '/universe/', '/connect/', '/nurture/'];
const CORE = ["/", "/en/", "/individuals/", "/en/individuals/", "/assets/style.css", "/assets/hero.webp", "/assets/door-individuals.webp", "/assets/door-tracks.webp", "/assets/door-know.webp", "/assets/accordion-closed.webp", "/assets/accordion-open.webp", "/manifest.json", "/assets/icon-192.png", "/assets/icon-512.png"];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  // 自接頭辞の旧版だけ消す。コネクト等は同じオリジンなので広げない。
  e.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys
      .filter((k) => k.startsWith(CACHE_PREFIX) && k !== CACHE)
      .map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});
function isCacheable(r) {
  if (!r || r.status !== 200 || r.type !== 'basic') return false;
  const vary = r.headers && r.headers.get('vary');
  return !(vary && vary.split(',').some((v) => v.trim() === '*'));
}
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  if (e.request.headers && e.request.headers.has('range')) return;
  const url = new URL(e.request.url);
  if (url.origin !== self.location.origin) return;
  if (EXCLUDED.some((p) => url.pathname.startsWith(p))) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const r = await fetch(e.request);
      if (isCacheable(r)) e.waitUntil(cache.put(e.request, r.clone()).catch(() => {}));
      return r;
    } catch (err) {
      const hit = await cache.match(e.request);
      if (hit) return hit;
      throw err;
    }
  })());
});
