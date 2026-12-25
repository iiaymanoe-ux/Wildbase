const C='wildbase-v1',FILES=['./','./index.html','https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>Promise.all(FILES.map(u=>fetch(u,u.startsWith('http')?{mode:'cors'}:{}).then(r=>{if(!r.ok)throw 0;return c.put(u,r)}))))));
self.addEventListener('fetch',e=>e.respondWith(fetch(e.request).catch(()=>caches.match(e.request,{ignoreSearch:true}))));
