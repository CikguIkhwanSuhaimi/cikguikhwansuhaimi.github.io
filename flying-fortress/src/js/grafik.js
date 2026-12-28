/* ---------- GRAFIK: laut spektrum gelombang, awan isipadu, wap ray-march, rupa bumi fraktal, PBR + langit pantulan, sinar matahari, kanta anamorfik, pantulan skrin landasan basah, occlusion culling ----------
   Semua ikut tahap grafik (QL.lv: 2 HIGH, 1 MEDIUM, 0 LOW). Kalau peranti tiada WebGL2, cara lama kekal dipakai. */
const GX={ok:renderer.capabilities.isWebGL2,t:0,n3:null,sea:null,cl:null,rel:null,env:null,ek:'',et:0,post:null,wet:0,occ:[],on:true};
const gxQ=()=>SET.gfx===false?0:QL.lv;
const GXS={sun:{value:new THREE.Vector3(0,1,0)},sunC:{value:new THREE.Color()},amb:{value:new THREE.Color()},gnd:{value:new THREE.Color()},sky:{value:skyTex},time:{value:0},n3:{value:null}};
const GXN='precision highp sampler3D;\nuniform sampler3D n3;\n';
/* lukis penuh ke sasaran luar skrin */
const gxCam=new THREE.OrthographicCamera(-1,1,1,-1,0,1),gxScn=new THREE.Scene(),gxTri=new THREE.Mesh(new THREE.PlaneGeometry(2,2),null);gxTri.frustumCulled=false;gxScn.add(gxTri);
const GXV='varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.0,1.0);}';
function gxDraw(m,rt,keep){const o=renderer.getRenderTarget(),ac=renderer.autoClear;gxTri.material=m;renderer.autoClear=!keep;renderer.setRenderTarget(rt);renderer.render(gxScn,gxCam);renderer.setRenderTarget(o);renderer.autoClear=ac;}
const gxM=(fs,u,o)=>new THREE.ShaderMaterial(Object.assign({uniforms:u,vertexShader:GXV,fragmentShader:'precision highp float;\n'+fs,depthTest:false,depthWrite:false,fog:false},o||{}));

/* ===== hingar 3D bertile (Perlin-Worley ringkas): R = bentuk besar, G = butiran halus ===== */
function gxNoise(){const N=48,R=srand(4111),D=new Uint8Array(N*N*N*4),W=(c)=>{const p=new Float32Array(c*c*c*3);for(let i=0;i<p.length;i++)p[i]=R();return (x,y,z)=>{x*=c;y*=c;z*=c;const a=Math.floor(x),b=Math.floor(y),d=Math.floor(z);let m=9;for(let k=-1;k<2;k++)for(let j=-1;j<2;j++)for(let i=-1;i<2;i++){const X=(a+i+c)%c,Y=(b+j+c)%c,Z=(d+k+c)%c,q=(X+c*(Y+c*Z))*3,u=a+i+p[q]-x,v=b+j+p[q+1]-y,w=d+k+p[q+2]-z,e=u*u+v*v+w*w;if(e<m)m=e;}return 1-Math.min(1,Math.sqrt(m));};};
  const a=W(4),b=W(8),c=W(14);let i=0;for(let z=0;z<N;z++)for(let y=0;y<N;y++)for(let x=0;x<N;x++){const X=x/N,Y=y/N,Z=z/N,p=a(X,Y,Z),q=b(X,Y,Z),r=c(X,Y,Z);D[i++]=clamp((p*.62+q*.27+r*.11)*255,0,255);D[i++]=clamp((q*.55+r*.45)*255,0,255);D[i++]=0;D[i++]=255;}
  const t=new THREE.DataTexture3D(D,N,N,N);t.format=THREE.RGBAFormat;t.type=THREE.UnsignedByteType;t.minFilter=t.magFilter=THREE.LinearFilter;t.wrapS=t.wrapT=t.wrapR=THREE.RepeatWrapping;t.unpackAlignment=1;t.needsUpdate=true;return t;}

/* ===== LAUT: spektrum JONSWAP (angin sebenar), jumlah gelombang dikira pada GPU ke tekstur cerun; varians cerun disimpan supaya kilauan matahari betul dari mana-mana ketinggian ===== */
const GXW=36,GXL=357.142857;
function gxSeaInit(){const wv=new Array(GXW).fill(0).map(()=>new THREE.Vector4());
  const sp=gxM(`uniform vec4 w[${GXW}];varying vec2 vUv;void main(){vec2 s=vec2(0.0);float h=0.0;for(int i=0;i<${GXW};i++){float p=6.2831853*dot(w[i].xy,vUv)+w[i].z;vec2 k=normalize(w[i].xy);s+=k*w[i].w*cos(p);h+=w[i].w/length(w[i].xy)*sin(p);}
   gl_FragColor=vec4(.5+s*2.0,clamp(dot(s,s)*14.0,0.0,1.0),clamp(.5+h*2.2,0.0,1.0));}`,{w:{value:wv}});
  const rt=new THREE.WebGLRenderTarget(128,128,{minFilter:THREE.LinearMipmapLinearFilter,magFilter:THREE.LinearFilter,wrapS:THREE.RepeatWrapping,wrapT:THREE.RepeatWrapping,generateMipmaps:true,depthBuffer:false,anisotropy:8});
  const old=seaMesh.material,u=Object.assign(THREE.UniformsUtils.merge([THREE.UniformsLib.fog]),{A:{value:rt.texture},off:{value:seaTex.offset},col:{value:new THREE.Color(1,1,1)},gAlt:GALT,U:{value:8},wd:{value:new THREE.Vector2(1,0)}},GXS);
  const m=new THREE.ShaderMaterial({uniforms:u,fog:true,depthWrite:false,vertexShader:`varying vec2 vP;varying vec3 vW;varying mat3 vM;
#include <fog_pars_vertex>
void main(){vP=vec2(uv.x,uv.y);vec4 w=modelMatrix*vec4(position,1.0);vW=w.xyz;vM=mat3(modelMatrix);vec4 mvPosition=viewMatrix*w;gl_Position=projectionMatrix*mvPosition;
#include <fog_vertex>
}`,fragmentShader:`precision highp float;
uniform sampler2D A,sky;uniform vec2 off,wd;uniform vec3 col,sun,sunC,amb;uniform float gAlt,U,time;varying vec2 vP;varying vec3 vW;varying mat3 vM;
#include <fog_pars_fragment>
void main(){vec2 p=(vP*24.0+off)*2500.0;
 vec4 a=texture2D(A,p/${GXL}),b=texture2D(A,mat2(.819,.574,-.574,.819)*p/61.3+vec2(.37,.11)),g=texture2D(A,mat2(.5,.866,-.866,.5)*p/7900.0),g2=texture2D(A,p/2310.0);
 float gust=clamp(.35+(g.w-.5)*2.6+(g2.w-.5)*1.3+.5,.45,1.7);
 vec2 s1=(a.xy-.5)*.5,s2=(b.xy-.5)*.5,s=(s1+s2*.62)*gust;
 float mss=.004+.0050*U,v=max(0.0,a.z/14.0-dot(s1,s1))+.38*max(0.0,b.z/14.0-dot(s2,s2));v=(v+mss*.45)*gust*gust;
 mat3 M=vM;vec3 N=normalize(M*vec3(-s.x,1.0,s.y)),V=normalize(cameraPosition-vW);float nv=max(dot(N,V),.03),sg=sqrt(v);
 float F=.02+.98*pow(1.0-nv,5.0*exp(-2.69*sg))/(1.0+22.7*pow(sg,1.5));
 vec3 R=reflect(-V,N);float ry=clamp(abs(R.y)+sg*.35,.03,1.0);vec3 sk=texture2D(sky,vec2(.5,.5+asin(ry)/3.14159)).rgb;
 vec3 deep=mix(vec3(.060,.150,.205),vec3(.090,.230,.255),clamp((g.w-.5)*2.2+.5,0.0,1.0))*(amb*.75+sunC*max(sun.y,0.0)*.62);
 vec3 c=mix(deep,sk*col,F);
 /* matahari: taburan cerun Gauss (Cox-Munk) */
 vec3 H=normalize(sun+V),hl=vec3(dot(H,M[0]),dot(H,M[1]),dot(H,M[2]));vec2 z=vec2(-hl.x,hl.z)/max(hl.y,.05)-vec2(s.x,s.y);
 float pd=exp(-dot(z,z)/v)/(3.14159*v),fr=.02+.98*pow(1.0-max(dot(V,H),0.0),5.0),gl=pd*fr/(4.0*nv*pow(max(hl.y,.05),4.0))*step(0.0,sun.y+.02);
 c+=sunC*(1.0-exp(-gl*2.6));
 /* buih puncak gelombang ikut kelajuan angin */
 float W=clamp(3.84e-6*pow(U,3.41),0.0,.05),f=smoothstep(.80-W*3.0,.96,a.w)*smoothstep(.45,.75,b.w);c=mix(c,(amb*.75+sunC*max(sun.y,0.0)*.5),clamp(f*.7+W*gust*.55,0.0,.85));
 gl_FragColor=vec4(c,1.0);
 float fdA=max(0.0,fogDepth-gAlt),ff=1.0-exp(-fogDensity*fogDensity*fdA*fdA);gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,ff);
}`});
  m.color=u.col.value;seaMesh.material=m;old.dispose();GX.sea={rt,sp,wv,w:[],U:-1,u,c:0};}
