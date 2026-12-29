/* ---------- JEJAK KONDENSASI: jalur bersambung dari setiap enjin (bukan kepulan berasingan). Titik jejak kekal dalam udara dan hanyut ke belakang ikut kelajuan formasi; muncul sedikit di belakang enjin, mengembang, kemudian lesap perlahan ---------- */
const JK={N:30,M:84,m:null,F:[],A:new Map(),n:0};
function jkInit(){if(!GX.ok||!GXS.n3.value)return;const V=JK.M*JK.N*2,g=new THREE.BufferGeometry(),at=(n,s)=>{const a=new THREE.BufferAttribute(new Float32Array(V*s),s);a.setUsage(THREE.DynamicDrawUsage);g.setAttribute(n,a);return a.array;};
  JK.p=at('position',3);JK.t=at('tn',3);JK.d=at('dt',4);const ix=new Uint16Array(JK.M*(JK.N-1)*6);let k=0;for(let t=0;t<JK.M;t++)for(let i=0;i<JK.N-1;i++){const a=(t*JK.N+i)*2;ix[k++]=a;ix[k++]=a+1;ix[k++]=a+2;ix[k++]=a+1;ix[k++]=a+3;ix[k++]=a+2;}g.setIndex(new THREE.BufferAttribute(ix,1));
  const m=new THREE.ShaderMaterial({uniforms:Object.assign(THREE.UniformsUtils.merge([THREE.UniformsLib.fog]),{cc:{value:CLM.color},us:{value:0},st:{value:1}},GXS),transparent:true,depthWrite:false,side:THREE.DoubleSide,fog:true,
    vertexShader:`uniform float us,st;attribute vec3 tn;attribute vec4 dt;varying vec4 vD;varying float vS,vW,vN;varying vec3 vF;
#include <fog_pars_vertex>
void main(){float sd=sign(dt.x),w=abs(dt.x);vec3 P=(modelMatrix*vec4(position,1.0)).xyz,e=cameraPosition-P;float L=length(e);vec3 s=cross(normalize(mat3(modelMatrix)*tn),e/L);float q=length(s);s/=max(q,.05);vec4 mvPosition=viewMatrix*vec4(P+s*sd*w,1.0);gl_Position=projectionMatrix*mvPosition;
 vD=vec4(dt.x,dt.y+us,dt.z*st,dt.w);vS=sd;vW=w;vN=smoothstep(7.0,34.0,L);vF=-e/L;
#include <fog_vertex>
}`,fragmentShader:'precision highp float;\n'+GXN+`uniform vec3 cc,sun,sunC,amb;varying vec4 vD;varying float vS,vW,vN;varying vec3 vF;
#include <fog_pars_fragment>
void main(){float u=vD.y,sd=vD.w;/* urat berpintal */float v=vS+(sin(u/23.0+sd*6.0)*.11+sin(u/9.5+sd*17.0)*.06);
 float n=texture(n3,vec3(u/118.0,v*.16+sd,sd*.7)).r*.62+texture(n3,vec3(u/41.0,v*.34+sd,sd)).g*.38;
 float r=1.0-abs(v),a=smoothstep(0.0,.55,r+(n-.55)*1.15)*smoothstep(0.0,.16,1.0-abs(vS));a*=vD.z*vN*(.62+.38*n);
 #ifdef USE_FOG
 a*=1.0-.75*(1.0-exp(-fogDensity*fogDensity*fogDepth*fogDepth));
 #endif
 if(a<.004)discard;float c=max(dot(vF,sun),0.0);vec3 L=(sunC*(.62+.30*r+.9*pow(c,12.0))+amb*.46)*mix(vec3(1.0),cc,.6);
 #ifdef USE_FOG
 L=max(L,fogColor*1.05);   /* mendung: jejak ais tidak pernah lebih gelap daripada udara di belakangnya */
 #endif
 L=L/(1.0+max(vec3(0.0),L-.88)*.8);gl_FragColor=vec4(L,min(a,.9));}`});
  JK.m=new THREE.Mesh(g,m);JK.m.frustumCulled=false;JK.m.renderOrder=3;scene.add(JK.m);for(let i=0;i<JK.M;i++)JK.F.push({P:new Float32Array(JK.N*3),a:new Float32Array(JK.N),s:new Float32Array(JK.N),u:new Float32Array(JK.N),n:0});jkFar(m);}
