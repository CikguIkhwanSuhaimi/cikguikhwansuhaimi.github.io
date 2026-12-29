/* ---------- KERJA BETUL: tugas kru dibuat dengan barang sebenar, bukan tangan diletak atas kotak ----------
   belt  = buka tutup peti .50, angkat tali peluru ke mata, betulkan peluru yang senget, simpan, tutup
   drum  = tarik dram MG 15 dari rak, pusing, goncang, ketuk, pulangkan
   count = sentuh satu demi satu; torch = suluh rak bom; dua = dua tangan memegang dua tempat; plot = lukis laluan sebenar pada carta */
const KJH={dua:1,lap:1,count:1,torch:1,belt:1,drum:1,susur:1};
const KJF={susur:1,plot:1,belt:1,drum:1,count:1,torch:1},KJ={ok:false,B:{},D:{},ch:[]};
const _kjM=new THREE.Vector3(),_kjO=new THREE.Vector3(),_kjI=new THREE.Vector3(),_kjA=new THREE.Vector3(),_kjC=new THREE.Vector3(),_kjP=new THREE.Vector3(),_kjm=new THREE.Matrix4(),_kjq=new THREE.Quaternion(),_kjs=new THREE.Vector3(1,1,1),_kje=new THREE.Euler();
const kjS=(a,b,t)=>{t=clamp((t-a)/(b-a),0,1);return t*t*(3-2*t);};
/* potong segi tiga pada satah z=c; kekalkan sebelah s (1: z>c, -1: z<c) */
function kjClip(G,c,s){const P0=G.attributes.position.array,U=G.attributes.uv.array,C=G.attributes.color.array,p=[],u=[],l=[];
  for(let i=0;i<P0.length/3;i+=3){let V=[0,1,2].map(k=>{const j=i+k;return[P0[j*3],P0[j*3+1],P0[j*3+2],U[j*2],U[j*2+1],C[j*3],C[j*3+1],C[j*3+2]];}),O=[];
    for(let k=0;k<3;k++){const a=V[k],b=V[(k+1)%3],da=(a[2]-c)*s,db=(b[2]-c)*s;if(da>=0)O.push(a);if(da*db<0){const t=da/(da-db);O.push(a.map((x,n)=>x+(b[n]-x)*t));}}
    for(let k=2;k<O.length;k++)for(const v of[O[0],O[k-1],O[k]]){p.push(v[0],v[1],v[2]);u.push(v[3],v[4]);l.push(v[5],v[6],v[7]);}}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(u,2));g.setAttribute('color',new THREE.Float32BufferAttribute(l,3));return g;}
