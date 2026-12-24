/* OKAPIZO Familia TEA — service worker.
   Precarga solo lo esencial: app, crisis (calma/extra madre y padre, 5 idiomas)
   y Mi voz en español (niña y niño). El resto se cachea bajo demanda al usarlo. */
const CACHE = 'okapizo-app-v109';
const ASSETS = [
  './', './index.html', './manifest.webmanifest',
  './okapizo-avatar-superheroe.webp', './okapizo-avatar-cara.webp', '../fonts/inter-400.woff2','../fonts/inter-500.woff2','../fonts/inter-600.woff2','../fonts/inter-700.woff2','../fonts/inter-800.woff2', './nina-okapizo.webp', './nino-okapizo.webp', './madre-okapizo.webp', './padre-okapizo.webp',
  './icons/icon-192.png', './icons/icon-512.png',
  './ruido-white.mp3', './ruido-pink.mp3', './ruido-brown.mp3'
];
for (const lang of ['es','en','pt','fr','it']) {
  for (const who of ['madre','padre']) {
    for (let i=1;i<=6;i++) {
      const n=String(i).padStart(2,'0');
      ASSETS.push('./audio/'+lang+'/'+who+'-calma-'+n+'.mp3');
      ASSETS.push('./audio/'+lang+'/'+who+'-extra-'+n+'.mp3');
    }
  }
}
for (const who of ['nina','nino']) {
  for (let i=1;i<=38;i++) ASSETS.push('./audio/es/'+who+'-mando-'+String(i).padStart(2,'0')+'.mp3');
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => Promise.allSettled(ASSETS.map((a) => cache.add(a))))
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
  if (req.mode === 'navigate') {
    event.respondWith(fetch(req).catch(() => caches.match('./index.html',{ignoreSearch:true})));
    return;
  }
  event.respondWith(
    caches.match(req).then((hit) => hit || fetch(req).then((res) => {
      const copy = res.clone();
      caches.open(CACHE).then((cache) => cache.put(req, copy)).catch(() => {});
      return res;
    }).catch(() => hit))
  );
});
