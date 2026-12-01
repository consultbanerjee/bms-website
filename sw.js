const V="bms-v50",SHELL=["./","index.html","assets/css/style.css","assets/js/app.js","assets/brand/bms-logo.webp","assets/brand/emblem-96.webp"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(SHELL.map(u=>fetch(new Request(u,{cache:"reload"})).then(r=>r.ok&&c.put(u,r)).catch(()=>0)))).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
// network-first (always revalidate, bypassing the HTTP cache); cache only as offline fallback
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;const u=new URL(r.url);if(u.origin!==location.origin)return;
e.respondWith(fetch(r,{cache:"no-cache"}).then(res=>{if(res.ok){const k=res.clone();caches.open(V).then(c=>c.put(r,k))}return res}).catch(()=>caches.open(V).then(c=>c.match(r).then(m=>m||c.match("index.html")))))});
