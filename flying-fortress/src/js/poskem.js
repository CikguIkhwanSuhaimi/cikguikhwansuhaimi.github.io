/* ================= HIDUP DI POS JEPUN =================
   Tiada skrip untuk pemain. Setiap askar memilih kerja sendiri ikut masa, cuaca, siapa di mana dan apa yang baru dibuat; rondaan keluar bila ada orang lapang, dan pulang.
   ps = awalan. S.jb = kerja semasa {k,ph,t,d,x,z,ry}. Kedudukan dalam bingkai pos (x dicermin ikut JL.o.ps). */
Object.assign(ORP,{meja:{y:.92,ln:.34,hl:.04,hr:0,kl:-.06,kr:-.05,sl:.75,sr:.75,sz:-.12,el:.4,er:.4},tidur:{y:.99,ln:.02,hl:.06,hr:.22,kl:-.05,kr:-.42,sl:.10,sr:.25,sz:-.22,el:.35,er:1.5,pi:-1.50},lutut:{y:.52,ln:.16,hl:.02,hr:1.50,kl:-1.62,kr:-1.52,sl:.6,sr:.6,sz:-.12,el:1.0,er:1.0}});
const psX=x=>JL.o.ox+JL.o.ps*x,psZ=z=>JL.o.oz+z,_psA=new THREE.Vector3(),_psB=new THREE.Vector3(),_psC=new THREE.Vector3(),_psM=new THREE.Matrix4(),_psQ=new THREE.Quaternion();
/* a = seberapa peka semasa buat kerja itu (1 = berjaga penuh), n = tempat [x,z,pandang x,pandang z] */
const PSJ={
 masak:{n:[[-.6,.98,-.6,1.6]],po:'heel',a:.35,d:[26,55],w:1.5},
 duduk:{n:[[-1.12,3.05,-.8,1.6],[-.10,3.05,-.4,1.6]],po:'sit',a:.42,d:[24,60],w:2.4},
 sila:{n:[[.62,2.05,-.6,1.6],[-1.85,1.15,-.6,1.6],[.42,.72,-.6,1.6]],po:'cross',a:.42,d:[24,60],w:1.5,dry:1},
 radio:{n:[[6.02,5.86,6.02,5.2]],po:'lutut',a:.38,d:[30,70],w:1.0},
 peta:{n:[[5.25,4.40,5.25,5.2]],po:'meja',a:.45,d:[10,22],w:.7},
 kayu:{n:[[-3.4,-1.86,-3.4,-2.75]],po:'stand',a:.34,d:[18,34],w:1.0,dry:1},
 sapu:{n:[[.6,-1.6,0,-3],[2.4,-4.2,4,-5],[-1.8,-4.8,-3,-6]],po:'stand',a:.5,d:[14,26],w:.7,dry:1},
 air:{po:'stand',a:.6,w:1.0,out:1},
 ranting:{po:'stand',a:.6,w:.9,out:1,dry:1},
 kencing:{po:'stand',a:.28,d:[7,11],w:.55,out:1},
 basuh:{n:[[8.05,2.95,8.62,2.35]],po:'meja',a:.35,d:[8,14],w:.7},
 borak:{n:[[2.3,.15,2.3,1.3],[2.35,1.35,2.35,.2],[1.45,.80,2.3,.8]],po:'stand',a:.40,d:[20,45],w:1.8},
 teduh:{n:[[3.70,-1.1,0,-1.1],[3.72,-2.35,0,-2.0],[3.70,-4.9,0,-4.6],[4.7,6.45,3,9]],po:'stand',a:.55,d:[18,40],w:0,wet:1},
 jaga:{po:'stand',a:1}};
