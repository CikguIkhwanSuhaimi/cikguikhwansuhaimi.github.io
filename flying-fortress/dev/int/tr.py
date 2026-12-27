import json,sys
fac,c=sys.argv[1],sys.argv[2];b=[]
b.append(['menu',"return ''"])
b.append(['boot',"window.__n=5;showBoot();return document.querySelectorAll('.trc').length"])
b.append(['mula',"""window.__n=2;
window.HID=()=>TRN.hE?(TRN.hE.id||TRN.hE.textContent||'?'):'-';
window.VISB=()=>{const h=TRN.hE;if(!h)return'';const r=h.getBoundingClientRect(),t=$('trn').getBoundingClientRect();return (r.width<2?'TAK NAMPAK ':'')+(r.left<t.right&&r.right>t.left&&r.top<t.bottom&&r.bottom>t.top?'TINDIH ':'');};
window.CLK=h=>{if(!h)return;const o={bubbles:true,pointerId:1};try{h.dispatchEvent(new PointerEvent('pointerdown',o));}catch(e){}h.click();h.dispatchEvent(new PointerEvent('pointerup',o));};
window.AIMB=(lead)=>{const s=TRN.sl;if(!s&&!TRN.f)return;const T=s?s.p.clone():TRN.f.m.position.clone();if(s&&lead){const d=s.q.clone().sub(s.p).normalize();T.addScaledVector(d,(s.rx>5?36:0)*T.length()/720);}else if(!s){T.addScaledVector(TRN.f.vel||TRN.f.v||new THREE.Vector3(),T.length()/720);}const C=camera.position,x=T.x-C.x,y=T.y-C.y,z=T.z-C.z,yw=Math.atan2(-x,-z),p=Math.atan2(y,Math.hypot(x,z))+(T.length()/720)*.007;userYaw=angD(yw,TURRETS[cur].b);userPitch=p;};
/* pemain tiruan: buat apa yang jurulatih suruh */
window.BOT=(n)=>{const r=renderer.render;renderer.render=()=>{};let clk=0;const j=TRN.i,run=TRN.run;for(let q=0;q<n;q++){if(!TRN.on||window.__st!==undefined&&RG.st===__st)break;const S=TRN.S[TRN.i];clk++;
 if(!TRN.ok&&S){const id=TRN.hE&&TRN.hE.id;
  if(TRN.c==='gun'||TRN.c==='crew'){AIMB(1);const f=/FIRE|BURST|LEAD|HIT THE|LIVE/.test(S.t);const want=f&&(!/LIVE/.test(S.t)||TRN.f&&TRN.f.m.position.length()<620)&&(clk%50)<22;if(want!==firing){firing=want;}if((!f||id==='rld'||id==='clr')&&TRN.hE&&id!=='fire'&&clk%25===24)CLK(TRN.hE);}
  else if(TRN.c==='ditch'){if(id==='wtbtn'&&clk%20===19)CLK(TRN.hE);if(WT.on&&!WT.j&&clk%30===29){const q=WTI.find(z=>!WT.out[z[0]]);wtStart(q[0],2,0);}if(WT.j&&WT.j.ph==='swing'&&wtGood())wtHeave();}
  else if(TRN.c==='storm'){if(id==='utbtn'&&clk%20===19)CLK(TRN.hE);if(UT.on&&UT.id==='ant')UT.dn=RB.an.tn>.75?'':UT.dn||RB.an.tn<.3?'reel':'';if(UT.on&&UT.id==='fld'&&clk%40===39&&!RB.C.ak){const F=RB.C.F,i=F.findIndex(f=>f.kn&&f.w==='open'),j=F.findIndex(f=>!f.kn);if(i>=0&&TRN.i>4)utDn('go'+i);else if(j>=0)utDn('ask'+j);}}
  else if(TRN.c==='hung'){if(id==='utbtn'&&clk%20===19)CLK(TRN.hE);if(UT.on&&hbAt()){if(HB.ph==='pin'&&hbWin())hbPin();else if(HB.ph==='free'){if(HB.L>.72){hbPry();}else HB.h=true;}else if(HB.ph==='let'&&clk%30===29&&!hbBad())hbLet();}}
  else if(TRN.c==='eng'){if(id==='egbtn'&&clk%20===19)CLK(TRN.hE);else if(JU.on&&TRN.hE&&clk%40===39)CLK(TRN.hE);else if(JU.on&&/OWN/.test(S.t)&&clk%60===59){const b=EGI[0];if(JU.xa>=0)juPress('xf',-1);else{JU.sel=b;if(P.e[b]>0)juPress('ft',b);else juPress('bt',b);}}}
  else if(TRN.c==='nav'){if(!NV.on){if(clk%20===19&&$('nvbtn').style.display!=='none')CLK($('nvbtn'));}else if(NV.st<3){const s=NV.st===1?NV.A:NV.B,e=nvHalf(s.b-NV.a[NV.st-1]);NV.a[NV.st-1]+=clamp(e,-.02,.02);if(Math.abs(e)<.012&&clk%30===29)CLK($('nvgo'));}else if(NV.st===3){NV.h=Math.atan2(NV.wp.x-NV.F.x,NV.wp.y-NV.F.y)+.03;if(clk%50===49)CLK($('nvgo'));}else if(clk%60===59)CLK($('nvgo'));}
  else if(TRN.c==='radio'){TRN.bot=1;if(id==='rgbtn'&&clk%20===19&&$('rgbtn').style.display!=='none')CLK(TRN.hE);if(id==='cdbtn'&&clk%20===19)CLK(TRN.hE);if(CDF.on&&clk%30===29){const w=CDF.rows[CDF.at].c;if(CDF.s.length<2)cdPick(w[CDF.s.length]);else CLK($('cdgo'));}const J=RG.j;if(RG.on&&J){if(RG.st===1){RG.dg=Math.abs(RG.f-J.f)>4;RG.f+=clamp(J.f-RG.f,-14,14);}else if(RG.st===2&&clk%40===39){const B=[...$('rgo').children];CLK(B.find(x=>x.dataset.l===J.w[RG.pos]));}
     else if(RG.st===3){const m=RGM[J.w[RG.pos]],w=RG.seq.length;window.__kt=(window.__kt||0)+1;if(RG.kd>0){if(RG.kd>(m[w]==='.'?.1:.4)){rgKey(false);__kt=0;}}else if(w<m.length&&__kt>6&&m.startsWith(RG.seq))rgKey(true);}}}
  else{if(id==='bsbtn'&&clk%20===19&&$('bsbtn').style.display!=='none')CLK(TRN.hE);if(BS.on&&!bombDropped&&clk%24===0){const F=bsRad(),dep=Math.hypot(BS.A.x,ground.position.y,BS.A.z),mp=2*dep*Math.tan(BSF/2*Math.PI/180)/(2*F),ex=tgtG.position.x-BS.A.x+rnd(-9,9),ez=tgtG.position.z-BS.A.z+rnd(-9,9);window.__d=[ex/mp*SENS()/6,ez/mp*Math.max(.35,Math.cos(BS.ang))*SENS()/6,6];}if(window.__d&&__d[2]-->0){userYaw+=__d[0];userPitch+=__d[1];}}}
 else firing=false;
 update(1/30);if(TRN.i!==j&&!window.__run)break;}renderer.render=r;};
window.ST=()=>TRN.on?'run'+TRN.run+' i'+TRN.i+' '+$('trt').textContent+' | '+$('trx').textContent+' | p'+(TRN.p||0).toFixed(2)+' hi '+HID()+' '+VISB()+' h'+(TRN.h||0)+' shots'+stats.shots+' hits'+stats.hits+' kill'+stats.kills+(TRN.c==='bomb'?' bt'+bombT.toFixed(1)+' '+JSON.stringify(BS.res):''):'TAMAT '+$('card').innerText.slice(0,120).replace(/\\n/g,' / ');
document.querySelector('.trc[data-c=%s]').click();document.querySelector('#card .trw.on .trgo').click();return ST()""".replace("[data-c=%s]","[data-c="+c+"]")])
for i in range(int(sys.argv[3])):b.append(['k%d'%i,"window.__n=1;BOT(1500);const o=ST();return o" if i%2 else "window.__n=12;return ST()"])
json.dump(b,open('/tmp/tr.json','w'))
