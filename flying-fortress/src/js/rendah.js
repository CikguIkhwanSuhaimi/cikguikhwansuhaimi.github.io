/* ================= PENERBANGAN ARAS RENDAH (RD): bumi 3D yang bergerak, sasaran darat, meriam yang hidup =================
   Dipakai oleh Tidal Wave; ditulis supaya boleh dipakai semula (Dam Busters nanti): beri biome, reka letak sasaran (rdPlant*) dan ketinggian.
   Koordinat: s = jarak ke depan di sepanjang laluan (meter), x = sisi. Titik (x,s) dilukis pada z = -(s - RD.S) dalam WORLD. Paras tanah = -AL + rdH(x,s).
   Meriam: melihat, terkejut, memutar laras dengan laju sebenar, menembak dengan sasar dahulu, menukar klip, tunduk bila peluru jatuh dekat, dan boleh dimusnahkan. Tiada satu pun dijadualkan. */
const RD={on:false,k:0,S:0,S0:0,seg:0,G:null,P:{},T:[],A:[],bm:[],sm:[],aim:null,bio:'plain',hl:null,rv:-1e6,rail:0,road:0,t:0,gk:0,yk:0,sg:0,ys:0,ph:'',msg:{},fog:null,dk:0,sup:0,al:0,cab:[],trn:0};
const rdLowOn=()=>RD.on&&RD.k>.5;
const CRZ=()=>tdLow()?(TGT[mis.t].prac?420:1500):5500;
/* ---- bentuk tanah: sama dalam JS dan shader ---- */
const RDW={plain:4.5,desert:7,hill:6};
function rdH(x,s){let h=RDW[RD.bio]*(Math.sin(x*.0061+1.3)*Math.cos(s*.0047)*.5+Math.sin(x*.013+s*.009)*.3+Math.sin(s*.021-x*.017)*.2+Math.sin(x*.0019+s*.0007+.6)*Math.cos(s*.0013-x*.0004)*1.5);
  if(RD.hl){const e=sstep(RD.hl[0],RD.hl[0]+3600,s)*(1-sstep(RD.hl[1],RD.hl[1]+3000,s)),a=sstep(230,1300,Math.abs(x-Math.sin(s*.0009)*70));h+=e*a*(230+70*Math.sin(s*.0021+x*.0011)+34*Math.sin(s*.0063-x*.0049));}
  const r=Math.abs(s-RD.rv-Math.sin(x*.0023)*130);h=h*sstep(300,620,r)-3*(1-sstep(300,420,r));
  if(RD.aim){const d=Math.max(Math.abs(x-RD.aim.x)-420,Math.abs(s-RD.aim.s)-560);h*=sstep(-60,260,d);}
  return h;}
const RDSH=`uniform float uS,uA,uRv;uniform vec2 uHl;uniform vec3 uAm;varying vec2 vW;varying float vR,vD,vH;varying vec3 vN;
float rh(float x,float s){float h=uA*(sin(x*.0061+1.3)*cos(s*.0047)*.5+sin(x*.013+s*.009)*.3+sin(s*.021-x*.017)*.2+sin(x*.0019+s*.0007+.6)*cos(s*.0013-x*.0004)*1.5);
 if(uHl.y>0.){float e=smoothstep(uHl.x,uHl.x+3600.,s)*(1.-smoothstep(uHl.y,uHl.y+3000.,s)),a=smoothstep(230.,1300.,abs(x-sin(s*.0009)*70.));h+=e*a*(230.+70.*sin(s*.0021+x*.0011)+34.*sin(s*.0063-x*.0049));}
 float r=abs(s-uRv-sin(x*.0023)*130.);h=h*smoothstep(300.,620.,r)-3.*(1.-smoothstep(300.,420.,r));
 if(uAm.z>0.){float d=max(abs(x-uAm.x)-420.,abs(s-uAm.y)-560.);h*=smoothstep(-60.,260.,d);}
 return h;}`;
/* ---- tekstur tanah: 1024 px = 900 m ---- */
function rdTex(b){const N=1024,c=document.createElement('canvas');c.width=c.height=N;const g=c.getContext('2d'),R=srand(b==='desert'?71:43),wr=(x,y,r,f)=>{for(const a of[0,-N,N])for(const e of[0,-N,N])if(x+a>-r&&x+a<N+r&&y+e>-r&&y+e<N+r)f(x+a,y+e);};
  if(b==='desert'){g.fillStyle='#c6a878';g.fillRect(0,0,N,N);
    for(let k=0;k<90;k++){const x=R()*N,y=R()*N,r=50+R()*150,q=['214,186,138','176,144,98','206,172,120','160,132,94'][(R()*4)|0];wr(x,y,r,(a,e)=>{const h=g.createRadialGradient(a,e,0,a,e,r);h.addColorStop(0,`rgba(${q},.55)`);h.addColorStop(1,`rgba(${q},0)`);g.fillStyle=h;g.fillRect(a-r,e-r,r*2,r*2);});}
    for(let k=0;k<9;k++){let x=R()*N,y=R()*N,a=R()*6.28;for(let i=0;i<90;i++){x+=Math.cos(a)*9;y+=Math.sin(a)*9;a+=(R()-.5)*.5;wr(((x%N)+N)%N,((y%N)+N)%N,14,(u,v)=>{g.fillStyle='rgba(128,100,66,.16)';g.beginPath();g.arc(u,v,5+R()*7,0,6.3);g.fill();});}}
    for(let k=0;k<3600;k++){const x=R()*N,y=R()*N,t=R();g.fillStyle=t<.45?'rgba(92,78,50,.5)':t<.8?'rgba(232,208,164,.4)':'rgba(112,104,62,.55)';g.beginPath();g.arc(x,y,.6+R()*1.5,0,6.3);g.fill();}
    g.strokeStyle='rgba(140,108,68,.4)';g.lineWidth=1.6;for(let k=0;k<4;k++){const y=R()*N,q=R()*6;for(const o of[-2,2]){g.beginPath();for(let x=0;x<=N;x+=16)g.lineTo(x,y+o+Math.sin(x/N*6.283+q)*50);g.stroke();}}}
  else{const F=[];(function cut(x,y,w,h,d){const m=Math.max(w,h);if(d>7||m<120||(m<210&&R()<.4)){F.push([x,y,w,h]);return;}const k=.34+R()*.32;if(w>h){const a=Math.round(w*k);cut(x,y,a,h,d+1);cut(x+a,y,w-a,h,d+1);}else{const a=Math.round(h*k);cut(x,y,w,a,d+1);cut(x,y+a,w,h-a,d+1);}})(0,0,N,N,0);
    /* Ogos di Wallachia: gandum sudah dituai, jagung hijau, bunga matahari, tanah bajak */
    const C=['#c2a75e','#b99d55','#cdb46c','#6d8240','#5f7639','#7b8a44','#a8a03e','#8b7049','#9b8a50','#748448'];
    for(const[x,y,w,h]of F){g.save();g.beginPath();g.rect(x,y,w,h);g.clip();const v=w<h,q=v?w:h,n=2+((R()*5)|0);for(let k=0;k<n;k++){const ci=(R()*C.length)|0;g.fillStyle=C[ci];if(v)g.fillRect(x+q*k/n,y,q/n+1,h);else g.fillRect(x,y+q*k/n,w,q/n+1);
        g.fillStyle=ci<3?'rgba(120,92,40,.20)':ci<7?'rgba(30,48,18,.26)':'rgba(70,50,30,.22)';for(let i=q*k/n;i<q*(k+1)/n;i+=3)if(v)g.fillRect(x+i,y,1.2,h);else g.fillRect(x,y+i,w,1.2);}
      for(let k=0;k<w*h/400;k++){g.fillStyle=R()<.5?'rgba(50,52,24,.12)':'rgba(236,216,150,.12)';g.beginPath();g.ellipse(x+R()*w,y+R()*h,2+R()*8,1.5+R()*5,R()*3,0,6.28);g.fill();}g.restore();
      g.strokeStyle='rgba(110,112,58,.8)';g.lineWidth=2;g.strokeRect(x,y,w,h);}}
  const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=8;return t;}
function rdNoise(){const N=256,c=document.createElement('canvas');c.width=c.height=N;const g=c.getContext('2d'),I=g.createImageData(N,N),R=srand(5),L=[8,16,32,64].map(n=>[n,Array.from({length:n*n},()=>R())]),f=(u,v)=>{let s=0,w=.4;for(const[n,a]of L){const x=u*n,y=v*n,i=x|0,j=y|0,p=x-i,q=y-j,P=p*p*(3-2*p),Q=q*q*(3-2*q),at=(m,o)=>a[(o%n)*n+m%n];s+=w*((at(i,j)*(1-P)+at(i+1,j)*P)*(1-Q)+(at(i,j+1)*(1-P)+at(i+1,j+1)*P)*Q);w*=.72;}return s;};
  for(let i=0;i<N*N;i++){const v=clamp(f((i%N)/N,((i/N)|0)/N)*230,0,255);I.data[i*4]=I.data[i*4+1]=I.data[i*4+2]=v;I.data[i*4+3]=255;}g.putImageData(I,0,0);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;return t;}
function rdGround(){const X=[],Z=[];for(let i=-48;i<=48;i++){const u=Math.abs(i/48);X.push(Math.sign(i)*(1500*u+18500*Math.pow(u,6)));}
  for(let j=0;j<=116;j++){const u=j<30?(30-j)/30:(j-30)/86;Z.push(j<30?1100*u+16500*Math.pow(u,6):-(2700*u+37000*Math.pow(u,7)));}
  const P=[],I=[],n=X.length;Z.forEach((z,j)=>X.forEach((x,i)=>{P.push(x,0,z);if(i<n-1&&j<Z.length-1){const a=j*n+i;I.push(a,a+1,a+n,a+1,a+n+1,a+n);}}));
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setIndex(I);
  const U=RD.U={uS:{value:0},uA:{value:5},uRv:{value:-1e6},uHl:{value:new THREE.Vector2(0,0)},uAm:{value:new THREE.Vector3()},uM:{value:null},uN:{value:rdNoise()},uK:{value:0},uSun:{value:new THREE.Vector3(.4,.6,-.6)},uF:{value:.0004},uFc:{value:new THREE.Color()},uL:{value:new THREE.Color(1,1,1)},uRr:{value:new THREE.Vector2(0,0)},uDs:{value:0}};
  const m=RD.gm=new THREE.Mesh(g,new THREE.ShaderMaterial({uniforms:U,transparent:true,side:THREE.DoubleSide,vertexShader:RDSH+`
void main(){vec3 p=position;float s=uS-p.z,x=p.x;float d=length(p.xz),f=1.-smoothstep(3500.,8000.,d)*(uHl.y>0.?.35:1.);p.y=rh(x,s)*f;float e=max(4.,d*.03);vN=normalize(vec3(rh(x-e,s)-rh(x+e,s),2.*e,rh(x,s+e)-rh(x,s-e)));vN=mix(vec3(0.,1.,0.),vN,f);
 vW=vec2(x,s);vR=abs(s-uRv-sin(x*.0023)*130.);vH=p.y;vec4 mv=modelViewMatrix*vec4(p,1.);vD=length(mv.xyz);gl_Position=projectionMatrix*mv;}`,fragmentShader:`uniform sampler2D uM,uN;uniform float uK,uF,uDs,uS;uniform vec3 uSun,uFc,uL;uniform vec2 uRr;uniform vec3 uAm;varying vec2 vW;varying float vR,vD,vH;varying vec3 vN;
void main(){vec2 u=vW/900.;vec3 c=texture2D(uM,u).rgb;if(uDs<.5){vec2 q=vW/2700.;float m=texture2D(uN,q+.37).r+.10*(texture2D(uN,vW/240.).r-.5);vec3 c2=texture2D(uM,vec2(u.y*.81+.13,-u.x*.81+.41)).rgb,c3=texture2D(uM,vec2(-u.x*.57+.7,u.y*.57+.2)).rgb;c=mix(c,c2,smoothstep(.485,.495,m));c=mix(c,c3*.93,smoothstep(.575,.585,m));}float n1=texture2D(uN,vW/23.).r,n2=texture2D(uN,vW/310.).r,n3=texture2D(uN,vW/5.3).r;
 float nr=1.-smoothstep(90.,700.,vD);c*=1.+(n1-.5)*.55*nr+(n3-.5)*.55*(1.-smoothstep(25.,190.,vD));c*=.80+.42*n2;
 if(uDs>.5){float rp=sin(vW.y*.9+sin(vW.x*.13)*2.+n1*5.);c*=1.+rp*.045*(1.-smoothstep(30.,220.,vD));}
 else c=mix(c,vec3(.24,.32,.14)*(.8+.5*n1),smoothstep(26.,95.,vH));
 /* tapak loji: tanah hitam berminyak, kerikil dan jalan konkrit */
 if(uAm.z>.5&&uAm.z<1.5){vec2 q=vW-uAm.xy;float e=max(abs(q.x)-335.,abs(q.y)-350.)+(n2-.5)*60.,k=1.-smoothstep(-14.,14.,e);if(k>0.){vec3 y=mix(vec3(.36,.33,.27),vec3(.20,.18,.15),smoothstep(.35,.75,n2+.35*(n1-.5)))*(.82+.4*n1);vec2 w=abs(mod(q+vec2(26.,0.),vec2(104.,122.))-vec2(52.,61.));float rr=min(w.x,w.y);y=mix(y,vec3(.55,.53,.48)*(.85+.25*n1),1.-smoothstep(3.2,4.4,rr));c=mix(c,y,k*.96);}}
 /* bandar di utara loji: halaman berdebu, taman, dan jalan berturap mengikut grid blok */
 if(uAm.z>.5&&uAm.z<1.1){vec2 q=vW-uAm.xy;float e=max(abs(q.x+905.)-440.,abs(q.y-170.)-630.)+(n2-.5)*150.+(n1-.5)*20.,k=1.-smoothstep(-22.,22.,e);if(k>0.){vec3 y=mix(vec3(.50,.45,.35),vec3(.27,.33,.17),smoothstep(.42,.58,n1*.6+n3*.4))*(.80+.4*n2);float sx=abs(mod(-q.x-626.+84.,168.)-84.),sy=abs(mod(q.y+236.+115.,230.)-115.),st=min(sx,sy);y=mix(y,vec3(.52,.50,.46)*(.86+.24*n1),1.-smoothstep(4.6,6.,st));c=mix(c,y,k);}}
 /* jalan tanah dan rel sejajar laluan */
 float rd=abs(vW.x-uRr.y-sin(vW.y*.0016)*26.),rl=abs(vW.x-uRr.x);if(uRr.y!=0.)c=mix(c,vec3(.62,.54,.40)*(.85+.3*n1),1.-smoothstep(3.,4.6,rd));
 if(uRr.y!=0.){float xs=mod(vW.y-700.-sin(vW.x*.0031)*34.+1125.,2250.)-1125.,xa=abs(xs),pk=uAm.z>.5?smoothstep(380.,420.,max(abs(vW.x-uAm.x),abs(vW.y-uAm.y))):1.;c=mix(c,vec3(.60,.52,.39)*(.82+.3*n1),(1.-smoothstep(2.4,3.8,xa))*pk);c=mix(c,vec3(.42,.40,.25)*(.8+.4*n3),smoothstep(3.6,4.4,xa)*(1.-smoothstep(5.2,6.4,xa))*.6*pk);}
 if(uRr.x!=0.){c=mix(c,vec3(.36,.33,.29)*(.75+.5*n3),1.-smoothstep(2.4,3.6,rl));float tie=step(.5,fract(vW.y*.8))*(1.-smoothstep(60.,240.,vD));c=mix(c,vec3(.17,.12,.08),tie*step(rl,1.35)*.8);c=mix(c,vec3(.55,.53,.50),(1.-smoothstep(.05,.13,abs(rl-.72)))*(1.-smoothstep(120.,500.,vD)));}
 float li=.60+.52*max(0.,dot(normalize(vN),normalize(uSun)));c*=li;
 float wr=1.-smoothstep(318.,326.,vR);if(wr>0.){vec3 w=mix(vec3(.30,.36,.34),vec3(.55,.63,.66),pow(clamp(1.-abs(normalize(vec3(0.,1.,0.)).y*60./max(60.,vD)),0.,1.),3.));w*=.93+.14*texture2D(uN,vW/vec2(38.,16.)).r;c=mix(c,w,wr);}else c=mix(c,vec3(.68,.62,.46),(1.-smoothstep(326.,352.,vR))*.8);
 c*=uL;float f=1.-exp(-uF*uF*vD*vD);gl_FragColor=vec4(mix(c,uFc,f),uK);}`}));
  m.frustumCulled=false;m.renderOrder=-9;return m;}