/* ---- barang tangan ---- */
const PST={};function psTool(k){const f={senduk:()=>rmTool([oC(.009,.52,0,-.26,0,[.50,.38,.22],0,.009,6),oB(.06,.035,.045,0,-.52,0,[.42,.31,.18])]),
  mangkuk:()=>rmTool([oC(.036,.045,0,0,0,[.62,.60,.52],0,.066,12),oC(.060,.006,0,.020,0,[.86,.84,.74],0,.060,12)]),
  kapak:()=>rmTool([oB(.030,.78,.022,0,.24,0,[.52,.40,.25]),oB(.035,.085,.17,0,.60,-.05,[.34,.35,.36]),oB(.012,.11,.05,0,.60,-.15,[.60,.61,.62])]),
  penyapu:()=>rmTool([oC(.012,1.15,0,-.10,0,[.58,.47,.28],0,.012,6),oC(.02,.42,0,-.86,0,[.50,.42,.22],0,.085,9)]),
  baldi:()=>rmTool([oC(.105,.23,0,-.36,0,[.33,.35,.34],0,.135,14),oC(.118,.006,0,-.28,0,[.20,.26,.27],0,.118,14),oB(.008,.24,.008,.128,-.13,0,[.25,.25,.25],0,0,.5),oB(.008,.24,.008,-.128,-.13,0,[.25,.25,.25],0,0,-.5)]),
  ranting:()=>rmTool([0,1,2,3,4,5].map(i=>oC(.012+.004*(i%3),.62+.06*(i%4),Math.cos(i)*.035,Math.sin(i)*.035,(i%3-1)*.05,[.36-.02*i,.28,.18],'z',.010,5))),
  rokok:()=>rmTool([oC(.0045,.062,0,0,-.03,[.90,.88,.82],'z',.0045,6),oC(.0048,.006,0,0,-.063,[.95,.42,.14],'z',.0048,6)]),
  kertas:()=>rmTool([oB(.15,.003,.20,0,0,0,[.90,.87,.76])]),kain:()=>rmTool([oB(.09,.025,.07,0,0,0,[.55,.50,.38])])}[k];const m=f();RMK.w.add(m);return m;}
function psTake(S,k){if(S.tn===k)return S.tool;psLose(S);S.tn=k;if(k)S.tool=psTool(k);return S.tool;}
function psLose(S){if(S.tool){RMK.w.remove(S.tool);S.tool.geometry.dispose();S.tool=null;}S.tn=null;}
/* senapang: disandang di belakang, berbaring di sebelah, atau di tangan */
function psSling(S){S.A.tl={k:'sling',m:S.gn};S.rs=0;}
function psGun(S){S.A.tl={k:'gun',m:S.gn};S.rs=0;S.gn.visible=true;}
function psRest(S){const A=S.A,s=Math.sin(A.ry),c=Math.cos(A.ry),x=A.p.x+s*.44,z=A.p.z+c*.44;A.tl=null;S.rs=1;S.gn.visible=true;S.gn.position.set(x,JL.o.h(x,z)+.045,z);S.gn.rotation.set(0,A.ry+1.45,1.57);}
function psPost(A){const S=A.S0;if(!S)return;if(A.tl&&A.tl.k==='sling'){A.B[1].updateMatrixWorld(true);_psM.makeRotationFromEuler(_nkE.set(1.62,0,-.16,'YXZ'));_psM.setPosition(.165,-.02,.175);_psM.premultiply(A.B[1].matrixWorld);_psM.decompose(S.gn.position,S.gn.quaternion,_psC);}
  const T=S.tool;if(!T)return;T.visible=A.G.visible;const r=A.tR,l=A.tL;switch(S.tn){case'senduk':T.position.copy(r);_psA.set(JL.fp0[0],JL.fp0[1]+.40,JL.fp0[2]).sub(r).normalize().negate();T.quaternion.setFromUnitVectors(UP0,_psA);break;case'mangkuk':T.position.copy(l);T.position.y+=.03;T.rotation.set(0,A.ry,0);break;
    case'kapak':T.position.copy(l);_psA.subVectors(r,l).normalize();_psQ.setFromUnitVectors(UP0,_psA);T.quaternion.copy(_psQ);T.rotateY(S.axr=angD(A.ry,0));break;
    case'penyapu':T.position.copy(l);_psA.subVectors(r,l).normalize();T.quaternion.setFromUnitVectors(UP0,_psA);T.position.addScaledVector(_psA,.17);break;
    case'baldi':T.position.copy(A.iR>.4?r:A.p);T.rotation.set(Math.sin(A.nk?A.nk.ph*6.28:0)*.07*Math.min(1,(A.mv||0)),A.ry,0);break;
    case'ranting':T.position.copy(l);T.rotation.set(.12,A.ry,0);break;case'rokok':T.position.copy(r);T.rotation.set(.1,A.ry+.5,0);T.position.y+=.035;break;case'kertas':T.position.copy(l);T.position.y+=.012;T.rotation.set(.45,A.ry,0,'YXZ');break;case'kain':T.position.copy(r);T.rotation.set(0,A.ry,0);break;}}
