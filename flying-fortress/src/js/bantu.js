/* ---------- SALING JAGA: minta lindung semasa tukar peluru, hantar kotak peluru dalam pertempuran, sepak kelongsong ---------- */
const BT={cv:[],say:[],gap:-99,bx:[],run:null,rt:0,sl:{2:[],3:[]}},BTC=DE?1:7,BTF=DE?6:2;
const _btA=new THREE.Vector3();
function btReset(){BT.cv.length=BT.say.length=BT.bx.length=0;BT.gap=-99;BT.rt=0;if(BT.run)btEnd(false);for(const k of[2,3]){for(const g of BT.sl[k])if(g.parent)g.parent.remove(g);BT.sl[k].length=0;}}
const btBx=k=>BT.bx[k]===undefined?BTF:BT.bx[k];
/* musuh dalam sektor senapang k */
function btFoe(k,r){let b=null,bd=r;for(const f of fighters){if(f.state!=='fly'||f.kind==='escort'||!inArc(k,f.m.position))continue;const d=f.m.position.length();if(d<bd){bd=d;b=f;}}return b;}
/* senapang k senyap selama t saat: yang lain mengutamakan sektornya; menjerit hanya bila ada musuh di situ */
function btQuiet(k,t,me){if(NET.role==='client')return;BT.cv[k]=mt+t;const f=btFoe(k,1100),g=CREW[k];if(!f||!g||mt-BT.gap<7||mt-(BT.say[k]===undefined?-99:BT.say[k])<28)return;BT.gap=BT.say[k]=mt;if(!me)radio(g.name+': Reloading! Cover my side!');
  const J=CREW.map((c,i)=>i).filter(i=>i!==k&&!GOFF.has(i)&&!CREW[i].dead&&!(CREW[i].ox>0)&&!(i===cur&&!RUT.on)&&!(RUT.on&&RUT.tk&&RUT.k===i)&&!(BT.cv[i]>mt)&&!STN[i].jam&&!krAway(i)&&inArc(i,f.m.position));
  if(J.length){const j=pickQ(J);BT.ak={t:mt+(me?.8:1.9),m:CREW[j].name+': I have your side.'};}}
/* utamakan pejuang yang sedang mendekati sektor senyap; berapa kuat ikut skill gunner itu sendiri */
function btPri(i,f){for(let k=0;k<BT.cv.length;k++)if(k!==i&&BT.cv[k]>mt&&inArc(k,f.m.position)){const g=CREW[i];return 1-.5*clamp(g&&g.sk?g.sk.lead:.5,0,1);}return 1;}
/* masa tukar: kotak dekat habis = kena ambil yang jauh */
function btLoad(k,t,me){let r=t;if((k===2||k===3)){const b=btBx(k);if(b<=0)r=t+(DE?2.4:2.8);BT.bx[k]=Math.max(0,b-1);if(BT.bx[k]<=(DE?2:1)&&!me&&BT.lw!==k+'/'+BT.bx[k]&&BT.bx[k]<=(DE?1:0)){BT.lw=k+'/'+BT.bx[k];setTimeout(()=>{if(state==='play')rutSay(CREW[k].name+(DE?': I am on my last drums! Somebody bring me more!':': I am on my last box! Somebody bring me ammo!'),4);},2600);}}btQuiet(k,r,me);return r;}
/* ---- hantar kotak ---- */
const btOn=k=>!!(BT.run&&BT.run.k===k);
function btEnd(ok){const H=BT.run;if(!H)return;BT.run=null;BT.rt=ok?6:14;if(!ok&&H.ob&&H.ob.parent)H.ob.parent.remove(H.ob);const R=hdBrain(H.k);if(R){R.gun=false;rutNext(R);}}
function btStart(v){const k=BTC,s=v===2?-1:1,n=BT.sl[v].length,F=DE?[s*.30,-.645+(n%2)*.155,-.74]:[s*.07,-.70+(n%2)*.155,2.24],M=DE?[s*.10,-.02,-.42]:[s*.08,.06,2.14],H=BT.run={k,v,s,F,t:0,age:0,h:[...M],M,ob:shObj('ammo')};H.L=[[F[0],F[1]+.1,F[2]],99,'give',H.h];H.T=[DE?'mid':'help','Bringing ammunition to '+CREW[v].name,[H.L],''];ACT[0].W.add(H.ob);H.ob.visible=false;const R=hdBrain(k);if(R){R.gun=false;rutNext(R);}}
function btRunStep(dt){const H=BT.run;if(!H){if(state!=='play'||NET.role==='client'||(BT.rt-=dt)>0)return;BT.rt=1;if(CAB||SH||HELP||SUB||rutBomb()||!KRON.v||!kbFree(BTC)||RUT.on&&RUT.tk&&RUT.k===BTC)return;const v=[2,3].filter(k=>!crw(k).dead&&btBx(k)<=(DE?2:1)).sort((a,b)=>btBx(a)-btBx(b))[0];if(v===undefined||rutNear()&&btFoe(BTC,900))return;const A=krAct(BTC);if(!A||A.hold)return;btStart(v);return;}
  const R=hdBrain(H.k),A=krAct(H.k);H.age+=dt;if(state!=='play'||H.age>40||!R||!A||rutBomb()||crw(H.k).dead||crw(H.k).hurt||crw(H.k).ox>0||RUT.on&&RUT.tk&&RUT.k===H.k||cur===H.k&&!RUT.on||SUB){btEnd(false);return;}
  if(R.cur!==H.T){R.gun=false;rutTask(H.T,R);}const at=Math.abs(R.to-R.s)<.05&&A.w<.15;if(at)H.t+=dt;const t=H.t,e=kjS(.25,1.35,t);for(let i=0;i<3;i++)H.h[i]=H.M[i]+(H.F[i]+(i===1?.085:0)-H.M[i])*e;
  if(t<1.5){A.G.updateMatrixWorld(true);kbPalm(A,1,_btA);if(!at&&A.iR<.5){const y=A.by||0;_btA.set(A.p.x-Math.sin(y)*.20+Math.cos(y)*.24,A.p.y-.62,A.p.z-Math.cos(y)*.20-Math.sin(y)*.24);H.ob.rotation.set(0,y,0);}else _btA.y-=.085;if(!H.pp)H.pp=_btA.clone();H.pp.lerp(_btA,Math.min(1,dt*12));H.ob.position.copy(H.pp);if(e>.6)H.ob.position.lerp(_btA.set(...H.F),kjS(.6,1,e));H.ob.visible=A.G.visible||RUT.on&&RUT.k===H.k;}
  else if(!H.put){H.put=1;H.ob.visible=true;H.ob.position.set(...H.F);H.ob.rotation.set(0,.12*H.s,0);const L=BT.sl[H.v];L.push(H.ob);while(L.length>2){const g=L.shift();if(g.parent)g.parent.remove(g);}L.forEach((g,i)=>{g.position.y=H.F[1]-((H.F[1]>(DE?-.6:-.6)?.155:0))+i*.155;});BT.bx[H.v]=btBx(H.v)+(DE?4:1);BT.lw='';sfxClunk(.35);radio(HDSP[H.k]+': Fresh ammunition for you.');}
  if(t>2.5){const v=H.v;btEnd(true);setTimeout(()=>{if(state==='play')radio(HDSP[v]+': Good. I was getting low.');},500);}}
