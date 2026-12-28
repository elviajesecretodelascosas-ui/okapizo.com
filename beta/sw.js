self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch(_){d={body:e.data&&e.data.text()}}
e.waitUntil(self.registration.showNotification(d.title||'OKAPIZO',{body:d.body||'Mensaje nuevo',tag:d.tag||'conecta',renotify:true,icon:'/beta/icono-corporativo-192.svg?v=20261228-instalar',badge:'/beta/icono-corporativo-192.svg?v=20261228-instalar',vibrate:[90,50,90],data:{url:d.url||'/beta/'}}))});
self.addEventListener('pushsubscriptionchange',e=>{const key=e.oldSubscription&&e.oldSubscription.options&&e.oldSubscription.options.applicationServerKey;
if(key)e.waitUntil(self.registration.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:key}).catch(()=>{}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const url=(e.notification.data&&e.notification.data.url)||'/beta/';
e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{for(let c of cs){if(c.url.includes('/beta')&&'focus'in c)return c.focus()}return clients.openWindow(url)}))});

// Actualización forzada sin reinstalar (2026-12-28): la instalada servía la
// versión vieja desde caché (stale-while-revalidate) y al reabrir ni
// recargaba. Ahora: página y scripts SIEMPRE red primero sin caché HTTP
// (no-store), caché solo como respaldo sin conexión; al activarse una
// versión nueva se borra la caché vieja y las ventanas abiertas se recargan
// una sola vez solas. En cada despliegue hay que subir el número de OK_CACHE.
const OK_CACHE='okapizo-beta-calma-2';
const OK_SHELL=['/beta/','/beta/manifest.webmanifest','/beta/icono-corporativo-192.svg','/beta/icono-corporativo-512.svg','/beta/conecta-backend/conecta-config.js','/beta/conecta-backend/supabase.js','/beta/conecta-backend/conecta-client.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(OK_CACHE).then(c=>c.addAll(OK_SHELL.map(u=>new Request(u,{cache:'reload'})))).catch(()=>{}))});
self.addEventListener('message',e=>{if(e.data==='SKIP_WAITING')self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{
  let ks=await caches.keys();
  let hadOld=ks.some(k=>k!==OK_CACHE);
  await Promise.all(ks.filter(k=>k!==OK_CACHE).map(k=>caches.delete(k)));
  await clients.claim();
  if(hadOld){
    let cs=await clients.matchAll({type:'window',includeUncontrolled:true});
    for(let c of cs){if(c.url.includes('/beta/')&&'navigate'in c){try{await c.navigate(c.url)}catch(_){}}}
  }
})())});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  let u;try{u=new URL(e.request.url)}catch(_){return}
  if(u.origin!==self.location.origin||!u.pathname.startsWith('/beta/'))return;
  let fresh=e.request.mode==='navigate'||u.pathname==='/beta/'||/\.(js|webmanifest|html)$/.test(u.pathname);
  if(fresh){
    e.respondWith((async()=>{
      let c=await caches.open(OK_CACHE);
      let net=fetch(e.request.url,{cache:'no-store',credentials:'same-origin'}).then(r=>{
        if(r&&r.ok){c.put(e.request,r.clone());if(e.request.mode==='navigate')c.put('/beta/',r.clone())}
        return r;
      });
      e.waitUntil(net.catch(()=>{}));
      try{
        return await Promise.race([net,new Promise((_,rej)=>setTimeout(()=>rej(new Error('timeout')),4000))]);
      }catch(_){
        let hit=await c.match(e.request,{ignoreSearch:true});
        if(hit)return hit;
        return net;
      }
    })());
    return;
  }
  e.respondWith(caches.open(OK_CACHE).then(async c=>{
    let hit=await c.match(e.request,{ignoreSearch:true});
    let net=fetch(e.request).then(r=>{if(r&&r.ok)c.put(e.request,r.clone());return r}).catch(()=>hit);
    if(hit){e.waitUntil(net.catch(()=>{}));return hit}
    return net;
  }));
});
