const CACHE_NAME = 'deutschwelt-v1';
const urlsToCache = [
  './',
  './index.html',
  './glossary.html',
  './css/main.css',
  './css/cards.css',
  './css/components.css',
  './css/glossary.css',
  './js/lessons.js',
  './js/glossary.js'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(urlsToCache))
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => response || fetch(event.request))
  );
});
