/* ---------- BUMI SASARAN: landskap terperinci di bawah teropong bom ----------
   Dilukis dalam METER (pusat = sasaran, +z ke bawah) pada dua helaian: jauh 7.2 km dan tengah 3 km (1.5 m/px). Ladang jalur ikut bentuk tanah, pagar pokok, hutan,
   sungai, jalan, landasan, deretan rumah, lapangan terbang, tiang elektrik berwayar. Disiapkan sedikit demi sedikit semasa terbang supaya tidak tersangkut. */
const BM={key:'',st:[],i:0,far:null,mid:null,tf:null,tm:null,hs:[],tr:[],py:[],ok:false};
const BMF=['#4c6632','#587440','#66763a','#7b7541','#93864b','#41592c','#5c7834','#a5995a','#b7a968','#746040','#87704a','#4f6d33'];
const BMR=JV?['#8d7b56','#a08a5c','#7b6a48','#9c5b41','#a9aaa2','#74675a','#b2a27a']:['#9a5642','#a8634a','#84483a','#6d6f74','#8f7658','#5e6068','#a5745a'];
function bmCanvas(N,W){const c=document.createElement('canvas');c.width=c.height=N;const g=c.getContext('2d');g.setTransform(N/W,0,0,N/W,N/2,N/2);g.lineJoin=g.lineCap='round';return{c,g,W};}
/* spline halus melalui titik; pulangkan senarai titik setiap ~40 m */
function bmPath(P){const o=[];for(let i=0;i<P.length-1;i++){const a=P[Math.max(0,i-1)],b=P[i],c=P[i+1],d=P[Math.min(P.length-1,i+2)],n=Math.max(2,Math.round(Math.hypot(c[0]-b[0],c[1]-b[1])/40));for(let k=0;k<n;k++){const t=k/n,q=j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(3*b[j]-a[j]-3*c[j]+d[j])*t*t*t);o.push([q(0),q(1)]);}}o.push(P[P.length-1]);return o;}
function bmPlan(type,sd){
  const R=srand(sd),S=[],far=bmCanvas(1024,7200),mid=bmCanvas(2048,3000),F=far.g,M=mid.g,both=f=>{f(F,0);f(M,1);};
  const sea=type==='harbor'||type==='pens',U=(JV?{city:1500,factory:900,harbor:1000,pens:900,oil:640,rail:900,air:0}:{city:2700,factory:1500,harbor:1900,pens:1250,oil:1050,rail:1750,air:0})[type]??1400,H=type==='air'?760:type==='city'?585:612;
  const line=(g,P)=>{g.beginPath();P.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.stroke();};
  const pick2=a=>a[(R()*a.length)|0],near=(P,x,z,d)=>{for(const p of P)if(Math.abs(p[0]-x)<d&&Math.abs(p[1]-z)<d)return true;return false;};
  const coast=x=>{const q=sstep(620,1050,Math.abs(x));return(620+Math.sin(x*.0021+sd)*95+Math.sin(x*.0067+sd*2)*34)*q+130*(1-q);};   /* muara pelabuhan terbuka terus ke laut */
  const river=sea||type==='air'?[]:bmPath([[-3700,-1500],[-2300,-1050],[-1250,-150],[-820,820],[300,980],[1500,1150],[2500,1900],[3700,2000]]);
  const wet=(x,z,m)=>sea?z>coast(x)-m:river.length&&near(river,x,z,45+m);
  const inC=(x,z,m)=>Math.abs(x)<H+m&&Math.abs(z)<H+m;
  const roads=[[[-3700,-700],[-1900,-820],[-900,-720],[0,-690],[1000,-760],[2300,-420],[3700,-560]],[[-720,-3700],[-900,-2100],[-700,-900],[-690,300],[-760,sea?560:1500],[-500,sea?560:3700]],[[700,-3700],[1500,-2200],[800,-1000],[720,0],[760,sea?560:1300],[1100,sea?560:3700]],[[-3700,900],[-2200,300],[-1300,420],[-700,250]],[[3700,300],[2300,420],[1500,120],[720,60]],[[-3700,-2700],[-1900,-2350],[-600,-2500],[900,-2150],[3700,-2600]]].map(bmPath);
  const rail=bmPath(type==='rail'?[[-3700,60],[-1800,-60],[-640,0],[640,0],[1900,80],[3700,-140]]:type==='air'?[[-3700,-1500],[-1500,-1250],[400,-1330],[2100,-1050],[3700,-1200]]:[[-3700,-1300],[-1900,-900],[-1000,-600],[-620,-545],[620,-540],[1300,-640],[2600,-1100],[3700,-1000]]);
  const tree=(x,z,r)=>{const a='rgba(20,28,14,.5)',b=R()<.5?'#2f4824':'#3c582c';if(Math.abs(x)<1500&&Math.abs(z)<1500){M.fillStyle=a;M.beginPath();M.ellipse(x+r*.8,z+r*.7,r*1.15,r*.9,.7,0,6.283);M.fill();M.fillStyle=b;M.beginPath();M.arc(x,z,r,0,6.283);M.fill();M.fillStyle='rgba(120,150,80,.28)';M.beginPath();M.arc(x-r*.25,z-r*.25,r*.5,0,6.283);M.fill();if(BM.tr.length<1500)BM.tr.push([x,z,r]);}else{F.fillStyle=b;F.fillRect(x-r,z-r,r*2,r*2);}};
  /* 1: tanah asas */
  S.push(()=>both(g=>{g.fillStyle=JV?'#27451f':'#55683a';g.fillRect(-3700,-3700,7400,7400);}));
  /* 2: ladang: sel empat segi bengkok yang dibelah jalur; arah ikut jiran supaya nampak seperti tanah sebenar */
  const C=330,n=23,cv=(i,j)=>{const q=srand(sd*131+i*977+j*7919);q();return[(i-n/2)*C+(q()-.5)*C*.66,(j-n/2)*C+(q()-.5)*C*.66];};
  for(let j=0;j<n;j++)S.push(()=>{for(let i=0;i<n;i++){const a=cv(i,j),b=cv(i+1,j),c=cv(i+1,j+1),d=cv(i,j+1),mx=(a[0]+c[0])/2,mz=(a[1]+c[1])/2;if(inC(mx,mz,-160)||Math.hypot(mx,mz)<U*.72)continue;if(JV){jvCell(a,b,c,d,mx,mz,R,both,tree,house,Math.sin(i*.5+sd)+Math.cos(j*.55-sd*.7),river.length&&near(river,mx,mz,520)||sea&&Math.abs(mz)<500);continue;}
      const fl=Math.sin(i*.55+sd)+Math.cos(j*.6-sd)>0?R()<.8:R()<.2,k=2+((R()*7)|0),L=(p,q,t)=>[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t],[p,q,r,s]=fl?[a,b,d,c]:[a,d,b,c];let t0=0;const pal=R()<.35?['#a5995a','#b7a968','#93864b','#746040']:BMF;
      const inM=Math.abs(mx)<1780&&Math.abs(mz)<1780;
      for(let m=0;m<k&&t0<1;m++){const t1=m===k-1?1:Math.min(1,t0+(1-t0)/(k-m)*(.6+R()*.8)),e=L(p,q,t0),f=L(p,q,t1),u=L(r,s,t1),v=L(r,s,t0),col=pick2(pal);
        const po=g=>{g.fillStyle=col;g.strokeStyle='rgba(48,62,32,.55)';g.lineWidth=2.4;g.beginPath();g.moveTo(...e);g.lineTo(...f);g.lineTo(...u);g.lineTo(...v);g.closePath();g.fill();g.stroke();};po(F);
        if(inM){po(M);const w=Math.hypot(f[0]-e[0],f[1]-e[1]),nl=Math.min(9,(w/11)|0);M.strokeStyle=R()<.5?'rgba(255,240,180,.10)':'rgba(30,26,10,.13)';M.lineWidth=3;for(let l=1;l<nl;l++){const x=L(e,f,l/nl),y=L(v,u,l/nl);M.beginPath();M.moveTo(...x);M.lineTo(...y);M.stroke();}
          if(R()<.10){M.fillStyle='rgba(222,205,140,.8)';for(let l=0;l<16;l++){const x=L(L(e,f,R()),L(v,u,R()),R());M.fillRect(x[0],x[1],4,3);}}}
        t0=t1;}
      const hd=R();both((g,h)=>{if(h&&!inM)return;g.strokeStyle=hd<.6?'rgba(38,56,26,.95)':'rgba(150,140,104,.55)';g.lineWidth=hd<.6?7:4;g.beginPath();g.moveTo(...a);g.lineTo(...b);g.moveTo(...a);g.lineTo(...d);g.stroke();});
      if(hd<.6&&inM)for(let l=0;l<9;l++){const x=R()<.5?L(a,b,R()):L(a,d,R());tree(x[0]+(R()-.5)*7,x[1]+(R()-.5)*7,4+R()*4.5);}
      if(R()<.12&&inM){const y=R()*3;for(let l=0;l<3;l++)house(mx+Math.cos(y+l*1.7)*26,mz+Math.sin(y+l*1.7)*22,16+R()*12,10,y+l*1.57);for(let l=0;l<5;l++)tree(mx+(R()-.5)*90,mz+(R()-.5)*80,5+R()*3);}   /* rumah ladang */
    }});
  /* 3: air */
  S.push(()=>both((g,h)=>{if(sea){const P=[];for(let x=-3700;x<=3700;x+=60)P.push([x,coast(x)]);const pg=(o,c)=>{g.fillStyle=c;g.beginPath();g.moveTo(-3800,3800);P.forEach(p=>g.lineTo(p[0],p[1]+o));g.lineTo(3800,3800);g.fill();};if(JV){pg(-30,'#d6c696');pg(-6,'#86a894');pg(26,'#3f7f86');pg(120,'#285f70');}else{pg(-22,'#a79d7c');pg(-6,'#5d7376');pg(26,'#3b5560');pg(120,'#34505c');}
      if(h)for(let k=0;k<700;k++){g.strokeStyle=`rgba(190,215,220,${.04+R()*.08})`;g.lineWidth=2;const x=-1500+R()*3000,z=700+R()*800,l=10+R()*30;g.beginPath();g.moveTo(x,z);g.lineTo(x+l,z+R()*5);g.stroke();}}
    else if(river.length){g.strokeStyle='#33502a';g.lineWidth=96;line(g,river);g.strokeStyle=JV?'#9c8656':'#8f8a68';g.lineWidth=76;line(g,river);g.strokeStyle=JV?'#7c6a45':'#3d5a66';g.lineWidth=66;line(g,river);g.strokeStyle='rgba(120,150,160,.35)';g.lineWidth=16;line(g,river.map(p=>[p[0]+9,p[1]-10]));}}));
  /* 4: hutan bertepi compang-camping dengan silara pokok */
  for(let k=0;k<13;k++)S.push(()=>{let x,z,t=0;const r0=190+R()*330;do{const a=R()*6.283,d=950+R()*2500;x=Math.cos(a)*d;z=Math.sin(a)*d;}while(t++<12&&(inC(x,z,r0+90)||Math.hypot(x,z)<U*.8+r0||wet(x,z,r0+20)));if(t>12)return;
      const P=[],f1=R()*6,f2=R()*6,sx=.7+R()*.7;for(let a=0;a<6.283;a+=.075){const r=r0*(1+.24*Math.sin(a*2+f1)+.15*Math.sin(a*5+f2)+(R()-.5)*.09);P.push([x+Math.cos(a)*r*sx,z+Math.sin(a)*r]);}
      both((g,h)=>{const po=(o,c)=>{g.fillStyle=c;g.beginPath();P.forEach((p,i)=>i?g.lineTo(p[0]+o,p[1]+o*.9):g.moveTo(p[0]+o,p[1]+o*.9));g.fill();};po(15,'rgba(16,24,12,.6)');po(0,'#2e4726');
        const nt=h?900:260;for(let i=0;i<nt;i++){const a=R()*6.283,d=Math.sqrt(R())*r0*.9,px=x+Math.cos(a)*d*sx,pz=z+Math.sin(a)*d;if(h&&(Math.abs(px)>1510||Math.abs(pz)>1510))continue;g.fillStyle=['rgba(66,94,46,.75)','rgba(26,40,20,.75)','rgba(82,104,52,.55)'][(R()*3)|0];g.beginPath();g.arc(px,pz,h?4+R()*5:8+R()*8,0,6.283);g.fill();}
        g.strokeStyle='rgba(150,138,100,.6)';g.lineWidth=6;g.beginPath();g.moveTo(x-r0*sx*.8,z+r0*.2);g.quadraticCurveTo(x,z-r0*.35,x+r0*sx*.8,z+r0*.3);g.stroke();});
      for(let i=0;i<P.length;i+=2)if(Math.abs(P[i][0])<1500&&Math.abs(P[i][1])<1500)tree(P[i][0],P[i][1],6+R()*4);});
  /* 5: bandar atau kampung: daerah bersudut sendiri, blok dengan deretan rumah dan halaman */
  function house(x,z,w,d,a){const col=pick2(BMR),inM=Math.abs(x)<1520&&Math.abs(z)<1520;const dr=g=>{g.save();g.translate(x,z);g.rotate(a);g.fillStyle=col;g.fillRect(-w/2,-d/2,w,d);if(g===M){g.fillStyle='rgba(255,235,205,.20)';g.fillRect(-w/2,-d/2,w,d/2);g.fillStyle='rgba(20,14,10,.55)';g.fillRect(-w/2,-.5,w,1);}g.restore();};
    if(inM){M.save();M.translate(x+4.5,z+4);M.rotate(a);M.fillStyle='rgba(18,16,12,.5)';M.fillRect(-w/2,-d/2,w,d);M.restore();dr(M);if(Math.abs(x)<1150&&Math.abs(z)<1150&&BM.hs.length<1700)BM.hs.push([x,z,w,d,a,col]);}dr(F);}
  const dst=[];if(U)for(let x=-U;x<=U;x+=560)for(let z=-U;z<=U;z+=560)dst.push([x+(R()-.5)*330,z+(R()-.5)*330,(R()-.5)*1.3,U]);
  const vil=type==='air'?[[-1150,-250],[950,-1050],[1250,600],[-500,1250],[2300,-1500],[-2400,1500],[2200,2100]]:[[-2900,-2500],[2700,-2100],[2900,1200],[-2600,sea?-300:1900],[-600,-2900],[1500,sea?-2800:2900]];
  vil.forEach(v=>{if(Math.hypot(v[0],v[1])>U+250)dst.push([v[0],v[1],(R()-.5)*1.5,0]);});
  dst.forEach((D,di)=>S.push(()=>{const ext=D[3]?430:215,ca=Math.cos(D[2]),sa=Math.sin(D[2]);const lot=[];
    for(let bx=-ext;bx<=ext;bx+=118)for(let bz=-ext;bz<=ext;bz+=82){const x=D[0]+bx*ca-bz*sa,z=D[1]+bx*sa+bz*ca,r=Math.hypot(x,z);if(inC(x,z,50)||wet(x,z,62)||near(rail,x,z,58))continue;
      if(D[3]){let q=1e9,w=0;for(let i=0;i<dst.length;i++){const e=(dst[i][0]-x)**2+(dst[i][1]-z)**2;if(e<q){q=e;w=i;}}if(w!==di||r>U||R()>1.12-.75*(r/U)**2)continue;}else if(Math.hypot(bx,bz)>ext*(.55+R()*.5))continue;
      lot.push([x,z]);}
    if(!lot.length)return;
    both((g,h)=>{for(const[x,z]of lot){g.save();g.translate(x,z);g.rotate(D[2]);g.fillStyle='#8b8470';g.fillRect(-60,-42,120,84);g.fillStyle=D[3]&&U>2000?'#6c6752':'#5f6b42';g.fillRect(-52,-34,104,68);g.restore();}});
    for(const[x,z]of lot){const kind=R(),wl=(px,pz,w,d,a)=>house(x+px*ca-pz*sa,z+px*sa+pz*ca,w,d,D[2]+a);
      if(kind<.05){for(let i=0;i<14;i++)tree(x+(R()-.5)*88,z+(R()-.5)*56,5+R()*4);continue;}
      if(kind<.08&&!JV){wl(0,0,46,15,0);wl(-23,0,11,11,0);wl(8,0,14,30,0);for(let i=0;i<6;i++)tree(x+(R()-.5)*96,z+(R()-.5)*60,5+R()*3);continue;}   /* gereja */
      if(kind<.16){wl(-22,0,48,44,0);wl(28,-8,30,30,0);continue;}   /* bengkel */
      const dn=D[3]?1-Math.hypot(x,z)/(U||1):.1,w=dn>.45?13:16;for(const s of[-1,1])for(let p=-46;p<46;p+=w+(dn>.45?.6:4+R()*7))if(R()<.93)wl(p+w/2,s*24,w,11+R()*3,0);
      if(dn>.45)for(const s of[-1,1])wl(s*44,0,12,26,0);for(let i=0;i<3;i++)if(R()<.6)tree(x+(R()-.5)*76,z+(R()-.5)*16,3.5+R()*2.5);}
  }));
  /* 6: jalan, landasan, tiang telefon, tiang elektrik */
  S.push(()=>{roads.forEach((P,i)=>{const w=i<3?15:11;P=P.filter(p=>!inC(p[0],p[1],-40)&&!(sea&&wet(p[0],p[1],26)));if(P.length<2)return;both(g=>{g.strokeStyle='rgba(58,60,42,.75)';g.lineWidth=w+6;line(g,P);g.strokeStyle=JV?'#9c6242':'#a39b84';g.lineWidth=w;line(g,P);if(g===M&&i<3){g.strokeStyle='rgba(70,68,58,.45)';g.lineWidth=2;line(g,P);}});
      for(const p of P)if(R()<.5&&!wet(p[0],p[1],20))tree(p[0]+(R()<.5?-1:1)*(w*.5+9),p[1]+(R()-.5)*14,4.5+R()*3);
      if(Math.abs(P[0][0])<4000)for(let q=3;q<P.length-3;q+=9)if(R()<.4&&Math.abs(P[q][0])<1500&&Math.abs(P[q][1])<1500){M.fillStyle='rgba(15,14,10,.55)';M.fillRect(P[q][0]+1,P[q][1]+1,7,3.4);M.fillStyle=R()<.5?'#4a4a3c':'#6b5d46';M.fillRect(P[q][0],P[q][1],7,3.2);}});});
  S.push(()=>{both(g=>{if(g===F){g.strokeStyle='#756c5c';g.lineWidth=15;line(g,rail);g.strokeStyle='rgba(44,38,34,.7)';g.lineWidth=6;line(g,rail);}else{g.strokeStyle='#8a806b';g.lineWidth=19;line(g,rail);for(const o of[-4,4]){g.save();g.translate(0,o);g.strokeStyle='#3a332d';g.lineWidth=3.8;line(g,rail);g.strokeStyle='#82786a';g.lineWidth=1.5;line(g,rail);g.restore();}}});
      for(let i=1;i<rail.length;i++){const a=rail[i-1],b=rail[i];if(Math.abs(b[0])>1500)continue;const x=(a[0]+b[0])/2,z=(a[1]+b[1])/2-14;M.strokeStyle='rgba(16,14,10,.6)';M.lineWidth=1.6;M.beginPath();M.moveTo(x,z);M.lineTo(x+9,z+7);M.stroke();M.fillStyle='#d8cfb0';M.fillRect(x-1,z-1,2.2,2.2);}
      if(type!=='rail'){const q=(rail.length*(.3+R()*.4))|0;for(let i=0;i<9;i++){const p=rail[q+i],e=rail[q+i+1];if(!e)break;const a=Math.atan2(e[1]-p[1],e[0]-p[0]);both(g=>{g.save();g.translate((p[0]+e[0])/2,(p[1]+e[1])/2);g.rotate(a);g.fillStyle='rgba(10,10,8,.5)';g.fillRect(-16,0,34,6);g.fillStyle=i?['#54402f','#5b5346','#473a30'][i%3]:'#1b1a18';g.fillRect(-17,-3,34,6);g.restore();});}}
      river.length&&both(g=>{const br=(P,w)=>{for(let i=1;i<P.length;i++)if(near(river,P[i][0],P[i][1],46)){g.strokeStyle='rgba(12,18,20,.55)';g.lineWidth=w+4;line(g,[[P[i-1][0]+8,P[i-1][1]+8],[P[i][0]+8,P[i][1]+8]]);g.strokeStyle='#b0a88f';g.lineWidth=w+3;line(g,[P[i-1],P[i]]);}};roads.forEach((P,i)=>br(P,i<3?15:11));});});
  S.push(()=>{const L=type==='air'?bmPath([[-3600,-820],[-1500,-1080],[0,-1010],[1500,-840],[3600,-1000]]):bmPath([[-3600,-1050],[-1300,-960],[-200,-800],[1100,-930],[3600,-820]]);let d=0;BM.py.length=0;for(let i=1;i<L.length;i++){d+=Math.hypot(L[i][0]-L[i-1][0],L[i][1]-L[i-1][1]);if(d>205&&!JV){d=0;BM.py.push(L[i]);}}
      for(const[x,z]of BM.py)both(g=>{g.fillStyle='rgba(150,142,112,.75)';g.fillRect(x-7,z-7,14,14);g.strokeStyle='rgba(14,14,10,.55)';g.lineWidth=2;g.beginPath();g.moveTo(x,z);g.lineTo(x+24,z+20);g.moveTo(x+12,z+22);g.lineTo(x+26,z+6);g.stroke();});});
  S.push(()=>{BM.hs=BM.hs.filter(h=>!wet(h[0],h[1],8));BM.tr=BM.tr.filter(t=>!wet(t[0],t[1],4));});
  S.push(()=>{const G={};for(const h of BM.hs)(G[Math.round(h[0]/24)+','+Math.round(h[1]/24)]=G[Math.round(h[0]/24)+','+Math.round(h[1]/24)]||[]).push(h);BM.tr=BM.tr.filter(t=>{const a=Math.round(t[0]/24),b=Math.round(t[1]/24);for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)for(const h of G[(a+i)+','+(b+j)]||[])if(Math.hypot(h[0]-t[0],h[1]-t[1])<Math.max(h[2],h[3])*.5+t[2]*.7)return false;return !near(rail,t[0],t[1],14);});});   /* pokok tidak menembusi rumah atau landasan */
  /* 7: tanah di sekitar kompleks, dan pinggir pudar */
  if(type!=='air')S.push(()=>both(g=>{for(let k=0;k<70;k++){const a=R()*6.283,d=Math.sqrt(R())*620;if(wet(Math.cos(a)*d,Math.sin(a)*d*.9,90))continue;g.fillStyle=['rgba(96,90,70,.5)','rgba(84,92,58,.5)','rgba(112,104,82,.45)'][(R()*3)|0];g.beginPath();g.ellipse(Math.cos(a)*d,Math.sin(a)*d*.9,40+R()*90,24+R()*60,R()*3,0,6.283);g.fill();}}));
  S.push(()=>{[[F,3600,.64],[M,1500,.8]].forEach(([g,h,q])=>{g.globalCompositeOperation='destination-out';const e=g.createRadialGradient(0,0,h*q,0,0,h*.995);e.addColorStop(0,'rgba(0,0,0,0)');e.addColorStop(.55,'rgba(0,0,0,.35)');e.addColorStop(1,'rgba(0,0,0,1)');g.fillStyle=e;g.fillRect(-h-9,-h-9,h*2+18,h*2+18);g.globalCompositeOperation='source-over';});});
  S.push(()=>{const t=BM.tf=new THREE.CanvasTexture(far.c);t.anisotropy=4;renderer.initTexture&&renderer.initTexture(t);});
  S.push(()=>{const t=BM.tm=new THREE.CanvasTexture(mid.c);t.anisotropy=4;renderer.initTexture&&renderer.initTexture(t);BM.ok=true;});
  return S;
}
function bumiSet(ti){const T=TGT[ti]||{n:''},type=tgtType(T.n),key=type+ti;if(BM.key===key)return;for(const t of[BM.tf,BM.tm])if(t)t.dispose();Object.assign(BM,{key,i:0,tf:null,tm:null,hs:[],tr:[],py:[],ok:false,st:[]});if(type==='convoy'){BM.ok=true;return;}BM.st=bmPlan(type,77+ti);}
/* beberapa milisaat setiap bingkai semasa menuju sasaran */
function bumiStep(){if(!mis||state!=='play'||rstate!=='in'||tgtG)return;bumiSet(mis.t);if(BM.i>=BM.st.length)return;const t=performance.now();do BM.st[BM.i++]();while(BM.i<BM.st.length&&performance.now()-t<2.5);}
function bumiDone(ti){bumiSet(ti);while(BM.i<BM.st.length)BM.st[BM.i++]();BM.st=BM.st.length?[1]:[];BM.i=BM.st.length;}
/* rumah, pokok dan tiang 3D: hanya bila dilihat dari teropong atau kamera bom */
function bumi3D(G){
  const o=[],M4=new THREE.Matrix4(),Q=new THREE.Quaternion(),S=new THREE.Vector3(),V=new THREE.Vector3(),Y=new THREE.Vector3(0,1,0),C=new THREE.Color();
  if(BM.hs.length){const v=[],c=[],q=(P,k)=>{for(const i of[0,1,2,0,2,3]){if(P[i]){v.push(...P[i]);c.push(k,k*.96,k*.9);}}},w=.86,t=(a,b,d,k)=>{v.push(...a,...b,...d);for(let i=0;i<3;i++)c.push(k,k*.96,k*.9);};
    const a=[-.5,0,-.5],b=[.5,0,-.5],d=[.5,0,.5],e=[-.5,0,.5],a1=[-.5,.55,-.5],b1=[.5,.55,-.5],d1=[.5,.55,.5],e1=[-.5,.55,.5],r0=[-.5,1,0],r1=[.5,1,0];
    q([b,a,a1,b1],w);q([e,d,d1,e1],w);q([a,e,e1,a1],w);q([d,b,b1,d1],w);t(e1,r0,a1,w);t(b1,r1,d1,w);q([a1,r0,r1,b1],1.05);q([d1,r1,r0,e1],.86);
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(v,3));g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));g.computeVertexNormals();
    const m=new THREE.InstancedMesh(g,new THREE.MeshLambertMaterial({color:0xffffff,vertexColors:true}),BM.hs.length);BM.hs.forEach((h,i)=>{M4.compose(V.set(h[0],0,h[1]),Q.setFromAxisAngle(Y,-h[4]),S.set(h[2],7+h[3]*.3,h[3]));m.setMatrixAt(i,M4);m.setColorAt(i,C.set(h[5]));});o.push(m);}
  if(BM.tr.length){const m=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1,0).translate(0,.75,0),new THREE.MeshLambertMaterial({color:0xffffff}),BM.tr.length);BM.tr.forEach((h,i)=>{M4.compose(V.set(h[0],0,h[1]),Q.setFromAxisAngle(Y,i),S.set(h[2],h[2]*1.25,h[2]));m.setMatrixAt(i,M4);m.setColorAt(i,C.setHex(i%3?0x46662f:0x35502a));});o.push(m);}
  if(BM.py.length>1){const p=[],L=(a,b)=>p.push(...a,...b),H=30;BM.py.forEach(([x,z],i)=>{const n=BM.py[Math.min(i+1,BM.py.length-1)],q=BM.py[Math.max(0,i-1)],l=Math.hypot(n[0]-q[0],n[1]-q[1]),ux=(n[0]-q[0])/l,uz=(n[1]-q[1])/l,nx=-uz,nz=ux;
      for(const[s,r]of[[1,1],[1,-1],[-1,1],[-1,-1]]){const fx=x+nx*4*s+ux*4*r,fz=z+nz*4*s+uz*4*r;L([fx,0,fz],[x+nx*s,H*.72,z+nz*s]);L([x+nx*s,H*.72,z+nz*s],[x,H,z]);L([fx,0,fz],[x+nx*-2.4*s,H*.38,z+nz*-2.4*s]);}
      for(const[h,w]of[[H*.72,9],[H*.88,6]])L([x-nx*w,h,z-nz*w],[x+nx*w,h,z+nz*w]);
      if(n!==BM.py[i])for(const[h,w]of[[H*.70,-9],[H*.70,9],[H*.86,6]]){let a=null;for(let k=0;k<=6;k++){const t=k/6,y=h-Math.sin(t*Math.PI)*6,b=[x+nx*w+(n[0]-x)*t,y,z+nz*w+(n[1]-z)*t];if(a)L(a,b);a=b;}}});
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));const m=new THREE.LineSegments(g,new THREE.LineBasicMaterial({color:0x3a3a33}));m.userData.o=.55;o.push(m);}
  if(JV&&JVX.on&&BM.pl&&BM.pl.length)o.push(...jvPark(BM.pl));else if(BM.pl&&BM.pl.length){const m=new THREE.InstancedMesh(tgtPlane(),new THREE.MeshLambertMaterial({color:0x8d9478,vertexColors:true}),BM.pl.length);BM.pl.forEach((h,i)=>{M4.compose(V.set(h[0],0,h[1]),Q.setFromAxisAngle(Y,-h[2]),S.set(1,1,1));m.setMatrixAt(i,M4);});o.push(m);}
  o.forEach(m=>{m.frustumCulled=false;m.renderOrder=-7;m.visible=false;airFog(m.material);m.material.transparent=true;m.material.opacity=0;G.add(m);});return o;}
