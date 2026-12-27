/* OKAPIZO Familia TEA — service worker: usable sin internet.
   Precarga lo esencial (app, fuentes, avatar, saludos, calma/extra de
   mujer y hombre en español e inglés y ruidos de calma).
   El paquete completo de voces del idioma elegido se guarda
   solo cuando la familia toca «Descargar todo para usar sin internet»,
   en una caché aparte que no se borra al actualizar la app. */
const CACHE = 'okapizo-app-limpieza';
const PACK_CACHE = 'okapizo-offline-pack-v3';
const ASSETS = [
  './', './index.html', './manifest.webmanifest?v=371', './icons-v304/icon-192.png', './icons-v304/icon-512.png', './icons-v304/icon-maskable-512.png', './icons-v304/apple-touch-icon.png', './icons-v304/notification-192.png', './icons-v304/badge-96.png',
  './okapizo-emblem-v304.webp', './okapizo-logo-v304.webp', './okapizo-wordmark-v304.webp', './supabase.js?v=371',
  '../fonts/inter-400.woff2', '../fonts/inter-500.woff2', '../fonts/inter-600.woff2',
  '../fonts/inter-700.woff2', '../fonts/inter-800.woff2',
  './privacidad-app.html', './juegos/index.html', './audio/inicio/inicio-es-mujer.mp3?v=371', './audio/inicio/inicio-es-hombre.mp3?v=371', './audio/inicio/inicio-en-mujer.mp3?v=371', './audio/inicio/inicio-en-hombre.mp3?v=371', './ruido-white.mp3', './ruido-pink.mp3', './ruido-brown.mp3', './audio/amigo/seguridad-abuso-es-mujer.mp3?v=371', './audio/amigo/seguridad-abuso-es-hombre.mp3?v=371', './audio/amigo/seguridad-abuso-en-mujer.mp3?v=371', './audio/amigo/seguridad-abuso-en-hombre.mp3?v=371', './audio/amigo/seguridad-autolesion-es-mujer.mp3?v=371', './audio/amigo/seguridad-autolesion-es-hombre.mp3?v=371', './audio/amigo/seguridad-autolesion-en-mujer.mp3?v=371', './audio/amigo/seguridad-autolesion-en-hombre.mp3?v=371'
];
/* limpieza: pictogramas basicos Ninos + Calma precargados (audio infantil sin red) */
for (const lang of ['es', 'en']) {
  for (const who of ['mujer', 'hombre']) {
    ASSETS.push('./audio/secciones/calma-' + lang + '-' + who + '.mp3?v=371');
    for (const slug of ['si', 'familia', 'me-duele', 'dormir', 'terminado']) {
      ASSETS.push('./audio/clips-extra/' + lang + '/' + who + '/' + slug + '.mp3?v=371');
    }
    const bombon = lang === 'es'
      ? ['no','quiero-agua','quiero-comer','necesito-el-bano','necesito-ayuda','quiero-un-abrazo','mama','papa','estoy-bien','estoy-triste','hay-mucho-ruido'].map(x => './audio/clips/es/' + who + '/es-' + who + '-' + x + '.mp3?v=371')
      : ['no','i-want-water','i-want-to-eat','i-need-the-bathroom','i-need-help','i-want-a-hug','mom','dad','i-am-okay','i-feel-sad','it-is-too-noisy'].map(x => './audio/clips/en/' + (who === 'hombre' ? 'man' : 'woman') + '/en-us-' + (who === 'hombre' ? 'man' : 'woman') + '-' + x + '.mp3?v=371');
    ASSETS.push(...bombon);
  }
}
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
/* v287: '-no' y guías no existen en el repo público conocido: fuera de precarga (sin 404 offline); suenan por red o TTS. */
/* v287: guías de Calma/Mi voz fuera de precarga obligatoria (no están en repo); red-primero + TTS en la app. */

/* Todas las voces de un idioma. */
function packAssets(lang) {
  const list = [];
  const cats = { actividad: 18, calma: 6, comida: 16, consejo: 4, extra: 6, frase: 14, historia: 4, mando: 40, picto: 34, receta: 9, rutina: 7, saludo: 1, terapia: 6 };
  const singles = ['no','familia','quiero-familia','guia-mivoz','guia-calma-breath','guia-calma-crisis','guia-calma-music','guia-sos-ansiedad','guia-sos-busca','guia-sos-comida','guia-sos-escapar','guia-sos-generic','guia-sos-gritos','guia-sos-llanto','guia-sos-luz','guia-sos-noresponde','guia-sos-oidos','guia-sos-pega','guia-sos-ropa','guia-sos-ruido','guia-sos-suelo','cole-quiero-auxiliar','cole-quiero-comedor','cole-quiero-logopeda','cole-quiero-patio','cole-quiero-profesor','cole-quiero-profesora'];
  const cole = [];
  for (const a of ['ahora','despues','hecho','primero']) for (const b of ['casa','clase','comedor','llegar','mochila','patio','recoger']) cole.push('cole-'+a+'-'+b);
  for (let i=0;i<=9;i++) cole.push('cole-faltan-'+i);
  for (let i=0;i<=3;i++) cole.push('cole-siento-'+i);
  for (const who of ['madre','padre']) {
    for (const cat of Object.keys(cats)) for (let i=1;i<=cats[cat];i++) list.push('./audio/'+lang+'/'+who+'-'+cat+'-'+String(i).padStart(2,'0')+'.mp3');
    for (const x of singles.concat(cole)) list.push('./audio/'+lang+'/'+who+'-'+x+'.mp3');
  }
  return [...new Set(list)]; /* v303: 468 por idioma, paquete offline completo */
}

