/* OKAPIZO Familia TEA — service worker: usable sin internet.
   Precarga lo esencial (app, fuentes, avatar, saludos, calma/extra de
   mujer y hombre en español e inglés y ruidos de calma).
   El paquete completo de voces del idioma elegido se guarda
   solo cuando la familia toca «Descargar todo para usar sin internet»,
   en una caché aparte que no se borra al actualizar la app. */
const CACHE = 'okapizo-app-v286';
const PACK_CACHE = 'okapizo-offline-pack-v3';
const ASSETS = [
  './', './index.html', './manifest.webmanifest',
  './okapizo-avatar-oficial.webp',
  '../fonts/inter-400.woff2', '../fonts/inter-500.woff2', '../fonts/inter-600.woff2',
  '../fonts/inter-700.woff2', '../fonts/inter-800.woff2',
  './nina-okapizo.webp', './nino-okapizo.webp', './madre-okapizo.webp', './padre-okapizo.webp',
  './icons/icon-192.png', './icons/icon-512.png', './icons/icon-maskable-512.png',
  './ruido-white.mp3', './ruido-pink.mp3', './ruido-brown.mp3'
];
for (const lang of ['es', 'en']) /* v282 ES/EN primero */ {
  for (const who of ['madre', 'padre']) {
    ASSETS.push('./audio/' + lang + '/' + who + '-saludo-01.mp3');
  }
  for (const who of ['madre', 'padre']) {
    for (let i = 1; i <= 6; i++) {
      const n = String(i).padStart(2, '0');
      ASSETS.push('./audio/' + lang + '/' + who + '-calma-' + n + '.mp3');
      ASSETS.push('./audio/' + lang + '/' + who + '-extra-' + n + '.mp3');
    }
  }
}
for (const who of ['madre', 'padre']) ASSETS.push('./audio/es/' + who + '-no.mp3');
for (const who of ['madre', 'padre']) {
  ASSETS.push('./audio/es/' + who + '-guia-sos-generic.mp3');
}
/* v275 Calma precargada en ES/EN: crisis/musica/respirar madre/padre
   (allSettled: un 404 de idioma aun sin subir no rompe la instalacion). */
for (const lang of ['es', 'en']) /* v282 ES/EN primero */ {
  for (const who of ['madre', 'padre']) {
    for (const k of ['crisis', 'music', 'breath']) ASSETS.push('./audio/' + lang + '/' + who + '-guia-calma-' + k + '.mp3');
  }
}
for (const who of ['madre', 'padre']) ASSETS.push('./audio/es/' + who + '-guia-mivoz.mp3');

/* Todas las voces de un idioma. */
function packAssets(lang) {
  const list = [];
  const cats = { actividad: 18, calma: 6, comida: 16, consejo: 4, extra: 6, frase: 14, historia: 4, mando: 40, picto: 34, receta: 9, rutina: 7, saludo: 1, terapia: 6 };
  for (const who of ['madre', 'padre']) {
    for (const cat of Object.keys(cats)) {
      for (let i = 1; i <= cats[cat]; i++) {
        list.push('./audio/' + lang + '/' + who + '-' + cat + '-' + String(i).padStart(2, '0') + '.mp3');
      }
    }
  }
  for (const who of ['madre','padre']) for (const k of ['ahora-casa','ahora-clase','ahora-comedor','ahora-llegar','ahora-mochila','ahora-patio','ahora-recoger','despues-casa','despues-clase','despues-comedor','despues-llegar','despues-mochila','despues-patio','despues-recoger','hecho-casa','hecho-clase','hecho-comedor','hecho-llegar','hecho-mochila','hecho-patio','hecho-recoger','primero-casa','primero-clase','primero-comedor','primero-llegar','primero-mochila','primero-patio','primero-recoger','quiero-auxiliar','quiero-comedor','quiero-logopeda','quiero-patio','quiero-profesor','quiero-profesora','siento-0','siento-1','siento-2','siento-3','faltan-0','faltan-1','faltan-2','faltan-3','faltan-4','faltan-5','faltan-6','faltan-7','faltan-8','faltan-9']) list.push('./audio/'+lang+'/'+who+'-cole-'+k+'.mp3');
  /* v275-prep: sin audiolibro viejo en el pack offline. */
  for (const who of ['madre', 'padre']) list.push('./audio/' + lang + '/' + who + '-no.mp3');
  for (const who of ['madre', 'padre']) {
    for (const k of ['ansiedad', 'ruido', 'oidos', 'llanto', 'gritos', 'pega', 'suelo', 'comida', 'ropa', 'luz', 'busca', 'noresponde', 'escapar', 'generic']) list.push('./audio/' + lang + '/' + who + '-guia-sos-' + k + '.mp3');
    for (const k of ['crisis', 'music', 'breath']) list.push('./audio/' + lang + '/' + who + '-guia-calma-' + k + '.mp3');
  }
  for (const who of ['madre', 'padre']) {
    list.push('./audio/' + lang + '/' + who + '-guia-mivoz.mp3');
    list.push('./audio/' + lang + '/' + who + '-quiero-familia.mp3');
  }
  return list;
}

