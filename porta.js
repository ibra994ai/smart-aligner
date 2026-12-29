// Apre l'app solo con un link personale firmato. Il contenuto (app.bin) è cifrato.
{const PUB={"x":"eTPThEOZrvPfpeUy4T4UJFnSOgbeRT9VEPsKSzCS5lo","y":"-f1HEO7-Q0RYnZnBCUKq3eYyrFzkF1q-yHO4nWWtpn4"},CH='smartaligner-accesso',$=i=>document.getElementById(i);
const b64=u=>Uint8Array.from(atob(u.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
const u64=b=>btoa(String.fromCharCode(...b)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const EC={name:'ECDSA',namedCurve:'P-256'},SG={name:'ECDSA',hash:'SHA-256'},S=crypto.subtle;
const leggi=(k)=>{try{return localStorage.getItem(k)}catch{return null}},scrivi=(k,v)=>{try{v===null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch{}};
const chiudi=t=>{$('porta').hidden=false;$('pm0').textContent=t||''};
// codice: chiave(32) + firma(64) + id(4) + scadenza in giorni(4) + nome
async function esamina(t){const m=/(?:^|#|\s)([UA])\.([A-Za-z0-9_-]{40,})\s*$/.exec(t.trim());if(!m)throw'Link non valido. Copialo per intero e riprova.';
 let b;try{b=b64(m[2])}catch{throw'Link non valido. Copialo per intero e riprova.'}
 const pub=await S.importKey('jwk',{kty:'EC',crv:'P-256',...PUB},EC,true,['verify']);
 if(m[1]==='A'){if(b.length!==64)throw'Link non valido. Copialo per intero e riprova.';const K=b.slice(0,32),d=u64(b.slice(32));
  try{const pr=await S.importKey('jwk',{kty:'EC',crv:'P-256',...PUB,d},EC,false,['sign']),x=crypto.getRandomValues(new Uint8Array(16)),f=await S.sign(SG,pr,x);if(!await S.verify(SG,pub,f,x))throw 0;
   return{t:m[0].replace(/^[#\s]/,''),K,nome:'Ibra',scade:0,firma:async(nome,giorni)=>{const n=new TextEncoder().encode(nome),p=new Uint8Array(8+n.length),v=new DataView(p.buffer);crypto.getRandomValues(p.subarray(0,4));const s=giorni?Math.floor(Date.now()/864e5)+giorni:0;v.setUint32(4,s);p.set(n,8);
    const c=new Uint8Array(32+p.length);c.set(K);c.set(p,32);const g=new Uint8Array(await S.sign(SG,pr,c)),o=new Uint8Array(96+p.length);o.set(K);o.set(g,32);o.set(p,96);
    return{id:[...p.subarray(0,4)].map(q=>q.toString(16).padStart(2,'0')).join(''),scade:s,url:location.origin+location.pathname+'#U.'+u64(o)}}}}catch{throw'Link non valido. Copialo per intero e riprova.'}}
 if(b.length<105)throw'Link non valido. Copialo per intero e riprova.';
 const K=b.slice(0,32),g=b.slice(32,96),p=b.slice(96),c=new Uint8Array(32+p.length);c.set(K);c.set(p,32);
 if(!await S.verify(SG,pub,g,c))throw'Link non valido. Copialo per intero e riprova.';
 const id=[...p.subarray(0,4)].map(q=>q.toString(16).padStart(2,'0')).join(''),scade=new DataView(p.buffer,p.byteOffset).getUint32(4),nome=new TextDecoder().decode(p.subarray(8));
 if(scade&&Math.floor(Date.now()/864e5)>scade)throw'Il tuo accesso è scaduto. Chiedi un nuovo link a Ibra.';
 try{const r=await fetch('revoche.json',{cache:'no-store'});if(r.ok&&(await r.json()).includes(id))throw{no:1}}catch(e){if(e?.no)throw'Il tuo accesso è stato disattivato. Contatta Ibra.'}
 return{t:m[0].replace(/^[#\s]/,''),K,nome,scade}}
async function entra(t){const a=await esamina(t);let q;
 try{const r=await fetch('app.bin?v=6dc3720e');if(!r.ok)throw 0;const x=new Uint8Array(await r.arrayBuffer()),k=await S.importKey('raw',a.K,'AES-GCM',false,['decrypt']);q=JSON.parse(new TextDecoder().decode(await S.decrypt({name:'AES-GCM',iv:x.slice(0,12)},k,x.slice(12))))}
 catch(e){throw e?.name==='OperationError'?'Questo link non è più valido. Chiedine uno nuovo a Ibra.':'Non riesco a caricare il sito. Controlla la connessione e riprova.'}
 scrivi(CH,a.t);window.ACCESSO={nome:a.nome,scade:a.scade,firma:a.firma};document.body.innerHTML=q.html;
 for(const c of q.js)await new Promise((ok,no)=>{const s=document.createElement('script'),u=URL.createObjectURL(new Blob([c],{type:'text/javascript'}));s.src=u;s.onload=()=>{URL.revokeObjectURL(u);ok()};s.onerror=no;document.body.append(s)})}
const via=async()=>{const h=location.hash;if(/^#[UA]\./.test(h))history.replaceState(null,'',location.pathname);const v=leggi(CH);
 if(/^#[UA]\./.test(h)){try{return await entra(h)}catch(e){if(!v||typeof e!=='string')return chiudi(typeof e==='string'?e:'Errore nel caricamento. Riprova.')}}
 if(!v)return chiudi('');try{await entra(v)}catch(e){if(typeof e==='string'&&/scaduto|disattivato|più valido/.test(e))scrivi(CH,null);chiudi(typeof e==='string'?e:'Errore nel caricamento. Riprova.')}};
$('en').onclick=async()=>{$('en').disabled=true;try{await entra($('lk').value)}catch(e){chiudi(typeof e==='string'?e:'Errore nel caricamento. Riprova.')}if($('en'))$('en').disabled=false};
$('lk').onkeydown=e=>{if(e.key==='Enter')$('en').click()};
if(window.crypto?.subtle)via();else chiudi('Apri il sito con un browser aggiornato e indirizzo https.');
if('serviceWorker'in navigator&&window.isSecureContext)navigator.serviceWorker.register('sw.js').catch(()=>{});
addEventListener('hashchange',()=>{if(/^#[UA]\./.test(location.hash))location.reload()})}
