s=open('sqv.py').read();i=s.index('        await adv(3);await ev("sqShips[1]');j=s.index("print(E or 'NO PAGE")
s=s[:i]+'''        await adv(1)
        r=await ev("""(()=>{const b=bomber.children.filter(o=>o.isMesh&&o.geometry.attributes.position.count>8000)[0],g=b.geometry,M=Array.isArray(b.material)?b.material:[b.material];const out={p:Array.from(g.attributes.position.array).map(v=>+v.toFixed(4)),i:Array.from(g.index.array),gr:g.groups.map(q=>[q.start,q.count,M[q.materialIndex].transparent?1:0])};
          if(DE&&HE.int){const h=HE.int.g;out.ip=Array.from(h.attributes.position.array).map(v=>+v.toFixed(4));out.ii=Array.from(h.index.array);}return JSON.stringify(out);})()""")
        open(f'/home/claude/int/hull_{fac}.json','w').write(r)
        '''+s[j:]
open('exh2.py','w').write(s)
