const fs=require('fs');const s=fs.readFileSync('/home/claude/kubu/src/js/chat2.js','utf8');
const a=s.indexOf('/*CH2-BEGIN*/'),b=s.indexOf('/*CH2-END*/');const CH2=eval('('+s.slice(a+13,b).replace(/^\s*const CH2=/,'').replace(/;\s*$/,'')+')');
const E=x=>typeof x==='string'?x:x[0],G=x=>typeof x==='string'?null:x[1];
const out={us:[],de:[]};
for(const f of ['us','de']){const C=CH2[f],sps=Object.keys(C.op);const add=(sp,x)=>out[f].push([sp,E(x),G(x)]);
  for(const sp of sps){C.op[sp].forEach(x=>add(sp,x));C.cl[sp].forEach(x=>add(sp,x));
    for(const k in C.body)C.body[k].forEach(x=>add(sp,x));C.pre.forEach(x=>add(sp,x));C.post.forEach(x=>add(sp,x));C.pl.forEach(x=>add(sp,x));}
  CH2.fix[f].forEach(([sp,e,d])=>out[f].push([sp,e,d]));}
fs.writeFileSync('lines.json',JSON.stringify(out));console.log(out.us.length,out.de.length);