function psPuff(x,y,z,s){if(!JL.fire)return;const e=new THREE.Sprite(new THREE.SpriteMaterial({map:JL.fire.M[0].material.map,transparent:true,depthWrite:false,opacity:.3}));e.position.set(x,y,z);e.scale.setScalar(s);RMK.w.add(e);(JL.pf||(JL.pf=[])).push([e,0,s]);}
function psBits(dt){const P=JL.pf;if(P)for(let i=P.length-1;i>=0;i--){const q=P[i];q[1]+=dt;const u=q[1]/2.2;if(u>=1){RMK.w.remove(q[0]);q[0].material.dispose();P.splice(i,1);continue;}q[0].position.y+=dt*.22;q[0].position.x+=dt*.10;q[0].scale.setScalar(q[2]*(1+u*3));q[0].material.opacity=.28*(1-u);}}
/* ---- memilih kerja ---- */
function psFree(k,S){const J=PSJ[k];for(let i=0;i<J.n.length;i++)if(!JL.S.some(Q=>Q!==S&&Q.jb&&Q.jb.k===k&&Q.jb.i===i))return i;return -1;}
function psPick(S){const W=JL.wet,L=[];let tot=0;for(const k in PSJ){const J=PSJ[k];if(!J.w&&!J.wet)continue;if(k===S.lj)continue;let i=0;if(J.n){i=psFree(k,S);if(i<0)continue;}else if(JL.S.some(Q=>Q!==S&&Q.jb&&Q.jb.k===k))continue;if(J.out&&JL.S.filter(Q=>Q.jb&&PSJ[Q.jb.k].out||Q.pt).length>2)continue;
    let w=(J.w||0)*(S.pr[k]||(S.pr[k]=rnd(.45,1.7)))*(1+Math.min(2,(RM.t-(S.hs[k]===undefined?-60:S.hs[k]))/90));if(W>.35)w*=J.dry?.05:J.wet?1:k==='duduk'||k==='borak'?.12:k==='radio'||k==='peta'?1.6:.5;if(J.wet)w=W>.35?3:0;/* orang tertarik kepada tempat yang sudah ada kawan */if(JL.mlm)w*=k==='duduk'||k==='sila'?2.2:k==='borak'||k==='radio'||k==='kencing'?1:k==='masak'?.25:J.wet?1:0;if(JL.mk>RM.t&&(k==='duduk'||k==='sila'))w*=5;if((k==='borak'||k==='duduk'||k==='sila')&&JL.S.some(Q=>Q!==S&&Q.jb&&Q.jb.k===k&&Q.jb.ph==='do'))w*=1.9;if(w>0){tot+=w;L.push([k,w,i]);}}
  let r=Math.random()*tot;for(const[k,w,i]of L){r-=w;if(r<=0){psSet(S,k,i);return;}}psSet(S,'borak',0);}
function psSet(S,k,i){const J=PSJ[k],o=JL.o,j=S.jb={k,i,ph:'walk',t:0,w:0,s:0,n:0,d:J.d?rnd(J.d[0],J.d[1]):0,a:J.a};S.hs[k]=RM.t;S.lj=k;S.sub=null;if(J.n){const q=J.n[i];j.x=psX(q[0])+rnd(-.05,.05);j.z=psZ(q[1]);j.fx=psX(q[2]);j.fz=psZ(q[3]);}
  else if(k==='air'){const z=o.oz+rnd(-7,7);let x=o.cx(z)+o.ps*3.2;for(let q=0;q<30&&o.h(x,z)>o.wat.y+.22;q++)x-=o.ps*.1;j.x=x+o.ps*.25;j.z=z;j.fx=o.cx(z);j.fz=z;j.d=5;psTake(S,'baldi');}
  else if(k==='ranting'){j.L=[0,1,2].map(()=>{const a=rnd(-1.3,1.3),r=rnd(16,25);return[clamp(o.ox+o.ps*Math.cos(a)*r,-50,50),o.oz+Math.sin(a)*r];});[j.x,j.z]=j.L[0];j.d=2.4;}
  else if(k==='kencing'){let b=null,bd=99;for(const L of JL.tc.values())for(const t of L)if(t[3]===1&&t[2]<1.4){const d=Math.hypot(t[0]-o.ox,t[1]-o.oz);if(d>14&&d<24){const s=Math.abs(d-17)+Math.random()*5;if(s<bd){bd=s;b=t;}}}if(!b){psSet(S,'borak',0);return;}const dx=b[0]-o.ox,dz=b[1]-o.oz,l=Math.hypot(dx,dz);j.x=b[0]-dx/l*(b[2]+.62);j.z=b[1]-dz/l*(b[2]+.62);j.fx=b[0];j.fz=b[1];}}