function kjInit(){KJ.ok=true;const W=ACT[0].W,root=KJ.root=new THREE.Group();W.add(root);
  if(!DE){
    const BX={2:{x:[-.73,-.47],y:-.4238,z:[1.40,1.89],c:1.605,s:-1},3:{x:[.47,.73],y:-.3441,z:[3.43,3.92],c:3.70,s:1},4:{x:[.33,.47],y:-.0551,z:[8.70,9.20],c:8.95,s:1}};
    const cg=new THREE.CylinderGeometry(.0085,.0095,.095,8).rotateZ(Math.PI/2),bg=new THREE.CylinderGeometry(.0018,.0066,.034,8).rotateZ(-Math.PI/2).translate(.064,0,0),lg=new THREE.CylinderGeometry(.0112,.0112,.026,8,1,true).rotateZ(Math.PI/2).translate(.012,0,0);
    KJ.mB=[new THREE.MeshPhongMaterial({color:0xb8822e,specular:0xffe0a0,shininess:50}),new THREE.MeshLambertMaterial({color:0x7a4428}),new THREE.MeshLambertMaterial({color:0x35342f,side:THREE.DoubleSide})];
    for(const k in BX){const b=BX[k],hx=Math.abs(b.x[0])>Math.abs(b.x[1])?b.x[0]:b.x[1],fx=hx===b.x[0]?b.x[1]:b.x[0],r=potong([[[b.x[0]-.03,b.x[1]+.03,b.y-.02,b.y+.012,b.z[0]-.04,b.z[1]+.04],[hx,b.y,0]]],[b.z[0]-.05,b.z[1]+.05]),g=r.R[0].children[0].geometry;
      const o=KJ.B[k]={hx,fx,y:b.y,z:b.s<0?[b.z[0],b.c]:[b.c,b.z[1]],mt:r.mt,n:r.R[0].userData.n,a:0,l:0,P:new THREE.Vector3(),Q:new THREE.Vector3(),D:new THREE.Vector3(),bad:0,bi:-1,bp:new THREE.Vector3(),t:-99};
      const st=new THREE.Mesh(kjClip(g,b.c,-b.s),r.mt);st.position.set(hx,b.y,0);root.add(st);
      const L=o.lid=new THREE.Group();L.position.set(hx,b.y,0);L.add(new THREE.Mesh(kjClip(g,b.c,b.s),r.mt));const w=fx-hx,zl=o.z[1]-o.z[0],zm=(o.z[0]+o.z[1])/2;
      const un=new THREE.Mesh(new THREE.BoxGeometry(Math.abs(w)-.002,.012,zl-.004),new THREE.MeshLambertMaterial({color:0x8a6c48}));un.position.set(w/2,-.0075,zm);L.add(un);for(const q of[.16,.84]){const c=new THREE.Mesh(new THREE.BoxGeometry(Math.abs(w)-.03,.010,.018),un.material);c.position.set(w/2,-.018,o.z[0]+zl*q);L.add(c);}root.add(L);
      o.in=new THREE.Group();const dk=new THREE.Mesh(new THREE.BoxGeometry(Math.abs(w)-.012,.15,zl-.008),new THREE.MeshLambertMaterial({color:0x4a3a28,side:THREE.BackSide}));dk.position.set((hx+fx)/2,b.y-.077,zm);o.in.add(dk);
      const rim=new THREE.Mesh(new THREE.BoxGeometry(Math.abs(w)-.004,.05,.012),un.material);rim.position.set((hx+fx)/2,b.y-.025,b.s<0?o.z[1]-.004:o.z[0]+.004);o.in.add(rim);
      o.im=[cg,bg,lg].map((G,i)=>{const m=new THREE.InstancedMesh(G,KJ.mB[i],96);m.frustumCulled=false;o.in.add(m);return m;});o.in.visible=false;root.add(o.in);}
  }else{
    for(const [k,s] of[[2,-1],[3,1]]){const X=[s*.5,s*.92].sort((a,b)=>a-b),r=potong([[[X[0],X[1],-.024,.15,-1.46,-1.27],[0,0,0]]],[-1.56,-1.18]),m=r.R[0].children[0];if(!r.R[0].userData.n)continue;m.geometry.computeBoundingBox();const c=new THREE.Vector3();m.geometry.boundingBox.getCenter(c);m.geometry.translate(-c.x,-c.y,-c.z);const g=r.R[0];g.position.copy(c);root.add(g);KJ.D[k]={g,mt:r.mt,c,s,p:c.clone(),e:0,t:-99};}
    /* injap pada botol oksigen: ada benda sebenar untuk diperiksa */
    const br=new THREE.MeshLambertMaterial({color:0x8a7038}),wg=new THREE.TorusGeometry(.027,.006,6,14).rotateX(Math.PI/2),sg=new THREE.CylinderGeometry(.009,.012,.04,8);
    KJ.ox=[];for(const s of[-1,1])for(const z of[1.60,1.885,2.165]){const g=new THREE.Group(),w=new THREE.Mesh(wg,br),t=new THREE.Mesh(sg,br),c=new THREE.Mesh(new THREE.BoxGeometry(.05,.006,.008),br);w.position.y=c.position.y=.02;g.add(w,t,c);g.position.set(s*KJOX(z),-.085,z);root.add(g);KJ.ox.push(g);}
  }
  kjMapInit(root);
  /* lampu suluh */
  const T=KJ.to=new THREE.Group(),bk=new THREE.MeshLambertMaterial({color:DE?0x2b2d2c:0x4a5034});
  const bd=new THREE.Mesh(new THREE.CylinderGeometry(.017,.017,.13,12).rotateX(Math.PI/2),bk),hd=new THREE.Mesh(new THREE.CylinderGeometry(.021,.027,.035,14).rotateX(Math.PI/2),bk),gl=new THREE.Mesh(new THREE.CircleGeometry(.022,14).rotateY(Math.PI),new THREE.MeshBasicMaterial({color:0xfff2c8}));bd.position.z=.0;hd.position.z=-.08;gl.position.z=-.0985;T.add(bd,hd,gl);T.visible=false;root.add(T);
  }   /* cahaya jatuh pada permukaan sebenar dalam shader dalaman (LMU.uTo/uTd, lampu.js), bukan bulatan terapung */
