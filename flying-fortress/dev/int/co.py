import json,sys
c=sys.argv[1];n=int(sys.argv[2])
b=[['mula',"""window.__n=3;$('tfade').style.display='none';window.R0=renderer.render;
window.U=n=>{renderer.render=()=>{};for(let i=0;i<n;i++)update(1/30);renderer.render=R0;};
window.TAP=e=>e&&gpTap(e);
window.DRG=(e,x0,y0,x1,y1)=>{const r=e.getBoundingClientRect(),s=Math.min(r.width,r.height)/2,X=x=>r.left+r.width/2+x*s,Y=y=>r.top+r.height/2+y*s;e.dispatchEvent(new PointerEvent('pointerdown',{pointerId:5,clientX:X(x0),clientY:Y(y0),bubbles:true}));if(x1!==undefined)e.dispatchEvent(new PointerEvent('pointermove',{pointerId:5,clientX:X(x1),clientY:Y(y1),bubbles:true}));};
window.UP=()=>$('mdc').dispatchEvent(new PointerEvent('pointerup',{pointerId:5,bubbles:true}));
window.ACTB=k=>{const c=TRN.c;if(c==='eng'){if(!JU.on){if(k%15===5)TAP($('egbtn'));return;}if(k%20!==7||JU.q)return;const S=TRN.S[TRN.i].t;if(S==='ON YOUR OWN'){const i=EGI[0];if(P.fire[i]){if(JU.sel!==i)TAP($('egd').firstChild);else TAP(P.e[i]>0?$('egs'):$('ege'));}else TAP($('egl'));}else TAP(TRN.S[TRN.i].hi&&TRN.S[TRN.i].hi());}
 else if(c==='med'){if(!MD.on){if(k%10===5&&$('mdbtn').style.display==='block')TAP($('mdbtn'));return;}const e=$('mdc');if(MD.H.w){if(MD.ph===0){const w=mdWound(MD.t+.03);DRG(e,w[0],w[1]);}else if(MD.ph===1){window.an=(window.an||0)+.35;MD.tn=performance.now()-33;if(!MD.dn)DRG(e,Math.cos(an)*.8,Math.sin(an)*.8);else{const r=e.getBoundingClientRect(),s=Math.min(r.width,r.height)/2;e.dispatchEvent(new PointerEvent('pointermove',{pointerId:5,clientX:r.left+r.width/2+Math.cos(an)*.8*s,clientY:r.top+r.height/2+Math.sin(an)*.8*s,bubbles:true}));}}else{if(k%12===0){DRG(e,0,.5,.66*1.25,.5);UP();}}}
   else{if(MD.ph===0){if(k%12===0){DRG(e,MD.hx,MD.hy,.55,-.1);UP();}}else{window.an=(window.an||0)+.3;MD.dn=true;mdTurn(an%6.28>3.14?an%6.28-6.28:an%6.28);}}}
 else if(c==='obs'){if(!OV.on){if(k%15===5)TAP($('obbtn'));return;}if(k%20!==7||!TRN.kd||k<120)return;const kd=TRN.kd;if(OV.sel!==TRN.wi)TAP($('obs').children[TRN.wi]);else if(OV.wh!==kd)TAP(document.querySelector('#obw [data-w='+kd+']'));else if(kd==='down'&&OV.ch!==TRN.ch)TAP($('obp'));else TAP($('obgo'));}};
showBoot();document.querySelector('.trc[data-c=@@]').click();return TRN.c+' '+TRN.S.length""".replace("@@",c)]]
for i in range(n):
    b.append(['l%d'%i,"window.__n=1;const j=TRN.i,t0=TRN.tm;let k=0;if(!TRN.on)return 'TAMAT '+document.querySelector('.trr')?.innerText.replace(/\\n/g,' | ');while(TRN.on&&TRN.i===j&&k<1500){ACTB(k);U(1);k++;}return TRN.on?(TRN.i===j?'TERSANGKUT ':'')+'dari '+j+' ke '+TRN.i+' '+$('trt').textContent+' k'+k+' no='+TRN.no+' run '+document.body.className:'SIAP'"])
    b.append(['p%d'%i,"window.__n=1;if(!TRN.on)return;const j=TRN.i;for(let k=0;k<60&&TRN.on&&TRN.i===j;k++){if(k<45)ACTB(k%45);U(1);}return ''"])
json.dump(b,open('/tmp/co.json','w'))
