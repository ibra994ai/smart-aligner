// Data e ora nella testata, come nel Trading Journal
{const Z=(d,o)=>d.toLocaleDateString('it-IT',o);let ieri='',t=0;
const batti=()=>{clearTimeout(t);const o=document.getElementById('orologio');if(o){const d=new Date(),g=d.toDateString();o.textContent=d.toLocaleTimeString('it-IT',{hour:'2-digit',minute:'2-digit',second:'2-digit'});
  if(g!==ieri){ieri=g;document.getElementById('oggi').innerHTML=`<i><span class="lu">${Z(d,{weekday:'long'})}</span><span class="co">${Z(d,{weekday:'short'})}</span></i> ${d.getDate()} <span class="lu">${Z(d,{month:'long'})}<span class="an"> ${d.getFullYear()}</span></span><span class="co">${Z(d,{month:'short'})}</span>`}}
 if(!document.hidden)t=setTimeout(batti,1005-Date.now()%1000)};
const metti=()=>{const w=document.querySelector('#ban .w');if(!w||document.getElementById('orologio'))return;const d=document.createElement('div');d.className='ora';d.innerHTML='<div id="oggi"></div><b id="orologio"></b>';w.insertBefore(d,document.getElementById('tema'));ieri='';batti()};
document.addEventListener('visibilitychange',batti);
const via=()=>{metti();new MutationObserver(metti).observe(document.body,{childList:true})};document.body?via():addEventListener('DOMContentLoaded',via)}
