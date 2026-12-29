/* ---------- RUANG BOM: pintu berengsel (kulit asal dipotong ikut sempadan pintu), bom jatuh satu-satu dari rak sebenar ----------
   Lubang pintu: serpihan badan dalam sempadan pintu dibuang di shader (uBay); panel pintu = potongan kulit yang sama, jadi bila tutup tiada beza langsung. */
const BAYZ=DE?[-5.14,-3.80]:LB4?[-4.34,-.72]:[-4.34,-2.12];   /* B-24: dua petak bom */
/* engsel: [x engsel, x tepi dalam, arah putar]. B-17: dua daun berengsel di tepi luar. He 111: dua pasang di bawah setiap barisan sel ESAC */
const BAYL=DE?[[-.74,-.565,-1],[-.385,-.565,1],[.385,.565,-1],[.74,.565,1]]:[[-.64,0,-1],[.64,0,1]];
const BAY={g:null,left:0,tot:0,cum:null,geo:null,cen:null,close:0,said:0,hung:null,dk:null,wq:0};
function bayClip(geo){   /* potong segi tiga badan kepada kotak daun; kembalikan daun dengan kumpulan bahan asal */
  const P=geo.attributes.position,I=geo.index.array,ks=Object.keys(geo.attributes),off={};let st=0;for(const k of ks){off[k]=st;st+=geo.attributes[k].itemSize;}
  const rd=i=>{const a=new Float32Array(st);for(const k of ks){const A=geo.attributes[k],n=A.itemSize,s=A.normalized?1/(A.array.BYTES_PER_ELEMENT===1?127:32767):1;for(let c=0;c<n;c++)a[off[k]+c]=A.array[i*n+c]*(k==='uv'&&A.normalized?1/65535:s);}return a;},po=off.position,yb=DE?-.62:-.95;
  return BAYL.map(([hx,ix,dr])=>{const x0=Math.min(hx,ix),x1=Math.max(hx,ix),out=[],gs=[];
    const pl=[a=>a[po]-x0,a=>x1-a[po],a=>a[po+2]-BAYZ[0],a=>BAYZ[1]-a[po+2],a=>yb-a[po+1]];
    for(const gr of geo.groups){const s0=out.length;for(let t=gr.start;t<gr.start+gr.count;t+=3){const v=[I[t],I[t+1],I[t+2]];if(v[0]===v[1])continue;
        const X=v.map(q=>P.getX(q)),Y=v.map(q=>P.getY(q)),Z=v.map(q=>P.getZ(q));if(Math.min(...Y)>yb||Math.max(...X)<x0||Math.min(...X)>x1||Math.max(...Z)<BAYZ[0]||Math.min(...Z)>BAYZ[1])continue;
        let pg=v.map(rd);for(const f of pl){const n=[];for(let k=0;k<pg.length;k++){const a=pg[k],b=pg[(k+1)%pg.length],da=f(a),db=f(b);if(da>=0)n.push(a);if(da*db<0){const u=da/(da-db);n.push(a.map((q,j)=>q+(b[j]-q)*u));}}pg=n;if(pg.length<3)break;}
        for(let k=1;k+1<pg.length;k++)out.push(pg[0],pg[k],pg[k+1]);}
      if(out.length>s0)gs.push([s0,out.length-s0,gr.materialIndex]);}
    let hy=-9;for(const a of out)if(Math.abs(a[po]-hx)<.03)hy=Math.max(hy,a[po+1]);if(hy<-5)hy=-1.1;
    const g=new THREE.BufferGeometry();for(const k of ks){const n=geo.attributes[k].itemSize,r=new Float32Array(out.length*n);out.forEach((a,i)=>{for(let c=0;c<n;c++)r[i*n+c]=a[off[k]+c]-(k==='position'?(c===0?hx:c===1?hy:0):0);});g.setAttribute(k,new THREE.BufferAttribute(r,n));}
    gs.forEach(q=>g.addGroup(...q));g.computeBoundingSphere();
    /* kulit dalam + rusuk */
    const p=[],n=[],c=[],Q=g.attributes.position,N=g.attributes.normal,col=DE?[.25,.28,.21]:[.30,.34,.19];
    for(let i=0;i<Q.count;i+=3)for(const j of[0,2,1]){const q=i+j,nx=N.getX(q),ny=N.getY(q),d=.022;p.push(Q.getX(q)-nx*d,Q.getY(q)-ny*d,Q.getZ(q));n.push(-nx,-ny,-N.getZ(q));c.push(...col);}
    const yAt=x=>{let b=9,y=0;for(let i=0;i<Q.count;i++){const d=Math.abs(Q.getX(i)-x);if(d<b){b=d;y=Q.getY(i);}}return y;},rib=(xa,xb,z,w,h)=>{const M=new THREE.BoxGeometry(1,h,w).toNonIndexed(),q=M.attributes.position,m=M.attributes.normal,ya=yAt(xa),yb2=yAt(xb);for(let i=0;i<q.count;i++){const u=q.getX(i)+.5;p.push(xa+(xb-xa)*u,ya+(yb2-ya)*u+.03+q.getY(i),z+q.getZ(i));n.push(m.getX(i),m.getY(i),m.getZ(i));c.push(col[0]*.78,col[1]*.78,col[2]*.78);}};
    const L=ix-hx,ns=DE?1:3,nz=DE?6:LB4?14:8;for(let k=0;k<nz;k++){const z=BAYZ[0]+.03+(BAYZ[1]-BAYZ[0]-.06)*k/(nz-1);for(let s=0;s<ns;s++)rib(L*(s+.04)/ns,L*(s+.98)/ns,z,.022,.04);}
    for(const u of[.05,.96])rib(L*u-.012*Math.sign(L),L*u+.012*Math.sign(L),(BAYZ[0]+BAYZ[1])/2,BAYZ[1]-BAYZ[0],.045);
    const gi=new THREE.BufferGeometry();gi.setAttribute('position',new THREE.Float32BufferAttribute(p,3));gi.setAttribute('normal',new THREE.Float32BufferAttribute(n,3));gi.setAttribute('color',new THREE.Float32BufferAttribute(c,3));gi.computeBoundingSphere();
    return {g,gi,hx,hy,dr};});}
