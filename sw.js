const root=self.registration.scope, prefix='setly-'+root,version=prefix+'1.3.16';
const files=['./','index.html','manifest.json','icon-192.png','icon-512.png'].map(p=>new URL(p,root).href);
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(version);
 await cache.addAll(files.map(p=>new Request(p,{cache:'reload'})));
 await self.skipWaiting()
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith(prefix)&&key!==version)await caches.delete(key);
 await self.clients.claim()
})()));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);u.search='';u.hash='';
 if(e.request.method!=='GET'||!files.includes(u.href))return;
 e.respondWith((async()=>await (await caches.open(version)).match(u.href)||fetch(e.request))())
});
