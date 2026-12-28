/* ================= BORNEO 1944-45: B-24D LIBERATOR SEBAGAI KAPAL SENDIRI (LBR) =================
   Badan: lbgeo.json (dev/int/lb.py) dalam rangka kru yang sama; dalaman intlbgeo.json (dev/int/gen_lb.py). Turret atas, bola dan waist jatuh tepat pada kedudukan B-24 sebenar;
   hidung dan ekor digeser ikut zon. B-24 tiada senapang radio di bumbung (GOFF 7): Dan kekal di meja. */
function lbSetup(){if(!LB4)return;const A=RUTA.find(a=>a.k===7);A.s.win=A.s.desk;A.T=A.T.filter(t=>t[0]!=='win');KRST[7].win=KRST[7].desk;KRG[7]=KRR[7];
  /* Walt: turret ekor B-24 dengan kerusi; laluan ke ekor tinggi, jadi dia berjalan, bukan merangkak */
  const W=RUTA.find(a=>a.k===4);W.p=[[0,.93,10.58],[0,.74,10.08],[0,.45,9.42],[0,.68,8.80],[0,.72,8.20],[0,.70,7.50],[0,.67,6.90],[0,.63,6.10],[-.02,.56,5.20],[-.18,.50,4.30]];W.f=[-.30,-.40,-.45,-.48,-.53,-.55,-.58,-.62,-.67,-.70];W.s.rest=W.p.length-1;
  KRST[4].gun={p:[0,-.17,10.50],ry:Math.PI,po:'sit',s:.85,gk:4,mx:.18,fl:-.24};
  KRST[5].nose.p[2]=-9.59;
  WPIV.set(0,-2.52,-3.82);TAIL0=0;GLB.parkY=2.55;
  const b=document.querySelector('#turrets button[data-i="7"]');if(b)b.style.display='none';const tb=$('turrets');if(tb)tb.style.gridTemplateColumns='repeat(7,1fr)';}
lbSetup();