const bayIn=new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide}),bayBk=new THREE.MeshBasicMaterial({color:0x10120c,side:THREE.BackSide});
function bayDoors(m){const u=m.userData;if(u.bayD)return u.bayD;const H=DE?HE.hull:GLB.hull;if(!H||!H.g.index)return null;if(!BAY.g)BAY.g=bayClip(H.g);
  const G=new THREE.Group();G.userData.lv=[];const mt=m.children[0].material;for(const o of BAY.g){const p=new THREE.Group();p.position.set(o.hx,o.hy,0);p.add(new THREE.Mesh(o.g,mt),new THREE.Mesh(o.gi,bayIn));p.userData.dr=o.dr;G.add(p);G.userData.lv.push(p);}
  const x=DE?.80:.66,b=new THREE.Mesh(new THREE.BoxGeometry(x*2,1.6,BAYZ[1]-BAYZ[0]+.1),bayBk);b.position.set(0,-.24,(BAYZ[0]+BAYZ[1])/2);G.add(b);G.userData.bx=b;m.add(G);return u.bayD=G;}
/* ---- bom dari dalaman (kumpulan 1): dipecahkan ikut sebiji, disusun ikut giliran jatuh ---- */
function bayBombs(){const g=INT.g;if(BAY.tot||!g||!g.groups[1]||!g.groups[1].count)return;const G=g.groups[1],I=g.index.array,P=g.attributes.position;
  const C=[];if(DE)for(const z of[-3.96,-4.30,-4.64,-4.98])for(const s of[-1,1])C.push([s*.56,-.16,z]);else for(const z of LB4?[-1.49,-3.22]:[-3.22])for(const y of[-.62,-.14,.34])for(const s of[-1,1])C.push([s*.46,y,z]);
  const T=C.map(()=>[]);for(let t=G.start;t<G.start+G.count;t+=3){const v=[I[t],I[t+1],I[t+2]];let x=0,y=0,z=0;for(const q of v){x+=P.getX(q)/3;y+=P.getY(q)/3;z+=P.getZ(q)/3;}let b=9e9,k=0;C.forEach((c,i)=>{const d=DE?Math.hypot(x-c[0],z-c[2]):Math.hypot(x-c[0],y-c[1],LB4?z-c[2]:0);if(d<b){b=d;k=i;}});T[k].push(...v);}
  if(DE){const fl=new Set();T.forEach((L,k)=>L.forEach(q=>{if(fl.has(q))return;fl.add(q);P.setY(q,2*C[k][1]-P.getY(q));P.setZ(q,2*C[k][2]-P.getZ(q));}));P.needsUpdate=true;}   /* SC 250 digantung hidung ke atas dalam sel ESAC */
  let o=G.start;BAY.cum=[0];T.forEach(L=>{I.set(L,o);o+=L.length;BAY.cum.push(o-G.start);});g.index.needsUpdate=true;BAY.st=G.start;BAY.n=G.count;
  BAY.geo=T.map((L,k)=>{const p=[],n=[],c=[],N=g.attributes.normal;for(const q of L){const x=P.getX(q)-C[k][0],y=P.getY(q)-C[k][1],z=(P.getZ(q)-C[k][2]);p.push(x,y,z);n.push(N.getX(q),DE?-N.getY(q):N.getY(q),DE?-N.getZ(q):N.getZ(q));const a=DE?-y:z,r=Math.hypot(x,DE?z:y),ye=DE?(a>.30&&a<.42&&r<.14):(a<-.36&&a>-.50&&r>.05);c.push(...(ye?[.48,.36,.06]:DE?[.21,.23,.19]:[.18,.20,.105]));}
    const G2=new THREE.BufferGeometry();G2.setAttribute('position',new THREE.Float32BufferAttribute(p,3));G2.setAttribute('normal',new THREE.Float32BufferAttribute(n,3));G2.setAttribute('color',new THREE.Float32BufferAttribute(c,3));G2.computeBoundingSphere();return G2;});
  BAY.cen=C;BAY.tot=C.length;}
