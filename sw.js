/* 노래 가사 노트 — 서비스 워커 (PWA 설치·오프라인 지원)
   - 페이지(index.html)는 network-first: 온라인에서는 항상 최신 파일을 받고 캐시를 갱신, 오프라인일 때만 캐시를 써요.
   - 같은 출처의 정적 파일(아이콘·manifest)은 stale-while-revalidate.
   - 다른 출처(유튜브 iframe, Pretendard CDN 등) 요청은 가로채지 않아요. */
'use strict';

var CACHE_PREFIX = 'lyrics-note-';
var CACHE_VERSION = 'v2';
var CACHE_NAME = CACHE_PREFIX + CACHE_VERSION;

var INDEX_URL = new URL('./index.html', self.location).href;
var ROOT_URL = new URL('./', self.location).href;
var STATIC_URLS = [
  './manifest.json',
  './icon.svg',
  './icon-192.png',
  './icon-512.png',
  './icon-maskable-512.png',
  './apple-touch-icon.png'
].map(function (p) { return new URL(p, self.location).href; });

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(function (cache) { return cache.addAll([ROOT_URL, INDEX_URL].concat(STATIC_URLS)); })
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys()
      .then(function (keys) {
        return Promise.all(keys.filter(function (k) {
          return k.indexOf(CACHE_PREFIX) === 0 && k !== CACHE_NAME;
        }).map(function (k) { return caches.delete(k); }));
      })
      .then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (event) {
  var req = event.request;
  if (req.method !== 'GET') return;
  var url;
  try { url = new URL(req.url); } catch (e) { return; }
  if (url.origin !== self.location.origin) return;

  // 페이지 문서: network-first, 실패하면 캐시
  if (req.mode === 'navigate' || url.pathname.endsWith('/') || url.pathname.endsWith('/index.html')) {
    event.respondWith(
      fetch(req).then(function (res) {
        var copy = res.clone();
        caches.open(CACHE_NAME).then(function (c) { c.put(INDEX_URL, copy); });
        return res;
      }).catch(function () {
        return caches.match(INDEX_URL).then(function (r) { return r || caches.match(ROOT_URL); });
      })
    );
    return;
  }

  // 정적 파일: stale-while-revalidate
  event.respondWith(
    caches.match(req).then(function (cached) {
      var network = fetch(req).then(function (res) {
        if (res && res.ok) {
          var copy = res.clone();
          caches.open(CACHE_NAME).then(function (c) { c.put(req, copy); });
        }
        return res;
      }).catch(function () { return cached; });
      return cached || network;
    })
  );
});