/* kaki gunung Carpathian di utara: bayang biru jauh di kiri dan belakang (kita terbang ke tenggara dari Floresti) */
const _mtC=new THREE.Color(.33,.42,.50);
function rdMtn(){const R=srand(77),P=[],I=[],n=150,h=a=>{const u=a/n;return (Math.pow(Math.sin(u*Math.PI),.6))*(420+300*Math.sin(u*19+1)+190*Math.sin(u*47+2)+110*Math.sin(u*103)+60*R());};for(let i=0;i<=n;i++){const a=-1.25-3.0*(i/n),x=Math.sin(a)*21000,z=-Math.cos(a)*21000,y=Math.max(0,h(i));P.push(x,-600,z,x,y*1.35,z);if(i<n){const q=i*2;I.push(q,q+1,q+2,q+1,q+3,q+2);}}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setIndex(I);const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({color:0x8899aa,side:THREE.DoubleSide,fog:false,depthWrite:false}));m.frustumCulled=false;m.renderOrder=-10;m.visible=false;return m;}
/* ---- bentuk ---- */
const rdB=(r,x,y,z,c,sx,sy,sz)=>{const g=new THREE.IcosahedronGeometry(r,1),p=g.attributes.position;for(let i=0;i<p.count;i++){const k=1+.16*Math.sin(p.getX(i)*5.1+x)*Math.sin(p.getY(i)*4.3)*Math.cos(p.getZ(i)*4.7+z);p.setXYZ(i,p.getX(i)*k*(sx||1),p.getY(i)*k*(sy||1),p.getZ(i)*k*(sz||sx||1));}g.computeVertexNormals();g.translate(x,y,z);return{g,c};};
const rdRoof=(w,h,d,x,y,z,c)=>{const X=w/2,Z=d/2,P=[-X,0,-Z,-X,0,Z,0,h,Z,-X,0,-Z,0,h,Z,0,h,-Z,X,0,Z,X,0,-Z,0,h,-Z,X,0,Z,0,h,-Z,0,h,Z,-X,0,Z,X,0,Z,0,h,Z,X,0,-Z,-X,0,-Z,0,h,-Z],g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.computeVertexNormals();g.translate(x,y,z);return{g,c};};
const RDC={st:[.46,.47,.46],dk:[.16,.16,.16],br:[.50,.27,.19],wd:[.36,.27,.17],wh:[.80,.77,.70],sb:[.60,.51,.36],fg:[.30,.33,.28],gy:[.33,.35,.35],ru:[.42,.24,.14],gr:[.23,.33,.13],g2:[.30,.40,.16],sn:[.74,.62,.42],al:[.62,.63,.62]};
const RDS={
 tree(){return[dvC(.28,3.2,0,1.6,0,RDC.wd,0,.2,6),rdB(2.5,.2,5.0,.1,RDC.gr,1,.95),rdB(1.9,-1.5,4.1,.8,RDC.g2),rdB(1.7,1.4,3.9,-.9,RDC.gr)];},
 pop(){return[dvC(.22,3,0,1.5,0,RDC.wd,0,.16,6),rdB(1.5,0,7.4,0,RDC.gr,1,4.0)];},
 bush(){return[rdB(1.2,0,.7,0,RDC.g2,1.2,.8),rdB(.9,1.1,.5,.4,RDC.gr,1.1,.8)];},
 scrub(){return[rdB(.7,0,.35,0,[.40,.38,.20],1.3,.7),rdB(.45,.8,.25,.3,[.34,.33,.18],1.2,.7)];},
 rock(){return[rdB(1.4,0,.5,0,[.56,.45,.31],1.5,.7,1),rdB(.8,1.8,.3,.6,[.50,.40,.28],1.3,.8)];},
 hay(){return[dvL([[1.9,0],[2.1,.5],[1.9,1.9],[1.1,3.1],[.15,4.0],[0,4.05]],12,0,0,0,0,[.74,.60,.30]),dvC(.05,1.2,0,4.4,0,RDC.wd,0,.05,5)];},
 house(){return[dvB(6.4,2.9,9.6,0,1.45,0,RDC.wh,.04),rdRoof(7.8,2.9,11,0,2.9,0,[.44,.27,.18]),dvB(.7,1.8,.7,1.3,4.9,2,RDC.br,.02),dvB(1.1,2.0,.08,0,1.0,4.82,RDC.wd,0),dvB(.08,.9,1,3.22,1.6,-2,RDC.dk,0),dvB(.08,.9,1,3.22,1.6,2,RDC.dk,0),dvB(.08,.9,1,-3.22,1.6,-2,RDC.dk,0),dvB(.08,.9,1,-3.22,1.6,2,RDC.dk,0)];},
 barn(){return[dvB(8,3.6,15,0,1.8,0,RDC.wd,.04),rdRoof(9.4,3.6,16.4,0,3.6,0,[.50,.42,.28]),dvB(3,2.8,.1,0,1.4,7.52,RDC.dk,0)];},
 church(){return[dvB(8,6,17,0,3,0,RDC.wh,.05),rdRoof(9,3.4,18,0,6,0,[.36,.38,.36]),dvB(4.6,13,4.6,0,6.5,10,RDC.wh,.05),dvL([[2.9,0],[2.7,.7],[1.5,1.5],[1.6,2.4],[.5,4.2],[.08,6.4],[0,6.4]],10,0,0,13,10,[.36,.40,.38]),dvB(.12,1.8,.12,0,20,10,RDC.dk,0),dvB(1,.12,.12,0,20.2,10,RDC.dk,0)];},
 well(){const L=[dvC(.8,1,0,.5,0,RDC.gy,0,.8,10),dvC(.12,5.2,1.9,2.6,0,RDC.wd,0,.1,6)],q=dvC(.09,8.6,0,0,0,RDC.wd,'x',.07,6);q.g.rotateZ(.52);q.g.translate(1.9,5.1,0);L.push(q,dvC(.03,3.4,-1.75,4.8-1.5,0,RDC.wd,0,.03,4),dvB(.8,.5,.6,5.4,3.0+4.0,0,RDC.gy,.08));return L;},
 pole(){return[dvC(.13,7.4,0,3.7,0,RDC.wd,0,.10,6),dvB(1.9,.12,.12,0,6.9,0,RDC.wd,0),dvB(1.5,.12,.12,0,6.3,0,RDC.wd,0),dvC(.05,.2,-.8,7.05,0,RDC.wh,0,.05,5),dvC(.05,.2,.8,7.05,0,RDC.wh,0,.05,5)];},
 pylon(){const L=[];for(const[a,b]of[[-1,-1],[1,-1],[1,1],[-1,1]]){const q=dvB(.22,23,.22,0,0,0,RDC.st,0);q.g.rotateZ(a*.085);q.g.rotateX(-b*.085);q.g.translate(a*1.35,11.4,b*1.35);L.push(q);}for(let i=0;i<5;i++){const w=4.4-i*.78,y=2.5+i*4.3;for(const s of[-1,1])L.push(dvB(w,.12,.12,0,y,s*w/2,RDC.st,0),dvB(.12,.12,w,s*w/2,y,0,RDC.st,0));}L.push(dvB(15,.3,.4,0,20.4,0,RDC.st,0),dvB(9,.3,.4,0,24.2,0,RDC.st,0),dvB(.5,5,.5,0,23.4,0,RDC.st,0));for(const x of[-7.2,0,7.2])L.push(dvC(.09,1.4,x,19.6,0,RDC.wh,0,.09,5));return L;},
 cart(){const L=[dvB(1.6,.5,3.2,0,1.1,0,RDC.wd,.03),dvB(1.4,.7,2.6,0,1.6,-.1,[.72,.60,.32],.2)];for(const s of[-1,1])for(const z of[-1.1,1.1])L.push(dvC(.55,.10,s*.95,.55,z,RDC.wd,'x',.55,12));for(const s of[-1,1])L.push(dvB(.75,.85,2.0,s*.5,1.15,3.6,[.62,.56,.48],.2),dvB(.4,.5,.6,s*.5,1.5,4.8,[.58,.52,.44],.1),dvB(.14,.8,.14,s*.72,.4,2.9,[.5,.45,.38],0),dvB(.14,.8,.14,s*.28,.4,4.3,[.5,.45,.38],0));return L;},
 truck(){const L=[],o=RDC.fg;dvCab(L,o,1.75,[-1.55],2.1,.42);L.push(dvB(2.1,.14,3.3,0,1.02,-1.35,RDC.wd,.02),dvB(2.1,1.45,3.2,0,1.85,-1.35,[.42,.40,.30],.22));return L;},
 wreck(){const c=[.36,.26,.18],L=[dvB(2.7,.9,5.4,0,.75,0,c,.12),dvB(1.7,.7,1.9,.2,1.5,-.3,c,.15),dvC(.09,2.6,.3,1.5,1.8,RDC.dk,'z',.07,8)];for(const s of[-1,1])L.push(dvB(.5,.8,5.6,s*1.4,.42,0,[.20,.17,.14],.18));return L;},
 tent(){return[rdRoof(7,2.4,9,0,0,0,[.24,.20,.17]),rdRoof(5,1.9,6,7,0,1,[.30,.24,.18])];},
 drum(){const L=[];for(let i=0;i<4;i++)L.push(dvC(.30,.9,0,.45,-1.8+i*1.2,i%2?RDC.ru:[.66,.60,.30],0,.30,10));return L;},
 lime(){return[dvB(1.5,.62,10.3,0,.25,0,[.95,.93,.88],.12)];},
 frame(){const L=[];for(const s of[-1,1])for(const z of[-1,1])L.push(dvC(.14,9,s*4.5,4.5,z*4.5,RDC.wd,0,.11,6));for(const y of[4.4,8.8])for(const s of[-1,1])L.push(dvB(9.4,.16,.16,0,y,s*4.5,RDC.wd,0),dvB(.16,.16,9.4,s*4.5,y,0,RDC.wd,0));L.push(dvB(9,2.2,.05,0,7.6,-4.5,[.86,.83,.74],0),dvB(9,2.2,.05,0,7.6,4.5,[.86,.83,.74],0));return L;},
 flag(){return[dvC(.09,6,0,3,0,RDC.wd,0,.07,6),dvB(.04,1.2,2.0,0,5.3,1.0,[.82,.22,.12],0)];},
 /* pasir berguni bulat dengan pintu di belakang */
 pit(){const L=[];for(let r=0;r<3;r++)for(let i=0;i<13;i++){const a=(i+(r%2)*.5)/14*6.2832+.35;const q=dvB(1.02,.30,.52,0,0,0,RDC.sb.map(v=>v*(.88+.2*((i*7+r*3)%5)/5)),.12);q.g.rotateY(-a);q.g.translate(Math.sin(a)*2.5,.15+r*.28,-Math.cos(a)*2.5);L.push(q);}L.push(dvC(.75,.16,0,.08,0,RDC.fg,0,.6,10),dvC(.22,.95,0,.55,0,RDC.fg,0,.16,8));return L;},
 pit8(){const L=[];for(let r=0;r<3;r++)for(let i=0;i<22;i++){const a=(i+(r%2)*.5)/24*6.2832+.3;const q=dvB(1.35,.38,.7,0,0,0,RDC.sb.map(v=>v*(.86+.2*((i*7+r*3)%5)/5)),.14);q.g.rotateY(-a);q.g.translate(Math.sin(a)*4.9,.19+r*.36,-Math.cos(a)*4.9);L.push(q);}for(const a of[0,1.5708]){const q=dvB(.5,.22,6.4,0,0,0,RDC.fg,.03);q.g.rotateY(a+.6);q.g.translate(0,.18,0);L.push(q);}L.push(dvC(.6,1.25,0,.8,0,RDC.fg,0,.42,12));for(let i=0;i<5;i++)L.push(dvB(.5,.22,1.1,3.3,.2+(i%2)*.24,-1.2+i*.5,[.44,.36,.22],.02));return L;},
 tow(){const L=[];for(const[a,b]of[[-1,-1],[1,-1],[1,1],[-1,1]]){const q=dvB(.3,11,.3,0,0,0,RDC.wd,0);q.g.rotateZ(a*.06);q.g.rotateX(-b*.06);q.g.translate(a*1.9,5.4,b*1.9);L.push(q);}for(let i=0;i<3;i++)for(const s of[-1,1]){const y=2+i*3.3,w=4.3-i*.4;L.push(dvB(w,.16,.16,0,y,s*w/2,RDC.wd,0),dvB(.16,.16,w,s*w/2,y,0,RDC.wd,0));}L.push(dvB(4.8,.24,4.8,0,10.8,0,RDC.wd,.02),dvC(.22,.9,0,11.35,0,RDC.fg,0,.16,8));for(const s of[-1,1])L.push(dvB(4.8,.8,.12,0,11.3,s*2.35,RDC.sb,.03),dvB(.12,.8,4.8,s*2.35,11.3,0,RDC.sb,.03));return L;},
 /* laras: titik asal = pangsi, hala -z */
 b20(){return[dvC(.045,1.9,0,.05,-1.25,RDC.dk,'z',.03,8),dvB(.20,.24,.95,0,.03,-.1,RDC.dk,.03),dvB(.34,.12,.22,.20,.10,-.05,RDC.dk,.02),dvB(.9,.62,.04,0,.1,-.55,RDC.fg,.02),dvB(.4,.08,.35,0,-.35,.75,RDC.wd,.02),dvB(.07,.42,.9,0,-.2,.35,RDC.fg,0)];},
 b88(){return[dvC(.13,4.6,0,.15,-2.9,RDC.fg,'z',.09,10),dvC(.20,1.8,0,.15,-.5,RDC.fg,'z',.17,10),dvB(.34,.36,.7,0,.15,.55,RDC.dk,.04),dvC(.10,2.0,0,-.22,-.5,RDC.fg,'z',.10,8),dvB(2.2,1.6,.06,0,.1,-1.0,RDC.fg,.03),dvB(.12,.9,.5,.42,-.1,0,RDC.fg,.02),dvB(.12,.9,.5,-.42,-.1,0,RDC.fg,.02)];},
 man(){return[dvC(.14,.82,-.12,.41,0,[.27,.30,.26],0,.11,6),dvC(.14,.82,.12,.41,0,[.27,.30,.26],0,.11,6),dvB(.46,.62,.26,0,1.10,0,[.32,.35,.30],.08),dvC(.055,.6,-.27,1.16,-.14,[.32,.35,.30],0,.05,5),dvC(.055,.6,.27,1.16,-.14,[.32,.35,.30],0,.05,5),rdB(.12,0,1.55,0,[.72,.52,.40]),dvL([[.17,0],[.16,.07],[.09,.14],[0,.155]],9,0,0,1.55,0,[.25,.28,.25])];},
 civ(){return[dvC(.15,.8,-.1,.4,0,[.70,.66,.56],0,.11,6),dvC(.15,.8,.1,.4,0,[.70,.66,.56],0,.11,6),dvB(.44,.62,.26,0,1.08,0,[.80,.76,.66],.08),dvC(.05,.62,-.26,1.62,0,[.78,.72,.62],0,.045,5),dvC(.055,.6,.27,1.12,0,[.80,.76,.66],0,.05,5),rdB(.12,0,1.53,0,[.72,.52,.40]),dvL([[.25,0],[.24,.03],[.12,.05],[.11,.13],[0,.14]],9,0,0,1.58,0,[.70,.58,.32])];},
 /* menara minyak kayu, wagon tangki, stesen dengan bumbung rata, pencawang, blok bandar */
 drk(){const L=[];for(const[a,b]of[[-1,-1],[1,-1],[1,1],[-1,1]]){const q=dvB(.28,27,.28,0,0,0,RDC.wd,0);q.g.rotateZ(a*.098);q.g.rotateX(-b*.098);q.g.translate(a*2.35,13.4,b*2.35);L.push(q);}for(let i=0;i<6;i++){const y=1.2+i*4.5,w=7.1-i*.90;for(const s of[-1,1]){L.push(dvB(w,.18,.18,0,y,s*w/2,RDC.wd,0),dvB(.18,.18,w,s*w/2,y,0,RDC.wd,0));const q=dvB(Math.hypot(w,4.5),.12,.12,0,0,0,RDC.wd,0);q.g.rotateZ((i%2?1:-1)*Math.atan2(4.5,w));q.g.translate(0,y+2.25,s*(w/2-.2));L.push(q);}}L.push(dvB(2.6,.3,2.6,0,27,0,RDC.wd,0),dvC(.5,.3,0,27.6,0,RDC.dk,'x',.5,10),dvB(5,3,7,6.4,1.5,0,[.34,.28,.20],.06),rdRoof(5.6,1.3,7.6,6.4,3,0,[.40,.34,.28]),dvB(.4,.5,6.4,3.2,3.4,0,RDC.wd,0));return L;},
 tc(){const L=[dvB(2.5,.3,9.4,0,1.25,0,RDC.dk,.02),dvC(1.25,8.2,0,2.75,0,[.24,.23,.22],'z',1.25,14),dvC(.42,.7,0,4.2,0,RDC.dk,0,.42,10)];for(const s of[-1,1])for(const z of[-3.2,3.2])L.push(dvC(.48,.16,s*.8,.55,z,RDC.dk,'x',.48,10));return L;},
 sta(){const L=[dvB(13,8,34,0,4,0,[.74,.68,.56],.05),dvB(13.6,.5,34.6,0,8.2,0,RDC.wh,.02),dvB(5,.25,40,-9,4.4,0,RDC.gy,.03)];for(let i=0;i<8;i++){for(const s of[-1,1])for(const y of[2.3,5.9])L.push(dvB(.1,1.7,1.3,s*6.52,y,-14.5+i*4.1,RDC.dk,0));L.push(dvC(.11,4.3,-11,2.15,-17+i*4.9,RDC.dk,0,.11,6));}return L;},
 sub(){const L=[];for(let i=0;i<3;i++){const z=-7+i*7;L.push(dvB(2.6,2.8,3.4,0,1.6,z,RDC.gy,.05));for(const q of[-.8,0,.8])L.push(dvC(.12,1.3,q,3.6,z,RDC.wh,0,.09,6));for(const s of[-1,1])L.push(dvB(.3,2.2,2.8,s*1.55,1.5,z,RDC.st,0));}for(const x of[-5,5]){for(const z of[-10,10])L.push(dvB(.3,9,.3,x,4.5,z,RDC.st,0));L.push(dvB(.3,.3,20,x,8.8,0,RDC.st,0));}for(const z of[-10,10])L.push(dvB(10,.3,.3,0,8.8,z,RDC.st,0));for(let i=0;i<10;i++)for(const s of[-1,1])L.push(dvB(.08,1.8,.08,s*8,.9,-13+i*2.9,RDC.wd,0));return L;},
 blk(){const L=[dvB(11,9.6,15,0,4.8,0,[.78,.70,.57],.06),rdRoof(12.2,3.2,16.2,0,9.6,0,[.47,.27,.19]),dvB(.9,1.8,.9,2,12.2,3,RDC.br,.02)];for(let i=0;i<4;i++)for(const y of[1.8,4.9,7.9])for(const s of[-1,1])L.push(dvB(.08,1.5,1.0,s*5.52,y,-5.4+i*3.6,RDC.dk,0));for(const y of[4.9,7.9])for(const x of[-3.4,0,3.4])for(const s of[-1,1])L.push(dvB(1.0,1.5,.08,x,y,s*7.52,RDC.dk,0));return L;},
 /* loji */
 stack(){return[dvC(1.9,50,0,25,0,RDC.br,0,1.25,14),dvL([[1.3,-.5],[1.55,-.4],[1.55,.4],[1.3,.5]],14,0,0,49.4,0,RDC.dk),dvB(5.4,3,5.4,0,1.5,0,RDC.br,.1),dvL([[1.44,-.3],[1.62,-.2],[1.62,.2],[1.44,.3]],14,0,0,38,0,RDC.wh)];},
 boil(){const L=[dvB(20,15,62,0,7.5,0,RDC.br,.1),dvB(12,3,56,0,16.4,0,RDC.gy,.1),dvB(9,7,50,14,3.5,0,RDC.gy,.1)];for(let i=0;i<9;i++)for(const s of[-1,1])L.push(dvB(.1,6.5,3.4,s*10.02,8.5,-26+i*6.5,[.20,.24,.26],0));for(let i=0;i<3;i++)L.push(dvB(3.4,6,.1,-6+i*6,8,31.02,[.20,.24,.26],0));return L;},
 col(){const L=[dvC(1.7,27,0,14.5,0,RDC.al,0,1.7,14),dvL([[1.7,0],[1.4,.7],[.5,1.2],[0,1.25]],14,0,0,28,0,RDC.al),dvC(.28,24,2.3,12,.4,RDC.st,0,.28,8),dvB(2.6,2,2.6,0,1,0,RDC.gy,.05)];for(let i=0;i<5;i++)L.push(dvC(2.7,.14,0,5+i*5.2,0,RDC.dk,0,2.7,12));for(let i=0;i<14;i++)L.push(dvB(.5,.05,.05,-1.85,3+i*1.8,0,RDC.dk,0));return L;},
 still(){const L=[];for(let i=0;i<4;i++)L.push(dvC(1.5,13,-6.6+i*4.4,4.4,0,i%2?RDC.st:RDC.ru,'z',1.5,14),dvB(3.6,2.9,12,-6.6+i*4.4,1.45,0,RDC.br,.05),dvC(.4,9,-6.6+i*4.4,10,-5,RDC.dk,0,.34,8));for(const z of[-7,0,7])for(const x of[-9.4,9.4])L.push(dvB(.3,13,.3,x,6.5,z,RDC.dk,0));for(const z of[-7,0,7])L.push(dvB(19,.35,.3,0,12.6,z,RDC.dk,0));for(let i=0;i<5;i++)L.push(dvC(.26,15,-7+i*3.4,12.9,0,i%2?RDC.al:RDC.ru,'z',.26,7));return L;},
 rack(){const L=[];for(let i=0;i<5;i++){const z=-16+i*8;L.push(dvB(.24,4.6,.24,-1.7,2.3,z,RDC.dk,0),dvB(.24,4.6,.24,1.7,2.3,z,RDC.dk,0),dvB(3.8,.24,.24,0,4.4,z,RDC.dk,0));}for(let i=0;i<5;i++)L.push(dvC(.20+.06*(i%2),34,-1.4+i*.7,4.75,0,[RDC.al,RDC.ru,RDC.st,RDC.wh,RDC.ru][i],'z',.2+.06*(i%2),7));return L;},
 tank(){const L=[dvC(11,10,0,5,0,RDC.al,0,11,28),dvL([[11.1,0],[7,1.0],[0,1.7]],28,0,0,10,0,RDC.st),dvL([[11.2,-.15],[11.3,0],[11.2,.15]],28,0,0,9.8,0,RDC.dk),dvC(16.5,.9,0,.45,0,[.48,.42,.30],0,15.5,24)];for(let i=0;i<14;i++){const a=i*.085;const q=dvB(.9,.08,1.05,0,0,0,RDC.dk,0);q.g.rotateY(-a);q.g.translate(Math.sin(a)*11.6,.8+i*.68,-Math.cos(a)*11.6);L.push(q);}return L;},
 cool(){const L=[dvB(9,9,34,0,4.8,0,RDC.wd,.05),dvB(10,.6,35,0,9.6,0,[.28,.22,.15],.03)];for(let i=0;i<8;i++)for(const s of[-1,1])L.push(dvB(.12,.5,33.6,s*4.56,1.4+i*1.0,0,[.24,.18,.12],0));for(let i=0;i<4;i++)L.push(dvC(2.3,2.2,0,10.8,-12+i*8,[.30,.24,.17],0,2.0,12));return L;},
 off(){const L=[dvB(11,8,26,0,4,0,RDC.wh,.05),rdRoof(12.6,3.6,27.6,0,8,0,[.46,.26,.18])];for(let i=0;i<6;i++)for(const s of[-1,1])for(const y of[2.4,5.8])L.push(dvB(.08,1.5,1.2,s*5.52,y,-10+i*4,RDC.dk,0));return L;},
 wall(){return[dvB(.4,2.4,40,0,1.2,0,RDC.gy,.02),dvB(.6,.2,40,0,2.45,0,RDC.wh,.02)];},
 loco(){const k=RDC.dk,L=[dvB(2.6,.5,11,0,1.3,0,k,.05),dvC(.95,6.6,0,2.6,-1.6,k,'z',.95,16),dvB(2.9,2.5,2.9,0,3.0,3.2,k,.08),dvB(3.2,.14,3.4,0,4.35,3.2,k,.05),dvC(.30,1.3,0,4.1,-4.1,k,0,.38,10),dvC(.36,.7,0,3.8,-1.6,k,0,.30,10),dvB(2.6,.3,.3,0,1.1,-5.6,[.5,.1,.08],.02),dvB(2.7,2.2,5.6,0,2.2,8.6,k,.06),dvB(2.3,.6,4.6,0,3.4,8.6,[.09,.09,.09],.1)];for(const s of[-1,1]){for(let i=0;i<5;i++)L.push(dvC(.62,.16,s*.82,.72,-3.8+i*1.5,[.42,.10,.08],'x',.62,14));for(let i=0;i<4;i++)L.push(dvC(.46,.16,s*.82,.56,6.6+i*1.3,k,'x',.46,12));}return L;},
 wag(){const L=[dvB(2.8,.3,10,0,1.25,0,RDC.dk,.03),dvB(2.7,2.5,9.8,0,2.6,0,[.38,.20,.14],.05),rdRoof(2.9,.45,10,0,3.85,0,RDC.gy),dvB(.06,2.0,1.8,1.38,2.5,0,RDC.dk,0)];for(const s of[-1,1])for(const z of[-3.4,3.4])L.push(dvC(.48,.16,s*.8,.55,z,RDC.dk,'x',.48,12));return L;},
 flat(){const L=[dvB(2.8,.3,10,0,1.25,0,RDC.dk,.03),dvC(.22,.9,0,1.85,0,RDC.fg,0,.16,8)];for(const s of[-1,1])L.push(dvB(.14,.8,9.8,s*1.36,1.8,0,RDC.sb,.03),dvB(2.7,.8,.14,0,1.8,s*4.85,RDC.sb,.03));for(const s of[-1,1])for(const z of[-3.4,3.4])L.push(dvC(.48,.16,s*.8,.55,z,RDC.dk,'x',.48,12));return L;},
 bal(){const L=[dvL([[0,-9.4],[1.6,-8.6],[3.2,-5.6],[3.9,-1.5],[3.7,2.5],[2.6,6.4],[1.2,8.8],[0,9.4]],16,'z',0,0,0,[.66,.67,.66])];for(const a of[0,2.09,4.19]){const q=dvB(.5,3.6,4.2,0,3.4,7.2,[.60,.61,.60],.2);q.g.rotateZ(a);L.push(q);}return L;}
};
const RDCAP={tree:1500,pop:360,bush:520,scrub:900,rock:200,hay:260,house:330,blk:90,drk:40,tc:60,sta:1,sub:2,barn:40,church:6,well:30,pole:150,pylon:16,cart:12,truck:24,wreck:16,tent:10,drum:160,lime:260,frame:26,flag:24,pit:34,pit8:12,tow:12,b20:52,b88:12,man:150,civ:60,stack:14,boil:3,col:16,still:10,rack:18,tank:40,cool:5,off:12,wall:40,loco:1,wag:6,flat:5,bal:14};
const _rm=new THREE.Matrix4(),_rq=new THREE.Quaternion(),_re=new THREE.Euler(),_rs=new THREE.Vector3(),_rp=new THREE.Vector3(),_ri=new THREE.Matrix4(),_rv=new THREE.Vector3(),_ra=new THREE.Vector3(),_rb=new THREE.Vector3();
function rdPool(k){let p=RD.P[k];if(p)return p;const L=RDS[k](),y1={tree:4,pop:5,stack:12,boil:6,col:8,tank:4,house:2,blk:4,drk:6,bal:.1,b20:.1,b88:.1}[k]||1.4,g=dvEnd(L,y1),m=new THREE.InstancedMesh(g,RD.mat||(RD.mat=new THREE.MeshLambertMaterial({vertexColors:true})),RDCAP[k]);m.count=0;m.frustumCulled=false;m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);m.instanceColor=new THREE.InstancedBufferAttribute(new Float32Array(RDCAP[k]*3).fill(1),3);RD.G.add(m);return RD.P[k]={m,i:0};}
/* bayang sentuh: setiap benda melekat pada tanah */
const RDSW={tree:[3.6],pop:[2.4],bush:[2],hay:[2.9],house:[5.4,7],blk:[7.6,9.6],drk:[7],tc:[1.8,5.2],sta:[9,19],sub:[8,14],barn:[6.6,10.5],church:[7,14],truck:[1.9,4],wreck:[2.6,4],pit:[4.2],pit8:[7],tow:[3.6],tent:[5.5,6.5],rock:[2.4,1.8],scrub:[1.2],boil:[24,42],still:[14,12],col:[4.4],tank:[19],cool:[8,22],off:[8.5,17],stack:[4.8],rack:[3.4,21],well:[1.6],cart:[1.5,4],pylon:[2.6]};
function rdBlob(){let p=RD.P._b;if(p)return p;orShT||orShade(new THREE.Group(),1);const m=new THREE.InstancedMesh(new THREE.PlaneGeometry(1,1).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({map:orShT,transparent:true,opacity:.62,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-14}),1500);m.count=0;m.frustumCulled=false;m.renderOrder=0;RD.G.add(m);return RD.P._b={m,i:0};}
/* letak satu benda; y = tinggi tambahan di atas tanah. Pulangkan nombor instans */
function rdPut(k,x,s,ry,sc,y,col,sy){const p=rdPool(k),n=p.i++%RDCAP[k];sc=sc||1;_rm.compose(_rp.set(x,rdH(x,s)+(y||0),-(s-RD.S0)),_rq.setFromEuler(_re.set(0,ry||0,0)),_rs.set(sc,sy||sc,sc));p.m.setMatrixAt(n,_rm);p.m.count=Math.min(p.i,RDCAP[k]);p.m.instanceMatrix.needsUpdate=true;const sw=RDSW[k];if(sw&&!y){const b=rdBlob(),w=2*sw[0]*sc,l=2*(sw[1]||sw[0])*sc,i=b.i++%1500;_rm.compose(_rp.set(x,rdH(x,s)+.10,-(s-RD.S0)),_rq.setFromEuler(_re.set(0,ry||0,0)),_rs.set(w,1,l));b.m.setMatrixAt(i,_rm);b.m.count=Math.min(b.i,1500);b.m.instanceMatrix.needsUpdate=true;}if(col!==undefined){const a=p.m.instanceColor;a.setXYZ(n,col,col,col);a.needsUpdate=true;}return n;}
/* ---- sasaran darat ---- */
const RDK={g20:{r:1.7,hp:5,rng:1250,v:860,rof:.15,mag:20,rl:2.4,tr:1.25,sc:.013,dmg:.38,h:1.05,g:1,n:'20 millimetre gun'},g37:{r:2,hp:7,rng:1750,v:800,rof:.36,mag:12,rl:2.0,tr:.85,sc:.011,dmg:.8,h:1.05,g:1,n:'37 millimetre gun',b:1.35},g88:{r:3.2,hp:13,rng:2700,rof:4.2,tr:.38,h:1.55,g:2,n:'eighty-eight'},truck:{r:2.6,hp:6,h:1.4},loco:{r:3.2,hp:15,h:2.6},wag:{r:3.8,hp:9,h:2.4},tank:{r:10.5,hp:26,h:5},pr:{r:3,hp:4,h:1.2}};
function rdTgt(kind,x,s,o){const K=RDK[kind],T=Object.assign({gt:1,kind,K,x,s,y:rdH(x,s)+K.h,state:'fly',hp:K.hp,m:{position:new THREE.Vector3(0,0,-9e3)},vel:new THREE.Vector3(0,0,90),r:K.r,al:0,nt:0,rt:rnd(.5,2.6),yw:rnd(-1,1),pt:.25,sup:0,mg:K.mag||0,ft:rnd(0,.5),gs:Math.random(),ln:0,men:[],v:0},o||{});RD.T.push(T);return T;}
/* satu kubu meriam dengan krewnya */
function rdGun(k,x,s,o){o=o||{};const big=k==='g88',up=o.roof?o.roof:o.tow?10.75:o.flat?.85:0;if(o.roof)rdPut('pit',x,s,rnd(0,6.28),1,o.roof);else if(!o.flat)rdPut(o.tow?'tow':big?'pit8':'pit',x,s,o.tow?0:rnd(0,6.28),1,0);const T=rdTgt(k,x,s,Object.assign({up},o));T.y=rdH(x,s)+up+(big?1.55:1.05);const p=rdPool(big?'b88':'b20');T.bi=p.i++%RDCAP[big?'b88':'b20'];p.m.count=Math.min(p.i,RDCAP[big?'b88':'b20']);
  const n=big?5:3;for(let i=0;i<n;i++){const a=i/n*6.28+.8,r=big?2.4+i%2*.9:1.35;T.men.push({x:Math.cos(a)*r,z:Math.sin(a)*r,ry:rnd(0,6.28),i:rdPool('man').i++%RDCAP.man});}rdPool('man').m.count=Math.min(RD.P.man.i,RDCAP.man);rdMen(T);return T;}