const bayBM=new THREE.MeshPhongMaterial({vertexColors:true,side:THREE.DoubleSide,shininess:18,specular:0x1c1c18});
const bayLeft=()=>bombDropped||PLN.jet?BAY.left:BAY.tot;
function baySync(){if(!BAY.tot)return;const n=bayLeft(),G=INT.g.groups[1],k=BAY.tot-n;G.start=BAY.st+BAY.cum[k];G.count=BAY.n-BAY.cum[k];INT.m[1].visible=n>0;}
/* satu bom: kedudukan rak -> dunia; jatuh bebas 9.8 dulu, kemudian masa dimampatkan */
function bayBomb(m,k,delay,own,wx){const o={m:new THREE.Mesh(BAY.geo?BAY.geo[k]:bombGeo,BAY.geo?bayBM:bombMat),pos:new V3(),vel:new V3(wx,0,0),delay,own,k,sh:m,t:0,rx:0};o.m.visible=false;o.m.rotation.order='YXZ';scene.add(o.m);bombs.push(o);return o;}
function bayRel(b){const c=BAY.cen?BAY.cen[b.k]:[b.k%2?.3:-.3,-1.3,-4+b.k*.3];b.sh.updateMatrixWorld(true);b.pos.set(c[0],c[1],c[2]);b.sh.localToWorld(b.pos);if(b.own){BAY.left=Math.max(0,b.hb?0:BAY.tot-1-b.k);BAY.last=b;baySync();shake=Math.max(shake,.10);sfxClunk(RUT.on?1:.45);}}
function sfxClunk(v){if(!AC||muted)return;noiseBurst(.05,'bandpass',1500,700,.16*v);noiseBurst(.16,'lowpass',260,70,.34*v);}
function bayStep(dt){   /* pintu: motor elektrik (B-17 kira-kira 5 s dalam game), He 111 lebih pantas */
  const hold=(bombDropped||PLN.jet)&&(BAY.close>0||BAY.hung),tg=rstate==='bomb'&&state==='play'||hold&&state==='play'?1:0,sp=1/(DE?2.6:4.6),was=bayOpen;
  if(state!=='play'){BAY.close=0;BAY.hung=null;}
  bayOpen=clamp(bayOpen+Math.sign(tg-bayOpen)*sp*dt,0,1);if(Math.abs(tg-bayOpen)<sp*dt*1.01)bayOpen=tg;BAYU.value=bayOpen>.004?1:0;
  if(bayOpen!==was&&AC&&!muted){BAY.wq-=dt;if(BAY.wq<=0){BAY.wq=.22;noiseBurst(.3,'bandpass',340+60*bayOpen,320+80*bayOpen,RUT.on?.05:.018);}if((bayOpen===1||bayOpen===0))sfxClunk(RUT.on?.9:.35);}
  if(BAY.close>0){BAY.close-=dt;}
  if(!(GLB.on||HE.on))return;
  for(const m of B17S){const u=m.userData,nr=bayOpen>.004&&m.visible&&m.getWorldPosition(_inV).distanceToSquared(camera.position)<330*330;if(!nr){if(u.bayD)u.bayD.visible=false;continue;}
    const G=bayDoors(m);if(!G)return;G.visible=true;const e=bayOpen*bayOpen*(3-2*bayOpen);for(const p of G.userData.lv){if(LB4){p.scale.x=1-.94*e;p.position.x=p.userData.hx0===undefined?(p.userData.hx0=p.position.x):p.userData.hx0+Math.sign(p.userData.hx0)*.03*e;}else p.rotation.z=p.userData.dr*e*(DE?1.42:1.38);}   /* B-24: pintu tergulung ke tepi badan, tidak tergantung */G.userData.bx.visible=!(u.intM&&u.intM.visible);}}
