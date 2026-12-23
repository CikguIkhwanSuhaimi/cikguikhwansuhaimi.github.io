s=open('/home/claude/t/sqv.py').read();i=s.index('        await adv(3);await ev("sqShips[1]');j=s.index("print(E or 'NO PAGE")
s=s[:i]+'''        await adv(1);await ev("ext=true;phHide();0")
        import base64
        D=open('/home/claude/int/int_us.json').read();PNG='data:image/png;base64,'+base64.b64encode(open('/home/claude/int/int_us.png','rb').read()).decode()
        await g.evaluate("([d,p])=>{window.__D=JSON.parse(d);window.__P=p;}",[D,PNG])
        await ev("""(()=>{const d=window.__D,g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(d.p).map(v=>v/1000),3));g.setAttribute('normal',new THREE.BufferAttribute(new Float32Array(d.n).map(v=>v/100),3));g.setAttribute('uv',new THREE.BufferAttribute(new Float32Array(d.u).map(v=>v/4096),2));g.setAttribute('color',new THREE.BufferAttribute(new Float32Array(d.c).map(v=>v/255),3));g.setIndex(d.i);
          const im=new Image();window.__ok=0;im.onload=()=>{t.needsUpdate=true;window.__ok=1;};im.src=window.__P;const t=new THREE.Texture(im);t.anisotropy=4;t.encoding=THREE.LinearEncoding;
          const m=new THREE.MeshBasicMaterial({map:t,vertexColors:true,fog:false,side:THREE.DoubleSide,toneMapped:false});
          m.onBeforeCompile=sh=>{sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\\\\nvarying vec3 vN2;varying vec3 vV2;').replace('#include <fog_vertex>','#include <fog_vertex>\\\\nvN2=normalize(normalMatrix*normal);vV2=normalize(-mvPosition.xyz);');sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\\\\nvarying vec3 vN2;varying vec3 vV2;').replace('gl_FragColor = vec4( outgoingLight, diffuseColor.a );','float fr=pow(1.0-abs(dot(normalize(vN2),normalize(vV2))),3.0);outgoingLight*=1.0+fr*.9;gl_FragColor = vec4( outgoingLight, diffuseColor.a );');};
          const o=new THREE.Mesh(g,m);o.frustumCulled=false;bomber.add(o);window.__int=o;
          const b=bomber.children.filter(o=>o.isMesh&&o.geometry.attributes.position.count>8000)[0],G=b.geometry.clone(),ix=Array.from(b.geometry.index.array);d.rem.forEach(k=>{ix[k*3]=ix[k*3+1]=ix[k*3+2]=0;});G.setIndex(ix);b.geometry=G;
          ['crew','navF'].forEach(k=>bomber.userData[k]&&(bomber.userData[k].visible=false));})()""")
        await g.wait_for_timeout(800);print(await ev("window.__ok"))
        V=[('waist',(0,.26,.62),(0,-.12,6)),('radio',(.42,.42,-.78),(-.5,-.22,-1.5)),('bom',(0,.42,-2.15),(0,-.2,-5)),('gunner',(-.42,.1,4.0),(.35,-.05,2.2)),('belakang',(.12,.22,6.9),(0,-.2,0))]
        await ev("$('sight').style.display='none';document.querySelectorAll('body>*').forEach(e=>{if(e.id!=='view')e.style.visibility='hidden';});0")
        await g.set_viewport_size({'width':1000,'height':640});await g.wait_for_timeout(300)
        for st in (0,1):
            await ev("(()=>{const o=window.__int,s=%d;o.visible=!!s;const b=bomber.children.filter(o=>o.isMesh&&o.geometry.attributes.position.count>8000&&o!==window.__int)[0];if(!window.__g1){window.__g1=b.geometry;window.__g0=GLB.hull.g;}b.geometry=s?window.__g1:window.__g0;['crew','navF'].forEach(k=>bomber.userData[k]&&(bomber.userData[k].visible=!s));})()"%st)
            for n,(nm,a,b2) in enumerate(V):
                await ev(f"(()=>{{bomber.updateMatrixWorld(true);camera.near=.05;camera.fov=66;camera.aspect=1000/640;camera.updateProjectionMatrix();renderer.setSize(1000,640,false);camera.position.set(...{list(a)});camera.position.z*=BZ;camera.up.set(0,1,0);const q=new V3(...{list(b2)});q.z*=BZ;camera.lookAt(q);camera.updateMatrixWorld(true);renderer.render(scene,camera);}})()");await g.screenshot(path=f'/tmp/ba_{st}_{n}.png')
        '''+s[j:]
open('/home/claude/t/iv2.py','w').write(s)
