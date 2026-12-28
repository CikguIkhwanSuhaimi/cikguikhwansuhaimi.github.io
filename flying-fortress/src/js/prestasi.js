/* ---------- PRESTASI PEJUANG IKUT JENIS ----------
   Setiap jenis: laju lurus sebenar (m/s TAS) dan kadar panjat (m/s) mengikut ketinggian, muatan sayap, nisbah bidang, CL maks, guling, had junam.
   Dari situ kuasa enjin (Pm) dan seretan (A, B) diselesaikan, jadi pecutan, panjatan, junaman, belokan berterusan dan pegun (stall) terhasil daripada fizik yang sama.
   v:[laras laut, ketinggian kritikal, laju kritikal]; c:[panjat laras laut, panjat di 5.5 km]; ws kg/m2; r = guling maks (rad/s) pada laju vr (IAS), menurun selepas itu */
const PFT={
  a6m:{v:[121,4550,148],c:[15,9.5],ws:107,ar:6.4,cl:1.5,r:1.30,vr:82,rh:2.0,dv:182,hp:6.6,vc:.87},   /* A6M2: 535 km/j pada 4,550 m, sayap ringan, guling berat pada laju tinggi, tiada perisai */
  ki43:{v:[112,4000,137.5],c:[14,8.2],ws:92,ar:6.1,cl:1.48,r:1.35,vr:84,rh:1.9,dv:167,hp:6.2,vc:.88},   /* Ki-43-I: 495 km/j pada 4,000 m */
  p38:{v:[154,7600,185],c:[19,15],ws:258,ar:8.3,cl:1.5,r:1.05,vr:140,rh:.8,dv:225,hp:18,dm:2.1,vc:.80},   /* P-38L: 666 km/j pada 7,600 m; dua enjin; flap manuver; terhad dalam junaman */
  spit:{v:[126,5700,158],c:[14,10.5],ws:124,ar:5.6,cl:1.36,r:1.35,vr:95,rh:1.5,dv:245,hp:8,vc:.86},
  hurri:{v:[117,5300,144],c:[13,8.5],ws:123,ar:6.2,cl:1.38,r:1.22,vr:95,rh:1.15,dv:228,hp:9.5,vc:.88},
  bfE:{v:[130,4800,156],c:[16,10.5],ws:160,ar:6.0,cl:1.5,r:1.35,vr:90,rh:1.7,dv:245,hp:13,dm:1.7,vc:.84},
  zE:{v:[130,6000,150],c:[11,8.2],ws:175,ar:6.9,cl:1.42,r:.78,vr:95,rh:1.2,dv:235,hp:17,dm:2.2,vc:.84},
  bfG:{v:[142,6600,175],c:[19,13.5],ws:196,ar:6.1,cl:1.5,r:1.4,vr:95,rh:1.6,dv:248,hp:8,vc:.86},
  p47:{v:[148,8800,192],c:[13,9],ws:218,ar:5.6,cl:1.34,r:1.4,vr:115,rh:.8,dv:262,hp:18,dm:2.1,vc:.80},
  p51:{v:[160,7600,195],c:[16,14],ws:197,ar:5.9,cl:1.3,r:1.6,vr:135,rh:.5,dv:262,hp:13,dm:1.6,vc:.78}};
const rhoA=h=>1.225*Math.pow(Math.max(.2,1-2.2558e-5*h),4.2559);
/* jadual setiap 500 m: [vL, Pm, A, B, rho] */
for(const k in PFT){const t=PFT[k];t.k=k;t.T=[];for(let i=0;i<=24;i++){const h=i*500,ro=rhoA(h),vL=h<=t.v[1]?t.v[0]+(t.v[2]-t.v[0])*h/t.v[1]:t.v[2]*(1-.022*(h-t.v[1])/1000);
    const roc=Math.max(.8,t.c[0]+(t.c[1]-t.c[0])*h/5500),B=2*9.81*9.81*t.ws/(ro*Math.PI*.8*t.ar),vc=72/Math.sqrt(ro/1.225);
    /* Pm/vL-A*vL^2=B/vL^2 ; Pm/vc-A*vc^2=B/vc^2+g*roc/vc */
    const a1=1/vL,b1=-vL*vL,c1=B/(vL*vL),a2=1/vc,b2=-vc*vc,c2=B/(vc*vc)+9.81*roc/vc,D=a1*b2-a2*b1;
    t.T.push([vL,(c1*b2-c2*b1)/D,(a1*c2-a2*c1)/D,B,ro]);}}
