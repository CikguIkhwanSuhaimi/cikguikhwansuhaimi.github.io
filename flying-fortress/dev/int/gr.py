import json
exec(open('/tmp/ls.py').read().split('\nC=[')[0])
H="""window.PE=(t,e,x,y)=>{(e||window).dispatchEvent(new PointerEvent(t,{bubbles:true,cancelable:true,pointerId:5,clientX:x,clientY:y}));};
window.GR=s=>{const e=$('utp').querySelector(s);if(!e)return null;const r=e.getBoundingClientRect();return{e,x:r.left+r.width/2,y:r.top+r.height/2,p:e.parentNode.getBoundingClientRect(),w:r.width};};
window.CIR=(s,rate,done)=>{let g=GR(s),a=-1.57;PE('pointerdown',g.e,g.x+30*Math.cos(a),g.y+30*Math.sin(a));let n=0;for(;n<900&&!done();n++){a+=rate()*6.283/30;PE('pointermove',null,g.x+30*Math.cos(a),g.y+30*Math.sin(a));STPX(1/30,CLRX);}PE('pointerup',null,g.x,g.y);return (n/30).toFixed(1);};
window.DRG=(s,dx,dy,t,rel=1)=>{const g=GR(s),n=Math.max(1,Math.round(t*30));PE('pointerdown',g.e,g.x,g.y);for(let i=1;i<=n;i++){PE('pointermove',null,g.x+dx*i/n,g.y+dy*i/n);STPX(1/30,CLRX);}if(rel)PE('pointerup',null,g.x+dx,g.y+dy);return g;};
window.setPointerCapture=0;"""
G="renderer.render=()=>{};";R="$('fade').style.opacity=0;renderer.render=_rr;"
V=lambda t:[t+" gambar"]
C=[["s",S.replace("window.LOGX=[];","window.LOGX=[];"+H.replace("\n",""))],
["bolt",B+"STPX(6,CLRX);rutStart(RUTA.findIndex(a=>a.k===2));STPX(3,CLRX);RWT.lk.fill(0);RWT.gf[2]=.9;STPX(.3,CLRX);utOpen();STPX(2,CLRX);const g=GR('.hnd');DRG('.hnd',g.p.width-g.w,0,.3);STPX(.3,CLRX);const n0=RWT.gn;DRG('.hnd',g.p.width-g.w,0,1.4);STPX(.4,CLRX);DRG('.hnd',(g.p.width-g.w)*.6,0,.7,0);"+R+"return [UT.id,n0,RWT.gn,RWT.L.toFixed(2)]"],
["bolt2",G+"PE('pointerup',null,0,0);STPX(.5,CLRX);const g=GR('.hnd');for(let i=0;i<4&&UT.on;i++){DRG('.hnd',g.p.width-g.w,0,1.2);STPX(.4,CLRX);}return [UT.on,RWT.gf[2]]"],
["belt",G+"RWT.lk[2]=.8;RWT.lb[2]=1;STPX(.3,CLRX);utOpen();STPX(8,CLRX);const i=RWT.ls.findIndex(Boolean),v=RWT.ls[i];DRG('[data-a=r'+(i?0:1)+']',0,30,.2);const a=RWT.ls.join('');DRG('[data-a=r'+i+']',0,-30*v,.2);const b=RWT.ls.join('');DRG('[data-a=r'+i+']',0,30*v,.2,1);"+R+"return [UT.id,a,b,RWT.ls.join('')]"],
["kipas",G+"utOff();RWT.cp=.8;rutStart(RUTA.findIndex(a=>a.k===EGK));STPX(4,CLRX);RWT.ii=-1;utOpen();STPX(1,CLRX);const w=()=>{const g=GR('.lvr');return g.p.width-g.w;};DRG('.lvr',w()*.76,0,.8);STPX(1.6,CLRX);"+R+"return [UT.id,RWT.tg.toFixed(2),RWT.L.toFixed(2),RWT.hz.toFixed(2),RWT.fw]"],
["kipas2",G+"const w=()=>{const g=GR('.lvr');return g.p.width-g.w;};let t=0;for(let q=0;q<12&&UT.on;q++){if(RWT.fw)DRG('.lvr',-w(),0,.4);else if(RWT.tg<.5)DRG('.lvr',w()*.76,0,.6);STPX(1,CLRX);t++;}return [UT.on,RWT.cp,t]"],
["pin",G+"if(DE)return 'x';RWT.pd=1;rs=sT*.35;rutStart(RUTA.findIndex(a=>a.k===RGK));STPX(5,CLRX);RG.j=null;RWT.pins=0;RWT.tp=null;utOpen();STPX(9,CLRX);DRG('[data-a=t0]',0,60,.3);DRG('[data-a=t2]',10,20,.2);const p=RWT.pins;DRG('[data-a=t1]',10,30,.2,0);"+R+"return [UT.id,p]"],
["aras",G+"PE('pointerup',null,0,0);utOff();rutStart(RUTA.findIndex(a=>a.k===5));rs=sT*.5;STPX(3,CLRX);RWT.lv=0;RWT.lx=.7;RWT.ly=-.6;utOpen();STPX(2,CLRX);const a=CIR('[data-a=kx]',()=>-1,()=>RWT.lx<.02);"+R+"return [UT.id,a,RWT.lx.toFixed(2)]"],
["aras2",G+"const b=CIR('[data-a=ky]',()=>1,()=>RWT.ly>-.02);STPX(2.4,CLRX);return [b,UT.on,RWT.lv]"],
["antena",G+"rutStart(RUTA.findIndex(a=>a.k===RGK));RB.an={u:1,tn:0,sl:0,ai:99,wk:0,bad:0};RB.need=true;RWT.pd=0;RWT.pins=99;RG.j=null;STPX(4,CLRX);utOpen();STPX(2,CLRX);const a=CIR('.crk',()=>.95,()=>RB.an.u<.45);"+R+"return [UT.id,a,RB.an.u.toFixed(2),RB.an.tn.toFixed(2),RB.an.bad]"],
["antena laju",G+"const u=RB.an.u,a=CIR('.crk',()=>2.4,()=>RB.an.bad>0);const bd=RB.an.bad,uu=RB.an.u;STPX(2,CLRX);const c=CIR('.crk',()=>.95,()=>!RB.need);return [u.toFixed(2),a,bd,uu.toFixed(2),c,RB.need]"]]
P=lambda a,n,h,g:"for(let i=0;i<%d&&UT.on;i++){UT.pd=1;utDn('%s');STPX(%s,CLRX);UT.pd=0;utUp();STPX(%s,CLRX);}"%(n,a,h,g)
C+=[["pad bolt",G+"utOff();rutStart(RUTA.findIndex(a=>a.k===2));STPX(3,CLRX);RWT.lk.fill(0);RWT.gf[2]=.9;STPX(.3,CLRX);utOpen();STPX(1,CLRX);"+P('blt',6,2,.5)+"return UT.on"],
["pad kipas",G+"RWT.cp=.8;rutStart(RUTA.findIndex(a=>a.k===EGK));STPX(4,CLRX);RWT.ii=-1;utOpen();STPX(1,CLRX);"+P('prp',12,1.5,2)+"return [UT.on,RWT.pi]"],
["pad aras",G+"utOff();rutStart(RUTA.findIndex(a=>a.k===5));rs=sT*.5;STPX(3,CLRX);RWT.lv=0;RWT.lx=.7;RWT.ly=-.6;utOpen();STPX(1,CLRX);"+P('kx',1,1.6,.1)+P('ky',1,1.4,2.6)+"return [UT.on,RWT.lv]"],
["pad antena",G+"rutStart(RUTA.findIndex(a=>a.k===RGK));RB.an={u:1,tn:0,sl:0,ai:99,wk:0,bad:0};RB.need=true;RWT.pd=0;RWT.pins=99;RG.j=null;STPX(4,CLRX);utOpen();STPX(1,CLRX);"+P('reel',14,1.2,.8)+"return [UT.on,RB.an.bad]"]]
json.dump(C,open('/tmp/gr.json','w'))