function gxSeaWaves(U,ang){const S=GX.sea,R=srand(9021),g=9.81,wp=.855*g/Math.max(3,U)*1.6,L=[];S.U=U;S.a=ang;let v=0,n=0;
  while(L.length<GXW&&n++<4000){const lm=190*Math.pow(6.5/190,(L.length+R())/GXW),th=ang+(R()-.5+R()-.5)*1.9,k=GXL/lm,x=Math.round(Math.cos(th)*k),y=Math.round(Math.sin(th)*k);if(!x&&!y||L.some(q=>q.x===x&&q.y===y))continue;
    const kk=6.2832*Math.hypot(x,y)/GXL,w=Math.sqrt(g*kk),sg=w<wp?.07:.09,J=Math.pow(w,-5)*Math.exp(-1.25*Math.pow(wp/w,4))*Math.pow(3.3,Math.exp(-Math.pow(w-wp,2)/(2*sg*sg*wp*wp)))*Math.pow(Math.max(0,Math.cos(th-ang)),2)+1e-6;
    const sl=Math.sqrt(J*w)*kk;L.push({x,y,w,s:sl,p:R()*6.2832});v+=sl*sl/2;}
  const k=Math.sqrt((.003+.00512*U)*.5/v);L.forEach(o=>o.s=Math.min(.09,o.s*k));S.w=L;S.u.U.value=U;}
function gxSeaStep(dt){const S=GX.sea;if(!S||!seaMesh.visible)return;const W=typeof windV!=='undefined'&&windV?windV:{x:6,y:2},U=clamp(5.5+Math.hypot(W.x||0,W.y||0)*38+(weather==='over'?3:weather==='fog'?-3:0),3,15),a=Math.atan2(W.y||0,W.x||1)+ASM.psi;
  if(Math.abs(U-S.U)>.8||Math.abs(angD(a,S.a))>.15)gxSeaWaves(U,a);if((S.c++&1)&&gxQ()<2)return;
  S.w.forEach((o,i)=>S.wv[i].set(o.x,o.y,(o.p-o.w*GX.t)%6.283185,o.s));gxDraw(S.sp,S.rt);}

