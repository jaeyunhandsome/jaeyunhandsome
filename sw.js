/* JaeyunHub sw.js — network-first 정적 앱 셸 캐시 (jaeyunhub-v1).
 * - 설치(install) 시 허브 앱 셸(index.html · manifest.webmanifest · 아이콘)만 프리캐시한다.
 * - 네트워크 우선: 온라인이면 항상 최신 배포를 받고, 오프라인이면 캐시에서 연다
 *   (내비게이션 요청은 캐시된 index.html로 폴백).
 * - 범위(scope)는 /jaeyunhandsome/ 안으로만 한정한다. 다른 저장소 사이트
 *   (/jaeyunstudy/ · /jaeyunai/ · /jaeyunworkout/) 경로와 외부 출처 요청은
 *   절대 가로채거나 캐시하지 않는다. POST 등 비-GET 요청도 건드리지 않는다.
 * - 활성화(activate) 시에는 이름이 'jaeyunhub-'로 시작하는 이전 허브 캐시만 지운다
 *   (같은 출처에 있는 다른 앱의 캐시는 그대로 둔다). */
const CACHE = 'jaeyunhub-v1';
const CACHE_PREFIX = 'jaeyunhub-';
const SCOPE_PATH = new URL('./', self.location.href).pathname;
const ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icon.svg',
  './favicon-32.png',
  './apple-touch-icon.png',
  './icon-192.png',
  './icon-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => cache.addAll(ASSETS))
      .then(() => self.skipWaiting())
      .catch(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.indexOf(CACHE_PREFIX) === 0 && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  let url;
  try { url = new URL(req.url); } catch (e) { return; }
  /* 외부 출처(다른 사이트 · CDN 등)는 절대 가로채지 않는다 → 캐시도 안 됨. */
  if (url.origin !== self.location.origin) return;
  /* 서비스워커 범위(/jaeyunhandsome/) 밖의 경로(다른 저장소 사이트 등)는 건드리지 않는다. */
  if (url.pathname.indexOf(SCOPE_PATH) !== 0) return;
  event.respondWith(networkFirst(req));
});

async function networkFirst(req) {
  const cache = await caches.open(CACHE);
  try {
    const res = await fetch(req);
    if (res && res.ok) {
      cache.put(req, res.clone()).catch(() => {});
    }
    return res;
  } catch (err) {
    const cached = await cache.match(req, { ignoreSearch: true });
    if (cached) return cached;
    let pathname = '';
    try { pathname = new URL(req.url).pathname; } catch (e) {}
    if (req.mode === 'navigate' && (pathname === SCOPE_PATH || pathname === SCOPE_PATH + 'index.html')) {
      const idx = await cache.match('./index.html');
      if (idx) return idx;
    }
    throw err;
  }
}