/* kerja terhenti: barang diletak, senapang dicapai */
function psDrop(S){if(S.jb){S.jb=null;psLose(S);}S.A.nod=0;S.A.tw=0;S.A.le=0;S.A.spd=0;rmHands(S.A);if(S.A.nk)S.A.nk.fk=null;S.A.po='stand';if(!S.A.tl||S.A.tl.k==='sling'||S.rs)psGun(S);}
/* ---- satu bingkai kerja ---- */
function psJob(S,dt,at){const A=S.A;if(!S.jb){A.wt0=(A.wt0||0)-dt;jlHalt(A,dt);nkLook(A,dt,{idle:1});if(!A.tl||A.tl.k!=='sling'){psSling(S);A.po='stand';}if(A.wt0<0){A.wt0=rnd(.6,3);psPick(S);}else{nkFid(A,dt,2);return;}}
  const j=S.jb,J=PSJ[j.k];j.t+=dt;
  if(j.ph==='walk'){if(!A.tl||A.tl.k!=='sling')psSling(S);A.po='stand';A.tr=undefined;nkLook(A,dt,{});const d=jlTo(A,j.x,j.z,S.pc*(j.t<.6?.6:1),dt,2.4);if(S.tn==='baldi')A.hR=orLoc(A,.25,.80+(j.full?.0:.03),.02,A._a||(A._a=new THREE.Vector3()));else if(S.tn==='ranting')A.hL=orLoc(A,-.20,1.02,.16,A._b||(A._b=new THREE.Vector3()));if(d<(J.out?.75:.55)||j.t>70){j.ph='turn';j.w=0;}return;}
  if(j.ph==='turn'){j.w+=dt;jlHalt(A,dt);const k=Math.min(1,dt*3.2);A.p.x+=(j.x-A.p.x)*k;A.p.z+=(j.z-A.p.z)*k;const a=j.fx===undefined?A.ry:Math.atan2(-(j.fx-A.p.x),-(j.fz-A.p.z));A.ry+=clamp(angD(a,A.ry)*Math.min(1,dt*5),-2.6*dt,2.6*dt);nkLook(A,dt,{idle:1});if(j.w>1.0&&Math.abs(angD(a,A.ry))<.12||j.w>2.4){j.ph='do';j.t=0;j.ry=A.ry;const p=J.po;A.pr=p==='sit'||p==='heel'||p==='lutut'||p==='cross'?3.0:4;A.po=p;if(p!=='stand'&&p!=='meja')psRest(S);psBeg(S);}return;}
  if(j.ph==='up'){j.w+=dt;jlHalt(A,dt);if(j.w>.9){S.jb=null;A.wt0=rnd(.2,1.6);if(!A.tl||A.tl.k!=='sling')psSling(S);}return;}
  /* sedang bekerja */
  jlHalt(A,dt);A.p.x+=(j.x-A.p.x)*Math.min(1,dt*3);A.p.z+=(j.z-A.p.z)*Math.min(1,dt*3);A.ry+=clamp(angD(j.ry,A.ry)*Math.min(1,dt*4),-2*dt,2*dt);
  /* mata: pada kerja, tetapi sekali-sekala mengangkat muka */
  j.g=(j.g===undefined?rnd(3,8):j.g)-dt;if(j.g<-1.6)j.g=rnd(3.5,10);const up=j.g<0;psDo(S,j,dt,up,at);if(up)nkLook(A,dt,{idle:1});svJob(S,j,dt);if(j.t>j.d&&!j.hold)psEnd(S);}
function psEnd(S){const A=S.A,j=S.jb;if(j.k==='masak'&&!JL.mlm&&Math.random()<.7){JL.mk=RM.t+70;svAt(A.p.x,A.p.z,svId(S)+'|'+SVD.one.masak[0],S.sr,1.2);}if(j.k==='air'&&!j.full){j.full=1;j.ph='walk';j.t=0;j.x=psX(8.05);j.z=psZ(2.95);j.fx=psX(8.62);j.fz=psZ(2.35);j.d=3.2;A.po='stand';A.pr=3.4;psSling(S);jlNz(A.p.x,A.p.z,.35,'bandpass',700,250,.35);return;}
  if(j.k==='ranting'&&j.n<3){j.n++;if(j.n===1)psTake(S,'ranting');A.po='stand';j.ph='walk';j.t=0;if(j.n<3)[j.x,j.z]=j.L[j.n];else{j.x=psX(-4.6);j.z=psZ(-2.4);j.fx=psX(-4.9);j.fz=psZ(-3);j.d=1.6;}return;}
  psLose(S);rmHands(A);A.nod=0;A.tw=0;A.le=0;A.po='stand';A.pr=3.0;j.ph='up';j.w=0;}
