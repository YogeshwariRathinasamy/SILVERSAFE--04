// SilverSafe Offline Service Worker
const CACHE_NAME = 'silversafe-v1';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './src/styles/theme.css',
  './src/styles/components.css',
  './public/icons/silversafe-logo.svg',
  './public/icons/favicon.svg',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});