/* ===== AWAN ISIPADU: ray-march bentuk sebenar (metaball + hakisan hingar 3D) dengan cahaya matahari dan bayang sendiri, disimpan sebagai atlas arah pandang; dibakar semula sedikit demi sedikit bila matahari beralih ===== */
const GXHD={value:new THREE.Vector2(0,1)};
const GXA=12,GXE=[1.02,.34,-.26],GXT=256;
function gxCloudInit(){const W=GXA*GXT,H=GXE.length*3*GXT,rt=new THREE.WebGLRenderTarget(W,H,{minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,depthBuffer:false});
  /* bentuk kumulus: badan lebar bertapak rata, menara di atasnya, dan tunas-tunas kecil di permukaan (macam bunga kobis) */
  const R=srand(63),NB=16,bl=[0,1,2].map(k=>{const L=[],V=(x,y,z,r)=>L.push(new THREE.Vector4(x,y,z,r));
    if(k===0){V(-.03,-.05,0,.17);V(.15,-.08,.03,.13);V(-.19,-.09,-.02,.125);V(.02,-.08,.14,.13);V(.03,-.08,-.14,.13);V(-.05,.08,.01,.125);V(.04,.16,-.01,.085);}
    else if(k===1){V(0,-.07,0,.15);V(.24,-.10,.04,.12);V(-.25,-.10,.02,.12);V(.12,-.08,-.12,.125);V(-.12,-.08,.13,.13);V(.13,.02,.02,.105);V(-.14,.00,-.03,.11);}
    else{V(-.10,-.07,.03,.15);V(.12,-.06,-.03,.16);V(.27,-.11,.02,.10);V(-.27,-.11,-.02,.10);V(.02,-.09,.13,.11);V(.14,.07,-.02,.11);V(-.09,.03,.0,.10);}
    const n0=L.length;let g=0;while(L.length<NB&&g++<400){const p=L[(R()*n0)|0],a=R()*6.283,e=.15+R()*1.2,r=p.w*(.36+R()*.26),x=p.x+Math.cos(a)*Math.cos(e)*p.w*.86,y=p.y+Math.sin(e)*p.w*.86,z=p.z+Math.sin(a)*Math.cos(e)*p.w*.86;if(Math.hypot(x,z)+r>.385||y+r>.25||L.slice(n0).some(q=>Math.hypot(q.x-x,q.y-y,q.z-z)<(q.w+r)*.62))continue;V(x,y,z,r);}while(L.length<NB)V(0,-.08,0,.05);return L;});
  const m=gxM(GXN+`uniform vec4 bl[${NB}];uniform vec3 D,R,U,S;uniform float sd;varying vec2 vUv;
float sdf(vec3 p){float d=1.0;for(int i=0;i<${NB};i++){float q=length(p-bl[i].xyz)-bl[i].w,h=clamp(.5+.5*(d-q)/.045,0.0,1.0);d=mix(d,q,h)-.045*h*(1.0-h);}return d;}
float den(vec3 p){float d=sdf(p);if(d>.085)return 0.0;float tp=smoothstep(-.17,-.02,p.y);
 float b1=texture(n3,p*1.75+sd).r,b2=texture(n3,p*3.9+sd*1.7).r,b3=texture(n3,p*7.6+sd*2.3).g;
 d-=((b1-.50)*.115+(b2-.50)*.066)*mix(.55,1.0,tp)+(b3-.52)*.042;
 d=max(d,-(p.y+.168+(b1-.5)*.030));
 return clamp(-d/mix(.050,.020,tp),0.0,1.0);}
void main(){vec2 q=vUv*2.0-1.0;vec3 o=(R*q.x+U*q.y)*.5;
 /* hanya bahagian sinar yang melalui kotak awan */
 vec3 iD=1.0/(-D+vec3(1e-5)),A0=(vec3(-.5,-.24,-.5)-o)*iD,A1=(vec3(.5,.37,.5)-o)*iD,mn=min(A0,A1),mx=max(A0,A1);float t0=max(max(mn.x,mn.y),mn.z),t1=min(min(mx.x,mx.y),mx.z);if(t1<=t0){gl_FragColor=vec4(0.0);return;}
 float T=1.0,sL=0.0,aL=0.0,ds=max((t1-t0)/64.0,.0075),t=t0+ds*fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))));
 for(int i=0;i<72;i++){if(t>t1||T<.012)break;vec3 p=o-D*t;t+=ds;float d=den(p);if(d<.01)continue;
  float l=den(p+S*.014)*.018;l+=den(p+S*.037)*.028;l+=den(p+S*.080)*.052;l+=den(p+S*.155)*.085;l+=clamp(-sdf(p+S*.26)*9.0,0.0,1.0)*.11;
  /* serakan berbilang: tiga oktaf, jadi teras tidak hitam */
  float a=1.0-exp(-d*ds*62.0),b=exp(-l*34.0)*.50+exp(-l*10.0)*.32+exp(-l*2.4)*.36,cv=1.0-.38*exp(-d*2.2);
  float up=clamp((p.y+.17)/.42,0.0,1.0),oc=1.0-.28*clamp(-sdf(p+vec3(0.0,.07,0.0))*9.0,0.0,1.0);
  sL+=T*a*b*cv;aL+=T*a*(.56+.44*up)*oc;T*=1.0-a;}
 float al=1.0-T,A=al*(1.0-smoothstep(.93,1.0,max(abs(q.x),abs(q.y))));gl_FragColor=vec4(sL*A/max(al,.001),aL*A/max(al,.001),0.0,A);}`,{bl:{value:bl[0]},D:{value:new THREE.Vector3()},R:{value:new THREE.Vector3()},U:{value:new THREE.Vector3()},S:{value:new THREE.Vector3()},sd:{value:0},n3:GXS.n3});
  GX.cl={rt,m,bl,q:[],s:new THREE.Vector3(9,9,9),rdy:false};gxCloudQ();
  const vs=`varying vec2 vUv;varying vec4 vT;varying vec3 vF;
uniform float shp;uniform vec2 hd;
#include <fog_pars_vertex>
void main(){vUv=uv;vec3 c=(modelMatrix*vec4(instanceMatrix[3].xyz,1.0)).xyz;float s=length(instanceMatrix[0].xyz);vec3 d=cameraPosition-c;float L=length(d);d/=L;
 vec3 r=normalize(vec3(d.z+1e-4,0.0,-d.x)),u=cross(d,r);vec4 mvPosition=viewMatrix*vec4(c+(r*position.x+u*position.y)*s,1.0);gl_Position=projectionMatrix*mvPosition;
 float cl=instanceMatrix[3].w-1.0,zz=dot(instanceMatrix[3].xz,hd),fz=cl>.5?smoothstep(-7100.0,-5900.0,zz)*(1.0-smoothstep(3200.0,4150.0,zz)):smoothstep(-3250.0,-2700.0,zz)*(1.0-smoothstep(1050.0,1460.0,zz));
 float az=atan(d.x,d.z)/6.2831853+fract(shp*.37+floor(s)*.137);vT=vec4(fract(az)*${GXA}.0,asin(clamp(d.y,-1.0,1.0)),smoothstep(.12,.50,L/s)*fz,0.0);vF=-d;
#include <fog_vertex>
}`,fs=`precision highp float;uniform sampler2D map,sky;uniform float op,shp,q2;uniform vec3 col,sun,sunC,amb;varying vec2 vUv;varying vec4 vT;varying vec3 vF;
#include <fog_pars_fragment>
vec4 tl(float a,float e){vec2 u=clamp(vUv,.006,.994);return texture2D(map,(vec2(mod(a,${GXA}.0),e+shp*${GXE.length}.0)+u)/vec2(${GXA}.0,${GXE.length*3}.0));}
void main(){float a=floor(vT.x),f=smoothstep(.22,.78,vT.x-a),e=vT.y>.34?clamp((vT.y-.34)/.68,0.0,1.0):clamp((.34-vT.y)/.60,0.0,1.0),e0=1.0,e1=vT.y>.34?0.0:2.0;e=smoothstep(.2,.8,e);
 vec4 t;if(q2>.5)t=mix(mix(tl(a,e0),tl(a+1.0,e0),f),mix(tl(a,e1),tl(a+1.0,e1),f),e);else{float r=e>.5?e1:e0;t=mix(tl(a,r),tl(a+1.0,r),f);}
 float k=t.a*op*vT.z;if(k<.004)discard;float c=max(dot(vF,sun),0.0),ph=.80+.55*pow(c,3.0)+2.1*pow(c,24.0)*(1.0-t.a*.7);
 vec3 kc=texture2D(sky,vec2(.5,.72)).rgb,sk=mix(vec3(dot(kc,vec3(.33))),kc,.80);float ov=clamp(1.0-sunC.g*1.1,0.0,1.0);vec3 L=(sunC*t.r*ph*1.32+(amb*.56+sk*(.42+.12*ov))*t.g*(1.0+.35*ov))/max(t.a,.02)*mix(col,vec3(1.0),.25*ov);L=L/(1.0+max(vec3(0.0),L-.84)*.9);
 #ifdef USE_FOG
 float ff=1.0-exp(-fogDensity*fogDensity*fogDepth*fogDepth);L=mix(L,fogColor,ff);
 #endif
 gl_FragColor=vec4(L,k);}`;
  cloudIM.forEach((im,k)=>{const u=Object.assign(THREE.UniformsUtils.merge([THREE.UniformsLib.fog]),{map:{value:rt.texture},op:{value:.92},col:{value:new THREE.Color(1,1,1)},shp:{value:k},q2:{value:1},hd:GXHD},GXS);im.userData.nm=new THREE.ShaderMaterial({uniforms:u,vertexShader:vs,fragmentShader:fs,transparent:true,depthWrite:false,fog:true,side:THREE.DoubleSide});});}
function gxCloudQ(){const C=GX.cl;C.s.copy(sunL.position).normalize();C.q.length=0;for(let k=0;k<3;k++)for(let e=0;e<GXE.length;e++)for(let a=0;a<GXA;a++)C.q.push([k,e,a]);}
function gxCloudStep(){const C=GX.cl;if(!C)return;if(!C.q.length&&C.s.angleTo(_gxS.copy(sunL.position).normalize())>.10)gxCloudQ();
  GXHD.value.set(Math.sin(ASM.psi),Math.cos(ASM.psi));let n=C.rdy?((C.fr=(C.fr||0)+1)%3?0:1):5;const u=C.m.uniforms;while(n-->0&&C.q.length){const[k,e,a]=C.q.shift(),z=(a)/GXA*6.2831853,E=GXE[e],D=u.D.value.set(Math.sin(z)*Math.cos(E),Math.sin(E),Math.cos(z)*Math.cos(E));u.R.value.set(Math.cos(z),0,-Math.sin(z));u.U.value.crossVectors(D,u.R.value);u.S.value.copy(C.s);if(u.S.value.y<.08)u.S.value.setY(.08).normalize();u.bl.value=C.bl[k];u.sd.value=k*.31;
    C.rt.viewport.set(a*GXT,(k*GXE.length+e)*GXT,GXT,GXT);C.rt.scissor.copy(C.rt.viewport);C.rt.scissorTest=true;gxDraw(C.m,C.rt);}
  if(!C.rdy&&!C.q.length){C.rdy=true;cloudIM.forEach(im=>{im.material=im.userData.nm;});}
  if(C.rdy)cloudIM.forEach(im=>{im.material.uniforms.q2.value=gxQ()>1?1:0;});}