/* mula: apa yang dibuat semasa duduk dipilih sekarang */
function psBeg(S){const j=S.jb;if(j.k==='masak')psTake(S,'senduk');else if(j.k==='kayu')psTake(S,'kapak');else if(j.k==='sapu')psTake(S,'penyapu');else if(j.k==='air'&&!j.full)jlNz(S.A.p.x,S.A.p.z,.3,'bandpass',500,220,.3);else if(j.k==='sila'){S.sub=JL.mk>RM.t||Math.random()<.3?'makan':'rehat';psTake(S,S.sub==='makan'?'mangkuk':null);}else if(j.k==='duduk'){S.sub=JL.mk>RM.t?'makan':pick(['makan','rokok','bersih','tulis','rehat']);psTake(S,{makan:'mangkuk',rokok:'rokok',bersih:'kain',tulis:'kertas'}[S.sub]||null);}else if((j.k==='borak'||j.k==='teduh')&&Math.random()<.5){S.sub='rokok';psTake(S,'rokok');}}
function psDo(S,j,dt,up,at){const A=S.A,t=RM.t+A.id*3,a=A._a||(A._a=new THREE.Vector3()),b=A._b||(A._b=new THREE.Vector3()),H=A.q.y,fp=JL.fp0,mate=JL.S.find(Q=>Q!==S&&Q.jb&&Q.jb.k===j.k&&Q.jb.ph==='do'&&Q.st==='go');A.nod=0;
  /* bersembang: bergilir bercakap, yang lain mengangguk atau ketawa kecil */
  const talk=(k)=>{if(!mate)return false;const K=JL.tk||(JL.tk={}),g=K[j.k]||(K[j.k]={t:RM.t+rnd(.5,4),s:null});svTalk(g,S,mate);if(!up||g.s===S)at(mate.A.p.x,mate.A.p.z,mate.A.p.y+(mate.A.q.y+.62)*mate.A.S);if(g.s===S){const u=Math.sin(t*1.3),v=Math.sin(t*2.7+1);if(u>-.35&&k){A.hR=orLoc(A,.18+.07*v,H*.55+.62+.07*Math.sin(t*3.4),.30+.05*u,a);if(Math.sin(t*.8)>.3)A.hL=orLoc(A,-.18-.05*v,H*.55+.58+.05*u,.28,b);else A.hL=null;}A.nod=.03*Math.sin(t*4.1);}else{A.nod=Math.max(0,Math.sin(t*3.1))*-.10*(Math.sin(t*.7)>.2?1:0);return false;}return true;};
  switch(j.k){
  case'masak':{const w=t*(2.0+.4*Math.sin(t*.3));A.hR=a.set(fp[0]+Math.cos(w)*.055,fp[1]+.86,fp[2]+Math.sin(w)*.055-.16);A.hL=orLoc(A,-.14,H+.12,.30,b);if(!up)at(fp[0],fp[2],fp[1]+.5);A.le=.10;break;}
  case'duduk':{const u=t%7.4;if(S.sub==='makan'){const c=(t%2.3)/2.3,k=c<.35?nkEz(c/.35):c<.62?1:c<.9?1-nkEz((c-.62)/.28):0;A.hL=orLoc(A,-.04,.90+.05*k,.27,b);A.hR=orLoc(A,.06-.03*k,.94+.22*k,.27-.09*k,a);if(!up)A.nod=-.24+.14*k;}
    else if(S.sub==='rokok'){const k=u<1.0?nkEz(u):u<2.2?1:u<3.1?1-nkEz((u-2.2)/.9):0;if(!(k<.02&&talk(1))){A.hR=orLoc(A,.16-.13*k,.70+.47*k,.33-.17*k,a);A.hL=orLoc(A,-.15,.68,.32,b);}if(u>3.2&&!j.pf){j.pf=1;orLoc(A,0,1.20,.24,_psC);psPuff(_psC.x,_psC.y,_psC.z,.10);}if(u<1)j.pf=0;if(k<.5)talk(0);}
    else if(S.sub==='bersih'){const k=Math.sin(t*3.1);A.hL=orLoc(A,-.20,.76,.30,b);A.hR=orLoc(A,.10+.13*k,.79,.30,a);orLoc(A,-.10,.745,.32,S.gn.position);S.gn.rotation.set(0,A.ry-1.57,.25);if(!up)A.nod=-.42;}
    else if(S.sub==='tulis'){A.hL=orLoc(A,-.05,.74,.33,b);A.hR=orLoc(A,.03+.025*Math.sin(t*.5)+.006*Math.sin(t*13),.77+.004*Math.sin(t*17),.34,a);if(!up)A.nod=-.45;}
    else{A.le=.16;if(!talk(1)){A.hR=orLoc(A,.05,.72,.38,a);A.hL=orLoc(A,-.04,.71,.37,b);if(!up&&!mate)at(fp[0],fp[2],fp[1]+.35);}}break;}
  case'sila':{if(S.sub==='makan'){const c=(t%2.3)/2.3,k=c<.35?nkEz(c/.35):c<.62?1:c<.9?1-nkEz((c-.62)/.28):0;A.hL=orLoc(A,-.04,H+.26+.05*k,.27,b);A.hR=orLoc(A,.06-.03*k,H+.30+.24*k,.27-.09*k,a);if(!up)A.nod=-.24+.14*k;talk(0);}else if(!talk(1)){A.le=.10;A.hR=orLoc(A,.20,H+.13,.30,a);A.hL=orLoc(A,-.20,H+.13,.30,b);if(!up&&!mate)at(fp[0],fp[2],fp[1]+.35);}break;}
  case'radio':{A.le=.10;const x=psX(6.02);A.hR=a.set(x+.07*(Math.sin(t*.4)>0?1:-1)*.9,JL.o.hp+.965,psZ(5.245));A.hL=Math.sin(t*.23)>.1?orLoc(A,-.13,1.29,.02,b):b.set(x-JL.o.ps*.22,JL.o.hp+.80,psZ(5.46));if(!up)at(x,psZ(5.2),JL.o.hp+.95);break;}
  case'peta':{A.hL=b.set(psX(5.25)-.17*1,JL.o.hp+.795,psZ(4.86));A.hR=a.set(psX(5.25)+.12+.10*Math.sin(t*.6),JL.o.hp+.80,psZ(5.02)+.06*Math.sin(t*.9));if(!up)at(psX(5.25),psZ(5.2),JL.o.hp+.78);break;}
  case'kayu':{const T=2.15+.25*Math.sin(A.id),c=(t%T)/T,w=c<.42?nkEz(c/.42):c<.52?1:c<.62?1-Math.pow((c-.52)/.10,2):0;const g=.5-w*.5;A.le=.42*(1-w)-.10*w;A.hR=orLoc(A,.05,.92+.86*w,.50-.42*w,a);A.hL=orLoc(A,-.03,.80+.72*w,.24-.08*w,b);if(c>.62&&!j.hit){j.hit=1;jlNz(j.fx,j.fz,.06,'bandpass',1300,500,.85,2);jlNz(j.fx,j.fz,.12,'lowpass',260,90,.6);JL.kp=(JL.kp||0)+1;}if(c<.4)j.hit=0;A.hs=22;at(j.fx,j.fz,JL.o.hp+.42);break;}
  case'sapu':{const k=Math.sin(t*2.4);A.tw=.22*k;A.hR=orLoc(A,.10+.10*k,1.12,.24,a);A.hL=orLoc(A,-.02+.20*k,.82,.40,b);A.le=.14;if(!up)A.nod=-.30;if(k>.9&&!j.hit){j.hit=1;jlNz(A.p.x,A.p.z,.22,'highpass',2600,3600,.10);}if(k<0)j.hit=0;j.s+=dt;if(j.s>4){j.s=0;j.x+=rnd(-.8,.8);j.z+=rnd(-.8,.8);j.ry+=rnd(-.7,.7);}break;}
  case'air':{if(!j.full){A.po='heel';A.le=.30;const k=nkEz(clamp(j.t/1.2,0,1))-nkEz(clamp((j.t-3.6)/1.2,0,1));A.hR=orLoc(A,.10,.52-.20*k,.46,a);A.hL=orLoc(A,-.14,.42,.28,b);A.nod=-.3;}else{const k=nkEz(clamp(j.t/1.1,0,1))-nkEz(clamp((j.t-2.4)/.8,0,1));A.hR=orLoc(A,.10,.82+.52*k,.30+.12*k,a);A.hL=orLoc(A,-.04,.72+.30*k,.34+.08*k,b);if(j.t>1.1&&!j.hit){j.hit=1;jlNz(A.p.x,A.p.z,1.1,'bandpass',900,500,.30);}}break;}
  case'ranting':{if(j.n<3){A.po='bend';const k=Math.sin(Math.min(1,j.t/j.d)*Math.PI);A.hR=orLoc(A,.10,.70-.52*k,.38,a);if(j.n)A.hL=orLoc(A,-.20,.92,.18,b);A.nod=-.3;}else{A.po='bend';A.hL=orLoc(A,-.10,.92-.6*clamp(j.t/1.2,0,1),.30,b);}break;}
  case'kencing':A.hR=orLoc(A,.045,.93,.17,a);A.hL=orLoc(A,-.045,.93,.17,b);A.nod=up?.14:-.12;if(!j.hit){j.hit=1;jlNz(j.fx,j.fz,4.5,'bandpass',1500,1100,.05,2);}break;
  case'basuh':{const c=(t%2.6)/2.6,k=c<.5?0:Math.sin((c-.5)*6.28);A.hR=orLoc(A,.06,.94+.52*Math.max(0,k),.44-.26*Math.max(0,k),a);A.hL=orLoc(A,-.06,.94+.52*Math.max(0,k),.44-.26*Math.max(0,k),b);if(c<.05&&!j.hit){j.hit=1;jlNz(A.p.x,A.p.z,.25,'bandpass',1000,500,.16);}if(c>.5)j.hit=0;break;}
  case'borak':case'teduh':{const u=t%8.2,sm=S.sub==='rokok',k=sm?(u<.9?nkEz(u/.9):u<2?1:u<2.9?1-nkEz((u-2)/.9):0):0;const tk=talk(!sm);if(sm){A.hR=orLoc(A,.19-.15*k,1.02+.46*k,.20-.05*k,a);if(!tk||Math.sin(t*.8)<=.3)A.hL=null;if(u>3&&!j.pf){j.pf=1;orLoc(A,0,1.52,.20,_psC);psPuff(_psC.x,_psC.y,_psC.z,.10);}if(u<1)j.pf=0;}else if(!tk){if(!nkFid(A,dt,1.3)&&!A.nk.fk){if((j.i+Math.floor(A.id))%3===0)orFold(A);else rmHands(A);}}if(!mate&&!up)nkLook(A,dt,{idle:1});break;}}}
