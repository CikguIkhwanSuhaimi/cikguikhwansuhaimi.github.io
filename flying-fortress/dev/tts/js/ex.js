// Pengekstrak dialog: literal + template (dikembangkan), serpihan untuk slot, pengisi nama lapangan/nombor
const acorn=require('acorn'),walk=require('acorn-walk'),fs=require('fs');
const ord=fs.readFileSync('/home/claude/kubu/src/order.txt','utf8').split(/\s+/).filter(Boolean);
const src=ord.map(f=>fs.readFileSync('/home/claude/kubu/src/js/'+f+'.js','utf8')).join('\n;\n');
const ast=acorn.parse(src,{ecmaVersion:2022,allowReturnOutsideFunction:true});
const S=n=>src.slice(n.start,n.end);
const CREWN=['Hank','Jack','Zeke','Eddie','Walt','Frank','Ray','Dan'],WINGS=['Eagle','Falcon','Swallow','Hawk'];
const TNE=['Top','Ball','Left waist','Right waist','Tail','Chin','Cheek','Radio room'];
const KNOWN=new Set([...CREWN,...WINGS,'Pilot','Mustang','Navigator','Bombardier','Fortress 1','Air-Sea Rescue','You','Intercom','Control']);
const ALIAS={'Fortress 1':'Pilot','Air-Sea Rescue':'Mustang','Bombardier':'Frank','Navigator':'Ray','Intercom':'Dan'};
const spk=x=>{x=x.replace(/^(Sgt|Cpl|Pvt|Lt)\.\s*/,'').trim();return ALIAS[x]||x.split(' ')[0];};
// nama lapangan terbang kedua-dua teater
const AF=[];{const re=/GLA\('([^']+)'|\{nm:'([^']+)',x:/g;let m;while(m=re.exec(src))AF.push(m[1]||m[2]);}
const SLOT={t:'slot'},AFS={t:'af'};
const DECL={};walk.full(ast,n=>{if(n.type==='VariableDeclarator'&&n.id.type==='Identifier'&&n.init&&(n.init.type==='ObjectExpression'||n.init.type==='ArrayExpression'))DECL[n.id.name]=n.init;});
function strsIn(node){const r=[];let ok=true;walk.full(node,x=>{if(x.type==='Literal'&&typeof x.value==='string')r.push(x.value);if(x.type==='TemplateLiteral'&&x.expressions.length)ok=false;});return ok?r:null;}
function spkOf(e){const s=S(e);
  if(s==='owner.name')return WINGS;if(/^(g|gg|c|pg|r|owner)\.(name|full)$|^CREW\[\w+\]\.(name|full)$/.test(s))return CREWN;
  if(/^(T|w|wm|x|v|ws)\.name$|^wn$/.test(s))return WINGS;
  if(s==='sp')return['Navigator','Ray','Dan','Pilot'];return null;}
function V(e,depth=0){
  if(!e||depth>6)return SLOT;
  if(e.type==='Literal')return typeof e.value==='string'?[e.value]:[String(e.value)];
  if(e.type==='TemplateLiteral')return TL(e,depth);
  if(e.type==='CallExpression'&&S(e.callee)==='pick'&&e.arguments[0]&&e.arguments[0].type==='ArrayExpression'){let out=[];for(const el of e.arguments[0].elements){const v=V(el,depth+1);if(v===SLOT||v===AFS)return SLOT;out=out.concat(v);}return out;}
  if(e.type==='CallExpression'&&S(e.callee)==='pick'&&e.arguments[0]){const a=e.arguments[0];const id=a.type==='Identifier'?a.name:(a.type==='MemberExpression'&&a.object.type==='Identifier'?a.object.name:null);if(id&&DECL[id]){const r=strsIn(DECL[id]);if(r&&r.length&&r.length<200)return r.filter(x=>x.length>2&&!/^[a-z]+$/.test(x));}}
  if(e.type==='ConditionalExpression'){const a=V(e.consequent,depth+1),b=V(e.alternate,depth+1);if(!Array.isArray(a)||!Array.isArray(b))return SLOT;return a.concat(b);}
  if(e.type==='BinaryExpression'&&e.operator==='+'){const a=V(e.left,depth+1),b=V(e.right,depth+1);if(!Array.isArray(a)||!Array.isArray(b))return SLOT;return prod([a,b]);}
  if(e.type==='LogicalExpression'){const a=V(e.left,depth+1),b=V(e.right,depth+1);if(!Array.isArray(a)||!Array.isArray(b))return SLOT;return a.concat(b);}
  const s=S(e);if(/^TNE\[/.test(s))return TNE;
  const sp=spkOf(e);if(sp)return sp;
  if(/^(n|nm|a\.nm|af\.nm|A\.nm|z\.nm|f\.af\.nm)$/.test(s))return AFS;
  return SLOT;}
function prod(L){let r=[''];for(const l of L){const n=[];for(const a of r)for(const b of l){n.push(a+b);if(n.length>600)return SLOT;}r=n;}return r;}
function TL(t,depth){const parts=[];for(let i=0;i<t.quasis.length;i++){parts.push([t.quasis[i].value.cooked]);if(i<t.expressions.length){const v=V(t.expressions[i],depth+1);if(!Array.isArray(v))return v===AFS?AFS:SLOT;parts.push(v);}}return prod(parts);}
const FULL=new Set(),FRAG=new Set(),FILL=new Map();
const addLine=(sp,txt)=>{txt=txt.trim();if(!txt)return;FULL.add(JSON.stringify([spk(sp),txt]));};
function splitSpeaker(str,emp){const m=str.match(emp?/^([A-Z][A-Za-z\-]*(?: [0-9]|[ A-Za-z\-]*?)?): ([\s\S]*)$/:/^([A-Z][A-Za-z\-]*(?: [0-9]|[ A-Za-z\-]*?)?): ([\s\S]+)$/);if(m&&KNOWN.has(m[1]))return[m[1],m[2]];return null;}
// pecah template kepada serpihan di sekitar slot; tanda baca selepas slot digabung pada pengisi
function frags(sps,parts){ // parts: array of {s:string[]} | {slot:'af'|'slot'}
  for(const sp of sps){const S2=spk(sp);
    for(let i=0;i<parts.length;i++){const p=parts[i];if(p.slot)continue;
      for(let txt of p.s){if(i>0&&parts[i-1].slot){const m=txt.match(/^([.,!?:;]?)\s*/);const pun=m[1];if(parts[i-1].slot==='af'){FILL.set(S2+'|'+pun,1);}txt=txt.slice(m[0].length);}
        txt=txt.trim();if(i<parts.length-1&&parts[i+1].slot&&/\S$/.test(txt)===false)txt=txt.trim();
        if(txt.length>1)FRAG.add(JSON.stringify([S2,txt]));}}
    if(parts.some(p=>p.slot==='af'))FILL.set(S2+'|',1);
    if(parts.some(p=>p.slot==='slot'))FILL.set(S2+'|#',1);}}
function handleTemplate(t){
  // bentuk `${X}: ...` atau `Name: ...${}`
  let sps=null,startIdx=0,head=t.quasis[0].value.cooked;
  if(head===''&&t.expressions.length&&/^: /.test(t.quasis[1].value.cooked)){sps=spkOf(t.expressions[0]);if(!sps)return;startIdx=1;}
  else{const m=splitSpeaker(head,1);if(!m)return;sps=[m[0]];}
  const parts=[];
  for(let i=startIdx;i<t.quasis.length;i++){let q=t.quasis[i].value.cooked;if(i===startIdx)q=startIdx===1?q.replace(/^: /,''):splitSpeaker(q,1)[1];parts.push({s:[q]});
    if(i<t.expressions.length){const v=V(t.expressions[i]);if(v===TNE)parts.push({s:v,tne:1});else if(Array.isArray(v))parts.push({s:v});else parts.push({slot:v===AFS?'af':'slot'});}}
  if(sps===CREWN&&parts.some(p=>p.tne)){for(let ci=0;ci<8;ci++){for(const who of [CREWN[ci],'You']){const pp=parts.map(p=>p.tne?{s:[TNE[ci]]}:p);emit([who],pp);}}return;}
  emit(sps,parts);}
function emit(sps,parts){
  // gabung bahagian bersebelahan tanpa slot
  const P2=[];for(const p of parts){const L=P2[P2.length-1];if(L&&!L.slot&&!p.slot){const n=[];for(const a of L.s)for(const b of p.s){n.push(a+b);}L.s=n.length>600?n.slice(0,600):n;}else P2.push(p.slot?p:{s:p.s.slice()});}
  if(P2.every(p=>!p.slot)){for(const sp of sps)for(const x of P2[0].s)addLine(sp,x);}
  else frags(sps,P2);
}
walk.full(ast,n=>{
  if(n.type==='Literal'&&typeof n.value==='string'){const m=splitSpeaker(n.value);if(m&&!/\$\{/.test(n.value))addLine(m[0],m[1]);}
  else if(n.type==='TemplateLiteral'&&n.expressions.length){handleTemplate(n);}
  else if(n.type==='TemplateLiteral'){const m=splitSpeaker(n.quasis[0].value.cooked);if(m)addLine(m[0],m[1]);}
  else if(n.type==='BinaryExpression'&&n.operator==='+'&&n.left.type==='Literal'&&typeof n.left.value==='string'&&/^[A-Z][\w ]*: $/.test(n.left.value)){const sp=n.left.value.slice(0,-2);const v=V(n.right);if(Array.isArray(v))v.forEach(x=>addLine(sp,x));}
  // `${sp}: `+pick([...]) dan seumpamanya
  else if(n.type==='BinaryExpression'&&n.operator==='+'&&n.left.type==='TemplateLiteral'&&n.left.expressions.length===1&&n.left.quasis[0].value.cooked===''&&n.left.quasis[1].value.cooked===': '){
    const sps=spkOf(n.left.expressions[0]);if(!sps)return;const r=n.right;const els=(r.type==='CallExpression'&&S(r.callee)==='pick'&&r.arguments[0].type==='ArrayExpression')?r.arguments[0].elements:[r];
    for(const el of els){if(el.type==='Literal')sps.forEach(sp=>addLine(sp,el.value));else if(el.type==='TemplateLiteral'){const fake={quasis:[{value:{cooked:''}},{value:{cooked:': '+el.quasis[0].value.cooked}},...el.quasis.slice(1)],expressions:[n.left.expressions[0],...el.expressions]};handleTemplate(fake);}}}
});
const out=[...FULL].map(x=>JSON.parse(x)).concat([...FRAG].map(x=>JSON.parse(x)));
for(const k of FILL.keys()){const [sp,pun]=k.split('|');if(pun==='#'){for(let i=1;i<=12;i++){out.push([sp,String(i)]);}continue;}for(const a of AF)out.push([sp,a+pun]);}
const seen=new Set(),res=[];for(const x of out){const k=x[0]+'\u0001'+x[1];if(!seen.has(k)){seen.add(k);res.push(x);}}
fs.writeFileSync('/home/claude/tts/ex.json',JSON.stringify(res));fs.writeFileSync('/home/claude/tts/frag.txt',[...FRAG].join('\n'));
console.log('full',FULL.size,'frag',FRAG.size,'fill',FILL.size,'total',res.length,'AF',AF.length);
