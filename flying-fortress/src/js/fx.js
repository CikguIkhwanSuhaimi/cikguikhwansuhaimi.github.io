/* ---------- zarah ---------- */
const KINDS={smoke:{c:0x34332f,add:false,op:.5,pw:1},fire:{c:0xff8a28,add:true,op:.95,pw:1.6},flash:{c:0xfff0c0,add:true,op:1,pw:1},spark:{c:0xffe49a,add:true,op:1,pw:1},oil:{c:0x1a150f,add:false,op:.6,pw:1},trail:{c:0xffffff,add:false,op:.28,pw:1},flak:{c:0x0b0a08,add:false,op:.95,pw:.45},ctr:{c:0xf2f6ff,add:false,op:.2,pw:1},gsm:{c:0xa8a8a0,add:false,op:.32,pw:1},wsp:{c:0xf3f7f8,add:false,op:.72,pw:1.1}};
/* kepulan prosedural: tepi terhakis oleh hingar fraktal dan disinari dari atas (dulu bulatan licin) */
const PUFF=[0,1,2,3,4,5].map(k=>{const sf=k>3?.42:.85;const N=96,c=document.createElement('canvas');c.width=c.height=N;const g=c.getContext('2d'),I=g.createImageData(N,N),R=srand(700+k*13),G=[4,8,16,32].map(n=>{const a=new Float32Array((n+1)*(n+1));for(let i=0;i<a.length;i++)a[i]=R();return[n,a];});
  const f=(u,v)=>{let s=0,w=.5;for(const[n,a]of G){const x=u*n,y=v*n,i=Math.min(n-1,x|0),j=Math.min(n-1,y|0),p=x-i,q=y-j,P=p*p*(3-2*p),Q=q*q*(3-2*q),o=j*(n+1)+i;s+=w*((a[o]*(1-P)+a[o+1]*P)*(1-Q)+(a[o+n+1]*(1-P)+a[o+n+2]*P)*Q);w*=.5;}return s/.9375;};
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){const u=x/(N-1),v=y/(N-1),r=Math.hypot(u-.5,v-.5)*2,n=f(u,v),d=clamp((1-r)*(k>3?1.25:1.5)+(n-.5)*sf*1.25-.10,0,1),e=clamp((f(u,Math.max(0,v-.07))-n)*-1.4+.90-(v-.5)*.22,.62,1),i=(y*N+x)*4;I.data[i]=I.data[i+1]=I.data[i+2]=255*e;I.data[i+3]=255*d*d*(3-2*d)*clamp((1-r)*5,0,1);}
  g.putImageData(I,0,0);return new THREE.CanvasTexture(c);});
