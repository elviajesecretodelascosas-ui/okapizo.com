/* OKAPIZO sin conexion (paso 11) - raiz candidata, NO beta ni oficial.
   Precarga solo el cascaron. Al elegir voz/idioma, la app pide guardar
   lo esencial (SOS/Mi voz/Calma/Esencial/Me duele/Plan/Tarjeta) SOLO en
   esa voz: unos pocos MB, no 157 MB ni las 4 voces en un movil modesto.
   Cada audio escuchado queda guardado para la proxima vez sin conexion.
   SOS nunca depende de la red: tel: y la frase grande viven en el
   telefono; OKAPIZO no llama por ti ni promete rescate. */
const CACHE='okapizo-beta-2027-01-01-v6-correccion-ingreso';
/* supabase.js fuera de la precarga (estudio miles): solo baja al abrir
   Conecta y entonces queda guardado por la regla de red de abajo. */
const CASCARON=["./", "index.html", "estilo.css", "conecta.css", "app.js", "conecta-config.js", "conecta-client.js", "conecta-ui.js", "logo-okapi.jpg", "manifest.webmanifest", "fonts/inter-400.woff2", "fonts/inter-700.woff2", "fonts/plus-jakarta-700.ttf", "fonts/plus-jakarta-800.ttf"];
const ESENCIAL=["nav-esencial", "nav-mi-voz", "nav-me-duele", "nav-sos", "sos-ayuda", "sos-llamar", "escuchar-sos", "paraque-sos", "paraque-sosayuda", "paraque-sosemergencias", "paraque-sosestoy", "paraque-sosguardar", "nav-estoy-aqui", "nav-emergencias", "mivoz-si", "mivoz-no", "mivoz-ayuda", "mivoz-escuchar", "escuchar-mivoz", "paraque-mivoz", "escuchar-esencial", "paraque-esencial", "escuchar-calma", "paraque-calma", "calma-respira", "plan-crisis", "plan-suave", "plan-espacio", "plan-calma", "plan-llama", "tarjeta-soy", "tarjeta-suave", "tarjeta-calma", "tarjeta-familia", "escuchar-tarjeta", "paraque-tarjeta", "escuchar-plan", "paraque-plan", "escuchar-meduele", "paraque-meduele", "jovenes-esencial", "jovenes-mivoz", "jovenes-meduele", "jovenes-sos", "jovenes-calma", "propia-no-quiero", "propia-para", "propia-ruido", "propia-quiero-salir", "propia-quiero-solo", "propia-espacio", "propia-no-me-toques", "propia-ayuda-con-esto", "meduele-cabeza", "meduele-barriga", "meduele-pecho", "meduele-brazo", "meduele-brazo2", "meduele-pierna", "meduele-pierna2"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CASCARON)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('message',e=>{
 const d=e.data||{};
 if(d.type!=='okapizo-esencial'||!/^-(es|en)-(mujer|hombre|woman|man)$/.test(d.sufijo||''))return;
 e.waitUntil(caches.open(CACHE).then(c=>Promise.allSettled(ESENCIAL.map(k=>c.add('audio/'+k+d.sufijo+'.mp3')))));
});
self.addEventListener('fetch',e=>{
 const url=new URL(e.request.url);
 if(e.request.method!=='GET'||url.origin!==location.origin)return;
 /* Garantia beta identica: codigo y pantallas SIEMPRE de red primero
    (nunca una version vieja de cache si hay conexion); audio e imagenes
    de cache primero (pesan, no cambian sin cambiar el nombre de cache).
    Sin conexion, todo cae a la cache de esta misma version. */
 const esCodigo=e.request.mode==='navigate'||/\.(html|js|css|webmanifest)$/.test(url.pathname);
 e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(hit=>{
  const red=fetch(e.request).then(res=>{
   if(res.ok){const copia=res.clone();caches.open(CACHE).then(c=>c.put(e.request,copia));}
   return res;
  }).catch(()=>hit);
  return esCodigo?red:(hit||red);
 }));
});

/* Conecta (parte 3): aviso fuera de la app con el loguito de OKAPIZO.
   El envio lo hace la Edge Function send-push (webhook messages INSERT);
   aqui solo se muestra y al tocar se abre la app. Sin loguito no hay aviso:
   icon y badge son logo-okapi.jpg, el mismo del manifest. */
self.addEventListener('push',e=>{
 let d={};try{d=e.data?e.data.json():{};}catch(_){d={body:e.data?e.data.text():''};}
 const titulo=d.title||'OKAPIZO';
 e.waitUntil(self.registration.showNotification(titulo,{
  body:d.body||'Mensaje nuevo en Conecta',
  icon:'logo-okapi.jpg',badge:'logo-okapi.jpg',
  tag:d.tag||'conecta',data:{url:d.url||'./'}
 }));
});
self.addEventListener('notificationclick',e=>{
 e.notification.close();
 const destino=(e.notification.data&&e.notification.data.url)||'./';
 e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{
  for(const c of cs){if('focus' in c)return c.focus();}
  return clients.openWindow(destino);
 }));
});
