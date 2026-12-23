/* ---------- K-13 computing gunsight (waist + tail, B-17G lewat 1944): julat automatik, gyro kira lead ---------- */
const K13={el:null,on:false,rx:0,ry:0,lk:0,said:0};
function k13Avail(){if(SET.k13==='off')return false;if(SET.k13==='on')return true;return endless||!!(camp&&camp.date&&camp.date>=Date.UTC(1944,6,1));}
function k13Step(dt){
  if(!K13.el){const d=document.createElement('div');d.id='k13';d.style.cssText='position:fixed;left:0;top:0;width:64px;height:64px;margin:-32px 0 0 -32px;pointer-events:none;z-index:6;display:none';
    d.innerHTML='<svg viewBox="0 0 64 64" width="64" height="64"><circle cx="32" cy="32" r="22" fill="none" stroke="#ff7a3a" stroke-width="1.6" opacity=".9"/><circle cx="32" cy="32" r="1.8" fill="#ff7a3a"/>'+[0,90,180,270].map(a=>`<line x1="32" y1="6" x2="32" y2="12" stroke="#ff7a3a" stroke-width="1.6" transform="rotate(${a} 32 32)"/>`).join('')+'</svg><div id="k13r" style="position:absolute;left:50%;top:60px;transform:translateX(-50%);font:10px monospace;color:#ff9a5a;white-space:nowrap;text-shadow:0 0 3px #000"></div>';
    document.body.appendChild(d);K13.el=d;}
  const act=!DE&&state==='play'&&!ext&&!ckOn&&!RUT.on&&(cur===2||cur===3||cur===4)&&k13Avail();
  if(act!==K13.on){K13.on=act;K13.el.style.display=act?'':'none';$('sight').style.visibility=act?'hidden':'';if(!act)ringS.visible=RINGS.includes(cur)&&state==='play'&&!ext&&!ckOn&&!RUT.on;
    if(act&&!K13.said&&state==='play'){K13.said=1;radio(pick(['Zeke: New K-13 sights on the waist guns. Put the ring on him and it figures the lead.','Walt: The K-13 does the lead for you. Just keep the ring on him and smooth.']));}}
  if(!act)return;
  ringS.visible=false;
  const W=innerWidth,H=innerHeight,cx=W/2,cy=H/2;camera.updateMatrixWorld();
  const C=camera.position,fw=new V3();camera.getWorldDirection(fw);
  let best=null,bd=1e9;for(const f of fighters){if(f.state!=='fly'||f.kind==='escort')continue;const d=f.m.position.distanceTo(C);if(d>1100)continue;const v=f.m.position.clone().sub(C).normalize();const a=Math.acos(clamp(v.dot(fw),-1,1));if(a<.42&&a*600+d*.2<bd){bd=a*600+d*.2;best=f;}}
  let tx=cx,ty=cy,txt='';
  if(best){const T=best.m.position,A=new V3().copy(T);let t=0;
    for(let k=0;k<3;k++){const d=A.distanceTo(C);t=d/720*(1+BDRAG*d/1440);A.copy(T).addScaledVector(best.vel||new V3(),t);A.y+=4.9*t*t;A.z-=SPEED*BDRAG*t*t*.5;}
    const pT=T.clone().project(camera),pA=A.clone().project(camera);
    if(pT.z<1&&pA.z<1){let ox=(pT.x-pA.x)*W/2,oy=-(pT.y-pA.y)*H/2;const m=Math.min(W,H)*.42,l=Math.hypot(ox,oy);if(l>m){ox*=m/l;oy*=m/l;}tx=cx+ox;ty=cy+oy;}   /* had pesongan gyro */
    txt='RNG '+Math.round(T.distanceTo(C)/10)*10;}
  const k=Math.min(1,dt*(best?5:3));K13.rx+=(tx-K13.rx)*k;K13.ry+=(ty-K13.ry)*k;   /* lag gyro */
  if(!K13.rx){K13.rx=cx;K13.ry=cy;}
  K13.el.style.transform=`translate(${K13.rx}px,${K13.ry}px)`;const r=$('k13r');if(r.textContent!==txt)r.textContent=txt;
}
