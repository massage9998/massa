// 소스코드를 수정하고 앱을 업데이트하고 싶을 때만 아래 버전 숫자(v1 -> v2)를 올리세요.
const CACHE_NAME = 'shop-calc-offline-v1';

const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './manifest.json',
  './icon.svg'
];

// 1. 설치 시 필요한 모든 파일을 기기 캐시에 저장 (이후 오프라인 고정)
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS_TO_CACHE);
    })
  );
});

// 2. 활성화 시 이전 버전 캐시만 정리
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

// 3. 실행 시 인터넷에 요청하지 않고 기기 캐시에서만 불러옴 (Cache First)
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      if (cachedResponse) {
        return cachedResponse;
      }
      return fetch(event.request);
    })
  );
});