function rdMen(T){const p=rdPool('man');for(const m of T.men){const dn=T.state!=='fly',cr=!dn&&T.sup>0;_rm.compose(_rp.set(T.x+m.x,rdH(T.x+m.x,T.s+m.z)+(T.up||0)+(dn?.18:0),-(T.s+m.z-RD.S0)),_rq.setFromEuler(_re.set(dn?1.5:cr?-.35:0,T.al&&!dn?T.yw:m.ry,0,'YXZ')),_rs.set(1.05,cr?.58:1.05,1.05));p.m.setMatrixAt(m.i,_rm);}p.m.instanceMatrix.needsUpdate=true;}
/* ---- rancang laluan: apa yang ada di setiap 150 m ---- */
const RSG=150,RDA=3300;
function rdFree(x,s,r){for(const L of RD.lanes)if(Math.abs(x-L)<r)return false;return true;}
function rdSeg(n){const s0=n*RSG,R=srand(n*7919+(RD.seed||1)),low=QL.lv<1?.55:1,A=RD.aim,at=()=>s0+R()*RSG,far=s=>!A||Math.abs(s-A.s)>640,rv=s=>Math.abs(s-RD.rv)<760,wx=()=>{const u=R()*2-1;return Math.sign(u)*(26+Math.pow(Math.abs(u),1.6)*1250);},ok=(x,s)=>!rv(s)&&(far(s)||Math.abs(x-A.x)>470)&&Math.abs(x-RD.rail)>9&&Math.abs(x-RD.road-Math.sin(s*.0016)*26)>7;
  const put=(k,c,sc,a,b)=>{for(let i=0;i<c*low;i++){const x=wx(),s=at();if(ok(x,s))rdPut(k,x,s,R()*6.28,sc[0]+R()*sc[1],0,a===undefined?undefined:a+R()*b);}};
  if(RD.bio==='desert'){put('scrub',28,[.7,.9],.8,.35);put('rock',4,[.5,1.6],.8,.3);const q=R();
    if(q<.10)rdPut('wreck',wx(),at(),R()*6.28,1,-.1);else if(q<.13){const x=wx()*.7,s=at();rdPut('tent',x,s,R()*6.28,1);for(let i=0;i<4;i++)rdPut('civ',x+rnd(-9,14),s+rnd(6,11),R()*6.28,1);}
    if(RD.prac&&s0>RD.pr0&&far(s0)){if(RD.trn?RD.tc===0:n%4===0){const x=RD.trn?-(55+R()*75):(R()<.5?-1:1)*(40+R()*170),s=at();rdTgt(R()<.5?'truck':'pr',x,s,{pr:1});const T=RD.T[RD.T.length-1];if(T.kind==='truck'){rdPut('truck',x,s,R()*6.28,1,0,.8);}else rdPut('pit',x,s,R()*6.28,1);rdPut('flag',x+4,s+4,0,1);rdDummy(T);}}return;}
  /* dataran Romania */
  put('bush',11,[.8,1.2],.8,.35);put('tree',RD.bio==='hill'?46:19,[.75,.8],.75,.45);
  for(let b=0;b<2;b++)if(R()<.8){/* barisan pokok di sempadan ladang */const x0=wx(),dx=(R()-.5)*1.2,k=R()<.4?'pop':'tree';for(let i=0;i<11*low;i++){const s=s0+i*RSG/11,x=x0+dx*(s-s0)+R()*3;if(ok(x,s))rdPut(k,x,s,R()*6.28,.8+R()*.5,0,.8+R()*.35);}}
  if(R()<.5){const x0=wx()*.8,s1=at();for(let i=0;i<7;i++){const x=x0+(i%4)*17,s=s1+((i/4)|0)*22;if(ok(x,s))rdPut('hay',x,s,0,.8+R()*.4);}}
  if(n%2===0&&RD.road&&!rv(s0+30)&&far(s0+30)){for(let i=0;i<3;i++){const s=s0+i*50;rdPut('pole',RD.road+Math.sin(s*.0016)*26+6.5,s,0,1);if(!rv(s+50)&&far(s+50))rdTele(s);}}
  if(n%2&&RD.road&&!rv(s0+30)&&far(s0+30))for(let i=0;i<3;i++){const s=s0+i*50;rdPut('pole',RD.road+Math.sin(s*.0016)*26+6.5,s,0,1);if(!rv(s+50)&&far(s+50))rdTele(s);}
  if(RD.road&&RD.bio!=='desert')rdTown(s0,R,ok);
  if(R()<.10){/* hutan kecil */const x0=(R()<.5?-1:1)*(120+R()*700),s1=at();for(let i=0;i<46*low;i++){const x=x0+(R()+R()-1)*95,s=s1+(R()+R()-1)*70;if(ok(x,s))rdPut('tree',x,s,R()*6,.9+R()*.6,0,.72+R()*.3);}}
  if(R()<(RD.bio==='hill'?.34:.05)){/* medan minyak */const x0=(R()<.5?-1:1)*(130+R()*560),s1=at(),k=RD.bio==='hill'?3+((R()*4)|0):2;for(let i=0;i<k;i++){const x=x0+(R()-.5)*170,s=s1+(R()-.5)*150;if(ok(x,s)&&rdFree(x,0,20))rdPut('drk',x,s,R()*6,.85+R()*.25);}}
  if(!RD.road&&R()<.17){/* kampung */const x0=(R()<.5?-1:1)*(150+R()*500),s1=s0+40,nh=5+((R()*8)|0);for(let i=0;i<nh;i++){const x=x0+(i%2?16:-16)+R()*6,s=s1+((i/2)|0)*24;if(ok(x,s)){rdPut('house',x,s,(i%2?-1.57:1.57)+(R()-.5)*.2,.9+R()*.25,0,.85+R()*.25);if(R()<.4)rdPut('civ',x+(i%2?-7:7),s+R()*5,R()*6.28,1);}}if(R()<.45&&ok(x0+38,s1+50))rdPut('church',x0+44,s1+50,R()*6.28,1);if(ok(x0,s1-14))rdPut('well',x0,s1-14,R()*6.28,1);}
  else if(R()<.10){const x=wx(),s=at();if(ok(x,s)){rdPut('barn',x,s,R()*3.14,1);rdPut('house',x+20,s+6,R()*6.28,1);rdPut('well',x+9,s-14,R()*6.28,1);rdPut('civ',x+12,s-9,R()*6.28,1);}}
  if(R()<.10){const s=at(),x=RD.road?RD.road+Math.sin(s*.0016)*26:wx();if(ok(x+12,s))rdPut('cart',x,s,R()<.5?0:3.14,1);}
  /* pertahanan: makin rapat dengan sasaran makin banyak. Sebahagian menyamar sebagai timbunan jerami */
  if(A&&!RD.prac){const d=A.s-s0,inb=d>700&&d<6200,out=d<-700&&d>-3200;if(inb||out){const p=(inb?.10+.50*(1-(d-700)/5500):.34)*RD.fl;
      if(R()<p){const x=(R()<.5?-1:1)*(45+R()*R()*420),s=at();if(ok(x,s)&&Math.abs(x)<900){const h=R()<.22;rdGun(R()<.72?'g20':'g37',x,s,{hay:h,tow:!h&&R()<.16});if(h)for(let i=0;i<3;i++)rdPut('hay',x+Math.cos(i*2.1)*5.2,s+Math.sin(i*2.1)*5.2,0,.9);}}
      if(R()<p*.26){const x=(R()<.5?-1:1)*(260+R()*520),s=at();if(ok(x,s))for(let i=0;i<2;i++)rdGun('g88',x+i*26,s+(i%2)*14);}
      if(R()<.10)rdTgt('truck',RD.road?RD.road+Math.sin(s0*.0016)*26:wx(),s0,{ri:rdPut('truck',RD.road?RD.road+Math.sin(s0*.0016)*26:200,s0,0,1)});}}
  /* talian voltan tinggi merentang laluan */
  if(RD.wire.includes(n)){const s=s0+75,X=[-520,-300,-95,95,300,520].map(x=>x+20);X.forEach(x=>rdPut('pylon',x,s,0,1));rdWires(X,s);}
}
/* kampung Wallachia: rumah berbaris di tepi jalan besar dan jalan simpang, halaman di belakang, gereja di simpang. Setiap 2250 m, sama dengan simpang dalam shader */
const rdRx=s=>RD.road+Math.sin(s*.0016)*26,rdXs=(x,k)=>700+k*2250+Math.sin(x*.0031)*34;
function rdTown(s0,R,ok){const k=Math.round((s0+75-700)/2250),c=700+k*2250;if(Math.abs(s0+75-c)>320)return;const sz=.55+.45*Math.abs(Math.sin(k*2.3+RD.seed)),yard=(x,s,d)=>{if(R()<.5&&ok(x+d*15,s+4))rdPut('tree',x+d*15,s+4,R()*6,.55+R()*.4,0,.8+R()*.3);if(R()<.28&&ok(x+d*19,s-4))rdPut('hay',x+d*19,s-4,0,.7+R()*.3);if(R()<.22&&ok(x+d*8,s+8))rdPut('civ',x+d*8,s+8,R()*6,1);};
  for(let i=0;i<7;i++){const s=s0+i*21.4+R()*3,rx=rdRx(s);if(Math.abs(s-c)<8+0*sz||Math.abs(s-c)>290*sz)continue;for(const d of[-1,1]){if(R()<.16)continue;const x=rx+d*(13.5+R()*2.5);if(Math.abs(s-rdXs(x,k))<15)continue;if(ok(x,s)){rdPut('house',x,s,(d>0?-1.5708:1.5708)+(R()-.5)*.10,.86+R()*.26,0,.84+R()*.26);yard(x,s,d);}}}
  if(c>=s0&&c<s0+RSG){for(let i=1;i<9*sz+2;i++)for(const e of[-1,1])for(const d of[-1,1]){if(R()<.2)continue;const rx=rdRx(c),x=rx+e*(16+i*21+R()*3),s=rdXs(x,k)+d*(12.5+R()*2);if(ok(x,s)){rdPut('house',x,s,(d>0?0:3.1416)+(R()-.5)*.10,.84+R()*.24,0,.84+R()*.26);if(R()<.5&&ok(x,s+d*17))rdPut('tree',x+4,s+d*17,R()*6,.6+R()*.4,0,.9);}}
    const x=rdRx(c)+24,s=rdXs(x,k)+34;if(ok(x,s)&&rdFree(x,0,12))rdPut('church',x,s,1.5708,1);if(ok(x-34,s-50))rdPut('well',x-40,s-52,R()*6,1);}}
