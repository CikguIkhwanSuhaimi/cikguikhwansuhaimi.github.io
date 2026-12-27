/* ---------- TONE MAPPING FILMIK + LANGIT IKUT MATAHARI ----------
   Seluruh game bekerja dalam ruang warna paparan, jadi lengkung ini tidak mengubah tengah: gelap dan sederhana kekal, yang melebihi .62 dilandaikan ke putih dan bukan dipotong. */
const LGT={on:false,rt:null,m:null,k:'',ss:1,u:{lut:{value:null},sky:{value:skyTex},sun:{value:new THREE.Vector3(0,1,0)},w:{value:0},sc:{value:new THREE.Color(1,1,1)},dk:{value:0},fl:{value:0}}};
function lgInit(){if(!GX.ok)return;try{const C=THREE.ShaderChunk,a='vec3 CustomToneMapping( vec3 color ) { return color; }';if(C.tonemapping_pars_fragment.indexOf(a)<0)return;
  C.tonemapping_pars_fragment=C.tonemapping_pars_fragment.replace(a,`vec3 CustomToneMapping( vec3 color ) { vec3 c=max(color,0.0)*toneMappingExposure;c=mix(c,c*c*(3.0-2.0*min(c,vec3(1.0))),.10*step(max(c.r,max(c.g,c.b)),1.0));
	float m=max(c.r,max(c.g,c.b));if(m>.62){float t=.62+.38*(1.0-exp(-(m-.62)/.38));c*=t/m;c=mix(c,vec3(t),smoothstep(.95,2.6,m)*.55);}return c; }`);
  renderer.toneMapping=THREE.CustomToneMapping;renderer.toneMappingExposure=1;sun.material.toneMapped=false;
  /* peta langit 128x64: x = jarak sudut mendatar dari matahari (padat dekat matahari), y = ketinggian (padat dekat ufuk). Rayleigh + aerosol + ozon, satu serakan + anggaran serakan berganda */
  LGT.rt=new THREE.WebGLRenderTarget(128,64,{depthBuffer:false,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter});LGT.u.lut.value=LGT.rt.texture;
  LGT.m=gxM(`varying vec2 vUv;uniform float se,al,tb;const float R=6371e3,T=6456e3;const vec3 bR=vec3(5.8e-6,13.5e-6,33.1e-6),bO=vec3(.65e-6,1.88e-6,.085e-6);
float hit(vec3 p,vec3 d,float r){float b=dot(p,d),c=dot(p,p)-r*r,h=b*b-c;return h<0.0?-1.0:-b+sqrt(h);}
vec3 dn(float h){return vec3(exp(-h/8000.0),exp(-h/1300.0)*tb,max(0.0,1.0-abs(h-25000.0)/15000.0));}
vec3 ext(vec3 o){return bR*o.x+vec3(4.4e-6)*o.y+bO*o.z;}
vec3 lt(vec3 p,vec3 s){float b=dot(p,s),q=dot(p,p)-b*b;float gr=b<0.0?smoothstep(R-9000.0,R+3000.0,sqrt(q)):1.0;float L=hit(p,s,T)/7.0;vec3 o=vec3(0.0);for(int i=0;i<7;i++)o+=dn(max(0.0,length(p+s*(float(i)+.5)*L)-R))*L;return exp(-ext(o))*gr;}
void main(){float az=vUv.x*vUv.x*3.14159,el=vUv.y*vUv.y*1.6057-.0349;vec3 d=vec3(cos(el)*cos(az),sin(el),cos(el)*sin(az)),s=vec3(cos(se),sin(se),0.0),p=vec3(0.0,R+al+30.0,0.0);
 float L=min(hit(p,d,T),420e3),mu=dot(d,s),pr=.0597*(1.0+mu*mu),g=.76,pm=.1194*(1.0-g*g)*(1.0+mu*mu)/((2.0+g*g)*pow(max(1.0+g*g-2.0*g*mu,1e-3),1.5));vec3 o=vec3(0.0),c=vec3(0.0),ms=vec3(0.0);float t0=0.0;
 for(int i=0;i<20;i++){float t1=L*pow((float(i)+1.0)/20.0,1.8),dt=t1-t0;vec3 q=p+d*(t0+t1)*.5;t0=t1;vec3 n=dn(max(0.0,length(q)-R));o+=n*dt*.5;vec3 a=exp(-ext(o)),u=lt(q,s);o+=n*dt*.5;c+=a*u*(bR*n.x*pr+vec3(4.0e-6)*n.y*pm)*dt;ms+=a*(u*.7+vec3(.10,.13,.19)*smoothstep(-.10,.25,s.y))*(bR*n.x+vec3(4.0e-6)*n.y)*dt;}
 c=(c+ms*.026)*22.0;c=1.0-exp(-c);gl_FragColor=vec4(pow(c,vec3(1.0/2.2)),1.0);}`,{se:{value:.5},al:{value:0},tb:{value:1}});
  const M=new THREE.ShaderMaterial({uniforms:LGT.u,side:THREE.BackSide,depthWrite:false,depthTest:false,fog:false,vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',
    fragmentShader:`uniform sampler2D lut,sky;uniform vec3 sun,sc;uniform float w,dk,fl;varying vec3 d;void main(){vec3 v=normalize(d);float el=asin(clamp(v.y,-1.0,1.0));vec3 c=texture2D(sky,vec2(.5,.5+el/3.14159)).rgb;
 float k=w*smoothstep(-.01,.26,el);k=mix(k,w*smoothstep(0.0,.12,el),smoothstep(.10,.35,sun.y));if(k>.004){float q=length(v.xz)*length(sun.xz);float az=q<1e-4?0.0:acos(clamp(dot(v.xz,sun.xz)/q,-1.0,1.0));vec3 p=texture2D(lut,vec2(sqrt(az/3.14159),sqrt(clamp((el+.0349)/1.6057,0.0,1.0)))).rgb;c=mix(c,p,k);}
 /* cakera matahari sebenar: 0.53 darjah */float a=acos(clamp(dot(v,sun),-1.0,1.0));c+=sc*w*(smoothstep(.0062,.0040,a)*1.2+exp(-a*70.0)*.30);
 c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.98,78.23)))*43758.5)-.5)/200.0;c=mix(c,vec3(.17,.20,.24)*(.7+.6*smoothstep(.5,-.05,el)),dk)+vec3(.50,.58,.74)*fl;gl_FragColor=vec4(c,1.0);}`});
  SKY.material=M;LGT.ss=.40;sun.scale.multiplyScalar(LGT.ss);LGT.on=true;}catch(e){console.warn('langit',e);}}
/* langkah lukis: peta dikira semula hanya bila matahari, ketinggian atau kejernihan berubah */
function lgPre(){if(!LGT.on)return;const s=LGT.u.sun.value.copy(sunL.position).normalize(),el=Math.asin(clamp(s.y,-.2,1)),al=state==='play'||state==='takeoff'||state==='landing'?Math.max(0,AL):0,w=clamp((wxGlare-.22)/.6,0,1)*.88*(SX.night?0:1),tb=clamp(scene.fog.density/.0002,.8,4);
  LGT.u.w.value=w;LGT.u.sc.value.copy(sun.material.color).multiplyScalar(clamp(sunL.intensity*1.1,0,1));renderer.toneMappingExposure=1+.07*dkF();
  const k=[Math.round(el*90),Math.round(al/250),Math.round(tb*5)].join();if(w>.01&&k!==LGT.k){LGT.k=k;const u=LGT.m.uniforms;u.se.value=el;u.al.value=al;u.tb.value=tb;gxDraw(LGT.m,LGT.rt);}}