/* ---- pengawal pintu: berdiri, mundar-mandir, bersandar ---- */
function psGate(S,dt){const A=S.A,G=[[-9.6,.2],[-9.9,3.0],[-9.4,-2.8],[-8.9,1.2]];S.gt=(S.gt===undefined?rnd(3,9):S.gt)-dt;if(S.gm){A.tr=undefined;nkLook(A,dt,{base:S.b0});if(jlTo(A,S.gm[0],S.gm[1],.85,dt,2)<.5){S.gm=null;S.gt=rnd(9,28);S.gr=S.b0+rnd(-.8,.8);S.cr=pick(['gun','gun','sling','bahu']);psCarry(S);}return;}jlHalt(A,dt);A.tr=S.gr===undefined?S.b0:S.gr;nkLook(A,dt,{idle:1,base:S.b0,wide:1});if(A.tl&&A.tl.k==='sling')nkFid(A,dt,1);if(S.gt<0){if(Math.random()<.45){S.gt=rnd(4,10);S.gr=S.b0+rnd(-1.1,1.1);}else{const g=pick(G);S.gm=[psX(g[0]),psZ(g[1])];rmHands(A);if(A.nk)A.nk.fk=null;}}}
function psTower(S,dt){const A=S.A;jlHalt(A,dt);S.gt=(S.gt===undefined?2:S.gt)-dt;if(S.gt<0){S.gt=rnd(3,11);const r=Math.random();S.gr=S.b0+(r<.6?rnd(-.9,.9):rnd(-2.6,2.6));}A.tr=S.gr===undefined?S.b0:S.gr;nkLook(A,dt,{idle:1,base:S.b0,wide:1});}
function psCarry(S){const k=S.cr||'gun';S.A.tl={k:k==='bahu'?'bahu':k,m:S.gn};if(k!=='gun')rmHands(S.A);}
/* ---- tidur di berek ---- */
function psSleep(S,dt){const A=S.A;if(S.st==='go'){A.mv=0;A.lk=null;A.po='tidur';return true;}
  S.wk=(S.wk||0)+dt;if(S.wk<2.5){A.mv=0;return true;}if(!S.w1){S.w1=1;A.act=null;A.pr=5;rmHands(A);A.po='stand';A.p.x=psX(6.9);A.p.y=JL.o.hp+.46;A.nc=1;}const X=psX(3.4),Z=psZ(-3.2);A.tr=undefined;const d=jlTo(A,X,Z,1.8,dt,4);if((A.p.x-psX(4.0))*JL.o.ps<0){A.fy=undefined;}if(d<.7||S.wk>9){A.nc=0;A.fy=undefined;S.tid=0;psGun(S);}return true;}
