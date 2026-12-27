/* ---------- CAHAYA DINAMIK + HENTAKAN BERPEGAS ----------
   Satu lampu titik yang memang wujud dalam setiap shader (iWL, dulu sentiasa padam) dipinjam oleh sumber paling kuat pada saat itu: kilat senapang, flak, letupan, api enjin. Kabin diterangi HANYA melalui tingkap (ujian sunIn). */
const DLT={L:[],mz:null,q:0,u:{uFp:{value:new THREE.Vector4(0,0,0,0)},uFr:{value:1},uFc:{value:new THREE.Color()}}};
const _dlA=new THREE.Vector3(),_dlB=new THREE.Vector3();
/* p = dunia, i = kuat, r = jejari separuh (m), T = suhu (K), life = tempoh (s) */
function dlAdd(p,i,r,T,life){if(!GX.ok)return;if(DLT.L.length>7)DLT.L.shift();DLT.L.push({p:p.clone(),i,r,T,life,t:0});}
/* kilat muncung: tenaga dikumpul dan disusut (.07 s) supaya cahaya berdenyut lembut, bukan strob */
function dlMz(p){if(!GX.ok)return;const m=DLT.mz||(DLT.mz={p:new THREE.Vector3(),i:0,r:DE?1.1:1.6,T:DE?2300:2500,mz:1});m.p.copy(p);m.i=Math.min(DE?.75:1.15,m.i*.55+(DE?.50:.80));}
/* kekuatan pada titik badan kapal yang paling dekat */
function dlAt(o,i){_dlA.copy(o.p);P.m.worldToLocal(_dlA);_dlB.set(clamp(_dlA.x,-9,9),clamp(_dlA.y,-1,1),clamp(_dlA.z,-10,11));const d2=_dlA.distanceToSquared(_dlB);return i*o.r*o.r/(o.r*o.r+d2);}
function dlStep(dt){const m=DLT.mz;if(m)m.i*=Math.exp(-dt/.07);let b=null,bi=.03,L=DLT.L;
  for(let k=L.length-1;k>=0;k--){const o=L[k];o.t+=dt;o.p.z+=SPEED*dt;if(o.t>o.life){L.splice(k,1);continue;}const f=1-o.t/o.life,i=o.i*f*f,e=dlAt(o,i);if(e>bi){bi=e;b=o;o.c=i;}}
  if(m&&m.i>.03&&m.i>bi){b=m;m.c=m.i;bi=m.i;}
  if(P.fire&&state==='play')for(let k=0;k<4;k++)if(P.fire[k]&&(k===0||k===3||!DE||k===2)){const e=P.m.userData.eng&&P.m.userData.eng[k];if(!e)continue;const n=.62+.22*Math.sin(time*11.3+k)+.16*Math.sin(time*23.7+k*2.1);if(n*.8>bi){const o=DLT.f||(DLT.f={p:new THREE.Vector3(),r:3.4,T:1750});P.m.localToWorld(o.p.copy(e));o.c=n*.8;b=o;bi=o.c;}}
  const U=DLT.u;if(!b){if(iWL.intensity){iWL.intensity=0;U.uFp.value.w=0;}return;}
  const T=b.life?b.T-(b.T-1100)*Math.min(1,b.t/b.life):b.T;klCol(T,iWL.color);const ins=RUT.on||REAL.on||ckOn;iWL.position.copy(b.p);iWL.distance=b.r*7;const dy=b.mz?.55+.45*dkF():.30+.70*dkF();iWL.intensity=b.c*dy*(ins&&!b.mz?.45:b.mz?.75:1.25);   /* siang: matahari jauh lebih kuat */
  _dlA.copy(b.p);P.m.worldToLocal(_dlA);U.uFp.value.set(_dlA.x,_dlA.y,_dlA.z*BZ,b.c*dy*(b.mz?.9:1.1));U.uFr.value=b.r;U.uFc.value.copy(iWL.color);}
/* GLSL dalam lampPatch: cahaya luar masuk melalui tingkap */
const DLG=`if(uFp.w>.01){vec3 q=vec3(vOP.xy,vOP.z*KZI);vec3 L=uFp.xyz-q;float d=length(L);vec3 l=L/max(d,.01);float a=uFp.w*uFr*uFr/(uFr*uFr+d*d);if(a>.008){float k=sunIn(q+l*.02,l);if(k>.004){vec3 fn=normalize(cross(dFdx(q),dFdy(q)));vec3 alb=min(diffuseColor.rgb/max(diffuse,vec3(.03)),vec3(1.0));outgoingLight+=(alb*.9+vec3(.05))*uFc*a*k*(.30+.70*abs(dot(fn,l)))*1.5;}}}\n`.replace(/KZI/g,BZ.toFixed(6));

/* ---- hentakan berpegas: [denyut dongak rad/s, kekakuan rad/s, redaman, gelinciran] ikut pelekap. Turret berkuasa berat dan kaku; senapang tangan ringan dan melompat ---- */
const RCW=DE?{0:[.070,21,.34,48],1:[.060,22,.36,48],2:[.085,19,.32,46],3:[.085,19,.32,46],5:[.070,21,.34,48]}:{0:[.034,31,.42,36],1:[.024,30,.46,34],2:[.110,16,.32,30],3:[.110,16,.32,30],4:[.050,26,.40,34],5:[.022,32,.46,36],6:[.105,17,.32,30],7:[.115,16,.31,30]};
function rcFire(k){const s=gnS(k),w=RCW[k]||RCW[0];s.sr=s.sr||{x:0,v:0};s.sp=s.sp||{x:0,v:0};s.sq=s.sq||{x:0,v:0};s.sr.v=Math.min(s.sr.v+w[3]*1.75,w[3]*2.6);s.sp.v+=w[0]*rnd(.75,1.25);s.sq.v+=w[0]*rnd(-.62,.62);}
function rcStep(s,k,dt){if(!s.sr)return;const w=RCW[k]||RCW[0];if(s.r>s.sr.x+.02&&s.r<=1&&s.jc)s.sr.x=s.r;s.r=clamp(sprS(s.sr,0,dt,w[3],.40),-.22,1.35);s.p=clamp(sprS(s.sp,0,dt,w[1],w[2]),-.02,.03);s.q=clamp(sprS(s.sq,0,dt,w[1],w[2]),-.02,.02);if(Math.abs(s.sr.x)<.002&&Math.abs(s.sr.v)<.05)s.sr.x=s.sr.v=s.r=0;}
const rcP=k=>gnS(k).p||0,rcQ=k=>gnS(k).q||0;
