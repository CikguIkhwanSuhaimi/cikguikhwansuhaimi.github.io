/* ---------- FAIL KECIL: model dalam *.q.json (kedudukan 16-bit, normal 11-bit, beza berturut, deflate) dan gambar dalam WebP; dijana oleh dev/int/pack.py. Pelayar tanpa DecompressionStream guna fail asal ---------- */
const LDZ=typeof DecompressionStream==='function'&&(()=>{try{new DecompressionStream('deflate-raw');return true;}catch(e){return false;}})();
const LDW=new Set(["b17_eng.png","b17_gun.png","b17_int.png","b17_tex.png","b17e_tex.png","bf110_tex.png","bf_tex.jpg","he111_gun.png","he111_int.png","he111_pilot.png","he111_prop.png","he111_tex.png","hurri_Pilot_1.png","hurri_Pilot_2.png","hurri_dirt.png","hurri_hurricane-iib.png","hurri_hurricane-tx-00.png","hurri_hurricane-tx-00a.png","hurri_oxygen-tube.png","hurri_panel-blind.png","hurri_pedal.png","hurri_waterdrops.png","int_de.png","int_us.png","jvx_kate.png","jvx_pby_box02.png","jvx_pby_circle15.png","jvx_pby_gor_oper.png","jvx_pby_krilo_lev.png","jvx_pby_krilo_prav.png","jvx_pby_line11.png","jvx_pby_line16.png","jvx_pby_line17.png","jvx_pby_line32.png","jvx_pby_sphere02.png","jvx_val.png","ki43_cowl.png","ki43_fus.png","ki43_prop.png","p47_Flap.png","p47_Material.005.png","p47_Material.011.png","p47_Material.014.png","p47_fus.png","p47_wing.png","p51_bot.png","p51_glass.png","p51_pal.png","p51_side.png","p51_top.png","spit_Pilot_1.png","spit_Pilot_2.png","spit_Spitfirepanel.png","spit_hex-bolt-M8.png","spit_large-bezel.png","spit_leather.png","spit_oxygen-tube.png","spit_seat-padding.png","spit_spitfire-tx-00.png","spit_spitfire-tx-01.png","spit_spitfire-tx-02.png","spit_spitfire-tx-05.png","sun_de.png","sun_us.png","zero_Zero.png","zero_panel.png"]);
const ldArr=(b,T)=>{if(typeof b!=='string')return b instanceof T?b:T.from(b);const s=atob(b),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return new T(u.buffer);};
async function ldUnpack(J){if(!J||J.q!==1)return J;const z=ldArr(J.z,Uint8Array),raw=new Uint8Array(await new Response(new Blob([z]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer());let o=0;
  const TY={f16:[Float32Array,2],f11:[Float32Array,2],i2:[Int16Array,2],i1:[Int8Array,1],u1:[Uint8Array,1],u2:[Uint16Array,2],u4:[Uint32Array,4]},A=J.a.map(m=>{const[T,w]=TY[m.t],n=m.n,l=m.l,a=new T(l*n),fl=m.t==='f16',nn=m.t==='f11';
    for(let c=0;c<n;c++){let v=0;const lo=fl?m.lo[c]:0,r=fl?m.r[c]:nn?1/1023:1;for(let i=0;i<l;i++){const z=w===1?raw[o+i]:w===2?raw[o+i]|raw[o+l+i]<<8:(raw[o+i]|raw[o+l+i]<<8|raw[o+2*l+i]<<16|raw[o+3*l+i]<<24)>>>0;v+=z&1?-((z>>>1)+1):z>>>1;if(fl)v&=65535;a[i*n+c]=fl?lo+v*r:nn?v*r:v;}o+=l*w;}
    return a;});if(o!==raw.length)throw new Error('unpack '+o+'/'+raw.length);
  const W=x=>{if(x&&typeof x==='object'){if(x.$!==undefined)return A[x.$];for(const k in x)x[k]=W(x[k]);}return x;};return W(J.h);}
/* ---------- MUAT MODEL: setiap fail dicuba semula bila gagal atau terputus; menu ditutup sehingga kapal sebenar siap, jadi model ringkas lama tidak pernah dipaparkan tanpa diberitahu ----------
   `fetch` di sini menggantikan window.fetch untuk semua fail sumber (satu skop) */
const LDT=LDZ?{us:4.86e6,de:4.56e6}:{us:14.2e6,de:14.4e6};
const LD={n:0,done:0,b:0,open:0,fail:[],err:'',up:true,t0:performance.now(),idle:0,p:0,skip:false,tot:DE?LDT.de:LDT.us};
function fetch(u,o){const s0=typeof u==='string'?u:'';if(o||!/^[\w.-]+\.(json|png|jpg)$/.test(s0))return window.fetch(u,o);const q=LDZ&&/(geo|crew..|face..)\.json$/.test(s0),s=q?s0.replace('.json','.q.json'):LDW.has(s0)?s0.replace(/\.\w+$/,'.webp'):s0;
  LD.n++;LD.open++;const W=[0,700,1800,4000,8000];
  const once=async()=>{const ac=new AbortController();let tm,got=0;const arm=()=>{clearTimeout(tm);tm=setTimeout(()=>ac.abort(),20000);};arm();
    try{const r=await window.fetch(s,{signal:ac.signal}),ct=r.headers.get('content-type')||'';if(!r.ok)throw new Error(s+' '+r.status);if(/html/.test(ct))throw new Error(s+' html');
      let buf;if(r.body&&r.body.getReader){const rd=r.body.getReader(),P=[];for(;;){const{done,value}=await rd.read();if(done)break;arm();P.push(value);got+=value.length;LD.b+=value.length;}buf=new Uint8Array(got);let k=0;for(const p of P){buf.set(p,k);k+=p.length;}}else{buf=new Uint8Array(await r.arrayBuffer());got=buf.length;LD.b+=got;}
      if(!got)throw new Error(s+' empty');if(/json$/.test(s)){let e=got-1;while(e>0&&buf[e]<33)e--;if(buf[e]!==125&&buf[e]!==93)throw new Error(s+' cut short');}
      return new Response(buf,{status:200,headers:{'content-type':ct||(/webp$/.test(s)?'image/webp':/png$/.test(s)?'image/png':/jpg$/.test(s)?'image/jpeg':'application/json')}});}
    catch(e){LD.b-=got;throw e;}finally{clearTimeout(tm);}};
  return (async()=>{let er;for(const w of W){if(w)await new Promise(k=>setTimeout(k,w));try{let r=await once();if(q){const J=await ldUnpack(await r.json());r={ok:true,status:200,json:async()=>J};}LD.done++;return r;}catch(e){er=e;}}LD.fail.push(s);LD.err=String(er&&er.message||er);throw er;})().finally(()=>{LD.open--;LD.idle=performance.now();});}
const ldReady=()=>(DE?HE.on:GLB.on)&&INT.ok&&(JV?A6M.on&&KI43.on:['enemy','escort','p47','spit','hurri','zE'].every(k=>DE===(k==='spit'||k==='hurri'||k==='zE')?FMOD[k].on:true))&&!LD.open;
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