const free={add:[],norm:[]};const parts=[];
for(let i=0;i<900;i++){
  const add=i<200;
  const s=new THREE.Sprite(new THREE.SpriteMaterial({map:texSoft,transparent:true,depthWrite:false,blending:add?THREE.AdditiveBlending:THREE.NormalBlending}));
  s.visible=false;scene.add(s);(add?free.add:free.norm).push(s);
}
function spawnPart(kind,x,y,z,vx,vy,vz,size,grow,life,drift){
  const K=KINDS[kind];const pool=K.add?free.add:free.norm;if(!pool.length)return;
  const s=pool.pop();s.material.color.setHex(K.c);if(!K.add)s.material.color.multiplyScalar(1-.80*dkF());s.material.opacity=K.op;s.position.set(x,y,z);s.scale.set(size,size,1);s.visible=true;{const pf=!K.add||kind==='fire',M=pf?PUFF[kind==='trail'||kind==='ctr'?4+((Math.random()*2)|0):(Math.random()*4)|0]:kind==='flash'?texGlow:texSoft;s.material.map=M;s.material.rotation=pf?Math.random()*6.283:0;}const sp=rnd(-.5,.5);
  parts.push({s,vx,vy,vz,age:0,life,size,grow,op:K.op,pw:K.pw,drift,add:K.add,sp:!K.add||kind==='fire'?sp:0,tb:kind==='spark'||kind==='flash'?0:1,kl:kind==='fire'?rnd(1750,2150):kind==='spark'?rnd(2300,2900):0});
}
function updateParts(dt){
  for(let i=parts.length-1;i>=0;i--){
    const p=parts[i];p.age+=dt;
    if(p.age>=p.life){p.s.visible=false;(p.add?free.add:free.norm).push(p.s);parts.splice(i,1);continue;}
    const f=p.age/p.life;
    p.s.position.x+=p.vx*dt;p.s.position.y+=p.vy*dt;p.s.position.z+=(p.vz+p.drift)*dt;
    if(p.tb){/* gelora udara: medan curl, jadi asap berpintal dan bukan bergerak lurus */const q=p.s.position,k=.055,t=p.age*.7,a=Math.sin(q.y*k+t+q.z*k*.6),b=Math.cos(q.x*k-t*.8),c=Math.sin(q.z*k*.8+q.x*k),w=dt*Math.min(2.2,.35+p.age*.35)*2.0;p.vx+=(a-c)*w;p.vy+=(c-b)*w*.7;p.vz+=(b-a)*w*.6;p.s.material.rotation+=p.sp*dt/(1+p.age*.4);}
    const sz=p.size+p.grow*f;p.s.scale.set(sz,sz,1);
    p.s.material.opacity=p.op*Math.pow(1-f,p.pw);
    if(p.kl){/* api dan bunga api menyejuk: kuning -> jingga -> merah malap */const T=p.kl-(p.kl-1050)*Math.pow(f,.75);klCol(T,p.s.material.color).multiplyScalar(clamp(.30+.70*klPow(T,1800),.25,1.15));}
    const dmp=Math.exp(-1.1*dt);p.vx*=dmp;p.vy*=dmp;p.vz*=dmp;
  }
}
function explode(p,size,quiet){
  if(NET.role==='host')netFx('e',p.x,p.y,p.z,size);
  spawnPart('flash',p.x,p.y,p.z,0,0,0,18*size,14*size,0.22,SPEED);dlAdd(p,2.6*Math.min(size,1.4),34*size,2300,.55);
  for(let i=0;i<16;i++){const a=rnd(0,6.283),e=rnd(-1,1),sp=rnd(6,28)*size,q=Math.sqrt(1-e*e);
    spawnPart('fire',p.x,p.y,p.z,Math.cos(a)*q*sp,e*sp,Math.sin(a)*q*sp,rnd(4,9)*size,8*size,rnd(.45,1),SPEED);}
  for(let i=0;i<14;i++){const a=rnd(0,6.283),e=rnd(-1,1),sp=rnd(2,10)*size,q=Math.sqrt(1-e*e);
    spawnPart('smoke',p.x,p.y,p.z,Math.cos(a)*q*sp,e*sp,Math.sin(a)*q*sp,rnd(7,13)*size,14*size,rnd(1.6,3),SPEED);}
  for(let i=0;i<8;i++){const a=rnd(0,6.283),e=rnd(-1,1),sp=rnd(25,50)*size,q=Math.sqrt(1-e*e);
    spawnPart('spark',p.x,p.y,p.z,Math.cos(a)*q*sp,e*sp,Math.sin(a)*q*sp,1.6,0,rnd(.3,.7),SPEED);}
  const d=camera.position.distanceTo(p);
  shake=Math.max(shake,clamp(70/d,0,0.6)*size);
  if(!quiet)sndBoom(clamp(150/d,0.1,1)*Math.min(size,1));
}
function sparks(p,n,drift){for(let i=0;i<n;i++)spawnPart('spark',p.x,p.y,p.z,rnd(-9,9),rnd(-9,9),rnd(-9,9),rnd(.7,1.4),0,rnd(.12,.3),drift);}

