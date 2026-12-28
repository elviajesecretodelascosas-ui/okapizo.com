self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch(_){d={body:e.data&&e.data.text()}}
e.waitUntil(self.registration.showNotification(d.title||'OKAPIZO',{body:d.body||'Mensaje nuevo',tag:d.tag||'conecta',renotify:true,icon:'/beta/icono-corporativo-192.svg?v=20261228-instalar',badge:'/beta/icono-corporativo-192.svg?v=20261228-instalar',vibrate:[90,50,90],data:{url:d.url||'/beta/'}}))});
self.addEventListener('pushsubscriptionchange',e=>{const key=e.oldSubscription&&e.oldSubscription.options&&e.oldSubscription.options.applicationServerKey;
if(key)e.waitUntil(self.registration.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:key}).catch(()=>{}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const url=(e.notification.data&&e.notification.data.url)||'/beta/';
e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{for(let c of cs){if(c.url.includes('/beta')&&'focus'in c)return c.focus()}return clients.openWindow(url)}))});

self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)))});
