const V='sa-e5298c5056',F=["./","app.bin","font/h400.woff2","font/h500.woff2","font/h700.woff2","img/icona-192.png","img/icona-512.png","img/logo.png","index.html","lib/pdf.min.js","lib/pdf.worker.min.js","manifest.webmanifest","porta.js","revoche.json","stile.css"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('sa-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==self.location.origin)return;
 // pagina, codice e revoche: prima la rete, poi la copia salvata
 if(e.request.mode==='navigate'||/\/(porta\.js|app\.bin|revoche\.json|stile\.css)$/.test(u.pathname))e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(V).then(x=>x.put(e.request.mode==='navigate'?'./':u.pathname,c))}return r}).catch(()=>caches.match(e.request.mode==='navigate'?'./':u.pathname)));
 else e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});
