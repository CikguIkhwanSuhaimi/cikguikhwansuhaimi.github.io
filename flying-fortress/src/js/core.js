const VER=226,TLB=265;   /* TLB: peluru dalam satu kotak .50 */
let verT=-1e9;
const $=id=>document.getElementById(id);
const rnd=(a,b)=>a+Math.random()*(b-a);
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const D=Math.PI/180;
/* fraksi: 'de' = Luftwaffe 1940 (He 111H) bila kempen tersimpan ialah teater Battle of Britain */
const FACK='kubuFaction1';
/* fraksi pilihan pemain (menu depan): 'us' = USAAF B-17, 'de' = Luftwaffe He 111. Setiap fraksi ada slot kempen sendiri. */
const DE=(()=>{try{let f=localStorage.getItem(FACK);
  if(!f){const o=JSON.parse(localStorage.getItem('kubuTerbangKempen1')||'null');f=o&&o.th==='bob'?'de':'us';
    if(f==='de'){localStorage.setItem('kubuTerbangKempenDE1',localStorage.getItem('kubuTerbangKempen1'));localStorage.removeItem('kubuTerbangKempen1');}   /* migrasi v140 */
    localStorage.setItem(FACK,f);}
  return f==='de';}catch(e){return false;}})();
/* barisan USAAF kedua: 'mal' = Malaya & Borneo 1942 (B-17E dari Jawa), simpanan kempen sendiri. Ditetapkan semasa boot seperti fraksi */
const FRNK='kubuFront1',LBR=!DE&&(()=>{try{return localStorage.getItem(FRNK)==='bor';}catch(e){return false;}})(),TDW=!DE&&(()=>{try{return localStorage.getItem(FRNK)==='plo';}catch(e){return false;}})(),LB4=LBR||TDW,JV=LBR||!DE&&(()=>{try{return localStorage.getItem(FRNK)==='mal';}catch(e){return false;}})(),THID=DE?'bob':LBR?'bor':TDW?'plo':JV?'mal':'eur',FCID=DE?'de':LBR?'lb':TDW?'td':JV?'my':'us',NCH=JV||TDW;   /* TDW = Tidal Wave 1943: kapal B-24D (LB4) tetapi medan Eropah selatan; NCH = tiada turret dagu, senapang hidung dipegang tangan */   /* LBR = Borneo 1944-45 dengan B-24D: berkongsi medan Asia dengan JV, kapal dan tarikh sendiri */
/* stesen radio: B-17 di bilik belakang ruang bom; B-24 di dek pilot sebelah kanan. Koordinat ditulis dalam rangka B-17, d7 memindahkannya (pusingan 180 darjah, jadi tangan kiri dan kanan kekal) */
const d7T=t=>LB4?[t[0],...t.slice(1).map(L=>Array.isArray(L)?(Array.isArray(L[0])&&!Array.isArray(L[0][0])?[L].map(d7s)[0]:L.map(d7s)):L)]:t,d7s=q=>Array.isArray(q)?q.map((v,i)=>Array.isArray(v)&&v.length===3&&(i===0||i===3||i===6)?d7(v):v):q;   /* satu tugas rutin */
const d7=a=>LB4?[+(.22-a[0]).toFixed(4),+(a[1]+.68).toFixed(4),+(-6.02-a[2]).toFixed(4),...a.slice(3)]:a,d7v=(...a)=>d7(a),D7Y=LB4?-1:1;
const HH=k=>DE||k===2||k===3||k===6||k===7||NCH&&k===5;   /* senapang yang dipegang dengan tangan */
const GOFF=new Set(DE?[4,6,7]:LB4?[7]:[]);   /* slot turret tiada dalam He 111 */
const ENGN=i=>DE?(i<2?'The left engine':'The right engine'):'Number '+(i+1),ENGU=i=>DE?(i<2?'Left engine':'Right engine'):'Engine '+(i+1);
const EGK=DE?1:0,EGN=DE?'Otto':'Hank',EGR='Hank',EGI=DE?[0,2]:[0,1,2,3];
const stnOn=()=>RG.on||NV.on||JU.on||MD.on||OV.on||CDF.on||WT.on||UT.on;   /* mana-mana panel stesen sedang terbuka */
const MD={on:false,w:0},OV={on:false,rp:null},OBK=DE?1:4;
const JU={h:[.3,.3,.3,.3],ol:[1,1,1,1],lk:[0,0,0,0],fl:[0,0,0,0],pw:[1,1,1,1],ft:[0,0,0,0],sv:[0,0,0,0],wm:[0,0,0,0],bn:[0,0,0,0],dry:[0,0,0,0],tk:[1,1],cap:1,xf:0,xa:0,ts:[0,0],r:{},q:null,sel:0,on:false,hs:{},sy:{},ev:null,bot:0,n:{},wk:null,say:-99,cd:0,msg:'',mt:0};
const V3=THREE.Vector3;
const tmp=new V3(),tmp2=new V3(),tmp3=new V3();
let SPEED=90; // laju bomber (m/s): arah angin dan awan

