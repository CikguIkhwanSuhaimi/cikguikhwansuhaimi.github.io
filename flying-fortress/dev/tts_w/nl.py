import subprocess,json
js=open('/home/claude/kubu/src/js/berita.js').read()
i=js.index("const WRN=");j=js.index("/* ---- peristiwa sebenar")
out={}
for de in (0,1):
    c="const DE=%s;"%('true' if de else 'false')+js[i:j]+"\nconst o=[];for(const v of Object.values(WRN))(Array.isArray(v)?v:[v]).forEach(t=>o.push(['News',t]));for(const v of Object.values(WRT))v.forEach(t=>{const k=t.indexOf(': ');o.push([t.slice(0,k),t.slice(k+2)]);});console.log(JSON.stringify(o));"
    open('/tmp/_n.js','w').write(c);out['de' if de else 'us']=json.loads(subprocess.check_output(['node','/tmp/_n.js']))
json.dump(out,open('/tmp/nl.json','w'));print(json.dumps(out['de'],indent=0));print(len(out['us']))
