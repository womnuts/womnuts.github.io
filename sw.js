/* ウォンバット探偵舎のサービスワーカー（ルートscope）。
   旧 /chronicle/ /universe/ /connect/ /nurture/ には一切応答しない
   （respondWith せずネットワークへ素通し。コネクトのSW・キャッシュと
   旧2経路の自己解除SWに干渉しない）。非GET・range・クロスオリジン
   （情報提供フォームのWorker・計測含む）も触らない。
   ネットワーク優先: オンラインでは常に新しい内容を返して自キャッシュを
   更新し、オフラインのときだけ見たことのあるページを返す。ページ遷移は
   cache:'no-cache' で再検証する（HTMLのHTTPキャッシュが旧版の
   style.css?v= を指したままにならないため。素材は内容ハッシュつきURLで、
   事前取得・実行時キャッシュともHTMLの参照と完全一致する）。
   版数は生成器が生成物全体のハッシュから決める。手で替えず、この
   ファイルも消さない（消すと既存端末が旧キャッシュに張り付く）。 */
const CACHE_PREFIX = 'wombat-detective-';
const CACHE = 'wombat-detective-6f01835aa842';
const EXCLUDED = ['/chronicle/', '/universe/', '/connect/', '/nurture/'];
const CORE = ["/", "/en/", "/individuals/", "/en/individuals/", "/assets/style.css?v=e0bc84c12f2b", "/assets/hero.webp?v=c33d85ad705e", "/assets/door-individuals.webp?v=a14010e67e29", "/assets/door-tracks.webp?v=b0638f26e5e5", "/assets/door-know.webp?v=68bd2bcf1abc", "/assets/accordion-closed.webp?v=3a99666fb2c4", "/assets/accordion-open.webp?v=33a3332363ec", "/manifest.json", "/assets/icon-192.png?v=85f9d8fb62f1", "/assets/icon-512.png?v=095877d6d4e5"];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE.map((u) => new Request(u, {cache: 'no-cache'})))).then(() => self.skipWaiting()));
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
      const r = await fetch(e.request, e.request.mode === 'navigate' ? {cache: 'no-cache'} : undefined);
      if (isCacheable(r)) e.waitUntil(cache.put(e.request, r.clone()).catch(() => {}));
      return r;
    } catch (err) {
      const hit = await cache.match(e.request);
      if (hit) return hit;
      throw err;
    }
  })());
});