/* ---------- renderer & scene ---------- */
let renderer;
try{renderer=new THREE.WebGLRenderer({canvas:$('gl'),antialias:true});}
catch(e){$('card').innerHTML='<h1>FLYING FORTRESS</h1><p>WebGL is not available on this device.</p>';}
if(!renderer)return;
let pr=Math.min(window.devicePixelRatio||1,2);
renderer.setPixelRatio(pr);
const scene=new THREE.Scene();
scene.fog=new THREE.FogExp2(0xcfe0ee,0.0002);
const camera=new THREE.PerspectiveCamera(52,1,0.3,45000)   /* jauh: tanah mesti sampai ke ufuk; 9000 dulu memotong tanah ~19-31 darjah di bawah ufuk (garis lurus tajam yang ikut goyang kamera) */;
camera.rotation.order='YXZ';
scene.add(camera);
const WORLD=new THREE.Group();scene.add(WORLD);   /* dunia luar formasi: berputar bila formasi condong (pusingan elak) */
function resize(){const w=innerWidth,h=innerHeight;renderer.setPixelRatio(pr);renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();}
addEventListener('resize',resize);addEventListener('orientationchange',resize);resize();
let qual=1,cloudMul=1,wxGlare=1,nightGlow=false;
const NET={role:null,api:undefined,room:null,code:'',nick:'',seq:0,tH:0,tC:0,fxq:[],wf:[],rdq:[],fxSeq:0,rdSeq:0,seenFx:0,seenRd:0,asg:{},rem:{},occ:new Set(),sn:[],lastQ:-1,hostT:0,wantT:0,landMsg:0,started:false,nid:0,want:-1,me:'',msg:'',pc:{}};


const hemi=new THREE.HemisphereLight(0xdfeeff,0x6b7a62,0.8);scene.add(hemi);
const sunDir=new V3(0.45,0.5,-0.7).normalize();
/* azimut matahari ikut haluan kapal, ketinggian ikut masa */
const SX={b:new V3(.45,.5,-.7).normalize(),az:0,home:0,day:true,dawn:false,night:false,c:new THREE.Color(0xfff0d0),i:1,t:0,hs:1};
const sunL=new THREE.DirectionalLight(0xfff0d0,1.0);sunL.position.copy(sunDir);scene.add(sunL);
/* cahaya lampu sorot dari bawah (sentiasa wujud, intensiti 0 bila tiada kon, supaya shader tak disusun semula) */
const slL=new THREE.DirectionalLight(0xdfe6ff,0);slL.position.set(.25,-1,.15);scene.add(slL);

/* langit */
const skyC=document.createElement('canvas');skyC.width=4;skyC.height=256;const skyTex=new THREE.CanvasTexture(skyC);
function drawSky(c,f){const g=skyC.getContext('2d');const gr=g.createLinearGradient(0,0,0,256);[0,.38,.5].forEach((o,i)=>gr.addColorStop(o,c[i]));/* bawah ufuk = warna kabus, supaya tepi tanah lebur tanpa garis */const F=f===undefined?c[2]:'#'+f.toString(16).padStart(6,'0');gr.addColorStop(.53,F);gr.addColorStop(.62,F);gr.addColorStop(1,c[4]);g.fillStyle=gr;g.fillRect(0,0,4,256);skyTex.needsUpdate=true;}
drawSky(['#27589f','#5f98d4','#cfe0ee','#dfe8ef','#b9c8d6']);
const SKY=new THREE.Mesh(new THREE.SphereGeometry(6000,24,16),new THREE.MeshBasicMaterial({map:skyTex,side:THREE.BackSide,fog:false,depthWrite:false,depthTest:false}));SKY.renderOrder=-20;scene.add(SKY);
function softTex(inner,outer){
  const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');
  const gr=g.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,inner);gr.addColorStop(1,outer);
  g.fillStyle=gr;g.fillRect(0,0,64,64);return new THREE.CanvasTexture(c);
}
const texSoft=softTex('rgba(255,255,255,1)','rgba(255,255,255,0)');
/* kilat letupan: teras terang, tepi hilang perlahan (dulu bulatan bertepi macam belon) */
const texGlow=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d'),q=g.createRadialGradient(64,64,0,64,64,64);for(let i=0;i<=16;i++){const r=i/16;q.addColorStop(r,`rgba(255,255,255,${(Math.exp(-r*r*7.5)*(1-r)*(r<1?1:0)).toFixed(4)})`);}g.fillStyle=q;g.fillRect(0,0,128,128);return new THREE.CanvasTexture(c);})();
const sun=new THREE.Sprite(new THREE.SpriteMaterial({map:softTex('rgba(255,250,225,1)','rgba(255,240,200,0)'),blending:THREE.AdditiveBlending,fog:false,depthWrite:false,transparent:true}));
sun.position.copy(sunDir).multiplyScalar(5000);sun.scale.set(1500,1500,1);scene.add(sun);