/* ---- rondaan: ketua mengumpul orang yang lapang, keluar, berhenti di mana sesuai, pulang ---- */
function psBoss(dt){const o=JL.o,P=JL.pt;if(!P){JL.pn=(JL.pn===undefined?rnd(8,40):JL.pn)-dt;if(JL.pn<0){const M=JL.S.filter(S=>S.ro&&S.st==='go'&&(!S.jb||!PSJ[S.jb.k].out)&&!S.gl);if(M.length<4){JL.pn=12;return;}psOut(M.sort(()=>Math.random()-.5).slice(0,RM.v.sp>.35||Math.random()<.4?3:2));}return;}
  P.M=P.M.filter(S=>S.st!=='out');if(!P.M.length){JL.pt=null;JL.pn=rnd(50,110);return;}const L=P.M[0];if(L.ld){L.ld=null;}for(let i=1;i<P.M.length;i++)P.M[i].ld=L;
  if(L.st==='go'&&L.ri>=P.rt.length){svSay(L,'pulang');{const q=JL.S.find(S=>S.ro&&!S.tid&&S.st==='go'&&!P.M.includes(S));if(q)SV.q={t:RM.t+2.6,S:q};}for(const S of P.M){S.pt=null;S.rt=null;S.ld=null;S.jb=null;if(S.st==='go')psSling(S);S.A.wt0=rnd(.5,3);}JL.pt=null;JL.pn=rnd(45,120)*(1-.5*RM.v.sp);}}