/* ===== WAP: ray-march kabus sebenar di sekeliling kapal bila berada dalam awan ===== */
function gxVapInit(){const mk=()=>new THREE.WebGLRenderTarget(4,4,{depthBuffer:false,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter});
  /* langkah 1: ray-march pada 1/4 saiz, titik mula beralih ikut corak 4x4; langkah 2: purata tepat 4x4 menghapuskan corak itu; kemudian dibesarkan. (v187-v194: corak setiap piksel nampak macam tenunan kain pada skrin tajam) */
  const V=GX.vp={a:mk(),b:mk(),m:gxM(GXN+`uniform float d;uniform vec3 o,sun,sunC,amb,col;varying vec3 vR;
void main(){vec3 r=normalize(vR);vec2 g=mod(floor(gl_FragCoord.xy),4.0),h=mod(g,2.0),k2=floor(g*.5);float by=(mod(h.x*2.0+h.y*3.0,4.0)*4.0+mod(k2.x*2.0+k2.y*3.0,4.0)+.5)/16.0;
 float T=1.0,l=0.0,t=9.0;for(int i=0;i<16;i++){float s=t*.215;vec3 p=r*(t+s*by)+o;float n=texture(n3,p/210.0).r*.7+texture(n3,p/58.0).g*.3;float k=clamp((n-.60+d*.22)*4.0,0.0,1.0)*d,a=1.0-exp(-k*s*.020);l+=T*a*(.62+.38*texture(n3,(p+sun*26.0)/210.0).r*-1.0+.30);T*=1.0-a;t+=s;}
 float c=max(dot(r,sun),0.0);vec3 L=(amb*.72+sunC*(.30+.55*pow(c,6.0)))*col;gl_FragColor=vec4(L*(.80+.35*l),min(.86,1.0-T));}`,{d:{value:0},o:{value:new THREE.Vector3()},asp:{value:new THREE.Vector2()},cw:{value:new THREE.Matrix4()},col:{value:CLM.color},sun:GXS.sun,sunC:GXS.sunC,amb:GXS.amb,n3:GXS.n3},{blending:THREE.NoBlending,vertexShader:'varying vec3 vR;uniform vec2 asp;uniform mat4 cw;void main(){vR=(cw*vec4(position.x*asp.x,position.y*asp.y,-1.0,0.0)).xyz;gl_Position=vec4(position.xy,0.0,1.0);}'}),
    f:gxM('uniform sampler2D t;uniform vec2 px;varying vec2 vUv;void main(){gl_FragColor=.25*(texture2D(t,vUv+px*vec2(-1.0,-1.0)+px*.5)+texture2D(t,vUv+px*vec2(1.0,-1.0)+px*.5)+texture2D(t,vUv+px*vec2(-1.0,1.0)+px*.5)+texture2D(t,vUv+px+px*.5));}',{t:{value:null},px:{value:new THREE.Vector2()}},{blending:THREE.NoBlending})};
  const m=new THREE.ShaderMaterial({uniforms:{t:{value:V.b.texture},sz:{value:new THREE.Vector2(1,1)},zc:{value:0}},transparent:true,depthWrite:false,fog:false,vertexShader:'uniform float zc;void main(){gl_Position=vec4(position.xy,zc,1.0);}',
    fragmentShader:'precision highp float;uniform sampler2D t;uniform vec2 sz;void main(){vec4 c=texture2D(t,gl_FragCoord.xy/sz);c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/255.0;gl_FragColor=c;}'});
  const q=new THREE.Mesh(new THREE.PlaneGeometry(2,2),m);q.frustumCulled=false;q.renderOrder=5;q.visible=false;scene.add(q);GX.vap=q;}
function gxVapStep(dt){const q=GX.vap;if(!q)return;const u=GX.vp.m.uniforms,w=gxQ()>0&&!(state==='menu')?clamp((CU.in-.05)*1.15,0,1):0;u.d.value+=(w-u.d.value)*Math.min(1,dt*2);q.visible=u.d.value>.02&&cloudIM[0].visible!==false;if(!q.visible)return;u.o.value.z-=(SPEED||0)*dt;u.o.value.y+=dt*1.2;}
function gxVapCam(){const q=GX.vap,V=GX.vp;if(!q||!q.visible)return;const u=V.m.uniforms,t=Math.tan(camera.fov*Math.PI/360);u.asp.value.set(t*camera.aspect,t);u.cw.value.copy(camera.matrixWorld);const e=camera.projectionMatrix.elements,z=-13;q.material.uniforms.zc.value=(e[10]*z+e[14])/-z;
  const s=renderer.getDrawingBufferSize(_gxV),w=Math.max(8,Math.ceil(s.x/4)),h=Math.max(8,Math.ceil(s.y/4));q.material.uniforms.sz.value.set(s.x,s.y);if(V.a.width!==w||V.a.height!==h){V.a.setSize(w,h);V.b.setSize(w,h);}gxDraw(V.m,V.a);V.f.uniforms.t.value=V.a.texture;V.f.uniforms.px.value.set(1/w,1/h);gxDraw(V.f,V.b);}