function KJOX(z){return z<1.7?.600:z<2?.585:.565;}
/* ---- carta: laluan misi sebenar ---- */
function kjMapInit(root){
  if(!DE){const r=potong([[[-.90,-.38,-.1015,-.015,-8.86,-8.38],[0,0,0]]],[-8.90,-8.35]);KJ.oldc=r.R[0].userData.n;}
  const mk=(W,H,w,h,o,bx,by)=>{const cv=document.createElement('canvas');cv.width=W;cv.height=H;const tx=new THREE.CanvasTexture(cv);tx.anisotropy=4;const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:tx,fog:false}));_kjm.makeBasis(bx,by,new THREE.Vector3().crossVectors(bx,by));m.quaternion.setFromRotationMatrix(_kjm);m.position.copy(o);root.add(m);KJ.ch.push({m,cv,tx,W,H,w,h,o,bx,by,s:0,a:0,F:[],k:null});};
  if(DE)mk(520,190,.255,.095,new THREE.Vector3(.599,-.1715,-6.02),new THREE.Vector3(0,0,1),new THREE.Vector3(Math.cos(.2),Math.sin(.2),0));
  else{mk(620,544,.41,.36,new THREE.Vector3(-.64,-.0945,-8.62),new THREE.Vector3(0,0,-1),new THREE.Vector3(-1,0,0));
    /* pembaris Weems, komputer E-6B dan jangka lukis */
    const pl=new THREE.Mesh(new THREE.BoxGeometry(.034,.0022,.19),new THREE.MeshLambertMaterial({color:0xe8d9a0,transparent:true,opacity:.55}));pl.position.set(-.515,-.0925,-8.55);pl.rotation.y=.35;root.add(pl);
    const cv=document.createElement('canvas');cv.width=cv.height=160;const x=cv.getContext('2d');x.fillStyle='#d9d6c6';x.beginPath();x.arc(80,80,79,0,7);x.fill();x.strokeStyle='#222';for(let i=0;i<72;i++){const a=i*Math.PI/36,r=i%6?70:64;x.lineWidth=i%6?1:2;x.beginPath();x.moveTo(80+78*Math.cos(a),80+78*Math.sin(a));x.lineTo(80+r*Math.cos(a),80+r*Math.sin(a));x.stroke();}x.fillStyle='#b9b6a4';x.beginPath();x.arc(80,80,56,0,7);x.fill();x.stroke();x.fillStyle='#222';x.font='bold 13px sans-serif';for(let i=0;i<12;i++){const a=i*Math.PI/6;x.save();x.translate(80+46*Math.sin(a),80-46*Math.cos(a));x.rotate(a);x.fillText(String((i+1)*10),-9,4);x.restore();}x.fillStyle='#8c8a7c';x.beginPath();x.arc(80,80,26,0,7);x.fill();
    const e=new THREE.Mesh(new THREE.CylinderGeometry(.043,.043,.004,24),[new THREE.MeshLambertMaterial({color:0xb9b6a4}),new THREE.MeshLambertMaterial({map:new THREE.CanvasTexture(cv)}),new THREE.MeshLambertMaterial({color:0xb9b6a4})]);e.position.set(-.50,-.0920,-8.455);root.add(e);
    const bm=new THREE.MeshPhongMaterial({color:0xb09040,specular:0x888060,shininess:40});for(const s of[-1,1]){const d=new THREE.Mesh(new THREE.CylinderGeometry(.0028,.0008,.11,6).rotateX(Math.PI/2),bm);d.position.set(-.795,-.090,-8.50+s*.010);d.rotation.y=s*.18;root.add(d);}}}
const kjUV=(c,x,y)=>{const u=(x-c.x0)*c.k0+c.W*c.px,v=c.H*c.py-(y-c.y0)*c.k0;return[u,v];};
function kjFit(c){let a=1e9,b=-1e9,d=1e9,e=-1e9;for(const p of rpts){a=Math.min(a,p.x);b=Math.max(b,p.x);d=Math.min(d,p.y);e=Math.max(e,p.y);}const mx=DE?.10:.16,my=DE?.2:.20;c.k0=Math.min(c.W*(1-2*mx)/Math.max(20,b-a),c.H*(1-2*my)/Math.max(20,e-d));c.x0=(a+b)/2;c.y0=(d+e)/2;c.px=.5;c.py=DE?.5:.56;}
function kjPt(c,s,o){const p=routeAt(s),[u,v]=kjUV(c,p.x,p.y);return kjXY(c,u,v,o);}
function kjXY(c,u,v,o){return o.copy(c.o).addScaledVector(c.bx,(u/c.W-.5)*c.w).addScaledVector(c.by,(.5-v/c.H)*c.h);}
function kjDraw(c){const g=c.cv.getContext('2d'),W=c.W,H=c.H,X=(x,y)=>kjUV(c,x,y),z=W/620;g.setLineDash([]);g.fillStyle='#d5dcd6';g.fillRect(0,0,W,H);
  LAND.forEach(p=>{g.beginPath();p.forEach((q,i)=>{const [u,v]=X(q[0],q[1]);i?g.lineTo(u,v):g.moveTo(u,v);});g.closePath();g.fillStyle='#e6dcb8';g.fill();g.strokeStyle='#7a6a48';g.lineWidth=2.2*z;g.stroke();});
  g.strokeStyle='rgba(70,90,110,.33)';g.lineWidth=1;for(let i=0;i<=10;i++){g.beginPath();g.moveTo(W*i/10+7,0);g.lineTo(W*i/10-7,H);g.stroke();}for(let i=0;i<=8;i++){g.beginPath();g.moveTo(0,H*i/8);g.lineTo(W,H*i/8);g.stroke();}
  AFS.forEach(a=>{const [u,v]=X(a.x,a.y);if(u<0||v<0||u>W||v>H)return;g.strokeStyle='rgba(176,40,30,.75)';g.lineWidth=1.6*z;g.beginPath();g.arc(u,v,6*z,0,7);g.moveTo(u-9*z,v);g.lineTo(u+9*z,v);g.stroke();});
  const line=(a,b,st,w,ds)=>{if(b<=a)return;g.strokeStyle=st;g.lineWidth=w;g.setLineDash(ds||[]);g.beginPath();const S=[a,...rcum.filter(q=>q>a&&q<b),b];S.forEach((q,i)=>{const p=routeAt(q),[u,v]=X(p.x,p.y);i?g.lineTo(u,v):g.moveTo(u,v);});g.stroke();g.setLineDash([]);};
  line(0,routeL,'rgba(40,70,150,.75)',2.4*z,[9*z,6*z]);line(0,c.s,'#1b1b20',4*z);line(c.s,c.a,'rgba(30,30,36,.75)',2*z);
  g.font=`italic ${15*z}px Georgia,serif`;g.fillStyle='#1b1b20';for(const f of c.F){const p=routeAt(f.s),[u,v]=X(p.x,p.y),r=6*z;g.strokeStyle='#1b1b20';g.lineWidth=2*z;g.beginPath();g.moveTo(u-r,v-r);g.lineTo(u+r,v+r);g.moveTo(u+r,v-r);g.lineTo(u-r,v+r);g.stroke();g.fillText(f.t.slice(0,f.n===undefined?9:f.n),u+9*z,v+(f.d||-7)*z);}
  const T=rpts[2],B=rpts[0],[tu,tv]=X(T.x,T.y),[bu,bv]=X(B.x,B.y);g.strokeStyle='#b0241c';g.lineWidth=3*z;g.beginPath();g.moveTo(tu,tv-12*z);g.lineTo(tu+11*z,tv+8*z);g.lineTo(tu-11*z,tv+8*z);g.closePath();g.stroke();g.strokeStyle='#24569a';g.beginPath();g.arc(bu,bv,8*z,0,7);g.stroke();
  g.font=`bold ${14*z}px Georgia,serif`;const nm=(TGT[mis.t].n||'').split(' ').slice(0,2).join(' ').toUpperCase();g.fillStyle='#8a1c16';g.fillText(nm,clamp(tu-20*z,4,W-g.measureText(nm).width-6),tv+(tv>H*.75?-20:28)*z);g.fillStyle='#24569a';g.fillText(DE?'LILLE':'BASE',clamp(bu-22*z,4,W-60*z),bv+(bv>H*.8?-14:26)*z);
  g.fillStyle='rgba(60,50,30,.75)';g.font=`${12*z}px Georgia,serif`;if(!DE){g.fillText('NORTH SEA AND CHANNEL · 1:2 000 000',12,H-12);}g.strokeStyle='rgba(60,50,30,.6)';g.lineWidth=2;g.strokeRect(5,5,W-10,H-10);c.tx.needsUpdate=true;}