/* wayar telegraf di antara tiang tepi jalan */
function rdTele(s){let l=RD.tw;const N=170*16;if(!l){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(N*3),3).setUsage(THREE.DynamicDrawUsage));l=RD.tw=new THREE.LineSegments(g,new THREE.LineBasicMaterial({color:0x26261f,transparent:true,opacity:.55}));l.frustumCulled=false;l.i=0;RD.G.add(l);}
  const a=l.geometry.attributes.position,x0=rdRx(s)+6.5,x1=rdRx(s+50)+6.5,h0=rdH(x0,s),h1=rdH(x1,s+50);for(const o of[-.8,.8])for(let j=0;j<4;j++)for(const u of[j/4,(j+1)/4]){a.setXYZ(l.i,x0+(x1-x0)*u+o,h0*(1-u)+h1*u+7.15-2.6*u*(1-u),-(s+50*u-RD.S0));l.i=(l.i+1)%N;}a.needsUpdate=true;}
function rdDummy(T){T.men=[];}
/* wayar: garis melendut antara menara */
function rdWires(X,s,far){const P=[];for(const o of[-7.2,0,7.2])for(let i=0;i<X.length-1;i++)for(let j=0;j<8;j++)for(const u of[j/8,(j+1)/8]){const x=X[i]+(X[i+1]-X[i])*u;P.push(x+o,(rdH(X[i],s)*(1-u)+rdH(X[i+1],s)*u)+18.9-9*u*(1-u),-(s-RD.S0));}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));const l=new THREE.LineSegments(g,new THREE.LineBasicMaterial({color:0x24241f,transparent:true,opacity:.75}));l.frustumCulled=false;RD.G.add(l);RD.wr.push({far,l,s,h:26});}
/* ---- loji penapisan ---- */
function rdPlant(A){const T=TGT[mis.t],R=srand(1943+mis.t),X=(dx,ds)=>[A.x+dx,A.s+ds],B=(k,dx,ds,ry,sc,o)=>{const[x,s]=X(dx,ds);rdPut(k,x,s,ry||0,sc||1,0,.9+R()*.15);if(o)A.L.push(Object.assign({x,s},o));};A.L=[];
  const pr=T.prac;if(pr){/* rangka dari tong, kapur dan tiang, saiz sebenar */const box=(dx,ds,w,l,main)=>{for(const e of[-1,1]){for(let i=0;i<l/10;i++)B('lime',dx+e*w/2,ds-l/2+5+i*10);for(let i=0;i<w/10;i++){const[x,s]=X(dx-w/2+5+i*10,ds+e*l/2);rdPut('lime',x,s,1.5708);}for(const q of[-1,1])B('flag',dx+e*w/2,ds+q*l/2);}for(let i=0;i<l/14;i++)B(i%2?'drum':'frame',dx,ds-l/2+7+i*14,0,1);A.L.push({x:A.x+dx,s:A.s+ds,w:w/2,l:l/2,main});};
    box(0,0,26,62,1);box(0,110,30,60,1);box(0,-110,30,60,1);box(-70,30,36,36);box(80,-30,36,36);box(80,60,36,36);box(-70,-60,36,36);return;}
  const col=T.ty==='steaua'?.8:1;
  B('boil',0,0,0,1,{w:10,l:31,main:1});for(const ds of[-92,-150,105,160])B('still',(ds>0?6:-6),ds,0,1,{w:10,l:8,main:1});
  for(const[dx,ds]of[[-34,-92],[-40,-150],[36,105],[42,160],[-36,105],[38,-120],[-34,-30],[34,40]])B('col',dx,ds,R()*6);
  for(const[dx,ds]of[[26,-40],[26,20],[-24,130],[24,-160],[-60,60],[62,-70]])B('rack',dx,ds,Math.abs(dx)>50?1.5708:0);
  /* cerobong: diletakkan di luar lorong setiap kapal; yang tidak muat menjadi lebih rendah */
  for(const[dx,ds]of[[-22,-22],[-22,0],[-22,22],[60,-10],[70,150],[-78,-120],[88,-150]]){let x=A.x+dx,h=1*col+.2;for(let i=0;i<16&&!rdFree(x,0,21);i++)x+=dx<0?-6:6;if(!rdFree(x,0,20))h=.45;rdPut('stack',x,A.s+ds,0,1,0,.9+R()*.2,h);RD.tall.push([x,A.s+ds,50*h]);}
  B('cool',-105,-40,0,1);B('cool',112,60,0,1);for(const[dx,ds,r]of[[-150,-180,0],[-150,-120,0],[150,-200,1.57],[-60,200,1.57],[120,-120,0]])B('off',dx,ds,r);
  for(let i=0;i<6;i++){B('wall',-300,-200+i*80);B('wall',330,-200+i*80);}
  /* ladang tangki: boleh terbakar */
  const G=[];for(let i=0;i<5;i++)for(let j=0;j<4;j++){G.push([-185-j*30,-60+i*52]);if(j<3)G.push([185+j*32,-100+i*54]);}for(let i=0;i<4;i++)G.push([-150+i*34,300],[40+i*34,-300]);
  for(const[dx,ds]of G){const[x,s]=X(dx,ds),n=rdPut('tank',x,s,R()*6,.95+R()*.1,0,.85+R()*.25);rdTgt('tank',x,s,{ti:n});}
  /* pertahanan dalam kawasan loji */
  const f=RD.fl;for(const[dx,ds,k,t]of[[-55,-230,'g20'],[60,-240,'g20'],[-140,-250,'g37'],[150,-260,'g37'],[-50,60,'g20',1],[92,20,'g20',1],[-120,120,'g20',1],[130,190,'g37'],[-60,260,'g20'],[70,270,'g20'],[-260,-240,'g88'],[-290,-216,'g88'],[250,-280,'g88'],[280,-256,'g88'],[-240,240,'g37'],[260,250,'g20']])if(R()<.62+.38*f)rdGun(k,A.x+dx,A.s+ds,{tow:t&&rdFree(A.x+dx,0,17)});
  /* pencawang di hujung loji dan talian voltan tinggi ke luar, tidak merentas lorong kapal */
  {const xs=A.x+300,ss=A.s+330;rdPut('sub',xs,ss,1.5708,1);const X=[];for(let i=0;i<8;i++)X.push(xs+34+i*165);X.forEach(x=>rdPut('pylon',x,ss,0,.92));rdWires(X,ss,1);}
  /* limbungan rel: barisan wagon tangki */
  if(RD.rail){const x0=RD.rail+(RD.rail>A.x?1:-1);for(let j=1;j<3;j++)for(let i=0;i<13;i++)if(R()<.86)B('tc',RD.rail-A.x+j*5.2,-150+i*10.4);}
  else for(let i=0;i<9;i++)B('tc',-128,-90+i*10.4);
  /* Astra Romana: stesen kereta api bersebelahan dengan dua meriam di atas bumbung (Field Order 58, lampiran risikan) */
  if(T.ty==='astra'&&RD.rail){const x=RD.rail+32,s=A.s-372;rdPut('sta',x,s,0,1);for(const q of[-10,10])rdGun('g20',x,s+q,{tow:0,roof:8.45});}
  /* bandar Ploesti di sebelah utara loji: blok rapat, kemudian rumah */
  if(!T.hill){const w=QL.lv<1?.5:1;for(let i=0;i<20;i++)for(let j=0;j<26;j++){if(R()>.62*w)continue;const x=A.x-500-i*42-R()*6,s=A.s-420+j*46+R()*8;if(Math.abs(x)<470)continue;const c=i<9&&j>5&&j<20;if((i%4===3)||(j%5===4))continue;rdPut(c&&R()<.6?'blk':'house',x,s,(R()<.5?0:1.5708),.9+R()*.3,0,.82+R()*.28);if(R()<.16)rdPut('tree',x+13,s+9,R()*6,.7+R()*.4,0,.8);}rdPut('church',A.x-760,A.s+190,0,1.25);}
  /* gelombang terdahulu sudah membakar sesuatu */
  RD.T.filter(q=>q.kind==='tank').forEach(q=>{if(R()<.16)rdBurn(q,1);});
  /* belon di sekeliling, kabel keluli ke bumi */
  for(let i=0;i<9;i++){const a=i/9*6.28+R(),r=260+R()*330,x=A.x+Math.cos(a)*r*.9,s=A.s+Math.sin(a)*r;if(!rdFree(x,0,7)&&R()<.75)continue;rdBal(x,s,95+R()*90);}}
