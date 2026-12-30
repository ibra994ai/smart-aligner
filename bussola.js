// Bussola dei settori: si disegna dai valori della tabella. Tocca un settore per vederlo in grande.
{const NS='http://www.w3.org/2000/svg',$=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');
const C=220,P=(a,r)=>{const t=a*Math.PI/180;return[C+r*Math.sin(t),C-r*Math.cos(t)].map(v=>v.toFixed(1)).join(' ')},XY=(a,r)=>{const t=a*Math.PI/180;return[C+r*Math.sin(t),C-r*Math.cos(t)]};
let scelto='',ultimo='';
// un raggio per ogni direzione: se più antenne guardano lo stesso azimuth stanno insieme
function leggi(){const G=[];for(const r of document.querySelectorAll('#tab .rg')){const a=r.querySelector('.a')?.textContent.trim().replace(',','.')||'',n=parseFloat(a),s=r.querySelector('.s');if(!/^[+]?\d*\.?\d+°$/.test(a)||n<0||n>360||!s)continue;
  const nome=(s.firstChild?.nodeType===3?s.firstChild.data:'').trim()||'?',p=r.querySelector('.pill'),t=(p?.textContent||'').replace(/\s+/g,' ').trim(),k=n%360,g=G.find(g=>g.a===k);g?(g.n.includes(nome)||g.n.push(nome),g.t.includes(t)||g.t.push(t)):G.push({a:k,v:a.replace('.',','),n:[nome],t:[t]})}
 return G.sort((x,y)=>x.a-y.a)}
function disegna(){const svg=$('svg');if(!svg)return;const G=leggi();if(!G.length&&!svg.classList.contains('nuova')&&svg.querySelector('rect'))return;
 const firma=($('tit')?.textContent||'')+JSON.stringify(G);if(firma!==ultimo&&!G.some(g=>g.n.join('+')+g.a===scelto))scelto='';
 let h='<defs><radialGradient id="b-fondo"><stop offset=".55" class="b-f1"/><stop offset="1" class="b-f2"/></radialGradient><radialGradient id="b-raggio" gradientUnits="userSpaceOnUse" cx="220" cy="220" r="158"><stop offset=".3" class="b-r1"/><stop offset="1" class="b-r2"/></radialGradient></defs><circle cx="220" cy="220" r="174" fill="url(#b-fondo)" class="b-cassa"/><circle cx="220" cy="220" r="118" class="b-giro"/><circle cx="220" cy="220" r="84" class="b-giro"/>';
 for(let a=0;a<360;a+=5)h+=`<path d="M${P(a,172)}L${P(a,a%30?a%10?166:162:156)}" class="b-tacca${a%30?'':' b-forte'}"/>`;
 for(let a=0;a<360;a+=30){const[x,y]=XY(a,197),c={0:'N',90:'E',180:'S',270:'O'}[a];h+=`<text x="${x.toFixed(1)}" y="${(y+(c?9:6)).toFixed(1)}" class="${c?'b-card'+(a?'':' b-nord'):'b-num'}">${c||a}</text>`}
 h+=`<path d="M${P(0,178)}L${P(-3.2,164)}L${P(3.2,164)}Z" class="b-nordp"/>`;
 // etichette: si allontanano o si avvicinano al centro finché non si coprono
 const R=[],post=g=>{const t=g.n.join('+'),w=(t.length*12+g.v.length*11)+30;let m=null;for(const r of[112,84,140,64]){const[x,y]=XY(g.a,r),b=[x-w/2,y-17,x+w/2,y+17];m||={x,y,w,b};if(!R.some(q=>b[0]<q[2]+3&&b[2]>q[0]-3&&b[1]<q[3]+3&&b[3]>q[1]-3)){m={x,y,w,b};break}}R.push(m.b);return m};
 let raggi='',nomi='';for(const g of G){const id=g.n.join('+')+g.a,cl=scelto?scelto===id?' b-si':' b-no':'',m=post(g),d=24;
  raggi+=`<g class="b-raggio${cl}" data-b="${esc(id)}"><path d="M${P(g.a,50)}C${P(g.a-d*1.5,84)} ${P(g.a-d,146)} ${P(g.a,158)}C${P(g.a+d,146)} ${P(g.a+d*1.5,84)} ${P(g.a,50)}Z" class="b-lobo"/><path d="M${P(g.a,54)}L${P(g.a,160)}" class="b-asse"/><path d="M${P(g.a,177)}L${P(g.a-4.4,157)}L${P(g.a,161)}L${P(g.a+4.4,157)}Z" class="b-punta"/></g>`;
  nomi+=`<g class="b-nome${cl}" data-b="${esc(id)}" role="button" tabindex="0" aria-pressed="${scelto===id}" aria-label="Settore ${esc(g.n.join(' e '))}, azimuth ${esc(g.v)}, tilt ${esc(g.t.join(' e '))}"><rect x="${(m.x-m.w/2).toFixed(1)}" y="${(m.y-17).toFixed(1)}" width="${m.w}" height="34" rx="17"/><text x="${m.x.toFixed(1)}" y="${(m.y+7).toFixed(1)}"><tspan class="b-sett">${esc(g.n.join('+'))}</tspan><tspan dx="7">${esc(g.v)}</tspan></text></g>`}
 const s=G.find(g=>g.n.join('+')+g.a===scelto),tx=(y,c,t)=>`<text x="220" y="${y}" class="${c}">${esc(t)}</text>`;
 h+=raggi+`<circle cx="220" cy="220" r="50" class="b-centro"/>`+(s?tx(201,'b-c1','Settore '+s.n.join('+'))+tx(231,'b-c2',s.v)+tx(253,'b-c1',s.t.length>1?s.t.length+' tilt':s.t[0].replace(/^([▼▲]) (.+) (basso|alto)$/,'$2 $1').replace(/^/,'tilt ')):G.length?tx(229,'b-c2',G.length)+tx(249,'b-c1',G.length===1?'direzione':'direzioni'):tx(217,'b-c1','Nessun')+tx(236,'b-c1','azimuth'))+nomi;
 oss.disconnect();svg.setAttribute('viewBox','0 0 440 440');svg.setAttribute('role','group');svg.setAttribute('aria-label',G.length?'Bussola: '+G.map(g=>`settore ${g.n.join(' e ')} a ${g.v}`).join(', '):'Bussola, nessun azimuth');svg.classList.add('nuova');svg.classList.toggle('b-entra',firma!==ultimo);svg.innerHTML=h;ultimo=firma;
 for(const r of document.querySelectorAll('#tab .rg')){const n=(r.querySelector('.s')?.firstChild?.data||'').trim();r.classList.toggle('b-riga',!!s&&s.n.includes(n)&&parseFloat(r.querySelector('.a').textContent.replace(',','.'))%360===s.a)}
 guarda()}
const oss=new MutationObserver(disegna),guarda=()=>{const s=$('svg');if(s)oss.observe(s,{childList:true})};
const scegli=(id,fuoco)=>{scelto=scelto===id?'':id;disegna();if(fuoco)[...document.querySelectorAll('.b-nome')].find(x=>x.dataset.b===id)?.focus()};
document.addEventListener('click',e=>{const b=e.target.closest?.('#svg [data-b]');if(b)return scegli(b.dataset.b);if(scelto&&e.target.closest?.('#svg'))scegli(scelto)});
document.addEventListener('keydown',e=>{const b=e.target.closest?.('.b-nome');if(b&&(e.key==='Enter'||e.key===' ')){e.preventDefault();scegli(b.dataset.b,true)}});
// il contenuto può arrivare dopo (accesso con link personale)
let visto=null;const cerca=()=>{const s=$('svg');if(s&&s!==visto){visto=s;disegna();guarda()}};const via=()=>{cerca();new MutationObserver(cerca).observe(document.body,{childList:true})};document.body?via():addEventListener('DOMContentLoaded',via)}
