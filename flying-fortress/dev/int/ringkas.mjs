// ringkaskan badan dan kepala rakyat (warna-bucu, kulit) ikut warna dan normal
import {MeshoptSimplifier as S} from '/home/claude/mo/node_modules/meshoptimizer/index.js';import fs from 'fs';await S.ready;
const J=JSON.parse(fs.readFileSync('rakyat.json')),D=(s,T)=>{const b=Buffer.from(s,'base64');return new T(b.buffer.slice(b.byteOffset,b.byteOffset+b.length));},E=a=>Buffer.from(a.buffer,a.byteOffset,a.byteLength).toString('base64');
const K={b_m:.42,b_m2:.42,b_e:.36,b_w:.40,h_m:.55,h_m2:.55,h_e:.55,h_w:.45,h_w2:.55};for(let i=0;i<10;i++)K['h_u'+i]=.6;
for(const k in K){const o=J[k],P=Float32Array.from(D(o.p,Int16Array),v=>v/8000),N=D(o.n,Int8Array),C=D(o.c,Uint8Array),I=Uint32Array.from(D(o.i,Uint16Array)),n=P.length/3,A=new Float32Array(n*6);for(let i=0;i<n;i++)for(let j=0;j<3;j++){A[i*6+j]=N[i*3+j]/127;A[i*6+3+j]=C[i*3+j]/255;}
 const [r,er]=S.simplifyWithAttributes(I,P,3,A,6,[.35,.35,.35,.9,.9,.9],null,Math.floor(I.length*K[k]/3)*3,.02,['Permissive']);
 const M=new Map(),L=[];const R=new Uint16Array(r.length);for(let i=0;i<r.length;i++){const v=r[i];if(!M.has(v)){M.set(v,L.length);L.push(v);}R[i]=M.get(v);}
 const pk=(s,T,w)=>{const a=D(s,T),b=new T(L.length*w);L.forEach((v,i)=>{for(let j=0;j<w;j++)b[i*w+j]=a[v*w+j];});return E(b);};
 o.p=pk(o.p,Int16Array,3);o.n=pk(o.n,Int8Array,3);o.c=pk(o.c,Uint8Array,3);if(o.s)o.s=pk(o.s,Uint8Array,5);o.i=E(R);console.log(k,I.length/3,'->',r.length/3,er.toFixed(4));}
fs.writeFileSync('rakyat.json',JSON.stringify(J));
