/* OKAPIZO sin conexion - v21 ligera, borrador antes de beta. NO subir aun.
   Precarga minima (<5 MB, bytes reales medidos en el informe v21):
   cascaron + entrada por edades + fila esencial + Me duele + SOS.
   Todo lo demas (audio, juegos, pictogramas, portadas, supabase.js)
   baja bajo demanda y queda en cache runtime para la proxima vez.
   Al elegir voz/idioma, la app pide guardar lo esencial SOLO en esa
   voz; si ya esta guardado no se vuelve a descargar.
   SOS nunca depende de la red: tel: y la frase grande viven en el
   telefono; OKAPIZO no llama por ti ni promete rescate. */
const CACHE_PRECARGA = 'okapizo-precarga-v21-2027-01-02';
const CACHE_RUNTIME = 'okapizo-runtime-v21-2027-01-02';
/* El audio aprobado no cambia de nombre: su cache sobrevive a las
   actualizaciones para no re-descargar lo esencial (unos 5 MB por voz)
   en cada version. Si un mp3 cambia con el MISMO nombre, hay que
   subir esta version (v2) o el telefono seguira oyendo el viejo. */
const CACHE_AUDIO = 'okapizo-audio-v1';
const CACHES_VIGENTES = [CACHE_PRECARGA, CACHE_RUNTIME, CACHE_AUDIO];
const LIMITE_RUNTIME = 400; /* entradas: imagenes/codigo bajo demanda */
const LIMITE_AUDIO = 320;   /* entradas: lo esencial nunca se recorta */

const PRECARGA = [
  './', 'index.html',
  'estilo.css', 'conecta.css', 'hazla-tuya.css', 'especialistas.css',
  'juegos-portadas.css',
  'conecta-config.js', 'conecta-client.js', 'conecta-ui.js',
  'hazla-tuya.js', 'especialistas.js', 'utilidad.js', 'app.js',
  'manifest.webmanifest', 'logo-okapi.jpg', 'icon-192.png',
  'fonts/inter-400.woff2', 'fonts/inter-700.woff2',
  'fonts/plus-jakarta-700.ttf', 'fonts/plus-jakarta-800.ttf',
  /* Entrada por edades y fila esencial (lo que se ve al abrir). */
  'assets/pictogramas-linea-v18/edad-ninos.png',
  'assets/pictogramas-linea-v18/edad-jovenes.png',
  'assets/pictogramas-linea-v18/edad-adultos.png',
  'assets/pictogramas-linea-v18/edad-familia.png',
  'assets/pictogramas-linea-v18/arriba-esencial.png',
  'assets/pictogramas-linea-v18/arriba-mivoz.png',
  'assets/pictogramas-linea-v18/arriba-calma.png',
  'assets/pictogramas-linea-v18/arriba-cuidador.png',
  'assets/pictogramas-linea-v18/arriba-sos.png',
  'assets/pictogramas-linea-v13/emergencias-112.jpg',
  'assets/pictogramas-linea-v15/cuidador-importa.jpg',
  'assets/pictogramas-linea-v9/mi-voz-propia.svg',
  'assets/pictogramas-linea-v9/globo.svg',
  /* Me duele: avatares de cuerpo, esenciales sin conexion. */
  'assets/avatar-nino-cuerpo.webp', 'assets/avatar-nina-cuerpo.webp',
  'assets/avatar-joven-hombre-cuerpo.webp',
  'assets/avatar-joven-mujer-cuerpo.webp',
  'assets/avatar-hombre-cuerpo.webp', 'assets/avatar-mujer-cuerpo.webp',
  'assets/avatar-familia-cuerpo.webp'
];

/* Audio esencial por voz (SOS/Mi voz/Calma/Esencial/Me duele/Plan/
   Tarjeta). No va en la precarga: la app lo pide al elegir voz. */
const ESENCIAL = ["nav-esencial", "nav-mi-voz", "nav-me-duele", "nav-sos", "sos-ayuda", "sos-llamar", "escuchar-sos", "paraque-sos", "paraque-sosayuda", "paraque-sosemergencias", "paraque-sosestoy", "paraque-sosguardar", "nav-estoy-aqui", "nav-emergencias", "mivoz-si", "mivoz-no", "mivoz-ayuda", "mivoz-escuchar", "escuchar-mivoz", "paraque-mivoz", "escuchar-esencial", "paraque-esencial", "escuchar-calma", "paraque-calma", "calma-respira", "plan-crisis", "plan-suave", "plan-espacio", "plan-calma", "plan-llama", "tarjeta-soy", "tarjeta-suave", "tarjeta-calma", "tarjeta-familia", "escuchar-tarjeta", "paraque-tarjeta", "escuchar-plan", "paraque-plan", "escuchar-meduele", "paraque-meduele", "jovenes-esencial", "jovenes-mivoz", "jovenes-meduele", "jovenes-sos", "jovenes-calma", "propia-no-quiero", "propia-para", "propia-ruido", "propia-quiero-salir", "propia-quiero-solo", "propia-espacio", "propia-no-me-toques", "propia-ayuda-con-esto", "meduele-cabeza", "meduele-barriga", "meduele-pecho", "meduele-brazo", "meduele-brazo2", "meduele-pierna", "meduele-pierna2"];
const ESENCIAL_SET = new Set(ESENCIAL);