function rdBal(x,s,h){const n=rdPut('bal',x,s,rnd(-.4,.4),1,h);const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute([x,rdH(x,s),-(s-RD.S0),x,rdH(x,s)+h-3.6,-(s-RD.S0)],3));const l=new THREE.LineSegments(g,new THREE.LineBasicMaterial({color:0x1c1d1c,transparent:true,opacity:.6}));l.frustumCulled=false;RD.G.add(l);RD.cab.push({x,s,h,n,l,c:0});}
/* ---- kereta api flak: berhenti menyamar bila kumpulan sampai, dan berlumba di sebelah kita ---- */
function rdTrain(s){const v=24,L=[['loco',0],['flat',14],['wag',25],['flat',36],['flat',47],['wag',58]],W=[];L.forEach(([k,d])=>{const p=rdPool(k),n=p.i++%RDCAP[k];p.m.count=Math.min(p.i,RDCAP[k]);W.push({k,d,n,p});if(k==='flat')W[W.length-1].T=rdGun(d===36?'g37':'g20',RD.rail,s-d,{flat:1,tr:1});else W[W.length-1].T=rdTgt(k,RD.rail,s-d,{tr:1});});RD.tn={s,v,vt:v,W,al:0,st:0};}
function rdTrainStep(dt){const N=RD.tn;if(!N)return;N.v+=(N.vt-N.v)*Math.min(1,dt*.35);N.s+=N.v*dt;const lo=N.W[0].T;if(lo.state!=='fly'&&N.vt){N.vt=0;rdSay('trainStop',1);}
  for(const w of N.W){const s=N.s-w.d;w.T.s=s;w.T.y=rdH(RD.rail,s)+(w.T.up?w.T.up+1.05:w.T.K.h);_rm.compose(_rp.set(RD.rail,rdH(RD.rail,s)+.1,-(s-RD.S0)),_rq.set(0,0,0,1),_rs.set(1,1,1));w.p.m.setMatrixAt(w.n,_rm);w.p.m.instanceMatrix.needsUpdate=true;if(w.T.men.length&&(N.v>.2))rdMen(w.T);}
  const z=RD.S-N.s;if(z>-1500&&z<300&&Math.random()<dt*9&&N.v>1){rdW(_rp.set(RD.rail,4.9+rdH(RD.rail,N.s),0),N.s+4.1);spawnPart('ctr',_rp.x,_rp.y,_rp.z,0,3,0,2,9,2.4,SPEED-N.v);}
  if(z>-1300&&!N.al){N.al=1;rdSay('train',1);tlAdd('Flak train beside the track');}}
