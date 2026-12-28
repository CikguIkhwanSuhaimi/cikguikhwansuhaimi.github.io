/* ================= LANGIT HUTAN: SIANG, SENJA, MALAM =================
   Kubah langit prosedural: warna ikut jam, awan bergerak, matahari, bulan dengan fasa ikut tarikh sebenar, bintang berkelip dan Bima Sakti. Di dalam hutan ufuknya bercantum dengan warna kabus supaya pokok jauh tidak terpotong.
   lr = awalan. Satu panggilan lukis. */
const LR={m:null,u:null,id:-1,il:.5};
/* fasa bulan daripada tarikh: 0 bulan baharu, .5 purnama */
function lrFasa(){const d=(camp&&camp.date||Date.UTC(1944,10,16))+((RM.v&&RM.v.day||1)-1)*864e5;return(((d-Date.UTC(2000,0,6,18,14))/864e5/29.530588)%1+1)%1;}
function lrInit(){if(LR.m)return;LR.u={hz:{value:new THREE.Color()},sd:{value:new THREE.Vector3(0,1,0)},md:{value:new THREE.Vector3(0,1,0)},nt:{value:0},dk:{value:0},rn:{value:0},rT:RMK.t,lo:{value:1},ph:{value:.5},cl:{value:.58}};
  const M=new THREE.ShaderMaterial({uniforms:LR.u,side:THREE.BackSide,depthWrite:false,depthTest:false,fog:false,vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',fragmentShader:`uniform vec3 hz,sd,md;uniform float nt,dk,rn,rT,lo,ph,cl;varying vec3 d;
float h(vec2 p){p=fract(p*vec2(127.31,311.7));p+=dot(p,p+34.2);return fract(p.x*p.y);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.0),f.x),f.y);}
float fb(vec2 p){float a=.5,s=0.0;for(int i=0;i<5;i++){s+=a*n(p);p=p*2.03+vec2(3.1,1.7);a*=.5;}return s;}
void main(){vec3 v=normalize(d);float el=asin(clamp(v.y,-1.0,1.0)),up=smoothstep(mix(.02,.40,lo),mix(.62,1.05,lo),el);
 vec3 zen=mix(vec3(.30,.50,.74),vec3(.24,.27,.42),dk);zen=mix(zen,vec3(.018,.032,.075),nt);
 float su=max(0.0,dot(v,sd));vec3 low=mix(hz,mix(hz,vec3(.93,.55,.30),.55),dk*pow(su,3.0));vec3 c=mix(low,zen,up);
 c+=vec3(1.0,.72,.42)*dk*pow(su,14.0)*.35*(1.0-nt);float a=acos(clamp(dot(v,sd),-1.0,1.0));c+=vec3(1.0,.93,.78)*(1.0-nt)*(1.0-rn)*(smoothstep(.030,.022,a)*.9+exp(-a*9.0)*.32);
 if(nt>.02){/* bintang: grid pada tiga satah, saiz dan warna berbeza */vec3 q=abs(v),w=q.x>q.y&&q.x>q.z?vec3(v.yz/v.x,1.0):q.y>q.z?vec3(v.xz/v.y,2.0):vec3(v.xy/v.z,3.0);float s=0.0;vec3 sc=vec3(0.0);for(int k=0;k<2;k++){vec2 g=w.xy*(k==0?34.0:78.0)+w.z*17.0,i=floor(g),f=fract(g);float r=h(i+float(k)*9.0);if(r>(k==0?.80:.72)){vec2 o=vec2(h(i+3.3),h(i+7.7))*.7+.15;float D=length(f-o),b=pow(h(i+1.9),3.0);float tw=.75+.25*sin(rT*(2.0+5.0*h(i))+r*90.0);sc+=mix(vec3(.75,.84,1.0),vec3(1.0,.86,.70),h(i+5.1))*smoothstep(k==0?.085:.13,.0,D)*(.45+1.5*b)*tw;}}
  vec3 mw=normalize(vec3(.42,.30,.86));float bd=exp(-pow(dot(v,mw)*3.4,2.0))*(.35+.9*fb(w.xy*4.0+w.z));float mu=max(0.0,dot(v,md)),fl=.5-.5*cos(ph*6.2832);
  c+=(sc*(1.0-.55*fl)+vec3(.20,.23,.32)*bd*.42*(1.0-.75*fl))*nt*up*(1.0-rn);
  /* bulan: garis terang ikut fasa, laut bulan samar, lingkaran cahaya */vec3 mx=normalize(cross(vec3(0,1,0),md)),my=cross(md,mx);vec2 p=vec2(dot(v,mx),dot(v,my))/.030;float R=length(p);if(dot(v,md)>0.0&&R<1.0){float z=sqrt(1.0-R*R);vec3 N=vec3(p,z);float an=ph*6.2832;vec3 L=vec3(sin(an),0.0,-cos(an));float li=smoothstep(-.04,.16,dot(N,L));float sea=.80+.30*n(p*2.3+4.0)-.16*n(p*5.1);c=mix(c,vec3(.96,.94,.86)*sea*(.03+li),smoothstep(1.0,.94,R)*nt*(1.0-rn));}
  c+=vec3(.42,.50,.66)*nt*fl*(pow(mu,260.0)*.30+pow(mu,18.0)*.09)*(1.0-rn);}
 /* awan */if(el>.03){vec2 p=v.xz/(v.y+.16)*1.15+rT*vec2(.0052,.0028);float f=fb(p),g=fb(p+sd.xz*.16+.0),m=smoothstep(1.0-cl-rn*.7,1.0-cl+.26-rn*.4,f+.12);vec3 li=mix(vec3(.98,.97,.94),vec3(1.0,.68,.48),dk),sh=mix(vec3(.62,.68,.72),vec3(.42,.34,.42),dk);vec3 cc=mix(li,sh,clamp((g-f)*2.4+.42+rn*.7,0.0,1.0));vec3 nc=vec3(.035,.050,.085)+vec3(.20,.23,.30)*(.5-.5*cos(ph*6.2832))*pow(max(0.0,dot(v,md)),5.0);cc=mix(cc,nc,nt);cc=mix(cc,hz*.96,rn*.8);c=mix(c,cc,m*.86*smoothstep(mix(.03,.42,lo),mix(.30,.95,lo),el));}
 c=mix(c,mix(hz,hz*.90,up),rn*.75);c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.98,78.23)))*43758.5)-.5)/220.0;gl_FragColor=vec4(c,1.0);}`});
  LR.m=new THREE.Mesh(new THREE.SphereGeometry(200,32,20),M);LR.m.frustumCulled=false;LR.m.renderOrder=-30;RMK.sc.add(LR.m);}
function lrFrame(){lrInit();const u=LR.u,m=LR.m,k=RMK.lk;m.visible=k!=='subuh';if(!m.visible)return;m.position.copy(camera.position);const v=RM.v,h=JL.on&&v&&v.hr!==undefined&&!JL.tr?v.hr:{pagi:7.2,senja:17.8,malam:22,hujan:10}[k]||10.5;if(RMK.sc.background.isColor)u.hz.value.copy(RMK.sc.background);
  u.nt.value=h<12?1-sstep(5.1,6.3,h):sstep(18.2,19.2,h);u.dk.value=clamp(1-Math.abs(h-18.1)/1.5,0,1)+clamp(1-Math.abs(h-6.3)/1.2,0,1);u.rn.value=k==='hujan'?1:JL.on?JL.wet:0;u.lo.value=clamp((RMK.sc.fog.density-.006)/.022,0,1);
  /* matahari terbit timur (-x), terbenam barat; sama dengan bayang */const a=clamp((h-6)/12,-.04,1.04)*Math.PI;u.sd.value.set(Math.cos(a),Math.max(-.12,Math.sin(a)),.22).normalize();
  const f=u.ph.value=LR.ph===undefined?lrFasa():LR.ph,b=(h+(h<12?24:0)-24)/12.4-((f-.5)*2)*.9;u.md.value.set(-Math.sin(b*1.45)*.9,Math.max(.22,Math.cos(b*1.45)),.85).normalize();LR.il=.5-.5*Math.cos(f*6.2832);}
