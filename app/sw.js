/* OKAPIZO Familia TEA — service worker básico.
   Cachea la app para que abra sin conexión; nunca bloquea si algo falla. */
const CACHE = 'okapizo-app-v10';
const ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './okapizo-avatar-borrador.png',
  './okapizo-logo-fondo-alegre.png',
  './pictogramas-okapizo.webp',
  './icons/icon-192.png',
  './icons/icon-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => cache.addAll(ASSETS))
      .catch(() => {})
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .catch(() => {})
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  // Navegación: red primero, caché como respaldo (app sin conexión).
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req).catch(() => caches.match('./index.html'))
    );
    return;
  }
  // Resto (imágenes, audio): caché primero, red después.
  event.respondWith(
    caches.match(req).then((hit) => hit || fetch(req).then((res) => {
      const copy = res.clone();
      caches.open(CACHE).then((cache) => cache.put(req, copy)).catch(() => {});
      return res;
    }).catch(() => hit))
  );
});
