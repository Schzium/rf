/* Generated release. All URLs are scoped to this repo, never the domain root. */
'use strict';
const VERSION='bf4dcd2745bb433f';
const PREFIX='novus-guide:'+self.registration.scope+':';
const CACHE=PREFIX+VERSION;
const FILES=["./detail-data.js", "./detail-ui.js", "./jobs-data.js", "./jobs-art.js", "./jobs.js", "./index.html", "./app-install.js", "./app-install.css", "./english-ui.js", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./maskable-512.png", "./apple-touch-icon.png", "./favicon.ico"];
const url=path=>new URL(path,self.registration.scope).href;
self.addEventListener('install',event=>{
 event.waitUntil((async()=>{
  const cache=await caches.open(CACHE);
  try{
   // Request reload avoids silently caching an older HTTP-cached release.
   await cache.addAll(FILES.map(path=>new Request(url(path),{cache:'reload'})));
  }catch(error){await caches.delete(CACHE);throw error}
  // Updates wait until user chooses Perbarui or all old app windows close.
 })());
});
self.addEventListener('activate',event=>{
 event.waitUntil((async()=>{
  const keys=await caches.keys();await Promise.all(keys.filter(key=>key.startsWith(PREFIX)&&key!==CACHE).map(key=>caches.delete(key)));
  await self.clients.claim();
 })());
});
self.addEventListener('message',event=>{if(event.data?.type==='ACTIVATE_UPDATE')self.skipWaiting()});
self.addEventListener('fetch',event=>{
 const request=event.request,u=new URL(request.url),scope=new URL(self.registration.scope);
 if(request.method!=='GET'||u.origin!==scope.origin||!u.pathname.startsWith(scope.pathname))return;
 if(request.mode==='navigate'){
  // Only actual app entry points get the shell; missing unrelated paths stay 404.
  if(u.pathname===scope.pathname||u.pathname===scope.pathname+'index.html')event.respondWith((async()=>{
   const cache=await caches.open(CACHE),cached=await cache.match(url('./index.html'));
   return cached||fetch(request);
  })());
  return;
 }
 const asset=FILES.find(path=>new URL(path,scope).pathname===u.pathname);if(!asset)return;
 event.respondWith((async()=>{const cache=await caches.open(CACHE);return (await cache.match(url(asset)))||fetch(request)})());
});