function esAudioEsencial(url) {
  const base = url.pathname.split('/').pop()
    .replace(/-(es|en)-(mujer|hombre|woman|man)\.mp3$/, '');
  return ESENCIAL_SET.has(base);
}

/* Recorta lo mas viejo hasta el limite; nunca lo esencial. */
async function recortar(nombre, limite) {
  const cache = await caches.open(nombre);
  const claves = await cache.keys();
  let sobran = claves.length - limite;
  for (const clave of claves) {
    if (sobran <= 0) break;
    if (nombre === CACHE_AUDIO && esAudioEsencial(new URL(clave.url))) continue;
    if (await cache.delete(clave)) sobran--;
  }
}

async function guardar(nombre, peticion, respuesta, limite) {
  if (!respuesta || respuesta.status !== 200) return;
  const cache = await caches.open(nombre);
  await cache.put(peticion, respuesta);
  await recortar(nombre, limite);
}

/* Busca solo en las caches vigentes, en orden: una cache vieja a
   punto de borrarse nunca sirve una version anterior. */
async function buscar(peticion, nombres) {
  for (const nombre of nombres) {
    const cache = await caches.open(nombre);
    const hit = await cache.match(peticion, { ignoreSearch: true });
    if (hit) return hit;
  }
  return undefined;
}

/* Precarga tolerante: un archivo ausente no mata el service worker
   entero (instalacion y avisos push viven igual). cache:'reload'
   evita que la precarga nueva se llene con copias viejas del
   navegador. skipWaiting: la version nueva manda enseguida y la
   pagina recarga una sola vez (guardia en index.html). */
self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    const cache = await caches.open(CACHE_PRECARGA);
    await Promise.allSettled(PRECARGA.map(async (u) =>
      cache.add(new Request(u, { cache: 'reload' }))));
    await self.skipWaiting();
  })());
});

/* Borra las caches viejas de OKAPIZO (incluida la gigante de v20);
   conserva precarga/runtime de esta version y el audio ya guardado.
   No toca caches de otras apps del mismo dominio. */
self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    const claves = await caches.keys();
    await Promise.all(claves
      .filter((k) => k.startsWith('okapizo-') && !CACHES_VIGENTES.includes(k))
      .map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});

/* Lo esencial de la voz elegida: solo baja lo que falta. Antes se
   re-descargaban los 60 audios en cada apertura; ahora, si ya estan,
   no baja ni un byte. Mensajes repetidos comparten el mismo trabajo. */
const esencialEnCurso = {};
async function guardarEsencial(sufijo) {
  const cache = await caches.open(CACHE_AUDIO);
  await Promise.allSettled(ESENCIAL.map(async (k) => {
    const u = 'audio/' + k + sufijo + '.mp3';
    if (await cache.match(u)) return;
    await cache.add(u);
  }));
  await recortar(CACHE_AUDIO, LIMITE_AUDIO);
}
self.addEventListener('message', (e) => {
  const d = e.data || {};
  if (d.type !== 'okapizo-esencial' ||
      !/^-(es|en)-(mujer|hombre|woman|man)$/.test(d.sufijo || '')) return;
  if (!esencialEnCurso[d.sufijo]) {
    esencialEnCurso[d.sufijo] = guardarEsencial(d.sufijo)
      .finally(() => { delete esencialEnCurso[d.sufijo]; });
  }
  e.waitUntil(esencialEnCurso[d.sufijo]);
});

/* Codigo y pantallas: red primero (nunca una version vieja si hay
   conexion; la beta se ve identica a lo subido), cache si no hay red.
   Lo del cascaron actualiza la precarga; lo demas (juegos,
   supabase.js al abrir Conecta) queda en runtime bajo demanda. */