const kjNow=()=>{if(state!=='play')return state==='landing'?routeL:0;return clamp(rs,0,routeL);};
const kjClk=()=>{const m=9*60+20+Math.floor(kjNow()/Math.max(1,routeL)*330);return String(Math.floor(m/60)).padStart(2,'0')+String(m%60).padStart(2,'0');};
function kjMap(){if(!rpts||!rpts.length||!mis||!rcum)return;for(const c of KJ.ch){if(c.k!==mis||c.L!==routeL){c.k=mis;c.L=routeL;c.F=[];c.s=c.a=kjNow();kjFit(c);kjDraw(c);}
    /* tiada orang melukis (POV lain, atau Karl): kemas kini senyap bila tertinggal jauh */
    if(kjNow()-c.s>routeL*(DE?.03:.06)&&!c.w8){c.s=kjNow();c.a=Math.max(c.a,c.s);c.F.push({s:c.s,t:kjClk(),d:c.F.length%2?18:-7});kjDraw(c);}}}
/* mata pensel: fasa lukis garisan, tanda dan masa; fasa kedua garis ke titik seterusnya */
function kjPlot(R,g,o,t){const c=KJ.ch[0];if(!c||!c.k||c.k!==mis){o.y=-.094;return;}c.w8=1;c.wt=KRON.t;const nw=kjNow();
  if(R.lk===0){if(!(c.ps>=0)||g<.05){c.ps=c.s;c.dn=0;}const u=kjS(.8,2.7,g),s=c.ps+(nw-c.ps)*u;kjPt(c,s,o);
    if(g<2.7){if(g>.8&&(c.dt=(c.dt||0)+1)%7===0){c.s=Math.max(c.s,s);kjDraw(c);}}
    else{if(!c.dn){c.dn=1;c.s=nw;const l=c.F[c.F.length-1];if(l&&Math.abs(l.s-nw)<routeL*.012)c.F.pop();c.F.push({s:nw,t:kjClk(),n:0,d:c.F.length%2?18:-7});kjDraw(c);}
      const f=c.F[c.F.length-1],n=Math.min(4,Math.floor((g-2.9)/.32)+1);if(f&&f.n!==undefined&&n>f.n){f.n=n;kjDraw(c);}const p=routeAt(nw),[a,b]=kjUV(c,p.x,p.y);kjXY(c,a+10+clamp((g-2.9)/1.3,0,1)*34,b+(f?f.d:0)-5+4*Math.sin(t*19),o);}}
  else{const f=c.F[c.F.length-1];if(f)f.n=undefined;const nx=(rcum.find(q=>q>nw+2)||routeL),u=kjS(.6,3.0,g),s=nw+(nx-nw)*Math.min(1,u);kjPt(c,s,o);if(g>.6&&(c.dt=(c.dt||0)+1)%7===0){c.a=Math.max(c.a,s);kjDraw(c);}}
  o.y=-.0935;}
