import re,json,sys
fac=sys.argv[1];KS=json.loads(sys.argv[2]);O=sys.argv[3]
JS='''window.requestAnimationFrame=()=>0;const W=new THREE.Group();scene.add(W);const OUT={};const V=(...a)=>new THREE.Vector3(...a),H=(A,r,l)=>{A.hR=r?orLoc(A,...r,V()):null;A.hL=l?orLoc(A,...l,V()):null;};
const PZ=[['stand',A=>{}],['hip',A=>orHip(A)],['fold',A=>orFold(A)],
['guideA',A=>{H(A,[.40,1.92,.10],[-.40,1.92,.10]);A.lk=V(0,3,-20);}],['guideB',A=>{H(A,[.24,1.72,.34],[-.24,1.72,.34]);A.lk=V(0,3,-20);}],
['waveA',A=>{H(A,[.44,1.96,.06]);A.lk=V(0,5,-20);}],['waveB',A=>{H(A,[.16,2.02,.10]);A.lk=V(0,5,-20);}],
['point',A=>{orHip(A);A.hR=orLoc(A,.16,1.72,.60,V());A.lk=V(1,5,-8);}],
['kneelA',A=>{A.po='kneel';H(A,[.14,.70,.52],[-.13,.56,.48]);A.lk=V(0,.5,-.8);}],['kneelB',A=>{A.po='kneel';H(A,[.04,.54,.56],[-.13,.58,.47]);A.lk=V(0,.5,-.8);}],
['reachA',A=>{H(A,[.17,1.98,.30],[-.14,1.82,.36]);A.lk=V(0,3.2,-1.6);}],['reachB',A=>{H(A,[.05,1.86,.38],[-.14,1.82,.36]);A.lk=V(0,3.2,-1.6);}],
['carry',A=>H(A,[.20,1.02,.36],[-.20,1.02,.36])],['sit',A=>{A.po='sit';H(A,[.17,1.02,.42],[-.17,1.02,.42]);}]];
for(let i=0;i<8;i++)PZ.push(['w'+i,A=>{A.v=1.25;A.h=i/8*Math.PI*2;A.walk=1;}]);
for(const k of __KS__){const R=OUT['k'+k]={names:PZ.map(p=>p[0]),P:[]};
for(const[n,f]of PZ){const A=orMk(W,k,__O__);A.S=1;A.id=0;A.po='stand';ORG.T=0;f(A);const h=A.h,v=A.v;for(let i=0;i<80;i++){if(A.walk){A.h=h;A.v=v;A.p.set(0,0,0);A.ry=0;A.path=[[0,-9]];}orStep(A,A.walk&&i>70?.0001:1/30);}
 A.G.updateMatrixWorld(true);W.updateMatrixWorld(true);const wi=W.matrixWorld.clone().invert(),P=[],C=[],I=[],x=V();A.G.traverse(m=>{if(!m.isMesh)return;let q=m,vis=true;while(q&&q!==W){if(!q.visible)vis=false;q=q.parent;}if(!vis||m===A.sh||m.geometry.type==='PlaneGeometry')return;const g=m.geometry,p=g.attributes.position,c=g.attributes.color,b=P.length/3,mt=Array.isArray(m.material)?m.material[0]:m.material,k=mt.color||{r:1,g:1,b:1};for(let i=0;i<p.count;i++){x.fromBufferAttribute(p,i);if(m.isSkinnedMesh)m.boneTransform(i,x);x.applyMatrix4(m.matrixWorld).applyMatrix4(wi);P.push(+x.x.toFixed(4),+x.y.toFixed(4),+x.z.toFixed(4));C.push(...(c?[c.getX(i)*k.r,c.getY(i)*k.g,c.getZ(i)*k.b]:[k.r,k.g,k.b]).map(v=>+v.toFixed(3)));}if(g.index)for(let i=0;i<g.index.count;i++)I.push(b+g.index.getX(i));else for(let i=0;i<p.count;i++)I.push(b+i);});
 R.P.push(P);if(!R.C){R.C=C;R.I=I;}W.remove(A.G);}}
window.OUTJ=JSON.stringify(OUT);return Object.keys(OUT).map(k=>k+':'+OUT[k].I.length/3+' '+[...new Set(OUT[k].P.map(p=>p.length))]).join(' | ');'''.replace('__KS__',sys.argv[2]).replace('__O__',O)
s=open('/home/claude/t/mz.py').read()
s=s.replace("fac=sys.argv[1];CS=json.load(open(sys.argv[2]));W0,H0=(int(sys.argv[3]),int(sys.argv[4])) if len(sys.argv)>4 else (412,860)","fac=FAC;W0,H0=400,400;CS=[]")
a=s.index("        n=len(CS)");b=s.index("asyncio.run(m())")
s=s[:a]+"        print(await ev('(()=>{'+JS+'})()'));open(f'/home/claude/m6/pose_{fac}.json','w').write(await g.evaluate('window.OUTJ'));print(E)\n        await b.close()\n"+s[b:]
exec(compile(s,'x','exec'),{'FAC':fac,'JS':JS,'__name__':'__main__'})