/* kumpulan jauh: jejak pegun dalam bingkai mereka, satu panggilan lukis untuk semua; urat hingarnya mengalir ke belakang ikut kelajuan */
function jkFar(m0){const h=fars.find(f=>f.far);if(!h||!FARP.length)return;const R=srand(808),S=12,X=[],T=[],D=[],I=[];
  for(const[x,y,z]of FARP){const L=1700+R()*1100,sd=R(),wa=R()*6.28,al=.72+R()*.28;for(const e of[-1,1]){const b=X.length/3;for(let i=0;i<=S;i++){const q=Math.pow(i/S,1.5),dz=12+L*q,px=x+e*4.8*(1-q*.35)+Math.sin(wa+q*5)*9*q,py=y+.2-q*6+Math.sin(wa*2+q*4)*4*q,w=1.1+11*Math.pow(q,.62),a=al*clamp(i/1.2,0,1)*Math.pow(1-q,.75);
      for(const s of[-1,1]){X.push(px,py,z+dz);T.push(0,0,-1);D.push(s*w,-dz,a,sd+e*.21);}if(i<S){const k=b+i*2;I.push(k,k+1,k+2,k+1,k+3,k+2);}}}}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(X,3));g.setAttribute('tn',new THREE.Float32BufferAttribute(T,3));g.setAttribute('dt',new THREE.Float32BufferAttribute(D,4));g.setIndex(I);
  const u={};for(const k in m0.uniforms)u[k]=m0.uniforms[k];u.us={value:0};u.st={value:0};const m=new THREE.ShaderMaterial({uniforms:u,vertexShader:m0.vertexShader,fragmentShader:m0.fragmentShader,transparent:true,depthWrite:false,side:THREE.DoubleSide,fog:true});
  const o=JK.far=new THREE.Mesh(g,m);o.frustumCulled=false;o.renderOrder=3;o.visible=false;h.m.add(o);JK.fu=u;}
function jkFarStep(dt,c){if(!JK.far)return;const u=JK.fu;u.st.value+=(c-u.st.value)*Math.min(1,dt*.5);u.us.value=(u.us.value+SPEED*dt)%48380;JK.far.visible=u.st.value>.02;}
const _jkV=new THREE.Vector3();
/* satu enjin: k = kunci, x/y/z = kedudukan ekzos di dunia, s = kuat jejak */
function jkEmit(k,x,y,z,s,iv,w0,w1){let T=JK.A.get(k);if(!T){if(s<.03)return;T=JK.F.pop();if(!T)return;T.n=0;T.iv=iv;T.w0=w0;T.w1=w1;T.sd=Math.random();T.t=0;JK.A.set(k,T);}
  T.on=JK.fr;const P=T.P;if(!T.n){for(let j=0;j<2;j++){P[j*3]=x;P[j*3+1]=y;P[j*3+2]=z;T.a[j]=0;T.s[j]=s;T.u[j]=0;}T.n=2;return;}
  P[0]=x;P[1]=y;P[2]=z;T.a[0]=0;T.s[0]=s;T.u[0]=T.u[1]+Math.hypot(x-P[3],y-P[4],z-P[5]);
  if(T.t>=T.iv){T.t=0;const n=Math.min(JK.N,T.n+1);P.copyWithin(3,0,(n-1)*3);T.a.copyWithin(1,0,n-1);T.s.copyWithin(1,0,n-1);T.u.copyWithin(1,0,n-1);T.n=n;}}