/* tanah jauh */
/* padang gurun Cyrenaica: pasir, batu kapur, semak onta dan jejak tayar; petak boleh disambung di semua tepi */
function dsPaint(g,N,sd,trk){const R=srand(sd),wr=(x,y,r,f)=>{for(const a of[0,-N,N])for(const e of[0,-N,N])if(x+a>-r&&x+a<N+r&&y+e>-r&&y+e<N+r)f(x+a,y+e);};g.fillStyle='#bfa274';g.fillRect(0,0,N,N);
  for(let k=0;k<70;k++){const x=R()*N,y=R()*N,r=N*(.05+R()*.14),q=['208,180,132','170,138,94','198,164,114','156,128,90'][(R()*4)|0];wr(x,y,r,(a,e)=>{const h=g.createRadialGradient(a,e,0,a,e,r);h.addColorStop(0,`rgba(${q},.5)`);h.addColorStop(1,`rgba(${q},0)`);g.fillStyle=h;g.fillRect(a-r,e-r,r*2,r*2);});}
  for(let k=0;k<N*4;k++){const x=R()*N,y=R()*N,t=R();g.fillStyle=t<.4?'rgba(104,88,58,.45)':t<.8?'rgba(228,206,164,.40)':'rgba(108,102,64,.6)';g.beginPath();g.arc(x,y,.5+R()*1.6,0,6.3);g.fill();}
  if(trk)for(let k=0;k<6;k++){const y=R()*N,q=R()*6,v=k%2;g.strokeStyle='rgba(120,94,60,.38)';g.lineWidth=1.3;for(const o of[-1.6,1.6]){g.beginPath();for(let x=0;x<=N;x+=16){const z=y+o+Math.sin(x/N*6.283+q)*34;v?g.lineTo(z,x):g.lineTo(x,z);}g.stroke();}}}