/* ===== RUPA BUMI: fraktal berabung (ridged multifractal) bertile 15 km; tinggi ikut kawasan sebenar pada peta ===== */
const GXR={uRel:{value:0},uH:{value:null},uTg:{value:new THREE.Vector4(0,0,0,0)},uSl:{value:new THREE.Vector3(0,1,0)}};
/* tinggi bukit (m) mengikut tempat sebenar [bujur, lintang, m] */
const GXH=TDW?[[15.0,37.7,1400],[13.8,42.2,1500],[15.9,39.8,1200],[16.4,39.3,1300],[20.8,39.6,1500],[21.4,38.9,1500],[21.6,40.6,1500],[23.3,41.8,1700],[24.6,42.75,1500],[21.4,42.6,1300],[24.8,45.5,1500],[25.6,45.45,1200],[14.6,47.3,1700],[15.6,47.6,1300],[17.2,43.8,1300],[18.9,43.0,1400],[22.3,37.4,1200],[24.9,35.3,1100]]:LBR?[[115.5,3.8,1300],[116.5,6.05,1500],[114,4.3,110],[114.9,5,70],[112,1.8,400],[114,.5,1000],[116.8,-1.2,80],[113.5,-2.4,30],[115.6,-2.5,500],[117.6,3.3,50],[118,5.7,120],[110.3,1.5,90],[120,-2,1300],[122,.8,700],[124.8,1.3,800],[122.3,-4,260],[121,6,220],[123,8,700],[125.2,7.4,900],[118.5,9.5,500],[127.8,1,600],[128.4,2.3,420],[130,-3.2,800],[133.5,-1,900],[134.9,-1,120],[126.7,-3.4,700]]:JV?[[112.6,-7.8,900],[110.2,-7.3,1000],[107.5,-7.1,1200],[114.2,-8.0,900],[111,-6.8,60],[106.6,-6.1,30],[101,-1.5,1200],[99,2,1100],[103.6,-4.3,900],[104.4,-2.6,30],[103,0,25],[101.4,4.5,1200],[102,4.7,1000],[101.7,3.1,110],[100.4,5.6,50],[103.2,3.8,60],[103.5,2.2,70],[115.3,3.5,1300],[116.5,6,1500],[114,4.3,110],[110.3,1.5,90],[112,1.5,400],[114,.5,1000],[116.8,-1.2,80],[113.5,-2.4,30],[115.6,-2.5,500],[117.5,3.3,50],[120,-2,1300],[119.6,-5.1,300],[122.3,-4,260],[115.2,-8.4,1000],[121,6,220],[106,-2.2,70]]:[[.0,51.2,150],[1.2,51.2,120],[-1.0,51.0,140],[-.2,52.2,70],[-2.5,51.5,190],[-.1,51.5,60],[1.2,52.2,40],[2.6,50.6,110],[1.8,49.8,130],[-.6,49.1,120],[-2.2,47.3,60],[-3.4,47.8,130],[4.5,52.2,4],[5.8,53.2,5],[7.2,53.4,8],[8.8,53.1,30],[10.0,53.6,55],[10.1,54.3,60],[13.4,52.5,55],[12.0,51.3,150],[10.5,51.7,520],[7.1,51.5,170],[7.0,50.6,330],[8.4,50.4,430],[10.2,50.1,420],[12.1,49.0,470],[11.5,47.6,900],[8.2,47.2,900],[5.5,50.2,420],[4.3,50.9,60]];
function gxRidge(){const N=512,H=new Float32Array(N*N);let j=0;const G=[];const R=srand(1717);for(let o=0;o<6;o++){const c=5<<o,g=new Float32Array(c*c*2);for(let i=0;i<c*c;i++){const a=R()*6.2832;g[i*2]=Math.cos(a);g[i*2+1]=Math.sin(a);}G.push([c,g]);}
  const nz=(o,x,y)=>{const[c,g]=G[o];x*=c;y*=c;const a=Math.floor(x),b=Math.floor(y),u=x-a,v=y-b,f=t=>t*t*t*(t*(t*6-15)+10),d=(i,k)=>{const q=(((a+i)%c)+((b+k)%c)*c)*2;return g[q]*(u-i)+g[q+1]*(v-k);},s=f(u),t=f(v),p=d(0,0),r=d(0,1);return (p+(d(1,0)-p)*s)*(1-t)+(r+(d(1,1)-r)*s)*t;};
  const row=()=>{const T=performance.now();while(j<N&&performance.now()-T<5){for(let i=0;i<N;i++){const x=i/N,y=j/N;let w=1,a=.5,h=0;for(let o=0;o<6;o++){let r=1-Math.abs(nz(o,x,y)*1.6);r*=r;r*=w;w=clamp(r*1.9,0,1);h+=r*a;a*=.5;}H[j*N+i]=h;}j++;}
    if(j<N){setTimeout(row,24);return;}let mn=9,mx=0;for(const h of H){if(h<mn)mn=h;if(h>mx)mx=h;}const D=new Uint8Array(N*N*4),q=(x,y)=>(H[((y+N)%N)*N+(x+N)%N]-mn)/(mx-mn);for(let y=0;y<N;y++)for(let x=0;x<N;x++){const i=(y*N+x)*4,dx=(q(x+1,y)-q(x-1,y))*N/2,dy=(q(x,y+1)-q(x,y-1))*N/2;D[i]=clamp(127.5+dx*4,0,255);D[i+1]=clamp(127.5+dy*4,0,255);D[i+2]=q(x,y)*255;D[i+3]=255;}
    const t=new THREE.DataTexture(D,N,N,THREE.RGBAFormat);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.minFilter=THREE.LinearMipmapLinearFilter;t.magFilter=THREE.LinearFilter;t.generateMipmaps=true;t.anisotropy=4;t.needsUpdate=true;GXR.uH.value=t;GX.rel=true;};row();}
function gxLand(){/* grid rapat di bawah kapal, renggang ke ufuk */
  const n=104,g=new THREE.PlaneGeometry(2,2,n,n).rotateX(-Math.PI/2),p=g.attributes.position,uv=g.attributes.uv,w=v=>Math.sign(v)*Math.pow(Math.abs(v),2.1)*30000;for(let i=0;i<p.count;i++){const x=w(p.getX(i)),z=w(p.getZ(i));p.setXYZ(i,x,0,z);uv.setXY(i,x/60000+.5,.5-z/60000);}g.computeBoundingSphere();ground.geometry.dispose();ground.geometry=g;ground.frustumCulled=false;
  const m=ground.material,o=m.onBeforeCompile;m.onBeforeCompile=s=>{o(s);Object.assign(s.uniforms,GXR);s.vertexShader='uniform float uRel;uniform sampler2D uH;uniform vec4 uTg;varying float vRl;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vRl=uRel;if(uTg.w>.5)vRl*=smoothstep(4200.0,8200.0,distance(position.xz,uTg.xy));if(uRel>.5){float hh=texture2D(uH,vUv).b-.32;transformed.y+=hh*vRl*(1.0-smoothstep(16000.0,26000.0,length(position.xz)));}');
    s.fragmentShader='uniform sampler2D uH;uniform vec3 uSl;varying float vRl;\n'+s.fragmentShader.replace('#include <fog_fragment>','if(vRl>.5){vec4 q=texture2D(uH,vUv);vec2 d=(q.xy-.498)*.25*255.0/15000.0*vRl;vec3 n=normalize(vec3(-d.x*5.0,1.0,d.y*5.0));float l=max(dot(n,uSl),0.0)/max(uSl.y,.16),k=clamp(vRl/420.0,0.0,1.0);gl_FragColor.rgb*=clamp(mix(1.0,l,.85),.50,1.42);gl_FragColor.rgb=mix(gl_FragColor.rgb,gl_FragColor.rgb*vec3(.70,.80,.68),k*smoothstep(.42,.75,q.b)*.75);}\n#include <fog_fragment>');};
  m.onBeforeCompile.toString=()=>'gxland';m.customProgramCacheKey=()=>'gxland';m.needsUpdate=true;}
function gxRelStep(dt){if(!GX.rel)return;let w=0;if(cruiseGround&&gxQ()>0){w=90;
    if(state==='play'&&mis&&GX.hp&&(curTh==='eur'||curTh==='bob'||curTh==='plo')&&(rstate==='in'||rstate==='out'||rstate==='bomb')){const q=nvAt();let s=0,h=0;for(const[x,y,a]of GX.hp){const d=1/(Math.pow(Math.hypot(q.x-x,q.y-y),2)+60);s+=d;h+=a*d;}if(s)w=h/s;}}
  const u=GXR.uRel;if(tdLow())w*=.2;u.value=!cruiseGround||RD.on?0:u.value<1?w:u.value+(w-u.value)*Math.min(1,dt*.12);const T=GXR.uTg.value;if(typeof tgtG!=='undefined'&&tgtG&&tgtG.visible!==false&&tgtG.parent)T.set(tgtG.position.x,tgtG.position.z,0,1);else T.w=0;GXR.uSl.value.copy(sunL.position).normalize();}