function jkClear(){for(const T of JK.A.values())JK.F.push(T);JK.A.clear();if(JK.m)JK.m.visible=false;}
function jkStep(dt){if(!JK.m){if(GX.ok&&!JK.x){JK.x=1;jkInit();}return;}if(state!=='play'&&!(state==='menu'&&AL>3600)){if(JK.A.size)jkClear();if(JK.far){JK.far.visible=false;JK.fu.st.value=0;}return;}
  JK.fr=(JK.fr||0)+1;const dz=SPEED*dt,dy=(P.sink||0)*dt;
  const jc=Math.cos(PLN.d),js=Math.sin(PLN.d);for(const T of JK.A.values()){T.t+=dt;const Q=T.P;for(let i=1;i<T.n;i++){if(PLN.d){const x=Q[i*3],z=Q[i*3+2];Q[i*3]=x*jc-z*js;Q[i*3+2]=x*js+z*jc;}Q[i*3+1]+=dy;Q[i*3+2]+=dz;T.a[i]+=dt;}}
  const c=ctrF();jkFarStep(dt,c);
  if(c>.02||JK.A.size){
    fleet.forEach((T,i)=>{const m=T.m;if(!m||!T.ok||!m.visible)return;for(let e=0;e<4;e++){if(DE&&(e&1))continue;const h=T.e[e];if(!(h>0)||!m.userData.eng||!m.userData.eng[e])continue;_jkV.copy(m.userData.eng[e]).applyMatrix4(m.matrixWorld);jkEmit('w'+i+e,_jkV.x,_jkV.y,_jkV.z+2,c*(.6+.4*h/100),.8,.55,DE?8.5:7);}});
    sqShips.forEach((f,i)=>{const m=f.m;if(!m||!m.visible||!m.parent||f.ok===false)return;m.updateMatrixWorld();for(let e=0;e<2;e++){const x=(DE?2.68:4.8)*(e?1:-1);_jkV.set(x,.2,-3).applyMatrix4(m.matrixWorld);jkEmit('s'+i+e,_jkV.x,_jkV.y,_jkV.z,c*.95,.8,1.1,DE?8.5:11);}});
    escorts.forEach((f,i)=>{if(f.state==='dead'||f.engOut||!f.m.visible)return;const p=f.m.position;jkEmit(f.jk||(f.jk='e'+Math.random()),p.x-f.fw.x*4,p.y-f.fw.y*4,p.z-f.fw.z*4,c*.75,.22,.35,3.4);});
    for(const f of fighters){if(f.state!=='fly'||f.engOut||!f.m.visible)continue;const p=f.m.position,w=f.fw||{x:0,y:0,z:1};jkEmit(f.jk||(f.jk='f'+Math.random()),p.x-w.x*4,p.y-w.y*4,p.z-w.z*4,c*.75,.22,.35,3.4);}}
  /* tulis geometri */
  let o=0;const X=JK.p,TN=JK.t,D=JK.d;
  for(const[k,T]of JK.A){const L=T.iv*(JK.N-1);if(T.on!==JK.fr&&(T.n<2||T.a[1]>L)){JK.F.push(T);JK.A.delete(k);continue;}const Q=T.P,b=o*JK.N;
    for(let i=0;i<JK.N;i++){const j=Math.min(i,T.n-1),h=Math.max(0,j-1),q=Math.min(T.n-1,j+1),a=T.a[j],w=T.w0+(T.w1-T.w0)*Math.pow(Math.min(1,a/L),.62),al=i>=T.n?0:T.s[j]*clamp((a-.12)/.55,0,1)*Math.pow(Math.max(0,1-a/L),.75)*(j===T.n-1&&T.n<JK.N?0:1);
      const tx=Q[h*3]-Q[q*3],ty=Q[h*3+1]-Q[q*3+1],tz=Q[h*3+2]-Q[q*3+2]-1e-3;
      for(let s=0;s<2;s++){const v=(b+i)*2+s;X[v*3]=Q[j*3];X[v*3+1]=Q[j*3+1];X[v*3+2]=Q[j*3+2];TN[v*3]=tx;TN[v*3+1]=ty;TN[v*3+2]=tz;D[v*4]=s?w:-w;D[v*4+1]=T.u[j];D[v*4+2]=al;D[v*4+3]=T.sd;}}o++;}
  const g=JK.m.geometry;JK.m.visible=o>0;g.setDrawRange(0,o*(JK.N-1)*6);for(const n of['position','tn','dt']){const a=g.attributes[n];a.updateRange.count=o*JK.N*2*a.itemSize;a.needsUpdate=true;}}