const GROUND_REP=4;const groundTex=(function(){
  if(TDW){const c=document.createElement('canvas');c.width=c.height=1024;dsPaint(c.getContext('2d'),1024,29,1);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(16,16);t.anisotropy=8;return t;}
  /* desa dari dekat (petak 960 m): ladang tak sekata dengan pagar semak; tiada garis bersilang rawak yang terputus di tepi petak */
  const N=1024,c=document.createElement('canvas');c.width=c.height=N;const g=c.getContext('2d'),R=Math.random;
  const cols=['#5f7a47','#668048','#74854f','#7f8557','#56703f','#8a8559','#4f6a3d','#6a7f4c'],F=[];
  (function cut(x,y,w,h,d){const m=Math.max(w,h);if(d>6||m<150||(m<260&&R()<.35)){F.push([x,y,w,h]);return;}const k=.36+R()*.28;if(w>h){const a=Math.round(w*k);cut(x,y,a,h,d+1);cut(x+a,y,w-a,h,d+1);}else{const a=Math.round(h*k);cut(x,y,w,a,d+1);cut(x,y+a,w,h-a,d+1);}})(0,0,N,N,0);
  for(const [x,y,w,h] of F){g.save();g.beginPath();g.rect(x,y,w,h);g.clip();g.fillStyle=cols[(R()*cols.length)|0];g.fillRect(x,y,w,h);
    if(R()<.45){g.fillStyle=R()<.5?'rgba(40,50,24,.10)':'rgba(230,220,160,.07)';if(w>h)for(let k=0;k<h;k+=9)g.fillRect(x,y+k,w,4);else for(let k=0;k<w;k+=9)g.fillRect(x+k,y,4,h);}   /* alur bajak */
    for(let k=0;k<w*h/260;k++){g.fillStyle=R()<.5?'rgba(44,60,28,.16)':'rgba(190,190,120,.10)';g.beginPath();g.ellipse(x+R()*w,y+R()*h,2+R()*9,1.5+R()*6,R()*3,0,6.283);g.fill();}g.restore();}
  for(const [x,y,w,h] of F)for(const [a,b,l,v] of[[x,y,w,0],[x,y,h,1]])for(let k=0;k<l;k+=5)if(R()<.88){const r=2.2+R()*2.2,px=(v?a:a+k)+(R()-.5)*2,py=(v?b+k:b)+(R()-.5)*2;g.fillStyle=R()<.5?'rgba(44,62,30,.75)':'rgba(54,74,36,.7)';for(const ox of px<6?[0,N]:[0])for(const oy of py<6?[0,N]:[0]){g.beginPath();g.arc(px+ox,py+oy,r,0,6.283);g.fill();}}
  const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(16,16);t.anisotropy=8;return t;
})();
const ground=new THREE.Mesh(new THREE.PlaneGeometry(60000,60000).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({map:groundTex}));
ground.position.y=-5500;scene.add(ground);let groundTile=3750;
const GALT={value:0};
const GSN={s:{value:0},t:{value:new THREE.Color(1,1,1)}};
/* rumput pangkalan ikut musim yang sama dengan ladang (warna musim dan salji) */
function grSeason(m,noMap){m.onBeforeCompile=s=>{s.uniforms.gSnow=GSN.s;s.uniforms.gTint=GSN.t;s.fragmentShader='uniform float gSnow;uniform vec3 gTint;\n'+(noMap?s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\ndiffuseColor.a*=1.0-gSnow*.75;'):s.fragmentShader.replace('#include <map_fragment>','\n#ifdef USE_MAP\nvec3 gsC=texture2D(map,vUv).rgb;float sK=clamp(gSnow*1.25-(gsC.g-.40)*1.6*(1.0-gSnow),0.0,1.0);diffuseColor.rgb*=mix(gsC*gTint,vec3(.80,.84,.89)+(gsC.g-.44)*.35,sK*.93);\n#endif\n'));};m.customProgramCacheKey=()=>'grS'+(noMap?1:0);return m;}
function airFog(m,seas){m.onBeforeCompile=sh=>{sh.uniforms.gAlt=GALT;sh.uniforms.gSnow=GSN.s;sh.uniforms.gTint=GSN.t;let fs=sh.fragmentShader;
  if(seas)fs=fs.replace('#include <map_fragment>','#include <map_fragment>\n float gLm=dot(diffuseColor.rgb,vec3(.33));\n diffuseColor.rgb*=gTint;\n diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.9,.93,.98)*(.8+.35*gLm)*diffuse,gSnow*'+(seas===1?.92:seas).toFixed(2)+');');
  sh.fragmentShader='uniform float gAlt;uniform float gSnow;uniform vec3 gTint;\n'+fs.replace('#include <fog_fragment>','#ifdef USE_FOG\n float fdA=max(0.0,fogDepth-gAlt);\n #ifdef FOG_EXP2\n float fogFactor=1.0-exp(-fogDensity*fogDensity*fdA*fdA);\n #else\n float fogFactor=smoothstep(fogNear,fogFar,fdA);\n #endif\n gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,fogFactor);\n#endif');};m.needsUpdate=true;return m;}
airFog(ground.material,1);ground.material.depthWrite=false;ground.renderOrder=-10;
/* ---- tanah terperinci: ladang, hutan, sungai, jalan, kampung, bandar ---- */
function srand(sd){let a=sd>>>0;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
const GT=2048,GTILE=15000;
const townList=[];
const landTexD=(function(){
  const R=srand(1943),c=document.createElement('canvas');c.width=c.height=GT;const g=c.getContext('2d');
  const FC=['#46602f','#52703a','#627238','#756f3f','#8a7d45','#3b5428','#56742f','#7a7340','#9a8446','#6e5f36','#46662b'];
  g.fillStyle='#46602f';g.fillRect(0,0,GT,GT);
  const N=36,cs=GT/N;
  for(let j=0;j<N;j++)for(let i=0;i<N;i++){
    const x=i*cs+R()*8-4,y=j*cs+R()*8-4,w=cs*(.75+R()*.5),h=cs*(.75+R()*.5);
    g.fillStyle=FC[(R()*FC.length)|0];g.fillRect(x,y,w,h);
    if(R()<.55){g.strokeStyle='rgba(40,52,30,.12)';g.lineWidth=1;const v=R()<.5,n=3+((R()*5)|0);for(let k=1;k<n;k++){g.beginPath();if(v){g.moveTo(x+w*k/n,y);g.lineTo(x+w*k/n,y+h);}else{g.moveTo(x,y+h*k/n);g.lineTo(x+w,y+h*k/n);}g.stroke();}}
    g.strokeStyle='rgba(34,50,28,.3)';g.lineWidth=1.6;g.strokeRect(x,y,w,h);
  }
  for(let k=0;k<16;k++){const x=R()*GT,y=R()*GT,r=40+R()*90;for(let m=0;m<18;m++){g.fillStyle=R()<.5?'#2f4a2a':'#3a5630';g.beginPath();g.arc(x+(R()-.5)*r*1.4,y+(R()-.5)*r*1.4,r*(.25+R()*.4),0,6.283);g.fill();}}
  const river=(y0,amp,ph,wd)=>{g.strokeStyle='#6b8796';g.lineWidth=wd;g.lineJoin='round';g.beginPath();for(let x=0;x<=GT;x+=16){const y=y0+Math.sin(x/GT*6.283*2+ph)*amp+Math.sin(x/GT*6.283*5+ph*2)*amp*.25;x?g.lineTo(x,y):g.moveTo(x,y);}g.stroke();g.strokeStyle='rgba(20,40,50,.6)';g.lineWidth=1.4;g.stroke();};
  river(520,150,.4,9);river(1500,110,2.1,6);
  const tw=[[300,300,150],[1180,860,110],[1620,1620,170],[560,1360,80],[1700,380,95],[760,1850,70]];
  tw.forEach(([x,y,r])=>townList.push([x,y,r]));
  // jalan antara bandar
  for(let i=0;i<tw.length;i++){R();R();}
  // rel

  const RF=['#a85a40','#b86a4a','#8c4a36','#6c7076','#c09a70','#5a5c64','#cdb890'];
  const town=(x,y,r,dense)=>{
    g.fillStyle='rgba(150,140,120,.6)';g.beginPath();g.arc(x,y,r*1.15,0,6.283);g.fill();
    const n=Math.round(r*r*dense/70);
    for(let k=0;k<n;k++){const a=R()*6.283,d=Math.sqrt(R())*r,hx=x+Math.cos(a)*d,hy=y+Math.sin(a)*d*.85,w=2+R()*3.2,h=2+R()*3.2;g.fillStyle=RF[(R()*RF.length)|0];g.fillRect(hx,hy,w,h);}
    g.strokeStyle='rgba(205,195,170,.4)';g.lineWidth=1.4;for(let k=0;k<4;k++){g.beginPath();g.moveTo(x-r,y+(k-1.5)*r*.35);g.lineTo(x+r,y+(k-1.5)*r*.35+(R()-.5)*20);g.stroke();g.beginPath();g.moveTo(x+(k-1.5)*r*.35,y-r);g.lineTo(x+(k-1.5)*r*.35+(R()-.5)*20,y+r);g.stroke();}
  };
  tw.forEach(([x,y,r],i)=>town(x,y,r,i%2?1.3:1.7));
  for(let k=0;k<34;k++){const x=R()*GT,y=R()*GT;town(x,y,12+R()*16,1.2);townList.push([x,y,16]);}
  // kawasan industri
  [[1500,1000],[420,820]].forEach(([x,y])=>{g.fillStyle='#6d6f6c';g.fillRect(x,y,70,46);for(let k=0;k<7;k++){g.fillStyle=k%2?'#85867f':'#5c5e5c';g.fillRect(x+(R()*60),y+(R()*38),8+R()*14,6+R()*10);}g.fillStyle='#3a3a3a';g.fillRect(x+58,y+4,3,3);});
  const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(GROUND_REP,GROUND_REP);t.anisotropy=8;return t;
})();
const landLightsTex=(function(){
  const c=document.createElement('canvas');c.width=c.height=1024;const g=c.getContext('2d'),k=1024/GT;g.fillStyle='#000';g.fillRect(0,0,1024,1024);
  g.globalCompositeOperation='lighter';
  townList.forEach(([x,y,r])=>{const R2=srand((x*31+y*17)|0);const gr=g.createRadialGradient(x*k,y*k,0,x*k,y*k,r*k*1.1);gr.addColorStop(0,'rgba(255,190,100,.75)');gr.addColorStop(.6,'rgba(255,150,60,.25)');gr.addColorStop(1,'rgba(255,120,40,0)');g.fillStyle=gr;g.beginPath();g.arc(x*k,y*k,r*k*1.1,0,6.283);g.fill();});
  const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(GROUND_REP,GROUND_REP);return t;
})();
const seaTex=(function(){
  const R=srand(77),c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');
  g.fillStyle='#35525f';g.fillRect(0,0,256,256);
  for(let k=0;k<260;k++){g.strokeStyle=`rgba(${150+R()*60|0},${180+R()*50|0},${195+R()*50|0},${.05+R()*.1})`;g.lineWidth=1;const x=R()*256,y=R()*256,l=6+R()*16;g.beginPath();g.moveTo(x,y);g.lineTo(x+l,y+(R()-.5)*3);g.stroke();}
  const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(24,24);return t;
})();
const seaMesh=new THREE.Mesh(new THREE.PlaneGeometry(60000,60000).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({map:seaTex}));seaMesh.position.y=-5503;scene.add(seaMesh);airFog(seaMesh.material);seaMesh.material.depthWrite=false;seaMesh.renderOrder=-11;seaMesh.visible=false;
const lightsMesh=new THREE.Mesh(new THREE.PlaneGeometry(60000,60000).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({map:landLightsTex,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,fog:false,opacity:0}));lightsMesh.position.y=-5498;scene.add(lightsMesh);lightsMesh.visible=false;
lightsMesh.material.onBeforeCompile=sh=>{sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vMV;').replace('#include <project_vertex>','#include <project_vertex>\nvMV=mvPosition.xyz;');sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vMV;').replace('#include <fog_fragment>','gl_FragColor.a*=1.0-smoothstep(7000.0,15000.0,length(vMV));');};   /* lampu bandar pudar sebelum ufuk */
/* jejak lama formasi lain di langit tinggi: dua urat bergumpal yang sudah mengembang, hujungnya lesap (dulu calitan kabur) */
const ctTex=(function(){const W=1024,H=64,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d'),R=srand(5);
  for(const y0 of[.36,.64])for(let i=0;i<620;i++){const u=i/620,e=Math.min(1,u*5)*Math.min(1,(1-u)*3.2),x=u*W+(R()-.5)*8,y=(y0+Math.sin(u*31+y0*9)*.035+(R()-.5)*.17)*H,r=(3.2+R()*6.5)*(.7+.5*Math.sin(u*47+R()));const q=g.createRadialGradient(x,y,0,x,y,Math.max(1,r));q.addColorStop(0,`rgba(255,255,255,${(.20*e).toFixed(3)})`);q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(x-r,y-r,r*2,r*2);}
  return new THREE.CanvasTexture(c);})();
const ambCT=new THREE.Group();scene.add(ambCT);
for(let i=0;i<9;i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(1,1).rotateX(Math.PI/2),new THREE.MeshBasicMaterial({map:ctTex,transparent:true,opacity:.0,depthWrite:false,fog:false,side:THREE.DoubleSide,color:0xffffff}));
  const len=3000+Math.random()*4500;m.scale.set(len,1,110+Math.random()*90);m.rotation.y=(Math.random()-.5)*1.2+(i%2?.9:-.9);m.position.set((Math.random()-.5)*7000,900+Math.random()*1300,-2500-Math.random()*5000);m.userData.v=.9+Math.random()*.2;ambCT.add(m);}
function ctStep(dt){
  const op={clear:.55,haze:.3,over:.08,fog:0,dawn:.42,night:0}[weather]??.3;
  ambCT.children.forEach(m=>{m.position.z+=SPEED*dt*m.userData.v;if(m.position.z>5500){m.position.z=-9000-Math.random()*2000;m.position.x=(Math.random()-.5)*7000;}
    m.material.opacity+=(op*clamp(1-Math.abs(m.position.z)/9500,0,1)*.85-m.material.opacity)*Math.min(1,dt);});
  ambCT.visible=!JV&&(state==='play'||state==='menu'||state==='end');
}
let landF=1,cruiseGround=false;setTimeout(()=>useCruiseGround(true),0);
function pip(x,y,poly){let c=false;for(let i=0,j=poly.length-1;i<poly.length;i++,j=i-1){const a=poly[i],b=poly[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])c=!c;}return c;}
function useCruiseGround(on){
  cruiseGround=on;ground.material.depthWrite=!on;
  ground.material.map=on?landTexD:groundTex;ground.material.needsUpdate=true;
  if(on){landTexD.repeat.set(GROUND_REP,GROUND_REP);groundTile=GTILE;ground.material.transparent=true;}
  else{ground.material.transparent=false;ground.material.opacity=1;seaMesh.visible=false;lightsMesh.visible=false;}
}
function groundStep(dt){
  if(!cruiseGround){if(GROT.on)groundTex.offset.set(GROT.ox+(GROT.x-GROT.x0)/groundTile,GROT.oy-(GROT.z-GROT.z0)/groundTile);else groundTex.offset.y+=SPEED*dt/groundTile;return;}
  const cs=Math.cos(ASM.psi),sn=-Math.sin(ASM.psi),o=SPEED*dt/groundTile,q2=SPEED*dt/2500;for(const t of[landTexD,landLightsTex]){t.offset.y+=o*cs;t.offset.x+=o*sn;}seaTex.offset.y+=q2*cs;seaTex.offset.x+=q2*sn;   /* arah gerak ikut haluan semasa berpusing */
  let want=1;
  if(state==='play'&&mis&&LAND&&LAND.length&&(rstate==='in'||rstate==='out'||rstate==='bomb')){const q=nvAt();want=LAND.some(pl=>pip(q.x,q.y,pl))?1:0;if(rstate==='bomb'&&tgtG&&tgtG.userData.type==='convoy'){want=0;landF=Math.max(0,landF-dt*.4);}}   /* konvoi sentiasa di laut */
  landF+=(want-landF)*Math.min(1,dt*.35);
  const wx=WX[weather]||WX.clear,vis=weather==='fog'?.18:weather==='over'?.5:weather==='haze'?.75:1;
  ground.material.opacity=clamp(landF,0,1);seaMesh.visible=landF<.98;
  seaMesh.material.color.setHex(wx.gnd||0xffffff);
  const nl=weather==='night'?1:weather==='dawn'?(mis&&mis.dl&&!mis.dl.done?clamp(.95-mis.dl.x*.6,0,1):.35):0;
  lightsMesh.visible=nl>0&&landF>.05;lightsMesh.material.opacity=nl*landF*vis;
}

/* awan (berbayang) */
const cloudTex=[0,1,2].map(()=>{
  const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');
  const bl=[];for(let i=0;i<18;i++)bl.push({x:rnd(55,200),y:rnd(100,165),r:rnd(32,72)});
  for(const b of bl){const gr=g.createRadialGradient(b.x,b.y+10,0,b.x,b.y+10,b.r);gr.addColorStop(0,'rgba(150,170,195,.5)');gr.addColorStop(1,'rgba(150,170,195,0)');g.fillStyle=gr;g.fillRect(0,0,256,256);}
  for(const b of bl){const gr=g.createRadialGradient(b.x-6,b.y-12,0,b.x-6,b.y-12,b.r*.9);gr.addColorStop(0,'rgba(255,255,255,.78)');gr.addColorStop(.6,'rgba(248,251,255,.35)');gr.addColorStop(1,'rgba(248,251,255,0)');g.fillStyle=gr;g.fillRect(0,0,256,256);}
  return new THREE.CanvasTexture(c);
});
const clouds=[];
let CLG=0;
/* tapak awan duduk pada paras pemeluwapan yang sama (kumulus sebenar bertapak rata, sama tinggi); saiz berbeza, puncak berbeza. k2 = lautan awan jauh sampai ke ufuk */
const CLB=[-560,-270,170];
let TPG=0;   /* pertumbuhan kumulus tropika (tropika.js) */
function placeCloud(c,far){
  const u=c.userData;let x,y,z,n=0,s;
  if(u.k2){s=rnd(1100,2500)*cloudMul;x=rnd(-7800,7800);z=far?rnd(-7300,-6700):rnd(-7300,4100);y=-1230+rnd(-45,45)+s*.17;c.scale.set(s,s*.55,1);c.position.set(x,y,z);return;}
  if(u.deck){s=rnd(850,1750)*cloudMul;x=rnd(-3500,3500);z=far?rnd(-3400,-3100):rnd(-3300,1450);y=-1120+rnd(-40,40)+s*.17;c.scale.set(s,s*.55,1);c.position.set(x,y,z);return;}
  const tr=TPG,tl=.55*(1+.5*tr);s=(190+Math.pow(Math.random(),1.7)*520)*cloudMul*(1+.25*tr);const bs=CLG?235:tr&&Math.random()<.16?-70:CLB[Math.random()<.46?0:Math.random()<.62?1:2];/* tropika: kumulus membesar dan meninggi bila hari meningkat */
  do{x=rnd(-2100,2100);y=bs+rnd(-14,14)+s*.31*tl;z=far?rnd(-3400,-3000):rnd(-3300,1400);n++;}
  while(n<20&&Math.abs(x)<Math.max(150,s*.34)&&Math.abs(y)<Math.max(100,s*.44*tl)&&z>-420&&z<520);
  c.position.set(x,y,z);c.scale.set(s,s*tl,1);
}
/* semasa berpusing di beacon (ASM.psi) dunia dipusing; awan disimpan dalam bingkai dunia */
function cloudTurn(c){if(!ASM.psi)return;const s=Math.sin(ASM.psi),k=Math.cos(ASM.psi),x=c.position.x,z=c.position.z;c.position.x=x*k+z*s;c.position.z=-x*s+z*k;}
function cloudMove(c,d){const s=Math.sin(ASM.psi),k=Math.cos(ASM.psi);c.position.x+=s*d;c.position.z+=k*d;if(c.position.x*s+c.position.z*k>(c.userData.k2?4150:1480)){placeCloud(c,true);cloudTurn(c);}}
/* awan: 3 InstancedMesh billboard (satu draw call setiap tekstur) dan proksi Object3D untuk kedudukan/skala */
const CLM={opacity:.92,color:new THREE.Color(0xffffff)};
const CLV=`varying vec2 vUv;
#include <fog_pars_vertex>
void main(){vUv=uv;vec3 c=vec3(instanceMatrix[3]);vec2 s=vec2(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz));
 vec4 mvPosition=modelViewMatrix*vec4(c,1.0);mvPosition.xy+=position.xy*s;gl_Position=projectionMatrix*mvPosition;
#include <fog_vertex>
}`,CLF=`uniform sampler2D map;uniform float op;uniform vec3 col;varying vec2 vUv;
#include <fog_pars_fragment>
void main(){vec4 t=texture2D(map,vUv);gl_FragColor=vec4(t.rgb*col,t.a*op);
#include <fog_fragment>
}`;
const cloudIM=cloudTex.map((t,k)=>{const u=THREE.UniformsUtils.merge([THREE.UniformsLib.fog,{map:{value:null},op:{value:.92},col:{value:new THREE.Color(1,1,1)}}]);u.map.value=t;
  const m=new THREE.ShaderMaterial({uniforms:u,vertexShader:CLV,fragmentShader:CLF,transparent:true,depthWrite:false,fog:true});
  const im=new THREE.InstancedMesh(new THREE.PlaneGeometry(1,1),m,66);im.frustumCulled=false;im.count=0;scene.add(im);return im;});
for(let i=0;i<196;i++){const sp=new THREE.Object3D();sp.material=CLM;sp.userData.deck=i>=90&&i<126;sp.userData.k2=i>=126;sp.userData.k=i%3;placeCloud(sp,false);clouds.push(sp);}
const _cm=new THREE.Matrix4(),_cq=new THREE.Quaternion();
/* litupan ikut cuaca: hari cerah masih nampak tanah di antara awan */
const CLC={clear:.50,haze:.62,dawn:.62,night:.62,over:1,fog:1};
function cloudSync(){const n=[0,0,0],cv=typeof weather==='undefined'?1:CLC[weather]??1;let q=0;for(const c of clouds){const k=c.userData.k;if((q++*.6180339)%1>cv)continue;_cm.compose(c.position,_cq,c.scale);if(c.userData.k2)_cm.elements[15]=2;cloudIM[k].setMatrixAt(n[k]++,_cm);}
  cloudIM.forEach((im,k)=>{im.count=n[k];im.instanceMatrix.needsUpdate=true;im.material.uniforms.op.value=CLM.opacity;im.material.uniforms.col.value.copy(CLM.color);});}
/* boot camp (latih.js) */
const TRN={on:false,c:'',i:0,t:0,n:0,ok:0,S:[],run:0,res:null,say:false,sl:null,b0:0,msg:'',ps:-1};
const TRNK='kubuBoot1'+(DE?'DE':'');
const trnRec=()=>{try{return JSON.parse(localStorage.getItem(TRNK)||'{}');}catch(e){return{};}};
const PB={on:false,g:null,A:[],t:0,sh:0,st:0,dog:null,ball:null,props:null,sad:false,wx:'',fall:null,tal:null,fade:0};   /* pangkalan hidup di menu (pangkalan.js) */