/* bumbung kilang gigi gergaji dan blok bandar, untuk kotak 3D */
const bmRoof=(()=>{const T={};return k=>{if(T[k])return T[k];const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d'),R=srand(9);g.fillStyle='#d8d4c8';g.fillRect(0,0,128,128);
  if(k==='city'){g.fillStyle='#b9ab98';g.fillRect(0,0,128,128);g.fillStyle='#d9cbb6';g.fillRect(0,0,128,14);g.fillRect(0,0,14,128);g.fillStyle='#4d483f';g.fillRect(36,38,56,52);g.fillStyle='#8a7d6c';for(let i=0;i<12;i++)g.fillRect(8+i*10,18,6,8);g.fillRect(48,52,16,12);}
  else for(let i=0;i<8;i++){const l=g.createLinearGradient(i*16,0,i*16+16,0);l.addColorStop(0,'#efebdf');l.addColorStop(.7,'#b4afa2');l.addColorStop(.72,'#3f4a50');l.addColorStop(1,'#5b6a70');g.fillStyle=l;g.fillRect(i*16,0,16,128);}
  g.fillStyle='rgba(30,28,24,.5)';for(let i=0;i<9;i++)g.fillRect(6+R()*112,6+R()*112,4,4);for(let i=0;i<26;i++){g.fillStyle=`rgba(40,34,28,${.05+R()*.12})`;g.fillRect(R()*110,R()*110,10+R()*30,6+R()*26);}
  g.strokeStyle='rgba(30,28,24,.7)';g.lineWidth=3;g.strokeRect(1,1,126,126);return T[k]=new THREE.CanvasTexture(c);};})();