/* ---- tangan ---- */
function kjIns(R,x,y,z,d,h){const e=R.k===4?R.p:R.eye;_kjI.set(x-e.x,0,z-e.z).normalize();_kjI.multiplyScalar(d).add(e);_kjI.y-=h;return _kjI;}
const kjL=(o,a,b,t)=>o.copy(a).lerp(b,t);
/* pulangkan true bila tangan ditentukan di sini: _kjM tangan utama, _kjO sebelah lagi */
function kjHands(R,ac,q,dt){if(!KJ.ok)return false;if(DKH[ac])return dkHands(R,ac,q);const g=R.lt,H=q[3],k=R.k,pov=RUT.on&&RUT.k===k,snd=(id,at,f)=>{if(g>=at&&!(R.ks&id)){R.ks=(R.ks||0)|id;if(pov&&g<at+.4)f();}};if(g<.12)R.ks=0;R.kl=(ac==='belt'||ac==='drum')&&g>2.8&&g<7;R.nt=R.nt||new THREE.Vector3();
  if(ac==='dua'){const m=q[5]?Math.sin(R.lt*2.6)*q[5]:0;_kjM.set(H[0],H[1]+m,H[2]);_kjO.set(q[6][0],q[6][1]-m,q[6][2]);return true;}
  if(ac==='lap'){const y=R.by||0,e=R.eye,fx=-Math.sin(y),fz=-Math.cos(y),h=H[0],b=.006*Math.sin(R.lt*5);_kjM.set(e.x+fx*h+Math.cos(y)*H[2],e.y-H[1]+b,e.z+fz*h-Math.sin(y)*H[2]);_kjO.set(e.x+fx*h-Math.cos(y)*H[2],e.y-H[1]-b,e.z+fz*h+Math.sin(y)*H[2]);return true;}
  if(ac==='count'){const L=q[6],n=L.length,e=q[1]/n,i=Math.min(n-1,Math.floor(g/e)),u=(g-i*e)/e,a=L[Math.max(0,i-1)],b=L[i],m=i?kjS(0,.42,u):1;_kjM.set(a[0]+(b[0]-a[0])*m,a[1]+(b[1]-a[1])*m,a[2]+(b[2]-a[2])*m);_kjM.x-=Math.sign(_kjM.x)*.05*Math.sin(Math.PI*kjS(0,.45,u));R.nt.set(b[0],b[1],b[2]);if(R.ci!==i){R.ci=i;if(pov)noiseBurst(.03,'bandpass',1500,900,.05);}return 1;}
  if(ac==='torch'){const s=Math.sin(g*1.5),f=q[0],e=R.eye;R.nt.set(f[0],f[1]+.16*Math.cos(g*1.1),f[2]+.30*s);_kjM.set(H[0],H[1],H[2]);_kjC.copy(R.nt).sub(e).normalize();_kjA.set(_kjC.z,0,-_kjC.x).normalize();_kjO.copy(e).addScaledVector(_kjC,.30).addScaledVector(_kjA,.15);_kjO.y-=.20;R.tch=KRON.t;return true;}
  if(ac==='belt'){const b=KJ.B[k];if(!b)return false;b.t=KRON.t;const mx=(b.hx+b.fx)/2,zm=(b.z[0]+b.z[1])/2,zO=k===2?b.z[1]-.03:b.z[0]+.03,zM=k===2?b.z[0]+.07:b.z[1]-.07,w=b.fx-b.hx,sg=Math.sign(w);
    if(g<.15){b.bad=UT.on&&UT.id==='lnk'?+RWT.ls.some(Boolean):smBad(k,.4);b.bi=-1;b.off=b.bad?.020:0;}
    b.aT=kjS(1.0,2.0,g)*(1-kjS(9.0,9.8,g))*1.72;b.a=b.aT;
    const lx=b.hx+w*Math.cos(b.a),ly=b.y+Math.abs(w)*Math.sin(b.a);
    /* tangan kedua: tepi tutup -> bibir peti -> peluru senget -> tepi tutup */
    const rim=_kjA.set(b.fx+sg*.004,b.y+.012,zO),I=kjIns(R,mx,0,zm,k===4?.31:.33,k===4?.20:.19);if(k!==4)I.x=clamp(I.x,-.60,.60);if(k===4)b.D.set(I.x-R.p.x,0,I.z-R.p.z);else b.D.set(I.x-R.eye.x,0,I.z-R.eye.z);b.D.normalize();const rx=-b.D.z*.115,rz=b.D.x*.115;
    if(g<1.7||g>8.7){_kjO.set(lx+sg*.012,ly+.004,zO);if(g>8.7&&g<9.1)_kjO.lerp(rim,1-kjS(8.7,9.1,g));}else{_kjC.set(lx+sg*.012,ly+.004,zO);kjL(_kjO,_kjC,rim,kjS(1.7,2.3,g));}
    {const e=kjS(2.7,3.6,g)*(1-kjS(6.8,7.6,g));if(e>0){_kjC.set(I.x-rx,I.y+.010*Math.sin(g*2.1+.6),I.z-rz);_kjO.lerp(_kjC,e);}}
    const f=kjS(4.7,5.2,g)*(1-kjS(5.8,6.3,g));b.pu=f>.02;if(f>0&&b.bi>=0){_kjC.copy(b.bp);_kjC.y+=.010;_kjO.lerp(_kjC,f);}
    /* tangan utama: ambil tali peluru, angkat ke mata, simpan, ratakan */
    I.x+=rx;I.z+=rz;const inb=_kjP.set(mx,b.y-.028,zM),hov=_kjC.set(mx+sg*.06,b.y+.13,zM);
    if(g<2.1)kjL(_kjM,hov,inb,kjS(1.75,2.1,g));else if(g<6.8){kjL(_kjM,inb,I,kjS(2.5,3.6,g));if(g>3.6){_kjM.y+=.012*Math.sin(g*2.1);_kjM.z+=.016*Math.sin(g*1.5);}}else if(g<7.9)kjL(_kjM,I,inb,kjS(6.8,7.8,g));else if(g<8.6){_kjM.copy(inb);_kjM.y+=.045*Math.abs(Math.sin((g-7.9)*6.5));_kjM.z+=(g-7.9)*.06*(k===2?1:-1);}else{kjL(_kjM,inb,hov,kjS(8.6,9.0,g));if(g>9.7){_kjP.set(mx,b.y+.004,zM);_kjM.lerp(_kjP,kjS(9.7,10.0,g));}}
    b.on=g>2.35&&g<7.85;if(g>5.2&&g<6.2)b.off=(b.bad?.020:0)*(1-kjS(5.55,5.75,g));
    R.nt.copy(g<2?_kjA.set(lx,ly,zm):g<7.9?(g>3.1&&g<7?_kjA.set(b.P.x-rx,b.P.y-.02,b.P.z-rz):_kjM):g<9.2?_kjA.set(mx,b.y,zm):_kjA.set(lx,ly,zm));
    snd(1,1.15,()=>noiseBurst(.35,'bandpass',500,260,.09));snd(2,2.6,()=>kjRat(5));snd(4,3.3,()=>kjRat(4));snd(8,5.6,()=>{sfxClunk(b.bad?.16:.07);});snd(16,7.2,()=>kjRat(6));snd(32,9.75,()=>sfxClunk(.35));snd(128,10.15,()=>sfxClunk(.12));
    if(g>6.2&&!(R.ks&64)){R.ks|=64;const s=STN[k];if(s)s.ck=mt;if(!(UT.on&&UT.id==='lnk')&&!RWT.lb[k]||!pov||R.cur!==RWT.tl?.[1])smLk0(k);if(state==='play')rutSay(kjSay(k,b.bad),pov?6:120);}return true;}
  if(ac==='susur'){const u=.10+.44*kjS(.3,2.6,g);if(!tlAt(k,u,_kjM))return false;_kjM.y+=.012;R.nt.copy(_kjM);snd(1,.6,()=>kjRat(3));snd(2,1.5,()=>kjRat(4));return 1;}
  if(ac==='drum'){const d=KJ.D[k];if(!d)return false;d.t=KRON.t;const I=kjIns(R,d.c.x,0,d.c.z,.37,.19);I.x=clamp(I.x,-.56,.56);const o=_kjP.copy(d.c);o.x-=d.s*.17;const p=d.q=d.q||new THREE.Vector3();
    if(g<.15)d.bad=UT.on&&UT.id==='lnk'?+RWT.ls.some(Boolean):smBad(k,.35);
    if(g<1.1)p.copy(d.c);else if(g<1.7)kjL(p,d.c,o,kjS(1.1,1.7,g));else if(g<6.9)kjL(p,o,I,kjS(1.7,2.6,g));else if(g<7.9)kjL(p,I,o,kjS(6.9,7.9,g));else kjL(p,o,d.c,kjS(7.9,8.5,g));
    const sk=kjS(4.2,4.4,g)*(1-kjS(5.2,5.4,g));p.y+=.018*sk*Math.sin(g*21);
    d.r=kjS(1.7,2.6,g)*(1-kjS(6.9,7.9,g));d.w=d.r*Math.PI/2;d.o=d.r*.8*Math.sin((g-2.7)*2.1)*kjS(2.7,3.0,g)*(1-kjS(3.9,4.2,g));
    const f=g>1.0&&g<8.6;_kjM.copy(p);_kjM.y+=.070;_kjM.x-=d.s*.012;_kjO.copy(p);_kjO.x-=d.s*.086;_kjO.y-=.012;{const h=q[4]===1?-1:1;_kjC.copy(p);_kjC.z-=.112;_kjC.y-=.018;_kjM.lerp(_kjC,d.r*(h*d.s<0?1:1));_kjC.z+=.224;_kjO.lerp(_kjC,d.r);}
    const ta=kjS(5.4,5.7,g)*(1-kjS(6.4,6.8,g));if(ta>0){_kjC.copy(p);_kjC.x-=d.s*.030;_kjC.y+=.075+.035*Math.abs(Math.cos((g-5.7)*7));_kjO.lerp(_kjC,ta);}
    d.on=f;R.nt.copy(p);snd(1,1.1,()=>sfxClunk(.12));snd(2,4.35,()=>kjRat(7));snd(4,5.75,()=>sfxClunk(.10));snd(8,6.2,()=>sfxClunk(.10));snd(16,8.45,()=>sfxClunk(.28));
    if(g>6.4&&!(R.ks&64)){R.ks|=64;const s=STN[k];if(s)s.ck=mt;if(!(UT.on&&UT.id==='lnk')&&!RWT.lb[k]||!pov||R.cur!==RWT.tl?.[1])smLk0(k);if(state==='play')rutSay(kjSay(k,d.bad),pov?6:120);}return true;}
  return false;}
