/* Budget Ledger service worker: cache-first app shell, so the app opens instantly and works offline.
   Bump VERSION on every release; the old cache is dropped on activate. Your data lives in localStorage, not here. */
const VERSION='ledger-v1';
const SHELL=['./','index.html','manifest.webmanifest','fonts/fonts.css',  "fonts/4efd1a5a63.woff2",  "fonts/6441e9c6d5.woff2",  "fonts/da9f89d3c4.woff2",  "fonts/f631476b55.woff2",'icons/icon-180.png','icons/icon-192.png','icons/icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  /* the page itself: serve the cached copy at once, refresh the cache in the background (next launch gets updates) */
  e.respondWith(caches.open(VERSION).then(async c=>{
    const hit=await c.match(e.request,{ignoreSearch:true});
    const net=fetch(e.request).then(r=>{if(r.ok)c.put(e.request,r.clone());return r;}).catch(()=>hit);
    return hit||net;
  }));
});
