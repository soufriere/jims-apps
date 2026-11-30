/* Budget Ledger service worker.
   index.html is network-first (fresh when online, cached copy when offline), so new releases arrive on the next open.
   Static files (fonts, icons) are cache-first. VERSION is set by the build; old caches are dropped on activate.
   Your data lives in localStorage, not here. */
const VERSION='ledger-v2026-11-30.1';
const SHELL=['./','index.html','manifest.webmanifest','fonts/fonts.css','fonts/4efd1a5a63.woff2','fonts/6441e9c6d5.woff2','fonts/da9f89d3c4.woff2','fonts/f631476b55.woff2','icons/icon-180.png','icons/icon-192.png','icons/icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>Promise.all(SHELL.map(u=>fetch(new Request(u,{cache:'reload'})).then(r=>r.ok&&c.put(u,r))))).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  const q=e.request;if(q.method!=='GET')return;const u=new URL(q.url);if(u.origin!==location.origin)return;
  const isPage=q.mode==='navigate'||u.pathname.endsWith('/')||u.pathname.endsWith('.html')||u.pathname.endsWith('.webmanifest');
  if(isPage){
    e.respondWith((async()=>{
      const c=await caches.open(VERSION);
      const net=fetch(q,{cache:'no-store'}).then(r=>{if(r.ok)c.put(q.mode==='navigate'?'index.html':q,r.clone());return r;});
      const timeout=new Promise(res=>setTimeout(res,4000));
      try{const r=await Promise.race([net,timeout]);if(r)return r;}catch(_){}
      return (await c.match(q,{ignoreSearch:true}))||(await c.match('index.html'))||net;
    })());
    return;
  }
  e.respondWith(caches.match(q).then(r=>r||fetch(q).then(n=>{if(n.ok){const cl=n.clone();caches.open(VERSION).then(c=>c.put(q,cl));}return n;})));
});