/* kedudukan tempatan (x,y dari datum,s) -> dunia */
function rdW(o,s){o.set(o.x,o.y-AL,-(s-RD.S));return WORLD.localToWorld(o);}
/* ---- letupan, api, asap ---- */
const RDSM=18,RDQ=16;
function rdSmoke(){const mk=(fire)=>{const q=fire?6:RDQ,n=RDSM*q,g=new THREE.InstancedBufferGeometry(),b=new THREE.PlaneGeometry(1,1);g.index=b.index;g.setAttribute('position',b.attributes.position);g.setAttribute('uv',b.attributes.uv);const B=new Float32Array(n*4),I=new Float32Array(n*2);for(let i=0;i<n;i++){I[i*2]=(i%q)/q;I[i*2+1]=(i*.6180339)%1;}g.setAttribute('aB',new THREE.InstancedBufferAttribute(B,4));g.setAttribute('aI',new THREE.InstancedBufferAttribute(I,2));g.instanceCount=n;
    const m=new THREE.Mesh(g,new THREE.ShaderMaterial({uniforms:{uT:{value:0},uM:{value:PUFF[1]},uF:RD.U.uF,uFc:RD.U.uFc,uW:{value:new THREE.Vector2(.2,.1)}},transparent:true,depthWrite:false,blending:fire?THREE.AdditiveBlending:THREE.NormalBlending,vertexShader:`attribute vec4 aB;attribute vec2 aI;uniform float uT;uniform vec2 uW;varying vec2 vU;varying float vA,vH,vD;
void main(){float ag=uT-aB.w,rt=${fire?'.95':'.042'},u=fract(aI.x+ag*rt+aI.y*.2),h=u*${fire?'17.':'420.'}*aB.z,on=step(u,ag*rt+${fire?'1.':'.05'})*step(.01,aB.z);float z=(${fire?'(9.-5.*u)':'(17.+150.*pow(u,.8))'})*aB.z*on;
 vec3 p=vec3(aB.x,${fire?'3.':'8.'},aB.y)+vec3(uW.x*h+sin(aI.y*40.+u*5.)*z*.18,h,uW.y*h+cos(aI.y*31.+u*4.)*z*.18);vec4 mv=modelViewMatrix*vec4(p,1.);float r=aI.y*6.28+u*(${fire?'3.':'1.6'}),c=cos(r),s=sin(r);vec2 q=mat2(c,s,-s,c)*position.xy;mv.xy+=q*z;vU=uv;vH=u;vD=length(mv.xyz);vA=${fire?'(1.-u)':'smoothstep(0.,.03,u)*pow(1.-u,.7)*.9'}*on;gl_Position=projectionMatrix*mv;}`,fragmentShader:`uniform sampler2D uM;uniform float uF;uniform vec3 uFc;varying vec2 vU;varying float vA,vH,vD;void main(){vec4 t=texture2D(uM,vU);float f=1.-exp(-uF*uF*vD*vD);${fire?'gl_FragColor=vec4(mix(vec3(1.,.62,.22),vec3(.9,.22,.05),vH)*t.r,t.a*vA*(1.-f));':'vec3 c=mix(vec3(.035,.032,.03),vec3(.24,.23,.22),vH)*(.55+.75*t.r);gl_FragColor=vec4(mix(c,uFc,f*.9),t.a*vA*smoothstep(12.,90.,vD));'}}`}));m.frustumCulled=false;m.renderOrder=fire?3:2;RD.G.add(m);return m;};RD.sk=mk(0);RD.fr=mk(1);}
function rdCol(x,s,sc,old){const i=RD.sm.length<RDSM?RD.sm.length:(RD.smi=((RD.smi||0)+1)%RDSM);RD.sm[i]={x,s,sc};for(const m of[RD.sk,RD.fr]){const a=m.geometry.attributes.aB,q=a.count/RDSM;for(let k=0;k<q;k++)a.setXYZW(i*q+k,x,-(s-RD.S0),sc,RD.t-(old||0));a.needsUpdate=true;}}
function rdBurn(T,old){if(T.brn)return;T.brn=1;T.state='dead';T.hp=0;rdCol(T.x,T.s,1.05,old?90:0);const p=RD.P.tank,a=p.m.instanceColor;a.setXYZ(T.ti,.22,.19,.17);a.needsUpdate=true;if(!old)rdBoom(T.x,T.s,1.5,1);}
/* k = saiz (1 = bom 500 paun) */
function rdBoom(x,s,k,nosm){const z=-(s-RD.S);rdW(_rp.set(x,rdH(x,s)+3,0),s);const p=_rp.clone(),d=p.length();if(d<4500){spawnPart('flash',p.x,p.y+4*k,p.z,0,0,0,60*k,30*k,.30,SPEED);dlAdd(p,3.2*Math.min(1.5,k),110*k,2300,.6);
    const n=d<1800?12:5;for(let i=0;i<n;i++){const a=rnd(0,6.28),v=rnd(8,34)*k;spawnPart('fire',p.x,p.y+3,p.z,Math.cos(a)*v,rnd(14,52)*k,Math.sin(a)*v,rnd(8,17)*k,16*k,rnd(.7,1.5),SPEED);if(i%2)spawnPart('smoke',p.x,p.y+5,p.z,Math.cos(a)*v*.7,rnd(20,60)*k,Math.sin(a)*v*.7,rnd(10,20)*k,46*k,rnd(4,8),SPEED);}
    const g=clamp(260/(d+60),.03,1);setTimeout(()=>{if(state==='play'){sndBoom(g*.8);if(d<500){shake=Math.max(shake,clamp(1.1-d/500,0,.8)*k);vib(50);}}},Math.min(6000,d/340*1000));}
  if(!nosm)rdCol(x,s,.75*k+rnd(0,.2));
  /* letupan dekat: rantaian ke tangki, meriam dan orang di sekelilingnya */
  for(const T of RD.T){if(T.state!=='fly')continue;const q=Math.hypot(T.x-x,T.s-s);if(q<T.r+16*k)rdKill(T,null,rnd(.05,.9));else if(q<70*k&&T.K.g)rdSup(T,rnd(3,7));}
  /* hentaman udara pada kapal yang betul-betul di atas */
  for(const w of flkFleet()){if(!w.ok||!w.m.visible)continue;const c=w.m.position,h=c.distanceTo(p);if(h<46*k&&Math.random()<.8){fq.set(rnd(-9,9),-.8,rnd(-3,5)).add(c);hitFleet(w,fq,rnd(5,14)*k*(1-h/(50*k)));if(w.isPlayer){shake=.9;rdSay('blast',1);}}}}
function rdSup(T,t){if(T.state!=='fly')return;if(T.sup<=0){T.sg=1;RD.sg++;}T.sup=Math.max(T.sup,t);rdMen(T);}
function rdKill(T,b,dl){if(T.state!=='fly')return;T.state='dead';if(dl){RD.bm.push({t:RD.t+dl,T});return;}rdDie(T,b);}
function rdDie(T,b){const you=b&&(b.team==='p'||b.team==='cp'),o=b&&b.owner;rdW(_rp.set(T.x,T.y,0),T.s);const p=_rp.clone();
  if(T.kind==='tank'){T.state='fly';rdBurn(T);if(you)RD.yt=(RD.yt||0)+1;rdSay(you?'tankYou':'tank',.8);return;}
  spawnPart('flash',p.x,p.y,p.z,0,0,0,16,10,.2,SPEED);for(let i=0;i<7;i++)spawnPart(i%2?'fire':'smoke',p.x,p.y,p.z,rnd(-6,6),rnd(3,14),rnd(-6,6),rnd(3,6),i%2?6:18,rnd(.6,3.4),SPEED);
  if(T.K.g){RD.gk++;if(you)RD.yk++;rdMen(T);if(T.K.g===2)rdCol(T.x,T.s,.22);if(you){show('FLAK GUN SILENCED');rdSay('gunYou',.8);}else if(o&&o.kind==='crew'&&Math.random()<.6)radio(o.name+': '+pick(['Got that gun. It is not shooting any more.','That one is finished.','Scratch one flak gun.']));}
  else if(T.kind==='truck'||T.kind==='pr'){RD.vk=(RD.vk||0)+1;if(!T.pr)rdCol(T.x,T.s,.3);else{T.dn=1;}if(you){show(T.pr?'PRACTICE TARGET HIT':'TRUCK DESTROYED');RD.py=(RD.py||0)+1;}}
  else if(T.kind==='loco'){RD.tl=1;for(let i=0;i<12;i++)spawnPart('ctr',p.x,p.y,p.z+rnd(-3,3),rnd(-7,7),rnd(3,16),rnd(-3,3),4,22,rnd(2,4),SPEED);if(you)show('LOCOMOTIVE STOPPED');}
  else rdCol(T.x,T.s,.34);}
/* ---- peluru kita: tanah, meriam, tangki ---- */
function rdHit(b){_ra.copy(b.prev).applyMatrix4(_ri);_rb.copy(b.pos).applyMatrix4(_ri);
  for(const T of RD.A){if(T.state!=='fly')continue;_rv.set(T.x,T.y-AL,-(T.s-RD.S));if(segDist2(_ra,_rb,_rv)<T.r*T.r*(b.team==='p'?1.25:T.K.g?2.6:1)){T.hp-=b.team==='p'?1.4:1;stats.hits+=b.team==='p'?1:0;if(b.team==='p'){rdMk();RD.th=(RD.th||0)+1;if(T.K.g&&!T.pg)RD.ysp++;T.pg=1;}const q=b.pos;for(let i=0;i<2;i++)spawnPart('spark',q.x,q.y,q.z,rnd(-6,6),rnd(1,8),rnd(-4,4),1.6,.5,.35,SPEED);if(T.K.g)rdSup(T,rnd(1.4,3));T.al=1;if(T.hp<=0)rdKill(T,b);return true;}}
  const s=RD.S-_rb.z,h=rdH(_rb.x,s)-AL;if(_rb.y>h)return false;
  if(b.team==='p'||Math.random()<.4){_rp.set(_rb.x,h+.3,_rb.z);WORLD.localToWorld(_rp);const wt=Math.abs(s-RD.rv-Math.sin(_rb.x*.0023)*130)<320;spawnPart(wt?'ctr':'dust',_rp.x,_rp.y,_rp.z,0,wt?5:3,0,.8,wt?3.4:4.6,wt?.6:1.3,SPEED);}
  for(const T of RD.A)if(T.K.g&&T.state==='fly'&&Math.hypot(T.x-_rb.x,T.s-s)<8.5&&Math.random()<(b.team==='p'?.5:RD.tl2?.30:.22)){if(b.team==='p'&&!T.pg){T.pg=1;RD.ysp=(RD.ysp||0)+1;}rdSup(T,rnd(1.6,4.2));/* serpihan dan batu yang terpelanting mengenai krew */if(Math.random()<.6&&(T.hp-=1.7)<=0)rdKill(T,b);}
  /* peluru memantul dari tanah keras: satu daripada enam, hanya yang datang landai */
  if(!RD.aim||Math.abs(s-RD.rv-Math.sin(_rb.x*.0023)*130)>320){if(b.trc&&b.vel.y<0&&-b.vel.y<b.vel.length()*.5&&Math.random()<.35){b.team='x';b.vel.x=b.vel.x*.42+rnd(-40,40);b.vel.z=SPEED+(b.vel.z-SPEED)*.42+rnd(-40,40);b.vel.y=rnd(40,130);b.life=rnd(.5,1.1);b.pos.y+=1.2;b.run=0;b.sm=false;return false;}}
  return true;}