/* payung terjun */
const chuteTex=(function(){const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');g.fillStyle='#f3f1e8';g.beginPath();g.arc(32,34,26,Math.PI,0);g.closePath();g.fill();g.strokeStyle='rgba(30,30,30,.7)';g.lineWidth=1.5;for(const x of[8,22,32,42,56]){g.beginPath();g.moveTo(x,34);g.lineTo(32,58);g.stroke();}g.fillStyle='#222';g.fillRect(30,56,4,6);return new THREE.CanvasTexture(c);})();
const chutes=[];
const debGeo=new THREE.BoxGeometry(1,1,1),debMat=new THREE.MeshLambertMaterial({color:0x4a5038});
const debris=[];
function spawnDebris(p,vel,sx,sy,sz,life){
  const m=new THREE.Mesh(debGeo,debMat);m.scale.set(sx,sy,sz);m.position.copy(p);scene.add(m);
  debris.push({m,vel:new V3(vel.x+rnd(-14,14),vel.y+rnd(2,14),vel.z+rnd(-14,14)),sp:new V3(rnd(-6,6),rnd(-6,6),rnd(-6,6)),t:life||5});
}
function updateDebris(dt){
  for(let i=debris.length-1;i>=0;i--){
    const d=debris[i];d.vel.y-=30*dt;d.m.position.addScaledVector(d.vel,dt);
    d.m.rotation.x+=d.sp.x*dt;d.m.rotation.y+=d.sp.y*dt;d.m.rotation.z+=d.sp.z*dt;
    if(Math.random()<dt*16)spawnPart('smoke',d.m.position.x,d.m.position.y,d.m.position.z,0,0,0,2.2,5,1.5,SPEED);
    d.t-=dt;if(d.t<=0){scene.remove(d.m);debris.splice(i,1);}
  }
}
function spawnChutes(p,n){
  for(let i=0;i<n;i++){
    const s=new THREE.Sprite(new THREE.SpriteMaterial({map:chuteTex,transparent:true,depthWrite:false}));
    s.scale.set(3.4,3.4,1);s.position.set(p.x+rnd(-6,6),p.y+rnd(-3,3),p.z+rnd(-6,6));scene.add(s);
    chutes.push({s,age:-i*0.45,vx:rnd(-.6,.6)});s.visible=false;
  }
}
function updateChutes(dt){
  for(let i=chutes.length-1;i>=0;i--){
    const c=chutes[i];c.age+=dt;if(c.age<0)continue;c.s.visible=true;
    c.s.position.x+=c.vx*dt;c.s.position.y-=5*dt;c.s.position.z+=SPEED*0.97*dt;
    c.s.material.opacity=clamp(1-(c.age-34)/8,0,1);
    if(c.age>42){scene.remove(c.s);c.s.material.dispose();chutes.splice(i,1);}
  }
}

/* ---------- peluru ---------- */
const mkB=c=>new THREE.MeshBasicMaterial({color:c,fog:false,transparent:true,opacity:.95,blending:THREE.AdditiveBlending,depthWrite:false});
const bMat={p:mkB(0xffc060),a:mkB(0xfff2c0),e:mkB(0xff4c40),t:mkB(0xff7a2c)};bMat.c=bMat.e;bMat.cp=bMat.p;bMat.ca=bMat.a;
const trc={p:0,a:0,e:0};
function tracerize(b,team){if(team==='e'||team==='c'){b.mesh.scale.set(1,1,1);b.mesh.visible=true;return;}const tc=(trc[team]=(trc[team]||0)+1)%5===0;b.mesh.visible=tc;if(tc){b.mesh.material=bMat.t;const k=(team==='p'||team==='cp')?2.1:1.5;b.mesh.scale.set(k,k,1.25);}}
const bGeo=new THREE.BoxGeometry(0.2,0.2,12);
const bullets=[],bpool=[];
for(let i=0;i<520;i++){const m=new THREE.Mesh(bGeo,bMat.p);m.visible=false;scene.add(m);bpool.push({mesh:m,pos:new V3(),prev:new V3(),vel:new V3(),life:0,team:'p',dmg:1,owner:null});}
let npcT=0;const NPS={v:[],m:new Map()},NPN=16,_cv=new THREE.Vector3(),_cw=new THREE.Vector3(),_cr=new THREE.Vector3();
function sndNpc(team,pos,owner){
  if(!AC||muted||owner===YOU||team==='cp'||!shotBus&&!master)return;
  const t0=AC.currentTime;camera.getWorldPosition(_cw);const d=_cw.distanceTo(pos);if(d>650)return;
  const en=team==='e'||team==='c'||team==='t',g=3.5*(en?.55:.8)/(1+d/(en?22:16));
  /* had suara serentak: yang kuat (dekat) sentiasa dapat tempat, yang jauh mengalah. Dulu satu pagar masa untuk semua, jadi senapang jauh memutuskan rentak senapang dekat */
  const V=NPS.v;for(let i=V.length-1;i>=0;i--)if(V[i].e<t0)V.splice(i,1);
  if(V.length>=NPN){let m=0;for(let i=1;i<V.length;i++)if(V[i].g<V[m].g)m=i;if(V[m].g>=g*.8)return;try{V[m].n.gain.setTargetAtTime(0,t0,.008);}catch(e){}V.splice(m,1);}
  if(d>240){if(t0-npcT<.055)return;npcT=t0;}
  let at=t0;const per=en?0:DE?.061:TUN.rf;if(owner&&per){let b=NPS.m.get(owner);if(!b)NPS.m.set(owner,b={at:0});at=sfxBeat(b,per);}
  const dl=Math.min(d/340,1.6),t=at+dl;
  _cr.set(1,0,0).applyQuaternion(camera.quaternion);_cw.copy(pos).sub(camera.getWorldPosition(_cv));
  const pan=Math.max(-1,Math.min(1,_cw.dot(_cr)/(d+1)));let out=master;
  if(AC.createStereoPanner){const sp=AC.createStereoPanner();sp.pan.value=pan*.9;sp.connect(master);out=sp;}
  const L=d<22?0:d<85?1:d<230?2:3,v=bkPlay('n'+(en?1:0)+L,t,g,out,rnd(.93,1.07));
  if(v)V.push({e:t+.17,g,n:v});else{const o=AC.createGain();o.gain.value=g;o.connect(out);synN(AC,o,t,en?.09:.13,'lowpass',NPL[L],NPL[L],en?.7:.9);synT(AC,o,t,en?150:110,en?51:37,.12,.8,'sine');V.push({e:t+.17,g,n:o});}
}
function spawnBulletV(team,pos,vel,life,dmg,owner){if(DE)dmg*=team==='e'?.78:team==='a'?.88:.5;
  sndNpc(team,pos,owner);
  const b=bpool.pop();if(!b)return;
  b.team=team;b.owner=owner;b.mesh.material=bMat[team];b.pos.copy(pos);b.prev.copy(pos);b.vel.copy(vel);b.life=life;b.dmg=dmg;
  b.mesh.position.copy(pos);tracerize(b,team);tmp3.copy(pos).add(vel);b.mesh.lookAt(tmp3);bullets.push(b);
}
function spawnBullet(team,pos,dir,speed,life,dmg,owner){if(DE){dmg*=.5;if(team!=='e')speed*=.95;}
  sndNpc(team,pos,owner);
  const b=bpool.pop();if(!b)return;
  b.team=team;b.owner=owner;b.mesh.material=bMat[team];b.pos.copy(pos);b.prev.copy(pos);b.vel.copy(dir).multiplyScalar(speed);b.life=life;b.dmg=dmg;
  b.mesh.position.copy(pos);tracerize(b,team);tmp3.copy(pos).add(dir);b.mesh.lookAt(tmp3);bullets.push(b);
}
function segDist2(a,b,c){
  const abx=b.x-a.x,aby=b.y-a.y,abz=b.z-a.z;const l=abx*abx+aby*aby+abz*abz||1e-6;
  const t=clamp(((c.x-a.x)*abx+(c.y-a.y)*aby+(c.z-a.z)*abz)/l,0,1);
  const dx=a.x+abx*t-c.x,dy=a.y+aby*t-c.y,dz=a.z+abz*t-c.z;return dx*dx+dy*dy+dz*dz;
}
/* bentuk sebenar pejuang untuk tembakan gunner AI: badan, sayap nipis dan ekor (m, hidung +z), bukan bola. b digerakkan ke titik kena */
const FHBX=[[.95,-1.15,1.2,-4.6,4.8],[5.2,-.75,.45,-1.3,1.4],[1.8,-.1,1.6,-4.8,-3.4]],_fhA=new V3(),_fhB=new V3(),_fhQ=new THREE.Quaternion();
function figHit(a,b,f){const s=f.r/6.5;_fhQ.copy(f.m.quaternion).invert();_fhA.copy(a).sub(f.m.position).applyQuaternion(_fhQ).divideScalar(s);_fhB.copy(b).sub(f.m.position).applyQuaternion(_fhQ).divideScalar(s);let bt=2;
  for(const B of FHBX){let t0=0,t1=1;for(let i=0;i<3&&t0<=t1;i++){const lo=i===0?-B[0]:i===1?B[1]:B[3],hi=i===0?B[0]:i===1?B[2]:B[4],p=i===0?_fhA.x:i===1?_fhA.y:_fhA.z,d=(i===0?_fhB.x:i===1?_fhB.y:_fhB.z)-p;if(Math.abs(d)<1e-6){if(p<lo||p>hi)t1=-1;continue;}const u=(lo-p)/d,v=(hi-p)/d;t0=Math.max(t0,Math.min(u,v));t1=Math.min(t1,Math.max(u,v));}if(t0<=t1&&t0<bt)bt=t0;}
  if(bt>1)return false;b.lerpVectors(a,b,bt);return true;}
const inBox=(p,c)=>DE?heHit(p.x-c.x,p.y-c.y,p.z-c.z):Math.abs(p.x-c.x)<15.5&&Math.abs(p.y-c.y+0.3)<2.6&&p.z-c.z>-10&&p.z-c.z<13;
const BDRAG=.25;
function updateBullets(dt){
  for(let i=bullets.length-1;i>=0;i--){
    const b=bullets[i];if(SPEED>1){const k=BDRAG*dt;b.vel.x-=b.vel.x*k;b.vel.y-=b.vel.y*k+9.8*dt;b.vel.z-=(b.vel.z-SPEED)*k;}b.prev.copy(b.pos);b.pos.addScaledVector(b.vel,dt);b.life-=dt;b.mesh.position.copy(b.pos);
    let dead=b.life<=0;
    if(!dead){
      if(b.team==='e'){
        const NS=DE?8:3;for(let k=1;k<=NS&&!dead;k++){
          tmp.lerpVectors(b.prev,b.pos,k/NS);
          for(const T of fleet){if(!T.ok)continue;if(inBox(tmp,T.m.position)){if(T===P&&dudHit(b.dmg)){dead=true;break;}hitFleet(T,tmp,b.dmg);stats.enh=(stats.enh||0)+1;if(T===P)stats.enhP=(stats.enhP||0)+1;dead=true;break;}}
          if(!dead&&tmp.lengthSq()<2.6e7)for(const T of sqShips){if(!T.ok||T.state!=='form')continue;const c=T.m.position;if(Math.abs(tmp.x-c.x)<17&&Math.abs(tmp.y-c.y)<7&&Math.abs(tmp.z-c.z)<15&&inBox(tmp,c)){hitFleet(T,tmp,b.dmg);stats.enhS=(stats.enhS||0)+1;dead=true;break;}}
        }
        if(!dead)for(const e of escorts){if(segDist2(b.prev,b.pos,e.m.position)<30){hitEscort(e,{dmg:b.dmg,pos:b.pos});dead=true;break;}}
      }else if(b.team!=='c'&&b.team!=='cp'&&b.team!=='ca'){
        for(const f of fighters){
          if(f.state!=='fly')continue;
          const r=f.r,ai=b.team!=='p'&&!(b.owner&&b.owner.kind==='escort');
          if(segDist2(b.prev,b.pos,f.m.position)<r*r&&(!ai||figHit(b.prev,b.pos,f))){hitFighter(f,b);dead=true;break;}
        }
        if(!dead&&b.team==='p')dead=ffCheck(b);if(!dead&&RD.on&&rdLowOn())dead=rdHit(b);
      }
    }
    if(dead){b.mesh.visible=false;bpool.push(b);bullets.splice(i,1);}
  }
}