self.addEventListener('install', (event) => {
  /* v273: no skipWaiting en install; activar solo cuando la app lo pide (OKAPIZO_SKIP_WAITING) para no recargar en SOS/llamada/chat */
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => Promise.allSettled(ASSETS.map((a) => cache.add(a))))
      .catch(() => {}) /* v250: activa al momento; la pagina se recarga sola una vez */
  );
});
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys
        .filter((k) => k !== CACHE && k !== PACK_CACHE)
        .map((k) => caches.delete(k))))
      .catch(() => {})
      .then(() => self.clients.claim())
  );
});

/* Descarga del paquete sin internet pedida por la familia, con progreso. */
self.addEventListener('message', (event) => {
  const data = event.data || {};
  if (data.type === 'OKAPIZO_SKIP_WAITING') { self.skipWaiting(); return; }
  if (data.type !== 'OKAPIZO_OFFLINE_PACK') return;
  const lang = ['es', 'en'].includes(data.lang) ? data.lang : 'es';
  const client = event.source;
  const list = packAssets(lang);
  let done = 0, failed = 0;
  const report = (finished) => {
    if (client) client.postMessage({ type: 'OKAPIZO_OFFLINE_PROGRESS', lang, done, total: list.length, failed, finished: !!finished });
  };
  event.waitUntil((async () => {
    const cache = await caches.open(PACK_CACHE);
    const queue = list.slice();
    async function worker() {
      while (queue.length) {
        const url = queue.shift();
        try {
          if (!(await cache.match(url))) await cache.add(url);
        } catch (e) { failed++; }
        done++;
        if (done % 8 === 0 || done === list.length) report(false);
      }
    }
    await Promise.all([worker(), worker(), worker(), worker(), worker(), worker()]);
    report(true);
  })().catch(() => report(true)));
});

async function rangeResponse(req, cached) {
  const range = req.headers.get('range');
  if (!range) return cached;
  const match = /bytes=(\d*)-(\d*)/.exec(range);
  if (!match) return cached;
  const buf = await cached.clone().arrayBuffer();
  const total = buf.byteLength;
  let start = match[1] === '' ? 0 : parseInt(match[1], 10);
  let end = match[2] === '' ? total - 1 : Math.min(parseInt(match[2], 10), total - 1);
  if (match[1] === '' && match[2] !== '') { start = Math.max(total - parseInt(match[2], 10), 0); end = total - 1; }
  if (start > end || start >= total) {
    return new Response(null, { status: 416, headers: { 'Content-Range': 'bytes */' + total } });
  }
  return new Response(buf.slice(start, end + 1), {
    status: 206,
    headers: {
      'Content-Type': cached.headers.get('Content-Type') || 'audio/mpeg',
      'Content-Range': 'bytes ' + start + '-' + end + '/' + total,
      'Content-Length': String(end - start + 1),
      'Accept-Ranges': 'bytes'
    }
  });
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  if (req.mode === 'navigate') {
    /* Con internet, la versión nueva; sin internet o con red lenta, la guardada. */
    event.respondWith((async () => {
      try {
        const net = await Promise.race([
          fetch(req),
          new Promise((_, reject) => setTimeout(reject, 3500))
        ]);
        if (net && net.ok) {
          const copy = net.clone();
          caches.open(CACHE).then((c) => c.put('./index.html', copy)).catch(() => {});
          return net;
        }
        throw new Error('bad response');
      } catch (e) {
        const cached = await caches.match('./index.html', { ignoreSearch: true });
        return cached || fetch(req);
      }
    })());
    return;
  }

  /* v275 guias de Calma y Quiero a mi familia: red primero. Antes
     caches.match(ignoreSearch) servia para siempre una respuesta
     mala/vacia cacheada y ?v=238 no la evitaba: guia muda. Sin red,
     cae a la copia guardada. */
  if (url.pathname.includes('-guia-calma-') || url.pathname.includes('-quiero-familia.mp3')) {
    event.respondWith((async () => {
      try {
        const net = await fetch(req);
        if (net && net.ok && net.status === 200) {
          const copy = net.clone();
          event.waitUntil(caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {}));
          return net;
        }
        throw new Error('bad guide response');
      } catch (e) {
        const cached = await caches.match(req, { ignoreSearch: true });
        if (cached) return rangeResponse(req, cached);
        throw e;
      }
    })());
    return;
  }

  /* v286 audio: red primero y nunca servir una respuesta cacheada
     que no sea audio (un 404/HTML guardado dejaba frases, pictogramas
     y recetas mudos para siempre). Sin red, copia guardada valida. */
  if (url.pathname.includes('/audio/') || url.pathname.endsWith('.mp3')) {
    event.respondWith((async () => {
      const validAudio = (res) => res && res.ok && /audio|octet-stream/.test(res.headers.get('Content-Type') || '');
      try {
        const net = await fetch(req);
        if (validAudio(net) && net.status === 200) {
          const copy = net.clone();
          event.waitUntil(caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {}));
          return net;
        }
        if (net && net.status === 206) return net;
        if (net && net.status >= 400) return net; /* 404 visible, el reproductor pasa a respaldo */
        throw new Error('bad audio response ' + (net && net.status));
      } catch (e) {
        const cached = await caches.match(req, { ignoreSearch: true });
        if (validAudio(cached)) return rangeResponse(req, cached);
        if (cached) { /* copia mala: borrarla para no servirla nunca mas */
          event.waitUntil((async () => {
            for (const k of await caches.keys()) { const c = await caches.open(k); await c.delete(req, { ignoreSearch: true }); }
          })().catch(() => {}));
        }
        return new Response('', { status: 504, statusText: 'Audio no disponible' });
      }
    })());
    return;
  }

  event.respondWith((async () => {
    const cached = await caches.match(req, { ignoreSearch: true });
    if (cached) {
      /* Refresca en segundo plano solo piezas pequeñas; el audio guardado no se vuelve a descargar. */
      if (['document', 'manifest', 'style', 'script', 'font', 'image'].includes(req.destination)) {
        event.waitUntil(fetch(req).then((res) => {
          if (res && res.ok) return caches.open(CACHE).then((c) => c.put(req, res));
        }).catch(() => {}));
      }
      return rangeResponse(req, cached);
    }
    try {
      const res = await fetch(req);
      if (res && res.ok && res.status === 200) {
        const copy = res.clone();
        event.waitUntil(caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {}));
      } else if (res && res.status === 206 && url.pathname.includes('/audio/')) {
        /* Guarda el archivo completo para que suene sin internet la próxima vez. */
        event.waitUntil(fetch(url.href).then((full) => {
          if (full && full.ok) return caches.open(CACHE).then((c) => c.put(url.href, full));
        }).catch(() => {}));
      }
      return res;
    } catch (e) {
      return new Response('', { status: 504, statusText: 'Sin conexión' });
    }
  })());
});


