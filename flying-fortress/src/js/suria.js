/* ---------- CAHAYA MATAHARI DALAM KABIN + ARAH MATAHARI ----------
   Peta tingkap sun_{us,de}.png (penjana dev/int/gen_sun.py): dari titik pada dinding/lantai, sinar ke matahari dijejak ke kulit badan; kalau keluar ikut kaca atau bukaan, titik itu disinari. */
const SUNU={uSun:{value:new THREE.Vector3(0,1,0)},uSunC:{value:new THREE.Color(0,0,0)},uSunM:{value:null}};
{const c=document.createElement('canvas');c.width=c.height=1;SUNU.uSunM.value=new THREE.CanvasTexture(c);new THREE.TextureLoader().load('sun_'+(DE?'de':LB4?'lb':'us')+'.webp',t=>{t.wrapT=THREE.RepeatWrapping;t.minFilter=t.magFilter=THREE.LinearFilter;t.generateMipmaps=false;t.flipY=false;SUNU.uSunM.value=t;SUNU.ok=1;});}
/* peta dalam bingkai hull (z/BZ) */
const SUNG='uniform vec3 uSun,uSunC;uniform sampler2D uSunM;\n#define KZ '+(1/BZ).toFixed(6)+'\nfloat sunIn(vec3 p,vec3 s){vec2 q=vec2(p.x,p.y-.02);float a=dot(s.xy,s.xy);if(a<1e-4)return 0.0;float R=max(length(q)+.004,2.0*texture2D(uSunM,vec2((p.z*KZ+11.6)/23.8,atan(q.x,q.y)/6.28318+1.0)).g);float b=dot(q,s.xy),t=0.0;vec2 u=vec2(0.0);float z=p.z;for(int i=0;i<3;i++){t=(-b+sqrt(max(0.0,b*b-a*(dot(q,q)-R*R))))/a;u=q+t*s.xy;z=p.z+t*s.z;R=2.0*texture2D(uSunM,vec2((z*KZ+11.6)/23.8,atan(u.x,u.y)/6.28318+1.0)).g;R=max(R,length(q)+.004);}return texture2D(uSunM,vec2((z*KZ+11.6)/23.8,atan(u.x,u.y)/6.28318+1.0)).r;}\n';
function sunPatch(sh){Object.assign(sh.uniforms,{uSun:SUNU.uSun,uSunC:SUNU.uSunC,uSunM:SUNU.uSunM});sh.extensions={derivatives:true};
  sh.fragmentShader=sh.fragmentShader.replace('void main() {',SUNG+'void main() {').replace('#include <color_fragment>','#include <color_fragment>\n{vec3 pm=vec3(vOP.xy,vOP.z*'+BZ.toFixed(6)+');vec3 nn=normalize(cross(dFdx(pm),dFdy(pm)));float cs=abs(dot(nn,uSun));if(uSunC.r>.01){float k=sunIn(pm+uSun*.02,uSun);diffuseColor.rgb+=(diffuseColor.rgb*.9+vec3(.055))*uSunC*k*(.25+.75*cs);float mh=max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b));if(mh>.62)diffuseColor.rgb*=(.62+(mh-.62)/(1.0+(mh-.62)*3.4))/mh;}}');}
/* pusingan: kadar belok = g tan(condong)/v, jadi matahari bergerak betul-betul ikut condong formasi */
const _sxY=new THREE.Vector3(0,1,0),_sxV=new THREE.Vector3(),_sxQ=new THREE.Quaternion(),_sxC=new THREE.Color();
function sunHome(on){if(PLN.tn)return;if(state!=='play'){SX.home=0;return;}if(SX.home===0&&rstate==='out'){SX.home=1;SX.ht=rnd(9,16);SX.a0=SX.az;SX.hs=Math.random()<.5?1:-1;}
  if(SX.home===1&&on){if((SX.ht-=1/60)<0)SX.home=2;}
  if(SX.home===2){const left=tcOld()?Math.PI-Math.abs(SX.az-SX.a0):Math.abs(SX.dT||0);if(!tcOld()&&left>.3)SX.hs=Math.sign(SX.dT);if(left<.10){SX.home=3;return;}EV.dir=SX.hs;EV.amp=Math.min(.30,.08+left*.5);EV.t=0;EV.dur=2;}}   /* selepas sasaran: formasi memusing pulang */
function sunTurn(dt){if(state==='play'){if(!ASM.on&&!PLN.tn)SX.az+=Math.tan(EV.b)*9.8/95*dt;}else if(SX.az){SX.az=0;SX.t=0;}if(tcSunStep(dt))return;
  if((SX.t-=dt)>0)return;SX.t=.1;const p=state==='play'?clamp(mt/1000,0,1):0,d=sunDir.copy(SX.b);
  if(SX.day||SX.dawn){const h=Math.hypot(d.x,d.z)||1,e=Math.atan2(d.y,h),e2=SX.dawn?e+(.75-e)*p*.8:e*(1-.52*p)+(state==='landing'?-.0:0),c=Math.cos(e2);d.set(d.x/h*c,Math.sin(e2),d.z/h*c);}
  d.applyAxisAngle(_sxY,-SX.az).normalize();sunL.position.copy(d);sun.position.copy(d).multiplyScalar(5000);
  if(!SX.night){sunL.color.copy(SX.c).lerp(_sxC.setHex(0xffb870),SX.dawn?0:p*.45);}}
function sunIn(){const v=RUT.on||!!walk||photo||(P.m.userData.intM&&P.m.userData.intM.visible);if(!v)return;sun.getWorldPosition(_sxV);_sxV.sub(P.m.getWorldPosition(SUNU.uSun.value)).normalize().applyQuaternion(P.m.getWorldQuaternion(_sxQ).invert());SUNU.uSun.value.copy(_sxV);const i=SX.night||!SUNU.ok?0:clamp(sunL.intensity,0,1.4)*clamp((_sxV.y+.10)*6,0,1)*1.02;SUNU.uSunC.value.copy(sunL.color).multiplyScalar(i);}