function rdMk(){const h=$('sight');if(h){h.classList.add('hit');clearTimeout(RD.mk);RD.mk=setTimeout(()=>h.classList.remove('hit'),110);}}
/* sasaran untuk gunner AI: yang sedang menembak dahulu */
function rdFind(o,range,k,keep){if(!rdLowOn())return null;let b=null,bd=Math.min(1150,range*1.25);for(const T of RD.A){if(T.state!=='fly'||T.kind==='tank'||T.kind==='wag'||T.sup>1.5)continue;const p=T.m.position,dx=p.x-o.x,dy=p.y-o.y,dz=p.z-o.z,d=Math.hypot(dx,dy,dz);if(d>1150)continue;const e=d*(T.K.g?(T.al?.6:.9):1.5)*(T===keep?.7:1);if(e<bd&&wArc(k,dx,dy,dz)){bd=e;b=T;}}return b;}
/* ---- meriam: satu langkah ---- */
function rdGunStep(T,dt){const K=T.K,p=T.m.position,z=p.z;const pool=RD.P[K.g===2?'b88':'b20'];
  if(T.state!=='fly'){if(T.pt>-.25){T.pt-=dt*.9;rdBar(T,pool);}return;}
  if(T.sup>0){T.sup-=dt;if(T.sup<=0)rdMen(T);if(T.pt>.05){T.pt-=dt*.4;rdBar(T,pool);}return;}
  if(!T.al){/* belum nampak: bunyi enjin datang dahulu, kemudian ada yang menjerit */if(z>-K.rng*1.5&&z<500){T.nt+=dt*(z>-900?1.6:.7);if(T.nt>T.rt){T.al=1;T.ft=K.g===2?rnd(.4,1.6):rnd(.1,.7);rdMen(T);if(T.hay)rdSay('hay',.9);}}return;}
  if(z>720){return;}
  let w=T.t;if(!w||!w.ok||!w.m.visible||w.m.position.distanceTo(p)>K.rng||(T.sw-=dt)<0){T.sw=rnd(1.8,4.5);let b=null,bd=K.rng;for(const q of flkFleet()){if(!q.ok||!q.m.visible)continue;const d=q.m.position.distanceTo(p)*rnd(.75,1.3);if(d<bd){bd=d;b=q;}}w=T.t=b;}
  if(!w)return;const c=w.m.position,d=c.distanceTo(p),v=K.v||820,tf=d/v*(1+.12*d/1000);_ra.copy(c).sub(p);_ra.z-=SPEED*tf*(1+T.ln);_ra.y+=4.9*tf*tf;const h=Math.hypot(_ra.x,_ra.z),yw=Math.atan2(-_ra.x,-_ra.z),pt=Math.atan2(_ra.y,h),dy=Math.atan2(Math.sin(yw-T.yw),Math.cos(yw-T.yw)),mx=K.tr*dt;
  T.yw+=clamp(dy,-mx,mx);T.pt+=clamp(pt-T.pt,-mx*.8,mx*.8);if(z>-1700)rdBar(T,pool);
  T.ft-=dt;if(T.ft>0||Math.abs(dy)>.07||Math.abs(pt-T.pt)>.07||d>K.rng||pt<-.02)return;
  if(K.g===2){T.ft=K.rof*rnd(.85,1.3);rdMz(T,6.2,1);T.v++;setTimeout(()=>{if(state!=='play'||!rdLowOn()||!w.ok)return;const e=26+d*.022,q=w.m.position;flakBurst(q.x+rnd(-1,1)*e*1.3,q.y+rnd(-.5,1)*e*.8,q.z+rnd(-1,1)*e*1.6,true);},Math.min(2600,tf*1000));return;}
  /* 20/37 mm: tracer sebenar; setiap klip dibetulkan sedikit bila penembak melihat jatuhnya peluru */
  if(T.mg===K.mag)T.ln=rnd(-.42,.42)*(1.1-T.gs*.7);T.mg--;T.ft=K.rof;if(T.mg<=0){T.mg=K.mag;T.ft=K.rl*rnd(.9,1.5);T.v++;}else T.ln*=.94;
  const mz=rdMz(T,2.1,0);if(!mz||T.mg%2&&d>900)return;_rb.set(-Math.sin(T.yw)*Math.cos(T.pt),Math.sin(T.pt),-Math.cos(T.yw)*Math.cos(T.pt));const sc=K.sc*(1.5-T.gs*.7);_rb.x+=rnd(-1,1)*sc;_rb.y+=rnd(-1,1)*sc;_rb.z+=rnd(-1,1)*sc;_rb.normalize().multiplyScalar(v);_rb.z+=SPEED;spawnBulletV('e',mz,_rb,Math.min(2.4,d/v+.5),K.dmg,null);}
function rdMz(T,l,big){const s=T.s+Math.cos(T.yw)*Math.cos(T.pt)*l;rdW(_rp.set(T.x-Math.sin(T.yw)*Math.cos(T.pt)*l,T.y+Math.sin(T.pt)*l,0),s);const q=_rp.clone(),d=q.length();if(d<2600){spawnPart('flash',q.x,q.y,q.z,0,0,0,big?20:4.5,big?10:1.5,big?.13:.06,SPEED);if(big)for(let i=0;i<3;i++)spawnPart('dust',q.x+rnd(-4,4),q.y-1,q.z+rnd(-4,4),rnd(-5,5),2,rnd(-5,5),6,16,2.2,SPEED);}return q;}
function rdBar(T,p){_rm.compose(_rp.set(T.x,T.y,-(T.s-RD.S0)),_rq.setFromEuler(_re.set(T.pt,T.yw,0,'YXZ')),_rs.setScalar(T.K.b||1));p.m.setMatrixAt(T.bi,_rm);p.m.instanceMatrix.needsUpdate=true;}
/* ---- bom ---- */
const rdFall=()=>Math.sqrt(2*Math.max(8,AL-2)/9.8),rdImp=t=>RD.S+SPEED*(t+rdFall())-1.25*rdFall()*rdFall();
const rdMiss=(x,s)=>{let m=1e9;for(const L of RD.aim.L)if(L.w){const d=Math.hypot(Math.max(0,Math.abs(x-L.x)-L.w),Math.max(0,Math.abs(s-L.s)-L.l))+(L.main?0:26);m=Math.min(m,d);}return m;};
function rdPct(){const nb=BAY.tot||8;let a=0;for(let i=0;i<nb;i++)a+=Math.exp(-Math.pow(rdMiss(0,rdImp(i*.17))/26,2));return clamp(Math.round(a/nb*100),2,98);}
function rdMine(){return !ext&&!walk&&(cur===5&&!ckOn&&!RUT.on||ckOn||RUT.on&&(RUT.k===5||RUT.k===6));}
/* masa lepas: Frank mengira sendiri; kalau kau di hidung, picu itu milik kau */
function rdRel(){const A=RD.aim;if(!A)return bombT>=22;const nb=BAY.tot||8,over=(rdImp(nb*.17/2)-A.s)/SPEED;if(RD.rel){RD.rel=0;RD.you=1;return true;}
  if(rdMine()&&NET.role!=='client'){if(over>1.1){RD.you=0;radio('Frank: Now! Letting them go!');return true;}return false;}
  if(RD.fe===undefined){const k=CREW[5]&&CREW[5].sk?CREW[5].sk.lead:.4;RD.fe=rnd(-1,1)*((1.15-k)*.80+(RD.dk>.2?.3:0)+(P.hp<50?.25:0)+(CREW[5]&&CREW[5].hurt?.4:0));}return over>=RD.fe;}
function rdBombLand(b){const s=RD.S-b.pos.z,x=b.pos.x;for(let i=0;i<3;i++)spawnPart('dust',b.pos.x,-AL+1,b.pos.z,rnd(-4,4),rnd(4,9),rnd(-4,4),3,12,1.8,SPEED);
  if(b.dud||b.junk)return;if(b.own!==false||b.k%4===0)RD.bm.push({t:RD.t+rnd(12,20),x,s,k:b.own===false?1.05:.95,own:b.own!==false});
  if(b.own!==false&&!RD.ld){RD.ld=1;RD.ts=RD.t;setTimeout(()=>{if(state==='play')rdSay(TGT[mis.t].prac?(bombPct>=55?'prGood':'prBad'):bombPct>=55?'inGood':bombPct>=30?'inFair':'inBad',1);},1500);}}
/* ---- mula dan tamat ---- */
function rdReset(){ground.visible=true;if(RD.gm)RD.gm.visible=false;if(RD.G){for(const k in RD.P){RD.P[k].i=0;RD.P[k].m.count=0;}for(const w of[...(RD.wr||[]),...RD.cab]){RD.G.remove(w.l);w.l.geometry.dispose();w.l.material.dispose();}RD.G.visible=false;if(RD.tw){RD.tw.geometry.attributes.position.array.fill(0);RD.tw.geometry.attributes.position.needsUpdate=true;}if(RD.mt)RD.mt.visible=false;if(RD.sk)for(const m of[RD.sk,RD.fr]){m.geometry.attributes.aB.array.fill(0);m.geometry.attributes.aB.needsUpdate=true;}}
  if(RD.fog){RD.fog=null;applyWeather(weather);}Object.assign(RD,{on:false,k:0,S:0,S0:0,seg:0,T:[],A:[],bm:[],sm:[],smi:0,aim:null,hl:null,rv:-1e6,t:0,gk:0,yk:0,yt:0,vk:0,py:0,sg:0,ph:'',msg:{},dk:0,cab:[],wr:[],wire:[],tall:[],lanes:[],tn:null,tl:0,rel:0,you:0,fe:undefined,ld:0,ts:0,prac:0,trn:0,px:0,run:0,dt0:0,hop:0,cr:0,lr:null,ss:0,cv:null,vy:0,dks:0,bs:0,cz:0,nb:undefined,stk:0,ym:0,ta:0,th:0,ysp:0,tc:0});const b=$('rdb');if(b){b.classList.remove('on');$('rds').classList.remove('on');}document.body.classList.remove('rdl');}
function rdInit(b){if(!RD.G){RD.G=new THREE.Group();WORLD.add(RD.G);RD.gm=rdGround();WORLD.add(RD.gm);RD.mt=rdMtn();WORLD.add(RD.mt);rdSmoke();rdShInit();KINDS.dust={c:0xb79a6c,add:false,op:.42,pw:1.1};}
  RD.tx=RD.tx||{};const t=b==='desert'?'desert':'plain';if(!RD.tx[t])RD.tx[t]=rdTex(t);RD.bio=b;RD.U.uM.value=RD.tx[t];RD.U.uDs.value=t==='desert'?1:0;KINDS.dust.c=t==='desert'?0xc4a676:0x9c8a62;RD.G.visible=true;RD.gm.visible=true;}
const rdLift=p=>{const g=rdH(p.x,RD.S-p.z)-AL+3.2;if(p.y<g)p.y=g;};
function rdLanes(){const L=[0];for(const w of wingmen)if(w.ok&&w.state==='form')L.push(w.base.x);for(const f of sqShips)if(f.ok&&f.state==='form'&&Math.abs(f.m.position.x)<700)L.push(f.m.position.x);RD.lanes=L;}
/* turun ke bawah: D = jarak ke sasaran (m) */
function rdBegin(D){const T=TGT[mis.t],pr=!!T.prac,tn=RD.trn;rdReset();RD.trn=tn;RD.tl2=(trnRec().low||0)>0;if(tn)D=1e6;RD.on=true;RD.prac=pr;RD.seed=1+mis.t*131+((Math.random()*9999)|0);rdInit(pr?'desert':T.hill?'hill':'plain');RD.fl=pr?0:clamp(T.flak/3,.55,1.1);RD.r0=rs;rdLanes();
  if(T.rail){RD.rail=62;RD.road=-150;}else if(T.hill){RD.rail=0;RD.road=-95;}else{RD.rail=RD.road=0;}
  const eA=(1.15-(CREW[5]&&CREW[5].sk?CREW[5].sk.lead:.4))*13;RD.aim={x:RD.trn?0:rnd(-1,1)*eA,s:D,L:[]};RD.D=D;
  if(!pr){RD.rv=T.hill?-1e6:D*.42;RD.hl=T.hill?[D-7600,D+1500]:null;RD.wire=[Math.round((D-3000)/RSG)+((Math.random()*5)|0)];if(!T.hill)RD.wire.push(Math.round((D+1900)/RSG));}else RD.pr0=RD.trn?300:1500;
  RD.seg=-6;while(RD.seg*RSG<600)rdSeg(RD.seg++);RD.ph='down';RD.run=1;if(CLG===0)CLG=1;}
