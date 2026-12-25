/* ---------- SEMANGAT DI PANGKALAN ----------
   PB.md: 'warm' misi lepas mudah, 'norm', 'low' misi lepas teruk, 'tense' sasaran berat menunggu, 'sad' kawan baru gugur.
   Bukan skrip: dikira daripada log misi lepas dan senarai sasaran yang sudah keluar. */
function pbMood(c){if(!c||c.over)return'norm';if((c.fallen||[]).some(f=>f.m===c.m))return'sad';if(c.offers&&c.offersM===c.m&&c.hard===c.m&&c.m>0)return'tense';
  const l=(c.log||[])[(c.log||[]).length-1];if(!l||l.m!==c.m)return'norm';if(!l.ok||l.l>=2||l.h>=45)return'low';return l.l===0&&(l.b>=50||l.rc)&&l.h<18?'warm':'norm';}
/* sasaran berat: yang paling jauh dan paling dijaga, atau usaha maksimum */
function pbHard(O){const M=Math.max(...TGT.map(t=>t.d));return O.some(o=>TGT[o.t].d>=Math.max(1.6,M*.82)||o.ev);}
const PBM={warm:{r:.30,q:138,tk:.80,lg:.45},norm:{r:.26,q:132,tk:.68,lg:.72},low:{r:.17,q:104,tk:.22,lg:2},tense:{r:.15,q:116,tk:.32,lg:2},sad:{r:.16,q:84,tk:0,lg:2}};
/* menulis surat atas papan di riba; berhenti untuk berfikir */
function pbWrite(a,dt,t){a._a=a._a||new THREE.Vector3();a._b=a._b||new THREE.Vector3();a.po='sit';a.le=.16;const w=(t*.052)%1,th=w>.62&&w<.84;
  if(!a.bd){const c=document.createElement('canvas');c.width=128;c.height=170;const g=c.getContext('2d');g.fillStyle=DE?'#e2dbc4':'#e9e3cf';g.fillRect(0,0,128,170);g.strokeStyle='#4a4c5c';g.lineWidth=1.6;for(let y=18;y<104;y+=11){g.beginPath();for(let x=12;x<(y>92?70:112);x+=3)g.lineTo(x,y+Math.sin(x*1.7+y)*1.8);g.stroke();}
    const G=a.bd=new THREE.Group(),b=new THREE.Mesh(new THREE.BoxGeometry(.25,.008,.33),new THREE.MeshLambertMaterial({color:0x6e4d2c})),p=new THREE.Mesh(new THREE.PlaneGeometry(.19,.255).rotateX(-Math.PI/2),new THREE.MeshLambertMaterial({map:new THREE.CanvasTexture(c)}));p.position.set(.008,.0052,0);G.add(b,p);PB.g.add(G);
    const q=a.pc=new THREE.Mesh(new THREE.CylinderGeometry(.0036,.0036,.15,8),new THREE.MeshLambertMaterial({color:0xa8842e}));PB.g.add(q);}
  orLoc(a,.0,.688,.35,a.bd.position);a.bd.rotation.set(.20,a.ry,0,'YXZ');
  const ln=((t*.11)%5|0),u=(t*.55)%1,x=-.065+.135*u,f=.315-.018*ln;
  a.hL=orLoc(a,-.120,.690,.34,a._b);
  if(th){a.hR=orLoc(a,.10,.745,.29,a._a);pbLk(a,a.p.x-Math.sin(a.ry-.25)*9,2.6,a.p.z-Math.cos(a.ry-.25)*9);}
  else{a.hR=orLoc(a,x+.028,.730+Math.sin(t*17)*.003,f,a._a);pbLk(a,a.bd.position.x,.65,a.bd.position.z);}
  a.G.updateMatrixWorld(true);const h=_pa.set(.055,-.300,-.055);a.B[6].localToWorld(h);PB.g.worldToLocal(h);const tip=th?orLoc(a,.05,.735,.39,_pbC):orLoc(a,x,.697,f+.03,_pbC),d=_pbP.subVectors(h,tip);if(d.lengthSq()>1e-5){d.normalize();a.pc.quaternion.setFromUnitVectors(PBY,d);a.pc.position.copy(tip).addScaledVector(d,.075);}}
const PBY=new THREE.Vector3(0,1,0);
/* berdoa: melutut, tangan bergenggam, kepala tunduk */
function pbPray(a,dt,t){a.po='kneel';a.nod=.30+.02*Math.sin(t*.8);pbLk(a,a.p.x-Math.sin(a.ry)*.9,.25,a.p.z-Math.cos(a.ry)*.9);a.hR=orLoc(a,.012,.80,.235,a._a||(a._a=new THREE.Vector3()));a.hL=orLoc(a,-.012,.80,.240,a._b||(a._b=new THREE.Vector3()));}
/* merenung kapal sendiri: lubang baru, enjin yang hampir tak balik */
function pbStare(a,dt,t){const w=(t*.035+a.id*.1)%1,q=PB.sq||[0,2.6,-7];if(w<.62){pbLk(a,q[0],q[1]+(w<.3?0:.7),q[2]+(w<.3?0:3));}else pbLk(a,a.p.x-Math.sin(a.ry)*1.2,.05,a.p.z-Math.cos(a.ry)*1.2);if(w<.5)orHip(a);else orFold(a);}
