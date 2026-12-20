const fs=require('fs');const src=fs.readFileSync('/home/claude/kubu/src/js/de.js','utf8');
const a=src.indexOf('const DESLOT'),b=src.indexOf('/* ---- turret');
const DE=true;const CREW=['Willi','Otto','Hans','Heinz','Ernst','Karl','Fritz','Paul'].map((n,i)=>({name:n,full:['Uffz. ','Fw. ','Gefr. ','Gefr. ','Uffz. ','Lt. ','Gefr. ','Uffz. '][i]+n}));
eval(src.slice(a,b)+';global.deTx=deTx;');
const C=JSON.parse(fs.readFileSync('/home/claude/tts/corpus_full.json','utf8'));
const out=[],seen=new Set();
for(const [sp,t] of C){const full=deTx(sp+': '+t);const m=full.match(/^([^:]{1,24}):\s*(.*)$/);if(!m)continue;
  let s=m[1].replace(/^(Sgt|Cpl|Pvt|Lt|Uffz|Fw|Ofw|Gefr|Oblt|Hptm)\.\s*/,'').trim();const k=s+'|'+m[2];if(seen.has(k))continue;seen.add(k);out.push([s,m[2],sp]);}
fs.writeFileSync('dcorp.json',JSON.stringify(out));
const cnt={};out.forEach(x=>cnt[x[0]]=(cnt[x[0]]||0)+1);console.log(out.length,cnt);