/* v257 notificaciones Conecta: tocar abre la app en ese chat.
   'push' queda listo para cuando el servidor (Supabase + VAPID)
   envie avisos con la app cerrada del todo. */
self.addEventListener('push', (event) => {
  /* v259 push real del servidor: mensaje, llamada, videollamada y
     llamada perdida con la app cerrada. silent:false = suena con el
     sonido de notificacion fijado en el telefono. */
  let data = {};
  try { data = event.data ? event.data.json() : {}; } catch (e) {
    try { data = { body: event.data ? event.data.text() : '' }; } catch (e2) {}
  }
  const kind = data.kind || 'message';
  if ((kind==='call'||kind==='videocall') && data.sentAt && Date.now()-data.sentAt>45000) return; /* v273 timbre caducado no suena */
  const isCall = kind === 'call' || kind === 'videocall';
  const title = data.title || 'OKAPIZO Conecta';
  const opts = {
    body: data.body || '',
    icon: 'icons/icon-192.png?v=guardian',
    badge: 'icons/icon-192.png?v=guardian',
    tag: data.tag || (isCall && data.callId ? 'okapizo-call-' + data.callId : 'okapizo-conecta'),
    renotify: true,
    silent: false,
    timestamp: Date.now(),
    requireInteraction: isCall || !!data.requireInteraction,
    vibrate: data.vibrate || (isCall ? [400, 200, 400, 200, 400, 200, 400] : [200, 100, 200]),
    actions: data.actions || [{ action: 'open', title: data.openLabel || 'Abrir' }],
    data: { convId: data.convId || '', callId: data.callId || '', kind: kind,
            url: data.url || ('./?conecta=' + (data.convId || '')) }
  };
  event.waitUntil((async () => {
    /* v267 badge del icono con el total del buzón que manda el servidor */
    try {
      if (typeof data.badge === 'number' && self.navigator && self.navigator.setAppBadge) {
        if (data.badge > 0) await self.navigator.setAppBadge(data.badge);
        else if (self.navigator.clearAppBadge) await self.navigator.clearAppBadge();
      }
    } catch (e) {}
    await self.registration.showNotification(title, opts);
  })());
});
self.addEventListener('pushsubscriptionchange', (event) => {
  /* El navegador rota la suscripcion: re-suscribir con la misma clave
     y avisar a las ventanas abiertas para que guarden la nueva fila.
     Si la app esta cerrada, al abrirla rcPushSubscribe() la repara. */
  event.waitUntil((async () => {
    try {
      const opts = event.oldSubscription && event.oldSubscription.options;
      if (opts) await self.registration.pushManager.subscribe(opts);
    } catch (e) {}
    try {
      const list = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
      list.forEach(c => { try { c.postMessage({ type: 'OKAPIZO_PUSH_CHANGED' }); } catch (e) {} });
    } catch (e) {}
  })());
});
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const d = (event.notification && event.notification.data) || {};
  const target = new URL(d.url || './?conecta=', self.location.href).href;
  event.waitUntil((async () => {
    const list = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const client of list) {
      if ('focus' in client) {
        await client.focus();
        try { client.postMessage({ type: 'OKAPIZO_OPEN_CONECTA', convId: d.convId || '', callId: d.callId || '', kind: d.kind || '' }); } catch (e) {}
        return;
      }
    }
    if (self.clients.openWindow) await self.clients.openWindow(target);
  })());
});
