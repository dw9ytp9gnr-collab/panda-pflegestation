const CACHE="panda-pflegestation-web-1.4.1-"+self.registration.scope;
const ASSETS=["./","index.html","style.css","game.js","world.js","core.js","offline.js","icon.svg","manifest.webmanifest","icons/panda-192.png","icons/panda-512.png"];
const urls=new Set(ASSETS.map(a=>new URL(a,self.registration.scope).href));
self.addEventListener("install",e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS))));
self.addEventListener("activate",e=>e.waitUntil((async()=>{
 for(const key of await caches.keys())if(key!==CACHE&&key.startsWith("panda-pflegestation-web-")&&key.endsWith(self.registration.scope))await caches.delete(key);
 await self.clients.claim();
})()));
// Keep HTML and scripts on the same cached release; the new worker activates once old tabs close.
self.addEventListener("fetch",e=>{
 if(e.request.method!=="GET")return;
 const url=new URL(e.request.url);
 if(!urls.has(url.href)&&!(e.request.mode==="navigate"&&url.origin===self.location.origin&&url.pathname===new URL(self.registration.scope).pathname))return;
 e.respondWith((async()=>{const cache=await caches.open(CACHE);
  const known=e.request.mode==="navigate"?new URL("index.html",self.registration.scope).href:e.request;
  return await cache.match(known)||fetch(e.request);
 })());
});
