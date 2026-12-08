// İngilizce Yolu – güvenli çevrimdışı önbellek
const CACHE="ingilizce-yolu-2026-12-08-v4";
const CORE=["./","./index.html","./manifest.webmanifest","./logo.svg","./english-academy-icon.webp"];
self.addEventListener("install",event=>{
 event.waitUntil((async()=>{
  const cache=await caches.open(CACHE);
  await Promise.all(CORE.map(async path=>{
   try { const response=await fetch(path,{cache:"no-cache"}); if(response.ok) await cache.put(path,response); } catch(_){}
  }));
  await self.skipWaiting();
 })());
});
self.addEventListener("activate",event=>{
 event.waitUntil((async()=>{
  const keys=await caches.keys();
  await Promise.all(keys.filter(key=>key!==CACHE).map(key=>caches.delete(key)));
  await self.clients.claim();
 })());
});
self.addEventListener("fetch",event=>{
 if(event.request.method!=="GET")return;
 if(event.request.mode==="navigate"){
  event.respondWith((async()=>{
   try {
    const response=await fetch(event.request,{cache:"no-cache"});
    if(response.ok){const cache=await caches.open(CACHE);await cache.put("./index.html",response.clone());}
    return response;
   } catch(_){return (await caches.match("./index.html")) || Response.error();}
  })());
  return;
 }
 event.respondWith((async()=>{
  const cached=await caches.match(event.request);
  if(cached)return cached;
  return fetch(event.request);
 })());
});