function kjRat(n){for(let i=0;i<n;i++)setTimeout(()=>noiseBurst(.025,'bandpass',3400+Math.random()*1500,2200,.05),i*55+Math.random()*30);}
/* tangan sudah diselesaikan: letak barang pada tapak tangan sebenar */
function kjAfter(R,ac,q){if(!KJ.ok)return;const k=R.k;R.G.updateMatrixWorld(true);
  if(ac==='belt'&&KJ.B[k]&&KJ.B[k].on){const b=KJ.B[k];kbPalm(R,1,b.P);kbPalm(R,0,_kjC).sub(b.P);if(R.lt<3.55||R.lt>6.85||_kjC.length()>.34){_kjC.set(b.D.z*.05,0,-b.D.x*.05);b.Q.lerp(_kjC,.12);}else if(!b.pu)b.Q.lerp(_kjC,.25);}
  if(ac==='drum'&&KJ.D[k]){const d=KJ.D[k];if(d.on){d.p.copy(d.q);if(d.r>.05){kbPalm(R,q[4]===1?0:1,_kjC);_kjC.y+=.018;_kjC.z+=.112;_kjC.sub(d.p);if(_kjC.length()<.25)d.p.addScaledVector(_kjC,d.r*.9);}}}
  if(ac==='torch'){KJ.tR=R;}}
