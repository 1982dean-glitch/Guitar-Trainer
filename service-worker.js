// Guitar Trainer iPad PWA - Network-First 離線可用 Service Worker
// 每次修改 index.html / style.css / app.js 或其他靜態檔案後，務必遞增下方版號（例如 v2.0 → v2.1 → v2.2）
const CACHE_NAME = 'guitar-trainer-pwa-v2.53';

const PRECACHE_ASSETS = [
  './',
  './index.html',
  './styles/base.css',
  './styles/fretboard.css',
  './styles/hanon.css',
  './styles/settings.css',
  './voice-samples.js',
  './hanon-courses.js',
  './courses-classical.js',
  './app.js',
  './manifest.json',
  './icons/icon.svg',
  './src/interval-timer/timer-engine.js',
  './src/interval-timer/timer-audio.js',
  './src/interval-timer/timer-storage.js',
  './src/interval-timer/timer-ui.js',
  './src/interval-timer/timer-style.css',
  './src/interval-timer/timer-bridge.js',
  './src/interval-trainer/interval-engine.js',
  './src/interval-trainer/interval-audio.js',
  './src/interval-trainer/interval-pitch.js',
  './src/interval-trainer/interval-ui.js',
  './src/interval-trainer/interval-style.css',
  './src/interval-trainer/interval-bridge.js'
];

// 安裝階段：預先快取所有靜態資源並立即接管
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_ASSETS))
      .then(() => self.skipWaiting())
  );
});

// 啟用階段：清除舊版快取並立即接管所有頁面
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((cacheNames) =>
        Promise.all(
          cacheNames
            .filter((name) => name !== CACHE_NAME)
            .map((oldName) => caches.delete(oldName))
        )
      )
      .then(() => self.clients.claim())
  );
});

// 攔截請求：採用 Network-First 策略（有網路優先取最新版避免新舊檔混載，離線退回快取）
self.addEventListener('fetch', (event) => {
  const { request } = event;

  // 僅快取同源 GET 請求
  if (request.method !== 'GET') return;

  const requestUrl = new URL(request.url);
  if (requestUrl.origin !== self.location.origin) return;

  event.respondWith(
    fetch(request, { cache: 'no-cache' })
      .then((networkResponse) => {
        if (
          networkResponse &&
          networkResponse.status === 200 &&
          networkResponse.type === 'basic'
        ) {
          const responseToCache = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(request, responseToCache);
          });
        }
        return networkResponse;
      })
      .catch(() =>
        caches.match(request).then((cachedResponse) => {
          if (cachedResponse) {
            return cachedResponse;
          }
          if (request.mode === 'navigate') {
            return caches.match('./index.html');
          }
          return new Response('離線狀態下無法取得此資源', {
            status: 503,
            statusText: 'Service Unavailable',
            headers: { 'Content-Type': 'text/plain; charset=utf-8' }
          });
        })
      )
  );
});