function psOut(M,z0){const o=JL.o,g=[psX(-11.5),psZ(rnd(-1,1))],south=Math.random()<.5,far=south?-rnd(150,172):-rnd(22,40),dir=far<o.oz?-1:1,R=[],off=rnd(-1,1);
  /* tujuan: hujung denai, atau turun ke sungai untuk minum */
  const riv=Math.random()<.35,zt=riv?o.oz+dir*rnd(14,34):far;for(let z=o.oz+dir*4;dir*(zt-z)>=0;z+=dir*rnd(6,9)){R.push([o.path(z)+rnd(-.5,.5)+off*.3,z]);if(Math.random()<.13)R[R.length-1][2]=rnd(2,7);}
  if(!R.length)R.push([o.path(zt),zt]);if(riv){let x=o.cx(zt)+Math.sign(o.path(zt)-o.cx(zt)||1)*2.4;R.push([x,zt,rnd(14,30)]);}else R[R.length-1][2]=rnd(10,28);const back=R.slice(0,-1).reverse().map(q=>[q[0]+rnd(-.5,.5),q[1],Math.random()<.10?rnd(2,6):0]);const rt=[g,...R,...back,g,[psX(-3),psZ(.4)]];
  M.forEach((S,i)=>{psDrop(S);S.pt=1;S.k=i;S.ri=0;S.rt=rt;S.ld=i?M[0]:null;S.sp=M[0].pc*.98;S.cr=i===0?'gun':pick(['gun','bahu','sling','gun']);psCarry(S);if(z0!==undefined){const ri=Math.min(rt.length-3,Math.floor(z0*rt.length)),q=rt[ri];S.ri=ri;rmPut(S.A,q[0]+(i?rnd(-.7,.7):0),q[1]+i*1.7*(dir<0?1:-1),dir<0?0:Math.PI);}});JL.pt={M,rt};if(z0===undefined)svSay(M[0],'pergi');}
/* ---- susun orang di pos ---- */
function psCrew(n){const o=JL.o,b0=Math.atan2(o.ps,0);{const S=jlMan(JL.tw[0],JL.tw[2],{tw:1,y:JL.tw[1],b0,k:1,ry:b0});S.at=1;}jlMan(psX(-9.6),psZ(.2),{guard:1,b0,ry:b0,k:3});
  const N=n===0?6:7,L=[];for(let i=0;i<N;i++){const S=jlMan(psX(rnd(-2,3)),psZ(rnd(-3,4)),{ro:1,k:i,of:i===0,ry:rnd(0,6.28)});S.pr={};S.hs={};S.pc=rnd(.92,1.28);S.A.S0=S;S.A.post=psPost;psSling(S);L.push(S);}
  /* permulaan: semua sudah di tengah kerja, bukan baru bermula */
  const st=['masak','duduk','duduk','borak','borak','kayu','radio'].sort(()=>Math.random()-.5);const out=Math.random()<.6?L.slice(0,n===0?2:3):null;L.forEach((S,i)=>{if(out&&out.includes(S))return;const k=st[i];const q=psFree(k,S);psSet(S,k,Math.max(0,q));const j=S.jb;S.A.p.set(j.x,o.h(j.x,j.z),j.z);S.A.ry=Math.atan2(-(j.fx-j.x),-(j.fz-j.z));j.ph='turn';j.w=1;j.d*=rnd(.4,1);});if(out)psOut(out,rnd(.05,.8));
  {const S=jlMan(psX(7.75),psZ(-3.1),{tid:1,y:o.hp+.895,ry:0,k:9,at:.04});S.A.pit=-1.5;S.A.po='tidur';S.A.S0=S;S.A.post=psPost;Object.assign(S.A.q,ORP.tidur);S.gn.position.set(psX(6.95),o.hp+.475,psZ(-3.2));S.gn.rotation.set(0,.06,1.57);S.A.tl=null;S.ro=1;S.pr={};S.hs={};S.pc=1.1;}}
