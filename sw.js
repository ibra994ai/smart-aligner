const V='sa-e7748660ff',P='foto-fb1359a933',F=["./","aggiorna.js?v=4ac2eb35","app.bin?v=4ac2eb35","bussola.js?v=4ac2eb35","font/archivo.woff2","img/icona-192.png","img/icona-512.png","img/logo-chiaro.svg","img/logo-scuro.svg","img/logo.png","lib/pdf.min.js","lib/pdf.worker.min.js","manifest.webmanifest","orologio.js?v=4ac2eb35","porta.js?v=4ac2eb35","revoche.json","stile.css?v=4ac2eb35","tema.js?v=4ac2eb35"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>(x.startsWith('sa-')&&x!==V)||(x.startsWith('foto-')&&x!==P)).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==self.location.origin)return;
 if(e.request.mode==='navigate'||u.pathname.endsWith('/revoche.json')){const k=e.request.mode==='navigate'?'./':'revoche.json';
  e.respondWith(fetch(e.request.url,{cache:'no-cache'}).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(V).then(x=>x.put(k,c)))}return r}).catch(()=>caches.match(k)))}
 else if(u.pathname.includes('/foto/'))e.respondWith(caches.open(P).then(c=>c.match(e.request.url).then(r=>r||fetch(e.request).then(q=>{if(q.ok)e.waitUntil(c.put(e.request.url,q.clone()));return q}))));
 else e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});
