(()=>{ /* semakan logik pangkalan menu: orang, anjing, barang, kapal */
const r=renderer.render;renderer.render=()=>{};const o=[],mn={},nm=A=>'k'+A.k+':'+((A.act&&A.act.name)||'');const V=new THREE.Vector3();
const pt=(A,b)=>{A.B[b].getWorldPosition(V);return PB.g.worldToLocal(V).clone();};
for(const md of[0,1,2,3,4]){camp=newCamp();camp.m=6;camp.kills=5;camp.crew[1]=newRook();const sad=md===1;if(md===2)camp.log=[{m:6,ok:true,l:3,b:60,h:9}];if(md===3){camp.offers=[{t:0}];camp.offersM=6;camp.hard=6;}if(md===4)camp.log=[{m:6,ok:true,l:0,b:80,h:3}];if(sad)camp.fallen=[{nm:'X',m:6,fate:'kia'}];saved=camp;PB.key='';PB.on=true;showMenu();if(!PB.on)pbOn();const T=sad?300:2400;let pen={},hd={};
 for(let i=0;i<T;i++){update(1/30);if(i%6)continue;const L=PB.A;for(let a=0;a<L.length;a++){const A=L[a],h=pt(A,2),c=pt(A,1);
   for(let b=a+1;b<L.length;b++){const B=L[b],d=Math.hypot(A.p.x-B.p.x,A.p.z-B.p.z);const k=nm(A)+'~'+nm(B);if(Math.abs(A.lift-B.lift)<.5&&d<.62)pen[k]=Math.min(pen[k]||9,d);}
   for(const q of PB.ob){const d=Math.hypot(A.p.x-q[0],A.p.z-q[1]);if(A.path.length&&d>.02&&d<q[2]+.12&&!(Math.abs(A.ownx-q[0])<.01))pen[nm(A)+' jalan dekat barang '+q.map(x=>x.toFixed(1))]=d.toFixed(2);}
   const D=PB.dog,d=Math.hypot(A.p.x-D.p.x,A.p.z-D.p.z);if(d<.42)pen[nm(A)+' ~ anjing']=Math.min(pen[nm(A)+' ~ anjing']||9,d);
   if(i%60===0){for(const [n,p,g] of[['kepala',h.clone().setY(h.y+.12),.10],['dada',c.clone().setY(c.y+.2),.13]])for(const dr of[[1,0,0],[-1,0,0],[0,0,-1],[0,0,1],[0,1,0]]){const q=pbHit([p.x,p.y,p.z],dr,g);if(q)pen[nm(A)+' '+n+' ke kapal']=Math.min(pen[nm(A)+' '+n+' ke kapal']||9,q.d);}
     if(/pbEngine|pbWheel/.test(nm(A))&&A.iR>.9){const f=A.far||[0,0];hd[nm(A)]=Math.max(hd[nm(A)]||0,f[0],f[1]);}
     if(A.iR>.9&&A.far&&A.far[1]>.06)hd[nm(A)+' tgn kanan tak sampai']=A.far[1].toFixed(2);if(A.iL>.9&&A.far&&A.far[0]>.06)hd[nm(A)+' tgn kiri tak sampai']=A.far[0].toFixed(2);}}}
 o.push((sad?'BERKABUNG ':'BIASA ')+L2(PB.A.map(nm)),' tembus: '+JSON.stringify(pen),' tangan: '+JSON.stringify(hd));}
function L2(x){return x.join(' ');}renderer.render=r;return o.join('\n');})()
