// Aggiornamenti: quando riapri l'app controlla se c'è una versione nuova. Se non hai siti aperti si aggiorna da sola, altrimenti lo chiede.
{const N=navigator.serviceWorker;if(N&&window.isSecureContext){const prima=!!N.controller;let fatto=false,ult=Date.now();
const libera=()=>!document.body.classList.contains('pieno')&&!document.body.classList.contains('foto')&&!document.querySelector('input:focus,textarea:focus');
const pronta=()=>{if(fatto||!prima)return;if(libera()){fatto=true;location.reload();return}if(document.getElementById('agg'))return;const d=document.createElement('div'),t=document.createElement('span'),b=document.createElement('button');d.id='agg';d.setAttribute('role','status');t.textContent='È pronta una versione nuova. I siti restano salvati.';b.textContent='Aggiorna';b.className='nero';b.onclick=()=>{fatto=true;location.reload()};d.append(t,b);document.body.append(d)};
N.addEventListener('controllerchange',pronta);
const controlla=()=>{if(document.hidden||Date.now()-ult<6e4)return;ult=Date.now();N.getRegistration().then(r=>r&&r.update()).catch(()=>{})};
document.addEventListener('visibilitychange',controlla);addEventListener('online',controlla);setInterval(controlla,18e5)}}