/* ---- kelongsong: orang berjalan menyepaknya; bila tenang gunner menolaknya ke dinding ---- */
/* tinggi lantai sebenar di sebelah penembak sisi (diukur sekali): papan, kemudian kulit badan yang lebih rendah di tepinya */
const btFT={};function btFl(k,x){let T=btFT[k];if(!T){const m=P.m.userData.intM,R=krAct(k);if(!m||!R)return DE?-.72:-.78;T=btFT[k]=[];P.m.updateMatrixWorld(true);const d=new THREE.Vector3(0,-1,0).transformDirection(P.m.matrixWorld);for(let i=0;i<10;i++){const h=[];m.raycast(new THREE.Raycaster(P.m.localToWorld(new THREE.Vector3((k===2?-1:1)*(.08+i*.065),-.30,(R.a.p[R.a.s.gun][2]+(DE?-.05:.10))/BZ)),d,0,1.2),h);let y=null;for(const q of h){const v=P.m.worldToLocal(q.point).y;if(y===null||v>y)y=v;}T.push(y===null?T.length?T[T.length-1]:R.a.f[0]:Math.max(y,-1.0));}}
  return T[clamp(Math.round((Math.abs(x)-.08)/.065),0,9)];}
function btBrass(k){if(!GN.c)return 0;const R=krAct(k);let n=0;if(R)for(const q of GN.p)if(!q.on&&!q.o&&q.b&&Math.abs(q.p.z-R.p.z)<.8&&Math.sign(q.p.x)===(k===2?-1:1)&&Math.abs(q.p.x)<(DE?.40:.41))n++;return n;}
const btSweep=R=>{const T=R.cur;return !!T&&T[5]==='sapu'&&!R.gun&&!R.mv&&!R.hold&&Math.abs(R.to-R.s)<.05;};
/* ayunan kaki: 0..1 */
function btLeg(R){if(!btSweep(R))return 0;const c=(R.lt*.85)%1;return c<.45?Math.sin(c/.45*Math.PI):0;}
function btKick(dt){if(!GN.c||!(RUT.on||walk||photo))return;for(const A of ACT){const w=btLeg(A),mv=A.mv&&Math.abs(A.v)>.2;if(!mv&&w<.4||A.a.k>7)continue;const y=A.by||0,fx=A.p.x-Math.sin(y)*(mv?.05:.22),fz=A.p.z-Math.cos(y)*(mv?.05:.22),r=mv?.17:.30;let hit=0;
    for(const q of GN.p){if(q.on||q.o||!q.b||q.f<-9)continue;const dx=q.p.x-fx,dz=q.p.z-fz,d=Math.hypot(dx,dz);if(d>r)continue;const p=(1-d/r)*(mv?2.2:3.4)*dt*8,s=A.a.k===2?-1:A.a.k===3?1:Math.sign(dx)||1;q.sx=(q.sx||0)+(mv?dx/(d+.02):s)*p*.6;q.sz=(q.sz||0)+(dz/(d+.02))*p*.35;hit=1;}
    if(hit&&RUT.on&&Math.random()<dt*7)gnTing(.35);}}
for(const a of RUTA)if(a.k===2||a.k===3){const s=a.k===2?-1:1,z=a.p[0][2];a.T.push(['stand','Kicking spent brass clear',[[[s*.62,a.f[0]+.05,z+(DE?-.12:.05)],7]],'',undefined,'sapu']);}
function btStep(dt){if(BT.ak&&mt>=BT.ak.t){const m=BT.ak.m;BT.ak=null;if(state==='play')radio(m);}btRunStep(dt);btKick(dt);}
