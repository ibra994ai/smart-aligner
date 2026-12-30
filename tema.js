// Tema scuro o chiaro: scelta ricordata su questo dispositivo. Il pulsante sta nella testata.
{const K='sa-tema',R=document.documentElement,leggi=()=>{try{return localStorage.getItem(K)}catch{return null}};
const metti=t=>{R.dataset.tema=t;const m=document.querySelector('meta[name=theme-color]');if(m)m.content=t==='chiaro'?'#ffffff':'#080707'};metti(leggi()==='chiaro'?'chiaro':'scuro');
const SOLE='<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.900 4.900 7 7M17 17l2.100 2.100M4.900 19.100 7 17M17 7l2.100-2.100"/>',LUNA='<path d="M20 14.500A8.500 8.500 0 0 1 9.500 4a8.500 8.500 0 1 0 10.500 10.500Z"/>';
const bottone=()=>{const w=document.querySelector('#ban .w');if(!w||document.getElementById('tema'))return;const b=document.createElement('button');b.id='tema';b.type='button';
 const dis=()=>{const c=R.dataset.tema==='chiaro';b.setAttribute('aria-label',c?'Passa al tema scuro':'Passa al tema chiaro');b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(c?LUNA:SOLE)+'</svg>'};
 b.onclick=()=>{const t=R.dataset.tema==='chiaro'?'scuro':'chiaro';metti(t);try{localStorage.setItem(K,t)}catch{}dis()};dis();w.append(b)};
const via=()=>{bottone();new MutationObserver(bottone).observe(document.body,{childList:true})};document.body?via():addEventListener('DOMContentLoaded',via)}