const _pfR=[0,0,0,0,0];
function pfAt(t,h){const x=clamp(h/500,0,23.99),i=x|0,f=x-i,a=t.T[i],b=t.T[i+1];for(let j=0;j<5;j++)_pfR[j]=a[j]+(b[j]-a[j])*f;return _pfR;}
const pfH=F=>Math.max(0,AL+F.m.position.y);
const pfV=(F,v)=>F.pf?Math.min(v,Math.max(F.v,F.vL)):v;   /* laju yang benar-benar boleh dicapai, untuk pintasan */
function pfSet(F,k){const t=PFT[k];F.pf=t;F.vL=pfAt(t,pfH(F))[0];F.g=6.5;F.roll=t.r;F.vmin=58;F.vmax=t.dv;F.hp=F.max=t.hp;F.vc=F.vL*t.vc;if(F.vatk&&F.type!=='head')F.vatk=F.vL*rnd(.97,1.05);}
/* belokan berterusan (rad/s) pada ketinggian semasa: siapa patut berpusing, siapa patut menjunam */
function pfTurn(F){const q=pfAt(F.pf,pfH(F)),ws=F.pf.ws*9.81;let b=0;for(let v=75;v<q[0];v+=8){const n2=(q[1]/v-q[2]*v*v)*v*v/q[3],nl=.5*q[4]*v*v*F.pf.cl/ws,n=Math.min(Math.sqrt(Math.max(1,n2)),nl);if(n>1)b=Math.max(b,9.81*Math.sqrt(n*n-1)/v);}return b;}
/* satu langkah tenaga. n = beban G sebenar; memulangkan pecutan sepanjang laluan */
function pfAcc(F,vT,n){const q=pfAt(F.pf,pfH(F)),v=F.v,D=F.dm;F.vL=q[0];
  const pw=F.engOut?0:1-.55*(D?D.eng:0),wd=D?Math.max(D.wl,D.wr)+.6*D.tail:0;
  const th=q[1]*pw/Math.max(v,70),x=v/F.pf.dv;let dr=(q[2]*v*v+q[3]*n*n/(v*v))*(1+.35*wd)+(F.engOut?.7:0);
  if(x>.86)dr+=(x-.86)*(x-.86)*260;   /* kemampatan hampir had junam */
  if(!F.engOut)vT=Math.max(vT,q[0]*.6);   /* tiada siapa menutup throttle sampai hampir pegun dalam pertempuran */
  return clamp((vT-v)*.8,-dr,th-dr);}
const pfN=F=>{const q=pfAt(F.pf,pfH(F)),D=F.dm;return .5*q[4]*F.v*F.v*F.pf.cl*(D?1-.3*Math.max(D.wl,D.wr):1)/(F.pf.ws*9.81);};
const pfRoll=F=>{const v=F.v*Math.sqrt(_pfR[4]/1.225),t=F.pf;return v<t.vr?Math.max(.45,v/t.vr):Math.pow(t.vr/v,t.rh);};
/* jaga tenaga: juruterbang melonggarkan tarikan bila laju jatuh. Yang mahir mula awal; yang mentah menarik sampai hampir pegun */
function pfHold(F,g){const q=_pfR,v=F.v,sk=F.sk===undefined?.6:F.sk,vE=q[0]*(.56+.12*sk)*(F.kind==='escort'&&!F.tgt&&!(F.df>0)?1.12:1);if(v>vE*1.25||F.fw.y>.25&&v<q[0]*.75)return g;const ns=Math.sqrt(Math.max(1,(q[1]/Math.max(v,70)-q[2]*v*v)*v*v/q[3]))*(1.04-.12*sk),k=clamp((v/vE-1)/.25,0,1);const lo=Math.max(1.12,1+(ns-1)*(.85-.4*sk));return Math.min(g,lo+(Math.max(g,lo)-lo)*k);}   /* bawah vE: tarikan kurang daripada berterusan supaya laju pulih */
/* sudut panjat paling tinggi yang tenaga benarkan: zoom boleh, tetapi bila laju habis hidung mesti turun */
function pfMaxY(F){const q=_pfR,v=F.v,pw=F.engOut?0:1-.55*(F.dm?F.dm.eng:0),ps=(q[1]*pw/Math.max(v,70)-q[2]*v*v-q[3]/(v*v))/9.81;return clamp(ps*.9+(v/(q[0]*.72)-1)*1.5,-.35,1);}
