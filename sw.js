const prefix='mb-v3:'+self.registration.scope+':';
const cacheName=prefix+'419e644192697b572760';
const urls=['./','./index.html','./boot.js','./app.js','./manifest.webmanifest','./icon-180.png','./icon-192.png','./icon-512.png'].map(s=>new URL(s,self.registration.scope).href);
self.addEventListener('install',e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(urls.map(u=>new Request(u,{cache:'reload'}))))));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith(prefix)&&k!==cacheName)await caches.delete(k);
 await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!urls.includes(e.request.url))return;
 e.respondWith(caches.open(cacheName).then(c=>c.match(e.request)).then(r=>r||fetch(e.request)));
});