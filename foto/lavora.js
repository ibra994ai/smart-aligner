// lavora fuori dalla pagina, cosi' lo schermo non si blocca durante la lettura
importScripts('ort.wasm.min.js');
let det,rec;ort.env.wasm.wasmPaths=new URL('.',self.location.href).href;ort.env.wasm.numThreads=1;
onmessage=async e=>{const m=e.data;try{
 if(m.k==='via'){const o={executionProviders:['wasm'],graphOptimizationLevel:'all'};if(m.det)det=await ort.InferenceSession.create(new Uint8Array(m.det),o);rec=await ort.InferenceSession.create(new Uint8Array(m.rec),o);postMessage({n:m.n});return}
 if(m.k==='det'){const r=await det.run({[det.inputNames[0]]:new ort.Tensor('float32',m.F,m.d)}),p=r[det.outputNames[0]].data.slice();postMessage({n:m.n,r:p},[p.buffer]);return}
 const r=await rec.run({[rec.inputNames[0]]:new ort.Tensor('float32',m.F,m.d)}),o=r[rec.outputNames[0]],[,T,C]=o.dims,D=o.data,Q=[];let pr=-1;
 for(let k=0;k<T;k++){let q=0,z=-1;for(const i of m.U){if(i>=C)continue;const f=D[k*C+i];if(f>z){z=f;q=i}}if(q&&q!==pr)Q.push([q,z,D[k*C+m.gr]||0,(k+.5)/T]);pr=q}
 postMessage({n:m.n,r:Q})
}catch(x){postMessage({n:m.n,err:String(x&&x.message||x)})}};