/* setiap bingkai: tutup menutup sendiri dan barang pulang bila kerja terputus (pejuang datang) */
function kjStep(dt){if(!INT.g||!KRON.v||!ACT.length)return;if(!KJ.ok)kjInit();const t=KRON.t,vis=!!(P.m.userData.intM&&P.m.userData.intM.visible);KJ.root.visible=vis;if(!vis)return;
  for(const c of KJ.ch){c.m.material.color.copy(INT.m[0].color).multiplyScalar(DE?.80:.88);}for(const c of KJ.ch)if(c.w8&&t-c.wt>.5)c.w8=0;if((KJ.mt=(KJ.mt||0)-dt)<0){KJ.mt=1;kjMap();}
  for(const k in KJ.B){const b=KJ.B[k],on=t-b.t<.1;if(!on){b.on=false;if(b.l<.02)b.a=Math.max(0,b.a-dt*3.2);}b.l+=clamp((b.on?1:0)-b.l,-dt*(on?6:2.6),dt*6);b.mt.color.copy(INT.m[0].color);b.lid.rotation.z=-Math.sign(b.hx)*b.a;const op=b.a>.02;b.in.visible=op;if(!op)continue;
    const mx=(b.hx+b.fx)/2,y=b.y-.034,z0=b.z[0]+.022,z1=b.z[1]-.022;let n=0;const put=(x,yy,z,ry,ox)=>{if(n>95)return;_kje.set(0,ry,0);_kjq.setFromEuler(_kje);_kjC.set(ox||0,0,0).applyQuaternion(_kjq);_kjC.x+=x;_kjC.y+=yy;_kjC.z+=z;_kjm.compose(_kjC,_kjq,_kjs);for(const m of b.im)m.setMatrixAt(n,_kjm);n++;};
    const tip=b.fx-b.hx>0?Math.PI:0;for(let z=z0;z<=z1+.001;z+=.0212)put(mx,y-(n%2)*.003,z,tip);
    const Ak=krAct(+k);if(b.l>.02&&Ak&&(Ak.G.visible||!on)){const e=b.l*b.l*(3-2*b.l),zc=(z0+z1)/2,sM=b.D.x>0?1:-1,ya=Math.atan2(-b.D.z,b.D.x);b.bi=-1;   /* tali: kotak -> tangan kanan -> terbentang -> tangan kiri -> kotak */
      const V=[[mx,y+.012,sM>0?z1-.02:z0+.02],[mx+(b.P.x-mx)*e,y+.02+(b.P.y-y-.02)*e,zc+(b.P.z-zc)*e],[mx+(b.P.x+b.Q.x-mx)*e,y+.02+(b.P.y+b.Q.y-y-.02)*e,zc+(b.P.z+b.Q.z-zc)*e],[mx,y+.012,sM>0?z0+.02:z1-.02]];
      const dr=angD(ya,tip);for(let s=0;s<3;s++){const A=V[s],B=V[s+1],L=Math.hypot(A[0]-B[0],A[1]-B[1],A[2]-B[2]),m=Math.min(28,Math.max(1,Math.round(L/.0222)));
        for(let i=0;i<m;i++){const u=i/m,v=s===1?1:s?1-u:u,sg=(s===1?.022:.045)*e*4*u*(1-u),x=A[0]+(B[0]-A[0])*u,yy=A[1]+(B[1]-A[1])*u-sg,z=A[2]+(B[2]-A[2])*u,r=tip+dr*v*e,bd=s===1&&i===(m>>1);if(bd){b.bi=n;b.bp.set(x-Math.cos(r)*.045,yy,z+Math.sin(r)*.045);}
          put(x,yy,z,r,bd?-b.off:0);}}}
    for(const m of b.im){m.count=n;m.instanceMatrix.needsUpdate=true;}}
  for(const k in KJ.D){const d=KJ.D[k];if(t-d.t>.1||!d.on){d.on=false;d.r=(d.r||0)*Math.exp(-6*dt);d.w=(d.w||0)*Math.exp(-6*dt);d.o=(d.o||0)*Math.exp(-6*dt);d.p.lerp(d.c,1-Math.exp(-6*dt));if(d.p.distanceToSquared(d.c)<1e-6)d.p.copy(d.c);}d.g.position.copy(d.p);d.g.rotation.set(0,d.w||0,d.o||0,'ZYX');d.mt.color.copy(INT.m[0].color).multiplyScalar(1+.45*(d.r||0));}
  {const R=KJ.tR,on=R&&t-R.tch<.1;KJ.to.visible=!!on;if(on){kbPalm(R,0,_kjA);KJ.to.position.copy(_kjA);_kjC.copy(R.nt);R.W.localToWorld(_kjC);KJ.to.up.set(0,1,0);_kjm.lookAt(_kjA,R.nt,KJ.to.up);KJ.to.quaternion.setFromRotationMatrix(_kjm);KJ.to.updateMatrix();_kjC.copy(R.nt).sub(_kjA).normalize();LMU.uTd.value.copy(_kjC);LMU.uTo.value.set(_kjA.x+_kjC.x*.10,_kjA.y+_kjC.y*.10,_kjA.z+_kjC.z*.10,.95+.05*Math.sin(t*31));}else LMU.uTo.value.w=0;}}
