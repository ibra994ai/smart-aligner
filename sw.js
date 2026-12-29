const V='sa-cabc443630',F=["./","app.bin?v=6dc3720e","font/h400.woff2","font/h500.woff2","font/h700.woff2","img/icona-192.png","img/icona-512.png","img/logo.png","lib/pdf.min.js","lib/pdf.worker.min.js","manifest.webmanifest","porta.js?v=6dc3720e","revoche.json","stile.css?v=6dc3720e"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('sa-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==self.location.origin)return;
 if(e.request.mode==='navigate'||u.pathname.endsWith('/revoche.json')){const k=e.request.mode==='navigate'?'./':'revoche.json';
  e.respondWith(fetch(e.request.url,{cache:'no-cache'}).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(V).then(x=>x.put(k,c)))}return r}).catch(()=>caches.match(k)))}
 else e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});
