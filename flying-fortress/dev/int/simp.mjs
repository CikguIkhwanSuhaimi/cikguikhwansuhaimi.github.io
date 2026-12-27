import {MeshoptSimplifier as S} from '/home/claude/mo/node_modules/meshoptimizer/index.js';import fs from 'fs';await S.ready;
const [,,inp,out]=process.argv,J=JSON.parse(fs.readFileSync(inp));const R={};
for(const j of J){const P=new Float32Array(j.p),n=P.length/3,A=new Float32Array(n*5);for(let i=0;i<n;i++){A[i*5]=j.n[i*3];A[i*5+1]=j.n[i*3+1];A[i*5+2]=j.n[i*3+2];A[i*5+3]=j.u[i*2];A[i*5+4]=j.u[i*2+1];}
 const I=new Uint32Array(j.i);for(const [k,t,e] of j.out){let [r,er]=S.simplifyWithAttributes(I,P,3,A,5,[j.wn,j.wn,j.wn,j.wu,j.wu],null,t*3,e,j.flags||['Permissive','Prune']);R[k]=Array.from(r);console.log(k,I.length/3,'->',r.length/3,'ralat',er.toFixed(4));}}
fs.writeFileSync(out,JSON.stringify(R));