function kjSay(k,bad){if(DE)return bad?{2:'Zeke: One drum had a stiff spring. I marked it for last.',3:'Eddie: One drum was loose on its spring. Wound it up again.'}[k]:{2:'Zeke: Left drums are full and dry.',3:'Eddie: Right drums are full. Springs are good.'}[k];const w={2:'Zeke',3:'Eddie',4:'Walt'}[k];return bad?{2:'Zeke: Found a bad link in my belt. Fixed it.',3:'Eddie: One round was sitting crooked. It is straight now.',4:'Walt: Had a short round in the tail belt. She will feed now.'}[k]:{2:'Zeke: Left waist belts are clean. No bad links.',3:'Eddie: Right waist ammo checked. Belts are running free.',4:'Walt: Tail ammo checked. Both belts look good.'}[k];}
/* peluru yang baru diperiksa kurang tersekat (empat minit) */
const kjJam=s=>s&&s.ck!==undefined&&mt-s.ck<240&&mt>=s.ck?.5:1;
/* ada orang lalu di lorong sempit: penembak beranjak ke dinding bagi laluan */
function kjSide(R,dt){const k=R.a.k;if(R.tch!==undefined){const w=KRON.t-R.tch<.15&&R.nt?-Math.sign(R.nt.x)*.12:0;R.tqx=(R.tqx||0)+clamp(w-(R.tqx||0),-dt*.35,dt*.35);if(k<2||k>3)return R.tqx;}   /* menyuluh: kepala beralih ke celah supaya tiang tidak menutup rak */
  if(k!==2&&k!==3)return 0;if(R.st&&R.st.dk&&R.w>.02){R.sq=(R.sq||0)*(1-Math.min(1,dt*3));R.psd=(R.psd||0)*(1-Math.min(1,dt*3));return(k===2?-1:1)*(DE?.12:.09)*R.sq*R.sq*(3-2*R.sq)*(1-R.w);}let w=0;for(const A of ACT){if(A.a.fx||A.a.bl||A.a.k===RUT.k&&RUT.on)continue;if(Math.abs(A.p.z-R.p.z)<.62&&(A.mv||Math.abs(A.p.z-R.p.z)<.40))w=1;}if(RUT.on&&!RUT.a.fx&&!RUT.a.bl&&Math.abs(RUT.p.z-R.p.z)<.62)w=1;if(R.gun||DE&&R.p.z>.05)w=0;R.sq=(R.sq||0)+clamp(w-(R.sq||0),-dt*1.6,dt*2.6);const e=R.sq*R.sq*(3-2*R.sq);/* He 111: senapang beam menjulur ke lorong; di tengah lorong ada bukaan gondola, jadi kaki kekal di tepi dan badan atas sahaja condong mengelak popor (krPose, R.tlt) */
  let ps=0;if(DE&&(!R.gun||R.mv||R.w<.9||Math.abs(R.to-R.s)>.08)){const z=-Math.min(R.p.z,R.G.position.z);ps=.36*kjS(.26,.42,z)*(1-kjS(1.04,1.20,z));}else if(krFet(R))ps=.24;R.psd=(R.psd||0)+clamp(ps-(R.psd||0),-dt*.7,dt*2.8);return (k===2?-1:1)*(DE?.12:.09)*e;}
/* urusan segera (kawan cedera, api, hantar barang): yang sedang di peti peluru balik ke senapang supaya laluan kosong */
function kjClear(R){const L=rutCv(R.a),z1=L.cv.getPointAt(clamp(L.tot?R.to/L.tot:0,0,1),_kjA).z,a=Math.min(R.p.z,z1)-.5,b=Math.max(R.p.z,z1)+.5;for(const A of ACT)if(A!==R&&A.a.fx&&(A.a.k===2||A.a.k===3)&&A.cur&&A.cur[0]!=='gun'&&!(RUT.on&&RUT.k===A.a.k)&&A.p.z>a&&A.p.z<b)rutTask(krRest(A.a.k),A);}
/* baru diperiksa: tidak perlu periksa lagi buat sementara */
function kjCool(a,L){if(a.k>4||a.k<2)return L;if(a.k<4&&L.some(t=>t[5]==='sapu')&&(btBrass(a.k)<14||state!=='play'))L=L.filter(t=>t[5]!=='sapu');const s=STN[a.k];return s&&s.ck!==undefined&&mt>=s.ck&&mt-s.ck<110?L.filter(t=>t[0]!=='box'):L;}
