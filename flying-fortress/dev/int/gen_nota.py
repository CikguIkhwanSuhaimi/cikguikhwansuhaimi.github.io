# lukisan pensel untuk buku nota: model sebenar dalam game dilukis satu-satu atas putih, kemudian ditukar menjadi garis dan arsiran. -> hw_nota.png (4x3 petak 320)
import asyncio,http.server,threading,functools,json,base64,io,sys,numpy as np,cv2
from playwright.async_api import async_playwright
H=type('H',(http.server.SimpleHTTPRequestHandler,),{'log_message':lambda *a:None})
s=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory='/home/claude/t'));threading.Thread(target=s.serve_forever,daemon=True).start()
INIT=json.load(open('/tmp/h1.json'))[0][1]
JS="""(()=>{const out=[],cam=new THREE.PerspectiveCamera(16,1,.1,200),R=renderer,N=640,rt=new THREE.WebGLRenderTarget(N,N),W=RMK.w;
const shot=(obj,c,a,e,sz)=>{const S=new THREE.Scene();S.background=new THREE.Color(1,1,1);S.add(new THREE.HemisphereLight(0xffffff,0x777777,.95));const l=new THREE.DirectionalLight(0xffffff,.9);S.add(l);S.add(l.target);const P=obj.map(o=>[o,o.parent]);for(const o of obj){S.add(o);o.visible=true;o.traverse(q=>{q.visible=true;q.receiveShadow&&(q.receiveShadow=false);});}const d=sz/(2*Math.tan(8*Math.PI/180))*1.08;cam.position.set(c[0]+Math.sin(a)*Math.cos(e)*d,c[1]+Math.sin(e)*d,c[2]+Math.cos(a)*Math.cos(e)*d);cam.lookAt(...c);cam.updateMatrixWorld(true);l.position.set(cam.position.x-d*.5*Math.cos(a),c[1]+d*.9,cam.position.z+d*.5*Math.sin(a));l.target.position.set(...c);const tm=R.toneMapping;R.toneMapping=THREE.NoToneMapping;R.shadowMap.enabled=false;R.setRenderTarget(rt);R.render(S,cam);const b=new Uint8Array(N*N*4);R.readRenderTargetPixels(rt,0,0,N,N,b);R.setRenderTarget(null);R.toneMapping=tm;for(const[o,p]of P)p?p.add(o):S.remove(o);let t='';for(let i=0;i<b.length;i+=8192)t+=String.fromCharCode.apply(null,b.subarray(i,i+8192));out.push(btoa(t));};
const y=(x,z)=>JL.o.h(x,z),X=RM.me.p.x,Z=RM.me.p.z,H=y(X,Z);const pk=new THREE.Mesh(RMK.P.pakuB.g,RMK.P.pakuB.m);pk.position.set(X,H,Z);const itf=JL.it.find(q=>q.t==='EAT FERN SHOOTS');shot([pk],[X,H+.62,Z],.5,.28,2.5);
const g=new THREE.Group();for(const k of['d_bb','d_bd'])g.add(new THREE.Mesh(RKG[k],k==='d_bb'?RMK.P.bb:RMK.P.bd));g.position.set(X,H,Z);g.scale.setScalar(2);shot([g],[X,H+2.6,Z],.5,.05,5.6);
for(const[k,c,a,e,s]of[['tampoi',1.05,-.9,.05,2.3],['tepus',.62,.2,.16,1.6],['kantung',.07,.2,.62,.62],['beri',.34,.4,.35,1.35]]){const q=ctPlant(k,X,Z);q.G.rotation.y=.4;q.G.updateMatrixWorld(true);shot([q.G],[X,H+c,Z],a,e,s);}
const an=(k,f,cy,da,e,s)=>{const A=hwMk(k,X,Z,0);f(A);if(k==='enggang')hwWing(A,.03);else for(let i=0;i<60;i++){hwFeet(A,.033);hwPose(A,.033);}const c=A.X[0];shot([A.m[0]],[c.x,c.y+cy,c.z],A.ry+Math.PI+da,e,s);A.on=false;};
an('beruang',A=>{A.nd=-.1;A.mv=.4},-.02,-.75,.12,1.5);an('kera',A=>{A.up=1;A.dr=.198;},.06,-.7,.12,.74);
{const A=HA('utan');if(A){A.F[0].ov=null;A.F[0].ob=0;A.ny=2.2;A.lk=new THREE.Vector3(A.p.x+Math.sin(A.ry+Math.PI-1.75)*9,A.p.y+.4,A.p.z+Math.cos(A.ry+Math.PI-1.75)*9);for(let i=0;i<90;i++){hwFeet(A,.033);hwPose(A,.033);}const t=JL.tks.find(q=>q===A.tk),m=new THREE.Mesh(t.g,RMK.P.kayuP);m.matrixAutoUpdate=false;m.matrix.fromArray(t.a);const c=A.X[0];shot([A.m[0],m],[c.x,c.y+.4,c.z],A.ry+Math.PI-1.95,.05,1.9);}}
an('buaya',A=>{A.jw=.3;A.bd=.5},.0,-.95,.30,2.6);
{const A=hwTed(X,Z);A.r=1;A.hd=1;A.ry=0;hwTedDraw(A);shot([A.m[0]],[A.hx[0],H+.24,A.hx[2]],Math.PI-.55,.12,.70);}
an('enggang',A=>{A.p.y=H+4;A.s=-1;A.v=8;A.vx=0;A.fl=.3;A.wa=.9;A.gl=0;},.10,-1.15,.28,1.45);return JSON.stringify(out);})()"""
async def m():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader']);g=await b.new_page(viewport={'width':640,'height':480});g.on('pageerror',lambda e:print(str(e)[:300]));await g.add_init_script("try{localStorage.setItem('kubuFront1','bor')}catch(e){}")
        await g.goto(f'http://127.0.0.1:{s.server_address[1]}/index.html');await g.wait_for_timeout(2500);ev=lambda x:g.evaluate("(x)=>window.__t.ev(x)",x);await ev("window.requestAnimationFrame=()=>0;0")
        for _ in range(80):
            await g.wait_for_timeout(500)
            if await ev("(()=>{const r=renderer.render;renderer.render=()=>{};try{update(1/30);}finally{renderer.render=r;}return !!KRON.v&&(GLB.on||HE.on)})()"):break
        await g.wait_for_timeout(4000);await ev("(()=>{"+INIT+"})()");await g.wait_for_timeout(9000);await ev("window.__hw=['utan'];GO(0,11);Q(1);0");return json.loads(await ev(JS))
