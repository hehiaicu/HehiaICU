const C='icu-handover-v7';
self.addEventListener('install',e=>{ self.skipWaiting(); });
self.addEventListener('activate',e=>{
 e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET') return;
 const isNav = e.request.mode==='navigate' || (e.request.headers.get('accept')||'').indexOf('text/html')>=0;
 if(isNav){
  e.respondWith(
   fetch(e.request,{cache:'no-store'}).then(r=>{ const cp=r.clone(); caches.open(C).then(c=>c.put(e.request,cp)).catch(()=>{}); return r; })
    .catch(()=>caches.match(e.request))
  );
  return;
 }
 e.respondWith(
  fetch(e.request).then(r=>{ const cp=r.clone(); caches.open(C).then(c=>c.put(e.request,cp)).catch(()=>{}); return r; })
   .catch(()=>caches.match(e.request))
 );
});
