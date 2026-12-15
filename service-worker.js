const CACHE='vexora-school-v2';
const FILES=['./','./index.html','./manifest.webmanifest','./assets/vexora-school.svg','./assets/vexora-ai-engine.svg'];
self.addEventListener('install',event=>{
 event.waitUntil((async()=>{
  const cache=await caches.open(CACHE);
  await cache.addAll(FILES);
  await self.skipWaiting();
 })());
});
self.addEventListener('activate',event=>{
 event.waitUntil((async()=>{
  const keys=await caches.keys();
  await Promise.all(keys.filter(key=>key.startsWith('vexora-school-')&&key!==CACHE).map(key=>caches.delete(key)));
  await self.clients.claim();
 })());
});
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET')return;
 const url=new URL(event.request.url);
 if(url.origin===self.location.origin&&(url.pathname.endsWith('/index.html')||url.pathname.endsWith('/'))){
  event.respondWith((async()=>{
   try{
    const fresh=await fetch(event.request,{cache:'no-store'});
    if(fresh&&fresh.ok){const cache=await caches.open(CACHE);cache.put(event.request,fresh.clone());}
    return fresh;
   }catch{return (await caches.match(event.request))||(await caches.match('./index.html'));}
  })());
  return;
 }
 event.respondWith((async()=>{
  const cached=await caches.match(event.request);
  if(cached)return cached;
  try{
   const fresh=await fetch(event.request);
   if(fresh&&fresh.ok){const cache=await caches.open(CACHE);cache.put(event.request,fresh.clone());}
   return fresh;
  }catch{return caches.match('./index.html');}
 })());
});
