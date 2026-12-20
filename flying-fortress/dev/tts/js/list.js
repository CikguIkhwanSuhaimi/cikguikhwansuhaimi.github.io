const acorn=require('acorn'),walk=require('acorn-walk'),fs=require('fs');
const ord=fs.readFileSync('/home/claude/kubu/src/order.txt','utf8').split(/\s+/).filter(Boolean);
const src=ord.map(f=>fs.readFileSync('/home/claude/kubu/src/js/'+f+'.js','utf8')).join('\n;\n');const ast=acorn.parse(src,{ecmaVersion:2022,allowReturnOutsideFunction:true});
const S=n=>src.slice(n.start,n.end);const cnt={};
walk.full(ast,n=>{if(n.type==='TemplateLiteral'&&n.expressions.length&&n.quasis[0].value.cooked===''&&/^: /.test(n.quasis[1].value.cooked)){const k=S(n.expressions[0]);cnt[k]=(cnt[k]||0)+1;}});
console.log(cnt);
