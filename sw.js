const C='icu-handover-v11';
const PRE=['./','./index.html','./drugs.json','./abx.js','./egypt.js','./protocols.js','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon.svg'];
self.addEventListener('install',e=>{
 self.skipWaiting();
 e.waitUntil((async()=>{
  const c=await caches.open(C);
  await Promise.all(PRE.map(async u=>{ try{ const r=await fetch(u,{cache:'reload'}); if(r&&r.ok) await c.put(u,r); }catch(err){} }));
 })());
});
self.addEventListener('activate',e=>{
 e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
async function netFirst(req,timeoutMs){
 const ctrl=new AbortController();
 const t=setTimeout(()=>{ try{ ctrl.abort(); }catch(e){} }, timeoutMs||8000);
 try{
  const r=await fetch(req,{signal:ctrl.signal});
  clearTimeout(t);
  if(r&&r.ok){ const cp=r.clone(); caches.open(C).then(c=>c.put(req,cp)).catch(()=>{}); return r; }
  const m=await caches.match(req);
  return m||r;
 }catch(e){
  clearTimeout(t);
  const m=await caches.match(req);
  if(m) return m;
  throw e;
 }
}
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET') return;
 const url=new URL(e.request.url);
 if(url.origin!==self.location.origin) return;
 const isNav = e.request.mode==='navigate' || (e.request.headers.get('accept')||'').indexOf('text/html')>=0;
 if(isNav){
  e.respondWith(netFirst(e.request,8000).catch(async()=>{ const m=await caches.match('./index.html'); return m||Response.error(); }));
  return;
 }
 e.respondWith(netFirst(e.request,8000).catch(()=>caches.match(e.request).then(m=>m||Response.error())));
});
