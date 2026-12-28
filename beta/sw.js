self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch(_){d={body:e.data&&e.data.text()}}
e.waitUntil(self.registration.showNotification(d.title||'OKAPIZO',{body:d.body||'Mensaje nuevo',tag:d.tag||'conecta',renotify:true,icon:'/beta/icono-corporativo-192.svg?v=20261228-instalar',badge:'/beta/icono-corporativo-192.svg?v=20261228-instalar',vibrate:[90,50,90],data:{url:d.url||'/beta/'}}))});
self.addEventListener('pushsubscriptionchange',e=>{const key=e.oldSubscription&&e.oldSubscription.options&&e.oldSubscription.options.applicationServerKey;
if(key)e.waitUntil(self.registration.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:key}).catch(()=>{}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const url=(e.notification.data&&e.notification.data.url)||'/beta/';
e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{for(let c of cs){if(c.url.includes('/beta')&&'focus'in c)return c.focus()}return clients.openWindow(url)}))});

const OK_CACHE='okapizo-beta-calma-1';
const OK_SHELL=['/beta/','/beta/manifest.webmanifest','/beta/icono-corporativo-192.svg','/beta/icono-corporativo-512.svg','/beta/conecta-backend/conecta-config.js','/beta/conecta-backend/supabase.js','/beta/conecta-backend/conecta-client.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(OK_CACHE).then(c=>c.addAll(OK_SHELL)).catch(()=>{}))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==OK_CACHE).map(k=>caches.delete(k)))))} );
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;let u;try{u=new URL(e.request.url)}catch(_){return}if(u.origin!==self.location.origin||!u.pathname.startsWith('/beta/'))return;
e.respondWith(caches.open(OK_CACHE).then(async c=>{let hit=await c.match(e.request,{ignoreSearch:true});
let net=fetch(e.request).then(r=>{if(r&&r.ok)c.put(e.request,r.clone());return r}).catch(()=>hit);
if(hit){e.waitUntil(net.catch(()=>{}));return hit}return net}))});