/* ===== PBR: pantulan langit sebenar untuk logam dan cat ===== */
function gxEnv(){const k=skyC.getContext('2d').getImageData(1,0,1,256).data,h=[4,60,110,128,140,220].map(i=>k[i*4]+','+k[i*4+1]+','+k[i*4+2]).join('|')+(landF>.5?'L':'S');if(h===GX.ek)return;GX.ek=h;
  if(!GX.pm){GX.pm=new THREE.PMREMGenerator(renderer);const s=GX.es=new THREE.Scene();const sk=new THREE.Mesh(new THREE.SphereGeometry(50,24,16),new THREE.ShaderMaterial({uniforms:{sky:GXS.sky},side:THREE.BackSide,vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',fragmentShader:'uniform sampler2D sky;varying vec3 d;void main(){vec3 c=texture2D(sky,vec2(.5,.5+asin(clamp(normalize(d).y,-1.0,1.0))/3.14159)).rgb;float l=dot(c,vec3(.33));c=mix(vec3(l),c,.42)*1.12;gl_FragColor=vec4(c,1.0);\n#include <encodings_fragment>\n}'}));GX.eg=new THREE.Mesh(new THREE.CircleGeometry(49,32).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({side:THREE.DoubleSide,fog:false}));GX.eg.position.y=-9;s.add(sk,GX.eg);}
  const f=scene.fog?scene.fog.color:new THREE.Color(.7,.75,.8);GX.eg.material.color.copy(landF>.5?_gxC.setRGB(.36,.42,.28):_gxC.setRGB(.13,.25,.32)).multiplyScalar(clamp(.12+hemi.intensity*1.05,.05,1)).lerp(f,.42);
  const o=GX.env,ac=renderer.autoClear;GX.env=GX.pm.fromScene(GX.es,.02,.1,100);renderer.autoClear=ac;scene.environment=GX.env.texture;if(o)o.dispose();}
/* bahan logam/cat: topeng logam dari warna tekstur (kelabu terang = aluminium), kekasaran ikut calitan tekstur */
function gxStd(o,kind){const m=new THREE.MeshStandardMaterial(Object.assign({},o,{metalness:1,roughness:1,envMapIntensity:kind==='paint'?.34:.92}));m.userData.gx=kind;return m;}
function gxPbr(f,kind,own){const me=kind==='metal'?'gxM=(1.0-smoothstep(.14,.24,gxS))*smoothstep(.22,.42,gxX);':'gxM=0.0;',ro=kind==='metal'?'mix(.62,.38+.24*(1.0-gxX),gxM)':'.60-.10*gxX';
  return f.replace('#include <roughnessmap_fragment>',`float gxX=max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b)),gxS=(gxX-min(diffuseColor.r,min(diffuseColor.g,diffuseColor.b)))/max(gxX,.001),gxM=0.0;${me}\nfloat roughnessFactor=${ro};`).replace('#include <metalnessmap_fragment>',`float metalnessFactor=gxM*.82${own?'*(gl_FrontFacing?1.0:.0)':''};`);}

/* ===== SINAR MATAHARI + KANTA ANAMORFIK: dari gambar sebenar, jadi sayap, tiang dan awan betul-betul menghalang cahaya ===== */
const _gxS=new THREE.Vector3(),_gxF=new THREE.Vector3(),_gxC=new THREE.Color(),_gxV=new THREE.Vector2();
function gxPostInit(){const mk=()=>new THREE.WebGLRenderTarget(4,4,{depthBuffer:false,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter});
  const p=GX.post={a:mk(),b:mk(),c:mk(),w:0,h:0,k:0,cp:null,sp:new THREE.Vector2(),asp:{value:1}};const S={value:p.sp};
  p.m1=gxM('uniform sampler2D t;uniform vec2 s;uniform float asp,dn;varying vec2 vUv;void main(){vec3 c=texture2D(t,vUv).rgb;float l=dot(c,vec3(.30,.55,.15)),d=length((vUv-s)*vec2(asp,1.0));float m=smoothstep(.50,.86,l+dn);gl_FragColor=vec4(m*exp(-d*2.3)*c+m*exp(-d*d*60.0)*.6,smoothstep(.93,1.0,l+dn*.6)*exp(-d*d*380.0));}',{t:{value:null},s:S,asp:p.asp,dn:{value:0}});
  p.m2=gxM('uniform sampler2D t;uniform vec2 s;varying vec2 vUv;void main(){vec2 d=(s-vUv)*.92/26.0,u=vUv+d*fract(sin(dot(gl_FragCoord.xy,vec2(12.98,78.23)))*43758.5);vec3 c=vec3(0.0);float w=1.0,q=0.0;for(int i=0;i<26;i++){vec2 e=clamp(u,.002,.998);c+=texture2D(t,e).rgb*w*step(0.0,u.x)*step(u.x,1.0)*step(0.0,u.y)*step(u.y,1.0);q+=w;w*=.955;u+=d;}gl_FragColor=vec4(c/q,1.0);}',{t:{value:null},s:S});
  p.m3=gxM('uniform sampler2D t;uniform vec2 px;varying vec2 vUv;void main(){float c=0.0,q=0.0;for(int i=-15;i<16;i++){float f=float(i),w=exp(-abs(f)*.17);c+=texture2D(t,vUv+vec2(f*.030,0.0)).a*w;q+=w;}float n=0.0;for(int i=-2;i<3;i++)n+=texture2D(t,vUv+vec2(float(i)*.006,0.0)).a;gl_FragColor=vec4(c/q,n*.2,0.0,1.0);}',{t:{value:null},px:{value:new THREE.Vector2()}});
  p.m4=gxM('uniform sampler2D a,b;uniform vec2 s;uniform vec3 sc;uniform float k,an,asp;varying vec2 vUv;void main(){vec3 c=texture2D(a,vUv).rgb*sc*k;float y=texture2D(b,vUv).r;c+=vec3(.42,.62,1.0)*y*an*3.4;vec2 g=vec2(1.0)-s;for(int i=0;i<3;i++){float f=.35+float(i)*.42;vec2 q=mix(s,g,f);vec2 e=(vUv-q)*vec2(asp*.62,1.0);float r=.030+.022*float(i);c+=vec3(.35+.2*float(i),.5,.75-.18*float(i))*smoothstep(r,r*.55,length(e))*texture2D(b,s).g*an*.16;}gl_FragColor=vec4(c,1.0);}',{a:{value:p.b.texture},b:{value:p.c.texture},s:S,sc:{value:new THREE.Color()},k:{value:0},an:{value:0},asp:p.asp},{transparent:true,blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.OneMinusSrcColorFactor});}
function gxCopy(){const p=GX.post,s=renderer.getDrawingBufferSize(_gxV);const w=s.x|0,h=s.y|0;if(!p.cp||p.w!==w||p.h!==h){if(p.cp)p.cp.dispose();p.w=w;p.h=h;p.cp=new THREE.DataTexture(new Uint8Array(w*h*3),w,h,THREE.RGBFormat);p.cp.minFilter=p.cp.magFilter=THREE.LinearFilter;p.cp.unpackAlignment=1;p.cp.needsUpdate=true;p.a.setSize(Math.max(8,w/6|0),Math.max(8,h/6|0));p.b.setSize(Math.max(8,w/6|0),Math.max(8,h/6|0));p.c.setSize(Math.max(8,w/6|0),Math.max(8,h/6|0));}
  renderer.copyFramebufferToTexture(_gxV.set(0,0),p.cp);}
function gxPost(force){const p=GX.post;if(!p||!GX.ok)return;const sun=GXS.sun.value;camera.getWorldDirection(_gxF);const d=_gxF.dot(sun);let w=(gxQ()>0||force)&&d>.30&&sunL.intensity>.2&&!SX.night&&sun.y>-.04?clamp((d-.30)*3,0,1):0;w*=weather==='over'?.35:weather==='fog'?.2:weather==='haze'?.8:1;w*=1-.7*CU.in;p.k=w;
  if(w<.01)return;_gxS.copy(sun).multiplyScalar(4000).add(camera.position).project(camera);p.sp.set(_gxS.x*.5+.5,_gxS.y*.5+.5);p.asp.value=camera.aspect;gxCopy();
  const dn=weather==='dawn'?.14:0;p.m1.uniforms.t.value=p.cp;p.m1.uniforms.dn.value=dn;gxDraw(p.m1,p.a);p.m2.uniforms.t.value=p.a.texture;gxDraw(p.m2,p.b);p.m3.uniforms.t.value=p.a.texture;gxDraw(p.m3,p.c);
  const u=p.m4.uniforms;u.sc.value.copy(sunL.color);u.k.value=w*(RUT.tk||REAL.on?.34:RUT.on||ckOn?.62:.66);u.an.value=w*(photo?1:ext||state==='menu'?.8:.38);gxDraw(p.m4,null,true);}

/* ===== OCCLUSION CULLING: GPU ditanya sama ada kotak setiap kapal kelihatan; yang tertutup penuh oleh badan sendiri tidak dilukis ===== */
function gxOccInit(){const gl=renderer.getContext(),m=new THREE.MeshBasicMaterial({colorWrite:false,depthWrite:false,side:THREE.DoubleSide,fog:false}),g=new THREE.BoxGeometry(1,1,1);
  const add=(get,s)=>{const b=new THREE.Mesh(g,m);b.scale.set(...s);b.renderOrder=4;b.frustumCulled=true;b.visible=false;const o={b,get,q:gl.createQuery(),w:0,h:0,off:false,run:0,m:null};b.onBeforeRender=()=>{if(o.w||GX.pass)return;gl.beginQuery(gl.ANY_SAMPLES_PASSED_CONSERVATIVE,o.q);o.run=1;};b.onAfterRender=()=>{if(!o.run)return;gl.endQuery(gl.ANY_SAMPLES_PASSED_CONSERVATIVE);o.run=0;o.w=1;};scene.add(b);GX.occ.push(o);};
  for(let i=0;i<wingmen.length;i++)add(()=>wingmen[i].m,[42,12,34]);for(let i=0;i<sqShips.length;i++)add(()=>sqShips[i].m,[44,14,36]);}
function gxOccSet(o,off){if(o.off===off)return;o.off=off;if(o.m)o.m.traverse(x=>{if(!x.isLight){if(off){x.userData.gxl=x.layers.mask;x.layers.mask=0;}else if(x.userData.gxl!==undefined){x.layers.mask=x.userData.gxl;delete x.userData.gxl;}}});}
function gxOccStep(){if(!GX.occ.length)return;const gl=renderer.getContext(),act=(RUT.on||REAL.on||ckOn||walk)&&!ext&&!photo&&state==='play'&&gxQ()>=0;
  for(const o of GX.occ){const m=o.get();if(o.m!==m){gxOccSet(o,false);o.m=m;}if(o.w&&gl.getQueryParameter(o.q,gl.QUERY_RESULT_AVAILABLE)){const v=gl.getQueryParameter(o.q,gl.QUERY_RESULT);o.w=0;if(v)o.h=0;else o.h++;}
    const on=act&&m&&m.visible&&m.parent;o.b.visible=!!on;if(!on){o.h=0;gxOccSet(o,false);continue;}m.getWorldPosition(o.b.position);const d=o.b.position.distanceTo(camera.position);if(d<45){o.h=0;o.b.visible=false;}m.getWorldQuaternion(o.b.quaternion);gxOccSet(o,o.h>=4);}}

/* ===== PANTULAN SKRIN (SSR): landasan dan lopak basah memantulkan kapal, bangunan dan langit ===== */
const GXSS={tC:{value:null},tD:{value:null},uWt:{value:0},uPV:{value:new THREE.Matrix4()},uIP:{value:new THREE.Matrix4()},uV:{value:new THREE.Matrix4()},uP:{value:new THREE.Matrix4()},nf:{value:new THREE.Vector2()},sky:GXS.sky,n3:GXS.n3,uRn:{value:0},uAf:{value:new THREE.Matrix4()},uCm:{value:new THREE.Vector3()},tm:GXS.time};
/* three.js r128 TIDAK menghantar cameraPosition kepada MeshBasicMaterial: guna uCm sendiri */
function gxWetMat(m,base){if(!m||m.userData.gxw)return;m.userData.gxw=1;const o=m.onBeforeCompile;m.onBeforeCompile=s=>{o&&o(s);Object.assign(s.uniforms,GXSS);s.vertexShader='varying vec3 gxP;varying vec3 gxL;varying vec2 gxC;\n'+s.vertexShader.replace('#include <fog_vertex>',`#include <fog_vertex>\n #ifdef USE_INSTANCING\n gxL=(instanceMatrix*vec4(position,1.0)).xyz;\n #else\n gxL=position;\n #endif\n gxC=position.xz;gxP=(modelMatrix*vec4(gxL,1.0)).xyz;gxL=gxP;`);
  s.fragmentShader=GXN+`uniform sampler2D tC,tD,sky;uniform float uWt,uRn,tm;uniform mat4 uPV,uV,uAf;uniform vec3 uCm;varying vec2 gxC;uniform vec2 nf;varying vec3 gxP;varying vec3 gxL;
float gxZ(vec2 u){float z=texture2D(tD,u).x*2.0-1.0;return 2.0*nf.x*nf.y/(nf.y+nf.x-z*(nf.y-nf.x));}
`+s.fragmentShader.replace('#include <fog_fragment>',`${base>0?'':'{vec2 pc=(uAf*vec4(gxP,1.0)).xz;float fa=1.0-smoothstep(60.0,400.0,distance(uCm,gxP));float c1=texture(n3,vec3(pc/19.0,.55)).r-.5,c2=texture(n3,vec3(pc/2.7,.15)).g-.5,c3=texture(n3,vec3(pc.x/5.0,pc.y/5.0,.85)).r;gl_FragColor.rgb*=1.0+(c1*.30+c2*.22*fa)*.8-smoothstep(.62,.74,c3)*.16*fa;}'}\nif(uWt>.02){vec3 V=normalize(uCm-gxP);float ds=distance(uCm,gxP);vec2 pl=(uAf*vec4(gxP,1.0)).xz;
 /* konkrit lembap: gelap sekata dengan kilat kabur; lopak hanya sedikit, di lekuk yang tetap pada jalan (koordinat pangkalan) */
 float a1=texture(n3,vec3(pl/47.0,.2)).r,a2=texture(n3,vec3(pl/13.0,.7)).r,a3=texture(n3,vec3(pl/3.1,.4)).g,pn=a1*.56+a2*.40+a3*.04;
 float pd=${base>0?'smoothstep(1.0,.72,length(gxC)+(a3-.5)*.55)':'smoothstep(.560,.640,pn)'};pd*=1.0-.85*smoothstep(90.0,320.0,ds);
 float rp=(1.0-smoothstep(8.0,45.0,ds))*uRn;vec3 n=normalize(vec3((texture(n3,vec3(pl/.55,tm*.9)).g-.5)*.016*rp,1.0,(texture(n3,vec3(pl/.55+.4,tm*.9)).r-.5)*.016*rp)),R=reflect(-V,n);
 float fr=pow(1.0-max(V.y,0.0),5.0),Fd=(.015+.30*fr)*uWt,Fp=(.03+.80*fr)*uWt;
 vec3 sk=texture2D(sky,vec2(.5,.5+asin(clamp(R.y+.30,.03,1.0))/3.14159)).rgb*.80,rc=texture2D(sky,vec2(.5,.5+asin(clamp(R.y,.03,1.0))/3.14159)).rgb*.88;float hk=0.0;
 if(R.y>.004&&ds<260.0){float t=.5,ht=0.0;vec2 hu=vec2(0.0);for(int i=0;i<18;i++){vec3 q=gxP+R*t;vec4 c=uPV*vec4(q,1.0);if(c.w<.1)break;vec2 u=c.xy/c.w*.5+.5;if(u.x<0.0||u.x>1.0||u.y<0.0||u.y>1.0)break;float z=gxZ(u),dz=c.w-z;if(dz>0.0&&dz<t*.30+1.2){ht=1.0;hu=u;break;}t*=1.34;}
  if(ht>.5){vec2 e=smoothstep(vec2(0.0),vec2(.08),hu)*smoothstep(vec2(0.0),vec2(.08),1.0-hu);hk=e.x*e.y;vec3 h=texture2D(tC,hu).rgb;rc=mix(rc,h,hk);sk=mix(sk,h,hk*.45);}}
 vec3 bs=gl_FragColor.rgb*(1.0-.30*uWt)*(.96+.08*a2);
 ${base>0?'gl_FragColor.rgb=mix(bs*.62,rc,Fp);gl_FragColor.a=pd*uWt*.86;':'gl_FragColor.rgb=mix(mix(bs,sk,Fd),mix(bs*.62,rc,Fp),pd);'}}
#include <fog_fragment>`);};const k='gxw'+base;m.customProgramCacheKey=()=>k;m.needsUpdate=true;}
function gxSsrInit(){const L=new Set();airfield.traverse(o=>{if(!o.isMesh||!o.geometry)return;const m=o.material;if(Array.isArray(m)||m.transparent)return;const c=m.color;if(m===AFX.rwMat||!DE&&m.isMeshBasicMaterial&&m.polygonOffset&&c&&Math.abs(c.r-c.g)<.03&&Math.abs(c.g-c.b)<.03&&c.r<.45)L.add(m);});L.forEach(m=>gxWetMat(m,0));if(AFX.puddles[0])gxWetMat(AFX.puddles[0].material,1);
  const dt=new THREE.DepthTexture(4,4);dt.type=THREE.UnsignedIntType;GX.dz=new THREE.WebGLRenderTarget(4,4,{minFilter:THREE.NearestFilter,magFilter:THREE.NearestFilter,depthTexture:dt});GX.dm=new THREE.MeshBasicMaterial({side:THREE.DoubleSide,fog:false});GXSS.tD.value=dt;}
function gxWetStep(dt){const g=state==='takeoff'||state==='landing'||state==='menu',w=g&&(weather==='over'||weather==='fog'||weather==='night')?(weather==='over'?1:.7):0;GX.wet=w;GXSS.uWt.value=!w||gxQ()<1?0:w;GXSS.uRn.value=weather==='over'&&GSN.s.value<.35?1:0;}
function gxSsr(){if(GX.dz&&airfield.visible){camera.getWorldPosition(GXSS.uCm.value);airfield.updateWorldMatrix(true,false);GXSS.uAf.value.copy(airfield.matrixWorld).invert();}if(!GX.dz||!GXSS.uWt.value||!airfield.visible)return;const p=GX.post;GXSS.nf.value.set(camera.near,camera.far);
  if(gxQ()<2||AL>400){GXSS.tC.value=p.cp;if(!GX.dzc){GX.dzc=1;}return;}
  const s=renderer.getDrawingBufferSize(_gxV),w=Math.max(8,s.x/3|0),h=Math.max(8,s.y/3|0);if(GX.dz.width!==w||GX.dz.height!==h)GX.dz.setSize(w,h);
  /* kedalaman benda tegak sahaja (bukan tanah, langit, awan): lapisan 3 */
  if(GX.lt===undefined||GX.t-GX.lt>1.5){GX.lt=GX.t;const T=o=>{if(!o.isMesh||o.isSkinnedMesh||!o.geometry||Array.isArray(o.material)&&!o.material.length)return;const m=Array.isArray(o.material)?o.material[0]:o.material;if(m.transparent||m.depthWrite===false)return;if(o.userData.gx3===undefined){const g=o.geometry;if(!g.boundingBox)g.computeBoundingBox();o.userData.gx3=g.boundingBox.max.y-g.boundingBox.min.y>1.2;}if(o.userData.gx3)o.layers.enable(3);};airfield.traverse(T);fleet.forEach(f=>f.m&&f.m.traverse(T));sqShips.forEach(f=>f.m.traverse(T));}
  const o=renderer.getRenderTarget(),mk=camera.layers.mask,bg=scene.background,om=scene.overrideMaterial;GX.pass=1;camera.layers.set(3);scene.overrideMaterial=GX.dm;scene.background=null;renderer.setRenderTarget(GX.dz);renderer.clear();renderer.render(scene,camera);renderer.setRenderTarget(o);camera.layers.mask=mk;scene.overrideMaterial=om;scene.background=bg;GX.pass=0;
  GXSS.uPV.value.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);GXSS.tC.value=p.cp;GX.ss=1;}
/* warna bingkai sebelum ini (untuk SSR) */
function gxAfter(){if(GX.ss){GX.ss=0;if(GX.post.k<.01)gxCopy();}}

/* ===== permulaan dan langkah ===== */
function gxInit(){if(!GX.ok)return;try{GX.n3=gxNoise();GXS.n3.value=GX.n3;gxSeaInit();gxCloudInit();gxVapInit();gxLand();gxRidge();gxPostInit();gxOccInit();
    GX.hp=GXH.map(([o,a,h])=>[GLX(o),GLY(a),h]);}catch(e){GX.ok=false;console.warn('gx',e);}}
function gxStep(dt){if(!GX.ok)return;GX.t+=dt;GXS.time.value=TREET.value=GX.t;WORLD.updateWorldMatrix(true,false);GXS.sun.value.copy(sunL.position).transformDirection(WORLD.matrixWorld);GXS.sunC.value.copy(sunL.color).multiplyScalar(sunL.intensity);GXS.amb.value.copy(hemi.color).multiplyScalar(hemi.intensity);
  gxVapStep(dt);gxRelStep(dt);gxWetStep(dt);if(!GX.sr&&AFX.rwMat&&AFX.puddles.length){GX.sr=1;gxSsrInit();}}
/* kerja GPU: sekali setiap bingkai lukisan, bukan dalam simulasi */
function gxPre(){const n=performance.now(),dt=Math.min(.1,(n-(GX.lp||n))/1000);GX.lp=n;gxSeaStep(dt);gxCloudStep();gxOccStep();if(n-(GX.en||0)>700){GX.en=n;try{gxEnv();}catch(e){GX.ee=e;}}}
