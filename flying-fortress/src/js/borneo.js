/* ================= BORNEO 1944-45: B-24D LIBERATOR SEBAGAI KAPAL SENDIRI (LBR) =================
   Badan: lbgeo.json (dev/int/lb.py) dalam rangka kru yang sama; dalaman intlbgeo.json (dev/int/gen_lb.py). Turret atas, bola dan waist jatuh tepat pada kedudukan B-24 sebenar;
   hidung dan ekor digeser ikut zon. B-24 tiada senapang radio di bumbung (GOFF 7): Dan kekal di meja. */
function lbSetup(){if(!LB4)return;const A=RUTA.find(a=>a.k===7);
  /* Dan: meja radio di dek pilot kanan, turun ke titian, melalui dua petak bom, ke belakang */
  A.p=[[.42,.85,-4.72],[.26,.90,-5.16],[-.20,.90,-5.10],[-.27,.86,-4.62],[-.02,.36,-4.20],[.0,.36,-3.92],[.0,.42,-3.04],[.0,.42,-2.30],[.0,.42,-1.40],[-.02,.42,-.71],[.44,.42,-.32],[.66,.42,.02],[.46,.50,.68],[0,.56,1.95]];
  A.f=[-.20,-.20,-.20,-.20,-.62,-.90,-.945,-.945,-.945,-.90,-.79,-.79,-.79,-.79];A.s={bay:9,desk:0,win:0,aft:12,help:13,sub:13,engkol:9,rak:7};A.hs=[.21,.32,-.99];
  A.T=A.T.filter(t=>t[0]!=='win');for(const t of A.T){if(t[0]==='desk')t[2]=t[2].map(d7s);if(t[0]==='bay')for(const q of t[2]){if(q[3])q[3]=A.hs;q[0]=[q[0][0],q[0][1],q[0][2]+1.35];}}
  KRST[7].win=KRST[7].desk;KRG[7]=KRR[7];
  /* tiada bilik radio di belakang: dua penembak waist duduk di belakang tingkap mereka */
  for(const k of[2,3]){const q=RUTA.find(a=>a.k===k);q.s.bangku=q.s.teman;}
  RUTBR[2]=['teman',[[.1,.10,3.90],3.5,'riba',[0,0,0]],[[-.3,.05,4.5],3,'riba',[0,0,0]]];RUTBR[3]=['teman',[[-.1,.10,1.35],3.5,'riba',[0,0,0]],[[.3,.05,.80],3,'riba',[0,0,0]]];
  /* Hank: kerja injap di dinding kiri, jauh dari kerusi Dan */
  const H=RUTA.find(a=>a.k===0);H.p[3]=[-.06,.80,-5.38];H.p[4]=[-.16,.90,-4.78];
  /* Walt: turret ekor B-24 dengan kerusi; laluan ke ekor tinggi, jadi dia berjalan, bukan merangkak */
  const W=RUTA.find(a=>a.k===4);W.p=[[0,.93,10.58],[0,.74,10.08],[0,.45,9.42],[0,.68,8.80],[0,.72,8.20],[0,.70,7.50],[0,.67,6.90],[0,.63,6.10],[-.02,.56,5.20],[-.18,.50,4.30]];W.f=[-.30,-.40,-.45,-.48,-.53,-.55,-.58,-.62,-.67,-.70];W.s.rest=W.p.length-1;
  KRST[4].gun={p:[0,-.17,10.50],ry:Math.PI,po:'sit',s:.85,gk:4,mx:.18,fl:-.24};
  KRST[5].nose.p[2]=-9.59;
  WPIV.set(0,-2.52,-3.82);TAIL0=0;GLB.parkY=2.55;
  const b=document.querySelector('#turrets button[data-i="7"]');if(b)b.style.display='none';const tb=$('turrets');if(tb)tb.style.gridTemplateColumns='repeat(7,1fr)';}
lbSetup();
