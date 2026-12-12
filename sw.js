const C='cinema-v2';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','manifest.json','icon-192.png','https://cdnjs.cloudflare.com/ajax/libs/hls.js/1.5.13/hls.min.js'])))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);
  if(e.request.method!=='GET'||(u.origin!==location.origin&&u.host!=='cdnjs.cloudflare.com')||e.request.destination==='video')return;
  e.respondWith(fetch(e.request).then(r=>{if(r.status===200){const x=r.clone();caches.open(C).then(c=>c.put(e.request,x))}return r}).catch(()=>caches.match(e.request)))});