O=asyncio.run(m());rng=np.random.default_rng(4);C=320;S=np.full((C*3,C*4),255,np.uint8)
yy,xx=np.mgrid[0:640,0:640].astype(np.float32);jit=lambda s,a:cv2.GaussianBlur(rng.normal(0,1,(640,640)).astype(np.float32),(0,0),s)*a
for i,o in enumerate(O):
    a=np.frombuffer(base64.b64decode(o),np.uint8).reshape(640,640,4)[::-1,:,:3];bg=(a>=253).all(2);l=cv2.cvtColor(a.copy(),cv2.COLOR_RGB2GRAY).astype(np.float32)
    fg=~bg;v=l[fg];lo,hi=np.percentile(v,2),np.percentile(v,97);t=np.clip((l-lo)/(hi-lo+1e-3),0,1)**.62;t[bg]=1.0
    # garis tangan: sedikit goyang
    mx=xx+jit(14,26);my=yy+jit(14,26);w=lambda q:cv2.remap(q.astype(np.float32),mx,my,cv2.INTER_LINEAR,borderValue=1.);t=w(t);f=w(fg.astype(np.float32)*1.)
    
    q=cv2.GaussianBlur(t,(0,0),1.6);e=np.hypot(cv2.Sobel(q,cv2.CV_32F,1,0),cv2.Sobel(q,cv2.CV_32F,0,1));e=np.clip(e*1.05-.10,0,1);sl=cv2.GaussianBlur(f,(0,0),1.3);se=np.clip(np.hypot(cv2.Sobel(sl,cv2.CV_32F,1,0),cv2.Sobel(sl,cv2.CV_32F,0,1))*1.5,0,1)
    gr=.80+.40*cv2.GaussianBlur(rng.random((640,640)).astype(np.float32),(0,0),.9)
    ts=cv2.GaussianBlur(t,(0,0),4);h=0
    for ang,th,am in((.80,.78,.42),(.62,.50,.42),(-.55,.26,.5)):
        u=(xx*np.cos(ang)+yy*np.sin(ang)+jit(9,16))/7.5;ln=np.clip(1.25-np.abs((u%1)-.5)*5.2,0,1);h=h+ln*am*np.clip((th-ts)*4,0,1)
    mk=np.zeros((640,640),np.float32);mk[26:-26,26:-26]=1;mk=cv2.GaussianBlur(mk,(0,0),12);se[:26]=se[-26:]=0;se[:,:26]=se[:,-26:]=0;ink=mk**.5*np.clip((e*.75+se*.85+h*(f>.5))*gr+.07*(f>.5)*(1-ts),0,1);I=(255*(1-ink*.82)).astype(np.uint8);S[(i//4)*C:(i//4+1)*C,(i%4)*C:(i%4+1)*C]=cv2.resize(I,(C,C),interpolation=cv2.INTER_AREA)
cv2.imwrite('/home/claude/kubu/hw_nota.png',S);cv2.imwrite('/home/claude/kubu/hw_nota.webp',S,[cv2.IMWRITE_WEBP_QUALITY,72]);cv2.imwrite('/home/claude/t/hw_nota.webp',S,[cv2.IMWRITE_WEBP_QUALITY,72]);print(len(O))
