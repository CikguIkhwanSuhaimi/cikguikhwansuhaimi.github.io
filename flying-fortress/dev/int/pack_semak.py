import asyncio,http.server,threading,functools
from playwright.async_api import async_playwright
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):0
s=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory='/home/claude/t'));threading.Thread(target=s.serve_forever,daemon=True).start()
JS="""(async()=>{const out=[];for(const f of ['b17geo','he111geo','p51geo','p47geo','bfgeo','spitgeo','hurrigeo','bf110geo','intusgeo','intdegeo','crewus','crewde','faceus','facede']){
 const t=performance.now(),Q=await (await fetch(f+'.json')).json(),ms=performance.now()-t,O=await (await window.fetch(f+'.json')).json();let e={pos:0,nrm:0,uv:0,x:0},n=0;
 const T={pos:Float32Array,nrm:Float32Array,uv:Float32Array,idx:Uint32Array},I={p:Int16Array,n:Int8Array,c:Uint8Array,u:Uint16Array,i:f.startsWith('int')?Uint32Array:Uint16Array,s:Uint8Array,rem:Uint32Array,remi:Uint32Array};
 const w=(a,b,k)=>{if(typeof b==='string'&&typeof a!=='string'){n++;const A=ldArr(b,T[k]||I[k]);if(A.length!==a.length||a.constructor!==A.constructor){e.x+=1e6;return;}let m=0;for(let i=0;i<A.length;i++)m=Math.max(m,Math.abs(A[i]-a[i]));const c=T[k]&&k!=='idx'?k:'x';e[c]=Math.max(e[c],m);}else if(b&&typeof b==='object')for(const j in b)w(a[j],b[j],j);else if(a!==b)e.x+=1;};w(Q,O,'');out.push(f+' n'+n+' '+ms.toFixed(0)+'ms '+JSON.stringify(e));}return out.join('\\n');})()"""
async def m():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader']);g=await b.new_page();await g.goto(f'http://127.0.0.1:{s.server_address[1]}/index.html');print(await g.evaluate("(x)=>window.__t.ev(x)",JS));await b.close()
asyncio.run(m())