function rdMap(){if(!tdLow()||!(rstate==='in'||rstate==='out'))return 1;if(!RD.on)return 1;return rstate==='in'?0:TGT[mis.t].prac?.6:.32;}
const rdWant=()=>{if(!tdLow()||state!=='play'||NET.role)return false;const pr=TGT[mis.t].prac;if(RD.trn)return true;if(rstate==='in')return pr?rs>6:(sT-rs)*KMU<310;if(rstate==='bomb')return RD.on;if(rstate==='out')return RD.on&&!mis.recalled&&(pr?routeL-rs>8:(rs-sT)*KMU<150);return false;};
/* ---- setiap bingkai ---- */
function rdStep(dt){
  if(RD.G&&RD.on&&state!=='play'&&state!=='down'&&state!=='end'){rdReset();RD.gm.visible=false;return;}
  if(!RD.on){if(!tdLow()||state!=='play')return;if(rdWant()&&climbV<=0){const pr=TGT[mis.t].prac;rdBegin(RD.trn?4200:pr?11500:13200);rdSay(pr?'downPr':'down',1);tlAdd('Going down to low level');}else{const d=CRZ()-AL;if(climbV<=0&&Math.abs(d)>1&&!RD.dn)AL+=clamp(d,-14*dt,9*dt);return;}}
  document.body.classList.toggle('rdl',AL<2400);RD.t+=dt;const low=rdWant()||RD.trn,pr=RD.prac,dn=state==='down';
  /* ketinggian: juruterbang mengikut tanah di hadapan, melompat wayar */
  let hA=0;for(let i=0;i<5;i++)hA=Math.max(hA,rdH(0,RD.S+60+i*70));let hop=0;for(const w of RD.wr){if(w.far)continue;const z=w.s-RD.S;if(z>-30&&z<330)hop=Math.max(hop,w.h+15);if(z<900&&z>860&&!w.m){w.m=1;rdSay('wires',1);}}
  const bomb=rstate==='bomb',base=pr?34:bomb?46:30,tA=low?Math.max(hA+base,hop):CRZ(),sk=P.sink>1.9?P.sink*.9:0;
  if(dn){AL-=(6+downT*9)*dt;}else{const d=tA-AL,mx=AL>300?30:d<0?Math.min(20,3+Math.abs(d)*.35):9;RD.vy=(RD.vy||0)+(clamp(d*.55,-mx,mx)-(RD.vy||0))*Math.min(1,dt*1.5);AL+=(RD.vy-(low&&AL>200?0:sk))*dt;for(const c of clouds){c.position.y-=RD.vy*dt;if(AL<800){const m=240+(c.id%7)*34-AL*.2;if(c.position.y<m)c.position.y+=(m-c.position.y)*Math.min(1,dt*2);}}
    if(AL-rdH(0,RD.S)<7&&AL<200){rdCrash();}}
  ground.position.y=-AL;
  const k0=RD.k;RD.k=clamp(RD.k+(AL<1000?1:-1)*dt/3.2,0,1);const on=RD.k>.98;ground.visible=!on;RD.gm.material.transparent=!on;RD.gm.material.depthWrite=true;
  if(rstate==='in'&&!RD.trn){const u=RD.S/(RD.D-1980);rs=Math.max(rs,Math.min(sT-5,RD.r0+(sT-5-RD.r0)*u));if(u>=1)rs=sT-5;}
  if(!low&&!RD.ta&&!dn&&!RD.trn){RD.ta=1;rdTally();rdSay(pr?'upPr':'up',1);}
  if(!low&&RD.k<=0&&AL>1000){rdReset();RD.dn=1;return;}
  RD.S+=SPEED*dt;RD.G.position.set(0,-AL,RD.S-RD.S0);RD.gm.position.y=-AL;RD.G.visible=RD.k>.35;if(RD.mt){RD.mt.visible=RD.k>.6&&RD.bio!=='desert';RD.mt.position.y=-AL*.9-40;RD.mt.material.color.copy(RD.U.uFc.value).lerp(_mtC,.30);RD.mt.rotation.y=RD.bio==='hill'?-1.1:0;}WORLD.updateMatrixWorld(true);_ri.copy(WORLD.matrixWorld).invert();
  const U=RD.U;U.uS.value=RD.S;U.uA.value=RDW[RD.bio];U.uRv.value=RD.rv;U.uHl.value.set(RD.hl?RD.hl[0]:0,RD.hl?RD.hl[1]:0);U.uAm.value.set(RD.aim?RD.aim.x:0,RD.aim?RD.aim.s:0,RD.aim?(pr?2:RD.hl?1.2:1):0);U.uK.value=RD.k;U.uSun.value.copy(sunDir);U.uRr.value.set(RD.rail,RD.road);
  /* asap tebal: gelap sekejap bila menembusinya */
  let dk=0;for(const q of RD.sm){if(!q||q.sc<.5)continue;const h=AL/(420*q.sc),w=(17+150*Math.pow(Math.min(1,h),.8))*q.sc*.5,dx=q.x+(windV.x||.2)*AL,dz=q.s-RD.S;if(Math.abs(dx)<w&&Math.abs(dz)<w)dk=Math.max(dk,1-Math.abs(dx)/w);}RD.dk+=(dk-RD.dk)*Math.min(1,dt*3.5);
  const wx=WX[weather]||WX.clear;if(!RD.fog)RD.fog=[wx.fog,new THREE.Color(wx.fogc)];const hz=RD.prac?.00014:.00010;scene.fog.density=RD.fog[0]+hz*RD.k+RD.dk*.011;scene.fog.color.copy(RD.fog[1]);if(RD.prac)scene.fog.color.lerp(_drC.setRGB(.86,.77,.62),.35*RD.k);scene.fog.color.lerp(_drC.setRGB(.10,.09,.085),Math.min(.92,RD.dk*1.3));U.uF.value=scene.fog.density;U.uFc.value.copy(scene.fog.color);{const g=wx.gnd?_drC.setHex(wx.gnd):_drC.setRGB(1,1,1);U.uL.value.copy(g);}
  if(RD.dk>.45&&!RD.dks){RD.dks=1;shake=Math.max(shake,.5);rdSay('smoke',1);}else if(RD.dk<.1)RD.dks=0;
  RD.sk.material.uniforms.uT.value=RD.fr.material.uniforms.uT.value=RD.t;RD.sk.material.uniforms.uW.value.set((windV.x||.1)*1.6,-(windV.y||.1)*1.2);
  while(RD.seg*RSG<RD.S+RDA){rdSeg(RD.seg++);const A=RD.aim;if(A&&!A.b&&A.s-900<RD.seg*RSG){A.b=1;rdLanes();rdPlant(A);}if(RD.rail&&!RD.tn&&!pr&&RD.S>RD.D*.55){rdTrain(RD.S+1500);}}
  rdTrainStep(dt);
  /* sasaran aktif */
  RD.A.length=0;for(let i=RD.T.length-1;i>=0;i--){const T=RD.T[i],z=RD.S-T.s;if(z>1100){RD.T.splice(i,1);if(T.K.g&&T.state==='fly'){RD.px++;}continue;}if(z<-3000)continue;T.m.position.set(T.x,T.y-AL,z);WORLD.localToWorld(T.m.position);T.vel.set(0,0,SPEED-(T.tr&&RD.tn?RD.tn.v:0));if(T.K.g&&(!pr||T.lv)&&!dn)rdGunStep(T,dt);if(z>-1400&&(T.state==='fly'))RD.A.push(T);}
  /* bom dengan fius lengah */
  for(let i=RD.bm.length-1;i>=0;i--){const q=RD.bm[i];if(q.t>RD.t)continue;RD.bm.splice(i,1);if(q.T){rdDie(q.T,null);continue;}if(RD.S-q.s<4200){rdBoom(q.x,q.s,q.k*(pr?.4:1),pr);if(q.own&&!RD.bs){RD.bs=1;if(!pr&&state==='play')rdSay(bombPct>=55?'hitGood':'hitBad',1);}}}
  /* bom gelombang terdahulu meletup di hadapan */
  if(!pr&&RD.aim.b&&RD.aim.s-RD.S<1500&&RD.aim.s-RD.S>-250&&(RD.nb=(RD.nb===undefined?rnd(1,3):RD.nb)-dt)<0){RD.nb=rnd(2.2,6);const A=RD.aim;for(let j=0;j<8;j++){const x=A.x+rnd(-240,240),s=A.s+rnd(-230,260);if(s-RD.S>120&&(rdFree(x,0,34)||Math.random()<.10)){rdBoom(x,s,rnd(.8,1.25));break;}}}
  rdShips(dt);rdCab(dt);rdDust(dt);rdShadow();rdUI();rdTalk();
  if(!RD.trn&&bombDropped&&!RD.cz&&RD.ts&&RD.t-RD.ts>4){RD.cz=1;if(RD.you)czHit('lowdrop',bombPct>=50,'You let the bombs go yourself',bombPct>=50?`${bombPct}% fell on the buildings`:`${bombPct}% on target. The rest fell beside it`);}
}
/* kapal dan pejuang tidak menembusi bumi, pokok atau wayar */
function rdShips(dt){let i=0;for(const w of flkFleet()){if(!w.ok||w.isPlayer||w.state!=='form')continue;const p=w.m.position,s=RD.S-p.z;let g=rdH(p.x,s)-AL+15+(i++%4)*3;for(const q of RD.wr)if(Math.abs(q.s-s)<170)g=Math.max(g,-AL+q.h+10);const l=(w.rl===undefined?0:w.rl),wt=Math.max(0,g-p.y+l*0);w.rl=l+(wt-l)*Math.min(1,dt*1.6);p.y+=Math.max(w.rl,wt>40?0:wt*.6);if(AL<260&&p.y>62-AL*.1)p.y+=(62-AL*.1-p.y)*.75;if(p.y<rdH(p.x,s)-AL+6)p.y=rdH(p.x,s)-AL+6;w.m.updateMatrixWorld(true);}
  if(AL<420)for(const f of fighters){if(f.state!=='fly')continue;const p=f.m.position,g=rdH(p.x,RD.S-p.z)-AL+22;if(p.y<g+40){const v=f.vel;if(v&&v.y<0)v.y+=(6-v.y)*Math.min(1,dt*4);if(p.y<g){p.y+=(g-p.y)*Math.min(1,dt*7);if(p.y<g-14)p.y=g-14;}}}
  if(AL<420)for(const c of chutes)if(c.s&&c.s.position.y<-AL+3)c.age=99;}
/* kabel belon */
function rdCab(){for(const c of RD.cab){if(c.c)continue;const z=RD.S-c.s;if(z<-120||z>60)continue;for(const w of flkFleet()){if(!w.ok||!w.m.visible)continue;const p=w.m.position;if(Math.abs(p.z-z)>7||Math.abs(p.x-c.x)>16||p.y+AL>c.h)continue;c.c=1;RD.G.remove(c.l);const sd=Math.sign(c.x-p.x)||1;for(let k=0;k<3;k++){fq.set(sd*Math.max(3,Math.abs(c.x-p.x)),rnd(-.3,.3),rnd(-1,1)).add(p);hitFleet(w,fq,rnd(5,11));}sparks(fq,14,SPEED);if(w.isPlayer){shake=1;vib(90);rdSay('cable',1);tlAdd('Flew through a balloon cable');}
      _rm.compose(_rp.set(c.x,rdH(c.x,c.s)+c.h+400,-(c.s-RD.S0)),_rq.set(0,0,0,1),_rs.set(1,1,1));RD.cv=c;c.up=0;break;}}
  const c=RD.cv;if(c&&c.up<900){c.up+=.4+c.up*.012;_rm.compose(_rp.set(c.x+c.up*.2,rdH(c.x,c.s)+c.h+c.up,-(c.s-RD.S0)),_rq.setFromEuler(_re.set(.5*Math.min(1,c.up/40),0,0)),_rs.set(1,1,1));RD.P.bal.m.setMatrixAt(c.n,_rm);RD.P.bal.m.instanceMatrix.needsUpdate=true;}}
/* habuk ditiup kipas */
function rdDust(dt){if(RD.k<.9)return;const d=RD.bio==='desert'?1:.16;for(const w of flkFleet()){if(!w.ok||!w.m.visible)continue;const p=w.m.position;if(p.length()>900)continue;const s=RD.S-p.z,g=rdH(p.x,s)-AL,h=p.y-g;if(h>44||Math.random()>dt*13*d*(1-h/46))continue;const x=p.x+rnd(-13,13);spawnPart('dust',x,g+1.5,p.z+rnd(22,40),rnd(-4,4),rnd(1.5,4.5),0,rnd(5,9),rnd(16,28),rnd(1.8,3.4),SPEED*.97);}}
/* bayang kapal di tanah: siluet sebenar dari atas */
function rdShInit(){const rt=new THREE.WebGLRenderTarget(256,256),q=new THREE.InstancedMesh(new THREE.PlaneGeometry(1,1).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({color:0x0c0b08,transparent:true,opacity:.46,alphaMap:rt.texture,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-6,polygonOffsetUnits:-30}),24);q.count=0;q.frustumCulled=false;q.renderOrder=1;WORLD.add(q);RD.sh={rt,q,ok:0};}
function rdShBake(){const g=GLB.lo&&GLB.lo.g;if(!g)return;const sc=new THREE.Scene(),m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({color:0xffffff,side:THREE.DoubleSide,fog:false}));m.scale.z=1;sc.add(m);const c=new THREE.OrthographicCamera(-18,18,18,-18,.1,60);c.position.set(0,30,0);c.up.set(0,0,-1);c.lookAt(0,0,0);const o=renderer.getRenderTarget(),cc=new THREE.Color();renderer.getClearColor(cc);const ca=renderer.getClearAlpha();renderer.setRenderTarget(RD.sh.rt);renderer.setClearColor(0,1);renderer.clear();renderer.render(sc,c);renderer.setRenderTarget(o);renderer.setClearColor(cc,ca);RD.sh.ok=1;}
function rdShadow(){const H=RD.sh;if(!H.ok)rdShBake();const q=H.q,on=RD.k>.8&&AL<420&&weather!=='over'&&weather!=='fog';q.visible=on;if(!on)return;let n=0;for(const w of [P,...wingmen,...sqShips]){if(n>=24||!w.ok||!w.m.visible)continue;const p=w.m.position,g0=rdH(p.x,RD.S-p.z)-AL,h=p.y-g0;if(h>400||p.length()>1500)continue;const x=p.x-sunDir.x/sunDir.y*h,z=p.z-sunDir.z/sunDir.y*h,g=rdH(x,RD.S-z)-AL;_rm.compose(_rp.set(x,g+.9,z),_rq.set(0,0,0,1),_rs.set(36,1,36*(w.m.scale.z||1)));q.setMatrixAt(n++,_rm);}q.count=n;q.instanceMatrix.needsUpdate=true;q.material.opacity=.46*clamp(1.2-AL/380,.2,1);}
/* kapal kita jatuh di aras rendah: mendarat perut di ladang, tiada masa untuk melompat */
function rdCrash(){if(state!=='play'||RD.cr)return;RD.cr=1;rdSay('belly',1);SG.bailSaid=1;SG.low=true;loseP('badan');SG.low=false;}
function rdDown(){const b=$('bailbtn');if(b)b.style.display='none';if(!RD.fd&&AL-rdH(0,RD.S)<3.5){RD.fd=1;shake=1;sndBoom(.8);vib([120,40,160]);for(let i=0;i<26;i++)spawnPart(i%3?'dust':'fire',rnd(-14,14),-AL+rdH(0,RD.S)+1,rnd(-12,10),rnd(-9,9),rnd(3,14),rnd(4,30),rnd(4,9),18,rnd(1.4,3.5),SPEED);$('fade').style.opacity=1;setTimeout(()=>{if(state==='down')endMission('down');RD.fd=0;},1900);}if(AL-rdH(0,RD.S)<2.4)AL=rdH(0,RD.S)+2.4;return true;}
