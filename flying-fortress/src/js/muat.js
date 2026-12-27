/* ---------- MUAT MODEL: setiap fail dicuba semula bila gagal atau terputus; menu ditutup sehingga kapal sebenar siap, jadi model ringkas lama tidak pernah dipaparkan tanpa diberitahu ----------
   `fetch` di sini menggantikan window.fetch untuk semua fail sumber (satu skop) */
const LDT={us:15.7e6,de:16.1e6};
const LD={n:0,done:0,b:0,open:0,fail:[],err:'',up:true,t0:performance.now(),idle:0,p:0,skip:false,tot:DE?LDT.de:LDT.us};
function fetch(u,o){const s=typeof u==='string'?u:'';if(o||!/^[\w.-]+\.(json|png|jpg)$/.test(s))return window.fetch(u,o);
  LD.n++;LD.open++;const W=[0,700,1800,4000,8000];
  const once=async()=>{const ac=new AbortController();let tm,got=0;const arm=()=>{clearTimeout(tm);tm=setTimeout(()=>ac.abort(),20000);};arm();
    try{const r=await window.fetch(s,{signal:ac.signal}),ct=r.headers.get('content-type')||'';if(!r.ok)throw new Error(s+' '+r.status);if(/html/.test(ct))throw new Error(s+' html');
      let buf;if(r.body&&r.body.getReader){const rd=r.body.getReader(),P=[];for(;;){const{done,value}=await rd.read();if(done)break;arm();P.push(value);got+=value.length;LD.b+=value.length;}buf=new Uint8Array(got);let k=0;for(const p of P){buf.set(p,k);k+=p.length;}}else{buf=new Uint8Array(await r.arrayBuffer());got=buf.length;LD.b+=got;}
      if(!got)throw new Error(s+' empty');if(/json$/.test(s)){let e=got-1;while(e>0&&buf[e]<33)e--;if(buf[e]!==125&&buf[e]!==93)throw new Error(s+' cut short');}
      return new Response(buf,{status:200,headers:{'content-type':ct||(/png$/.test(s)?'image/png':/jpg$/.test(s)?'image/jpeg':'application/json')}});}
    catch(e){LD.b-=got;throw e;}finally{clearTimeout(tm);}};
  return (async()=>{let er;for(const w of W){if(w)await new Promise(k=>setTimeout(k,w));try{const r=await once();LD.done++;return r;}catch(e){er=e;}}LD.fail.push(s);LD.err=String(er&&er.message||er);throw er;})().finally(()=>{LD.open--;LD.idle=performance.now();});}
const ldReady=()=>(DE?HE.on:GLB.on)&&INT.ok&&['enemy','escort','p47','spit','hurri','zE'].every(k=>DE===(k==='spit'||k==='hurri'||k==='zE')?FMOD[k].on:true)&&!LD.open;
function ldFail(){const e=$('ldg');if(e.dataset.f)return;e.dataset.f=1;e.classList.add('bad');$('ldm').textContent='The aircraft did not load. Check your connection.';$('ldc').textContent=(LD.fail.join(', ')+' '+LD.err).trim().slice(0,140);}
function ldEnd(){LD.up=false;const e=$('ldg');e.classList.add('out');setTimeout(()=>e.remove(),700);}
/* dipanggil dari bingkai utama */
function ldStep(){if(!LD.up)return;const n=performance.now();if($('ldg').dataset.f){try{for(const p of navigator.getGamepads())if(p&&p.buttons[0]&&p.buttons[0].pressed)location.reload();}catch(e){}return;}LD.p=Math.max(LD.p,Math.min(.99,LD.b/LD.tot));$('ldb').style.width=(LD.p*100).toFixed(1)+'%';$('ldp').textContent=Math.floor(LD.p*100)+'%';
  if(ldReady()){if(!LD.rt)LD.rt=n;const w=state==='menu'&&!PB.on,cl=GX.ok&&GX.cl&&!GX.cl.rdy;   /* awan yang belum siap dibakar hanya melambatkan (paling lama 6 s), tidak pernah dikira gagal */
    if(n-LD.rt>(cl?6000:w?2500:350)){$('ldb').style.width='100%';ldEnd();}return;}
  if(LD.fail.length&&!LD.open||LD.n&&!LD.open&&n-LD.idle>9000)ldFail();}
addEventListener('unhandledrejection',e=>{const m=e.reason&&e.reason.message;if(m&&LD.up&&!LD.err)LD.err=String(m).slice(0,120);});
if(DE)$('ldh').textContent='BATTLE OF BRITAIN';
$('ldr').addEventListener('click',()=>location.reload());$('lds').addEventListener('click',()=>{LD.skip=true;ldEnd();});
