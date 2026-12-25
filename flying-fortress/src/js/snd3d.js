/* ---------- bunyi 3D: enjin pejuang/Mustang berdekatan, HRTF (kiri/kanan/atas/bawah) + Doppler ---------- */
const S3={v:[],t:0,on:false};
function s3Init(){if(S3.on||!AC||!master)return;S3.on=true;
  for(let i=0;i<3;i++){
    const o=AC.createOscillator();o.type='sawtooth';o.frequency.value=96;
    const o2=AC.createOscillator();o2.type='square';o2.frequency.value=48;const g2=AC.createGain();g2.gain.value=.35;
    const am=AC.createOscillator();am.frequency.value=24;const ag=AC.createGain();ag.gain.value=.25;   /* letusan silinder */
    const vg=AC.createGain();vg.gain.value=.6;am.connect(ag);ag.connect(vg.gain);
    const ns=AC.createBufferSource();ns.buffer=noiseBuf;ns.loop=true;const nf=AC.createBiquadFilter();nf.type='bandpass';nf.frequency.value=420;nf.Q.value=.8;const ng=AC.createGain();ng.gain.value=.5;
    const lp=AC.createBiquadFilter();lp.type='lowpass';lp.frequency.value=900;
    const out=AC.createGain();out.gain.value=0;
    let pn=null;try{pn=AC.createPanner();pn.panningModel=matchMedia('(pointer:coarse)').matches?'equalpower':'HRTF';   /* HRTF berat untuk fon */pn.distanceModel='inverse';pn.refDistance=45;pn.rolloffFactor=1.1;pn.maxDistance=4000;}catch(e){pn=null;}
    o.connect(vg);o2.connect(g2);g2.connect(vg);ns.connect(nf);nf.connect(ng);ng.connect(vg);vg.connect(lp);lp.connect(out);
    if(pn){out.connect(pn);pn.connect(master);}else out.connect(master);
    o.start();o2.start();am.start();ns.start();
    S3.v.push({o,o2,am,lp,out,pn,f:null,base:96});}
}
const _s3q=new THREE.Quaternion(),_s3r=new THREE.Vector3(),_s3d=new THREE.Vector3();
function s3Step(dt){
  if(!AC||!master||AC.state!=='running')return;if(!S3.on)s3Init();
  const live=(state==='play'||state==='menu'||state==='down')&&!muted&&!paused;
  const t=AC.currentTime;S3.t-=dt;
  if(S3.t<=0){S3.t=.25;
    const C=camera.getWorldPosition(_s3d);
    const L=live?fighters.filter(f=>f.state==='fly'||f.state==='fall').map(f=>[f,f.m.position.distanceTo(C)]).filter(x=>x[1]<1600).sort((a,b)=>a[1]-b[1]).slice(0,3).map(x=>x[0]):[];
    if(live)for(const e of escorts){if(L.length>=3)break;if(e.m.position.distanceTo(C)<900&&!L.includes(e))L.push(e);}
    // kekalkan suara yang sama untuk pesawat yang sama
    S3.v.forEach(v=>{if(v.f&&!L.includes(v.f))v.f=null;});
    L.forEach(f=>{if(S3.v.some(v=>v.f===f))return;const v=S3.v.find(v=>!v.f);if(v){v.f=f;v.base=f.kind==='escort'?86:rnd(92,104);}});}
  camera.getWorldQuaternion(_s3q).invert();
  for(const v of S3.v){
    if(!v.f||!live){v.out.gain.setTargetAtTime(0,t,.25);continue;}
    const f=v.f;_s3r.copy(f.m.position).sub(camera.getWorldPosition(_s3d));const d=_s3r.length()||1;
    const vel=f.vel||f.v3||null;let rat=1;
    if(vel){const vr=(_s3r.x*vel.x+_s3r.y*vel.y+_s3r.z*vel.z)/d;rat=clamp(340/(340+vr),.6,1.7);}   /* Doppler: mendekat = tinggi, menjauh = rendah */
    const dead=f.state==='fall'||(f.dm&&f.dm.eng>.85);
    const fr=v.base*rat*(dead?.55:1);
    v.o.frequency.setTargetAtTime(fr,t,.08);v.o2.frequency.setTargetAtTime(fr*.5,t,.08);v.am.frequency.setTargetAtTime(fr*.25,t,.08);
    v.lp.frequency.setTargetAtTime(clamp(4200/(1+d/120),350,3800),t,.1);
    v.out.gain.setTargetAtTime((dead?.5:1.1)*(v.pn?1:clamp(60/d,0,1)),t,.15);
    if(v.pn){_s3r.applyQuaternion(_s3q);const p=v.pn;if(p.positionX){p.positionX.setTargetAtTime(_s3r.x,t,.05);p.positionY.setTargetAtTime(_s3r.y,t,.05);p.positionZ.setTargetAtTime(_s3r.z,t,.05);}else p.setPosition(_s3r.x,_s3r.y,_s3r.z);}
  }
}
