/* حكاياتي — service worker
   بيحفظ واجهة التطبيق وكل ملفاته أول مرة، وبعد كده بيفتح من الكاش
   حتى لو مفيش نت خالص. غيّر رقم النسخة (v1 -> v2) لما تعدّل ملفات،
   عشان التحديث يوصل للناس. */

var CACHE = 'hikayat-v3';

var SHELL = [
  './',
  './index.html',
  './manifest.json',
  './assets/app.css',
  './assets/app.js',
  './assets/data.js',
  './assets/covers/lead-ramadan.svg',
  './assets/covers/cover-1.svg',
  './assets/covers/cover-2.svg',
  './assets/covers/cover-3.svg',
  './assets/covers/cover-4.svg',
  './assets/covers/cover-5.svg',
  './assets/covers/cover-6.svg',
  './assets/covers/cover-7.svg',
  './assets/covers/cover-8.svg',
  './assets/covers/cover-9.svg',
  './assets/covers/cover-10.svg',
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png',
  './assets/icons/icon-maskable-512.png',
  './assets/icons/apple-touch-icon.png',
  './assets/fonts/almarai-400-arabic.woff2',
  './assets/fonts/almarai-700-arabic.woff2',
  './assets/fonts/almarai-800-arabic.woff2',
  './assets/fonts/almarai-400-latin.woff2',
  './assets/fonts/almarai-700-latin.woff2',
  './assets/fonts/amiri-arabic.woff2',
  './assets/fonts/amiri-arabic-bold.woff2',
  './assets/fonts/amiri-latin.woff2'
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) {
      return cache.addAll(SHELL);
    }).then(function () {
      return self.skipWaiting();
    })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) {
        return caches.delete(k);
      }));
    }).then(function () {
      return self.clients.claim();
    })
  );
});

self.addEventListener('fetch', function (event) {
  var req = event.request;
  if (req.method !== 'GET') return;

  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // أي تنقل بين الصفحات: الواجهة المحفوظة
  if (req.mode === 'navigate') {
    event.respondWith(
      caches.match(new URL('index.html', self.registration.scope).href).then(function (hit) {
        return hit || fetch(req).catch(function () {
          return caches.match(new URL('./', self.registration.scope).href);
        });
      })
    );
    return;
  }

  event.respondWith(
    caches.match(req).then(function (hit) {
      if (hit) return hit;
      return fetch(req).then(function (res) {
        if (res && res.status === 200 && res.type === 'basic') {
          var copy = res.clone();
          caches.open(CACHE).then(function (c) { c.put(req, copy); }).catch(function () {});
        }
        return res;
      });
    })
  );
});