async function redPrimero(e, url) {
  try {
    const res = await fetch(e.request);
    if (res.status === 200) {
      const alcance = new URL(self.registration.scope).pathname;
      let rel = url.pathname.startsWith(alcance)
        ? url.pathname.slice(alcance.length) : url.pathname;
      if (rel === '') rel = './';
      const destino = PRECARGA.includes(rel) ? CACHE_PRECARGA : CACHE_RUNTIME;
      e.waitUntil(guardar(destino, e.request, res.clone(), LIMITE_RUNTIME));
    }
    return res;
  } catch (_) {
    const hit = await buscar(e.request, [CACHE_PRECARGA, CACHE_RUNTIME]);
    if (hit) return hit;
    if (e.request.mode === 'navigate') {
      const inicio = await buscar('index.html', [CACHE_PRECARGA]);
      if (inicio) return inicio;
    }
    return new Response('', { status: 504, statusText: 'Sin conexion' });
  }
}

/* Audio guardado con peticion por trozos (Range, lo que pide el
   reproductor): se sirve el trozo exacto desde la copia completa,
   tambien en navegadores estrictos con el audio sin conexion. */
async function respuestaAudio(hit, peticion) {
  const rango = peticion.headers.get('range');
  const m = rango && /^bytes=(\d*)-(\d*)$/.exec(rango.trim());
  if (!m || (m[1] === '' && m[2] === '')) return hit;
  const blob = await hit.clone().blob();
  const total = blob.size;
  let inicio, fin;
  if (m[1] === '') { /* ultimos N bytes */
    inicio = Math.max(total - parseInt(m[2], 10), 0);
    fin = total - 1;
  } else {
    inicio = parseInt(m[1], 10);
    fin = m[2] === '' ? total - 1
      : Math.min(parseInt(m[2], 10), total - 1);
  }
  if (inicio > fin || inicio >= total) {
    return new Response('', {
      status: 416,
      headers: { 'Content-Range': 'bytes */' + total }
    });
  }
  const tipo = hit.headers.get('Content-Type') || 'audio/mpeg';
  return new Response(blob.slice(inicio, fin + 1, tipo), {
    status: 206,
    headers: {
      'Content-Type': tipo,
      'Content-Range': 'bytes ' + inicio + '-' + fin + '/' + total,
      'Content-Length': String(fin - inicio + 1),
      'Accept-Ranges': 'bytes'
    }
  });
}

/* Audio, imagenes, fuentes y juegos: cache primero (pesan y no
   cambian sin cambiar de version de cache); lo que falta baja una
   vez y queda guardado. Un audio pedido por trozos y no guardado se
   baja entero para poder guardarlo: un 206 parcial no se cachea. */
async function cachePrimero(e, esAudio) {
  const nombres = esAudio ? [CACHE_AUDIO] : [CACHE_RUNTIME, CACHE_PRECARGA];
  const hit = await buscar(e.request, nombres);
  if (hit) return esAudio ? respuestaAudio(hit, e.request) : hit;
  try {
    const peticion = (esAudio && e.request.headers.get('range'))
      ? new Request(e.request.url) : e.request;
    const res = await fetch(peticion);
    if (res.status === 200) {
      e.waitUntil(guardar(
        esAudio ? CACHE_AUDIO : CACHE_RUNTIME,
        peticion, res.clone(),
        esAudio ? LIMITE_AUDIO : LIMITE_RUNTIME));
    }
    return res;
  } catch (_) {
    return new Response('', { status: 504, statusText: 'Sin conexion' });
  }
}

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== self.location.origin) return;
  const esAudio = /\.(mp3|m4a|ogg|oga|wav)$/i.test(url.pathname);
  const esCodigo = e.request.mode === 'navigate' ||
    /\.(html|js|css|webmanifest|json)$/i.test(url.pathname);
  e.respondWith(esAudio ? cachePrimero(e, true)
    : esCodigo ? redPrimero(e, url)
    : cachePrimero(e, false));
});

/* Conecta: aviso fuera de la app con el loguito de OKAPIZO.
   El envio lo hace la Edge Function send-push (webhook messages
   INSERT); aqui solo se muestra y al tocar se abre la app. */
self.addEventListener('push', (e) => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; }
  catch (_) { d = { body: e.data ? e.data.text() : '' }; }
  const titulo = d.title || 'OKAPIZO';
  e.waitUntil(self.registration.showNotification(titulo, {
    body: d.body || 'Mensaje nuevo en Conecta',
    icon: 'icon-192.png', badge: 'icon-192.png',
    tag: d.tag || 'conecta', data: { url: d.url || './' }
  }));
});
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const destino = (e.notification.data && e.notification.data.url) || './';
  e.waitUntil((async () => {
    const cs = await self.clients.matchAll({
      type: 'window', includeUncontrolled: true
    });
    for (const c of cs) {
      if ('focus' in c) {
        if (destino !== './' && 'navigate' in c) {
          try { await c.navigate(destino); } catch (_) { /* se enfoca igual */ }
        }
        return c.focus();
      }
    }
    return self.clients.openWindow(destino);
  })());
});
