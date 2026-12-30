const V='sa-tm301226b',P='foto-fb1359a933',F=["./","aggiorna.js?v=tm301226b","app.bin?v=5a086b46","bussola.js?v=tm301226b","font/archivo.woff2","img/icona-192.png","img/icona-512.png","img/logo-chiaro.svg","img/logo-scuro.svg","img/logo.png","lib/pdf.min.js","lib/pdf.worker.min.js","manifest.webmanifest","porta.js?v=5a086b46","revoche.json","stile.css?v=tm301226b","tema.js?v=tm301226b"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>(x.startsWith('sa-')&&x!==V)||(x.startsWith('foto-')&&x!==P)).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==self.location.origin)return;
 if(e.request.mode==='navigate'||u.pathname.endsWith('/revoche.json')){const k=e.request.mode==='navigate'?'./':'revoche.json';
  e.respondWith(fetch(e.request.url,{cache:'no-cache'}).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(V).then(x=>x.put(k,c)))}return r}).catch(()=>caches.match(k)))}
 else if(u.pathname.includes('/foto/'))e.respondWith(caches.open(P).then(c=>c.match(e.request.url).then(r=>r||fetch(e.request).then(q=>{if(q.ok)e.waitUntil(c.put(e.request.url,q.clone()));return q}))));
 else e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});