self.addEventListener('install', (event) => {
  /* limpieza: SIN skipWaiting. Antes el SW nuevo se activaba solo al instante,
     nunca quedaba 'waiting', el aviso «Actualizar» no tenia nada que aplicar
     (okApplyUpdate exige reg.waiting) y la pagina vieja seguia viva en
     memoria mezclada con piezas nuevas. Ahora espera: la app muestra el
     aviso, al tocar Actualizar llega OKAPIZO_SKIP_WAITING, se activa,
     borra las caches viejas y la pagina se recarga una vez ya en la nueva.
     Primera instalacion (sin SW anterior): activa al momento igual. */
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => Promise.allSettled(ASSETS.map(async (a) => {
        /* limpieza: precarga con cache:'reload' — cache.add() usaba la cache
           HTTP del navegador y podia guardar el index ANTIGUO dentro de la
           cache NUEVA: la app vieja entraba disfrazada de nueva. */
        const res = await fetch(a, { cache: 'reload' });
        if (res && res.ok) await cache.put(a, res);
      })))
      .catch(() => {})
  );
});
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys
        .filter((k) => k !== CACHE && k !== PACK_CACHE)
        .map((k) => caches.delete(k))))
      .catch(() => {})
      .then(async () => { try { for (const k of await caches.keys()) { const c = await caches.open(k); for (const r of await c.keys()) { if (new URL(r.url).pathname.includes('/audio/libros/')) await c.delete(r); } } } catch (e) {} })
      .then(() => self.clients.claim())
  );
});

/* Descarga del paquete sin internet pedida por la familia, con progreso. */
self.addEventListener('message', (event) => {
  const data = event.data || {};
  if (data.type === 'OKAPIZO_SKIP_WAITING') { self.skipWaiting(); return; }
  if (data.type === 'OKAPIZO_CLEAR_OLD') { /* limpieza: la pagina pide barrer caches de versiones anteriores */
    event.waitUntil(caches.keys().then((keys) => Promise.all(
      keys.filter((k) => k !== CACHE && k !== PACK_CACHE).map((k) => caches.delete(k))
    )).catch(() => {}));
    return;
  }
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
          fetch(req.url, { cache: 'no-store' }), /* limpieza: nunca el HTML viejo de la cache HTTP (GitHub Pages cachea 10 min) */
          new Promise((_, reject) => setTimeout(reject, 3500))
        ]);
        if (net && net.ok) {
          const copy = net.clone();
          const key = url.pathname.includes('/juegos/') ? './juegos/index.html' : (url.pathname.endsWith('privacidad-app.html') ? './privacidad-app.html' : './index.html');
          caches.open(CACHE).then((c) => c.put(key, copy)).catch(() => {});
          return net;
        }
        throw new Error('bad response');
      } catch (e) {
        const fb = url.pathname.includes('/juegos/') ? './juegos/index.html' : (url.pathname.endsWith('privacidad-app.html') ? './privacidad-app.html' : './index.html');
        const cached = await caches.match(fb, { ignoreSearch: true });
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

  /* v340 audiolibros grandes: passthrough total, sin cache ni clone.
     Clonar/cachear partes de 21 MB rompia el streaming (libros 2 y 4
     no cargaban). Range lo sirve el servidor tal cual. */
  if (url.pathname.includes('/audio/libros/')) {
    event.respondWith(fetch(req));
    return;
  }

  /* v287 audio (hereda arreglo v286): red primero y nunca servir una respuesta cacheada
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

  if (['document','manifest','image','script','style'].includes(req.destination) || /\.(?:html|webmanifest|webp|png|jpg|jpeg|svg|js|css|json)$/.test(url.pathname)) {
    event.respondWith((async () => {
      try {
        const net = await fetch(req, { cache: 'no-store' });
        if (net && net.ok) { const copy = net.clone(); event.waitUntil(caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {})); return net; }
        throw new Error('bad brand response');
      } catch (e) {
        const cached = await caches.match(req);
        if (cached) return cached;
        throw e;
      }
    })());
    return;
  }
  event.respondWith((async () => {
    const cached = await caches.match(req);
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
  if (kind==='call'||kind==='videocall') return; /* v303 solo mensajería */ /* v273 timbre caducado no suena */
  const isCall = kind === 'call' || kind === 'videocall';
  const title = data.title || 'OKAPIZO Conecta';
  const opts = {
    body: data.body || '',
    icon: 'icons-v304/notification-192.png',
    badge: 'icons-v304/badge-96.png',
    tag: data.tag || (isCall && data.callId ? 'okapizo-call-' + data.callId : 'okapizo-conecta'),
    renotify: true,
    silent: false,
    timestamp: Date.now(),
    requireInteraction: !!data.requireInteraction,
    vibrate: data.vibrate || [120, 60, 120],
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
