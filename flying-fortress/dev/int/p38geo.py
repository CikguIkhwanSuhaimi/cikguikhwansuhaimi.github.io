# P-38 (helijah, CC BY 4.0) -> kubu/p38geo.json + p38_tex.png. Jalur Normandy dibuang (kempen Borneo), roda dan pintu gear dibuang.
import json,base64,subprocess,sys,numpy as np
from PIL import Image,ImageFilter
from p38c import comps
from see_gltf import load
K='/home/claude/kubu/';d,O=load('p38');nm=lambda i:d['materials'][O[i]['m']]['name']
T=np.asarray(Image.open('p38/textures/DefaultWhite_texture.png_baseColor.png').convert('RGB')).astype(float).copy();s=1.024;R0=T.copy()
sat=T.max(2)-T.min(2);lum=T.mean(2);yy,xx=np.mgrid[0:1024,0:1024]
rng=np.random.default_rng(2)
star=lambda cx,cy:~((lum<62)&(sat<26))&(((xx-cx*s)**2+(yy-cy*s)**2<(21*s)**2)|((np.abs(xx-cx*s)<38.5*s)&(np.abs(yy-(cy-.5)*s)<7.2*s)))
def fill(x0,x1,y0,y1,stars=(),kind='auto',e=None):
    x0,x1,y0,y1=[int(round(v*s)) for v in(x0,x1,y0,y1)];m=np.zeros((1024,1024),bool);m[y0:y1,x0:x1]=1
    for c in stars:m&=~star(*c)
    ol=np.array([88,104,60.]);gr=np.array([204,204,204.]);sh=np.zeros((1024,1024))
    if kind=='auto':   # sempadan perut kelabu / hijau diteruskan dari luar jalur
        def edge(xc):
            c=(sat[y0-30:y1+20,xc]<14)&(lum[y0-30:y1+20,xc]>120);i=np.where(c)[0];return (i.min()+y0-30,i.max()+y0-30) if len(i) else (y0,(y0+y1)//2)
        a,b=(0,e[0]*s),(0,e[1]*s)
        for x in range(x0,x1):
            u=(x-x0)/(x1-x0);t=a[1]+(b[1]-a[1])*u+2.6*np.sin(x*.21);w=np.clip((yy[:,x]-t)/3+.5,0,1)[:,None];c=gr*(1-w)+ol*w;q=m[:,x];T[q,x]=c[q]
    else:T[m]=ol if kind=='ol' else gr
    n=rng.normal(0,3,(1024,1024));n=(n+np.roll(n,1,0)+np.roll(n,1,1))/2;T[m]+=n[m][:,None]
G=[(550,198.5)];W=[(105,328.5)]
fill(105,209,134,247,G,'gr');fill(449,553,134,247,G,'gr');fill(105,209,278,377,W,'ol');fill(449,553,278,377,W,'ol')
# tepi luar sayap bawah: kembalikan hijau di luar garis kepingan
for x0,x1 in((105,209),(449,553)):
    for x in range(int(x0*s),int(x1*s)):
        o=x0-4 if x<int((x0+x1)/2*s) else x1+4
        for yq in list(range(int(128*s),int(152*s)))+list(range(int(226*s),int(250*s))):
            if star(550,198.5)[yq,x] if False else False:pass
            if R0[yq,x].max()-R0[yq,x].min()>14 and not(abs(x-550*s)<40*s and abs(yq-198*s)<24*s):T[yq,x]=R0[yq,x]
fill(284,446,376,458,[(423.5,427)],e=(430,413));fill(555,717,474,561,e=(511,540));fill(284,446,588,666,e=(640,622));fill(467,629,683,770,[(489.5,734)],e=(718,748));fill(18,486,774,828,(),'ol')
for yb in(0,):   # padam tulisan
    a=(xx>760*s)&(yy>405*s)&(yy<480*s)&(lum<70);T[a]=np.array([84,100,56.])
im=Image.fromarray(T.clip(0,255).astype('u1'));im.save(K+'p38_tex.png');im.save('/tmp/p38n.png')
tx=[i for i in range(len(O)) if nm(i) in('DefaultWhite_texture.png','DefaultWhite')];P,N,U,I,L=comps(O,tx)
drop={6,9,10,11,12,13,37,38,39,40,41,42,47,48,49,50};bA=[16,19,15];bB=[17,18,14]
HY,HX=.13,-4.19
g=lambda V,o=(0,0,0):np.c_[V[:,2]-o[0],V[:,1]-HY-o[1],-V[:,0]-o[2]]
def part(cs):
    f=I[np.isin(L,cs)];u,ix=np.unique(f,return_inverse=True);return P[u],N[u],U[u],ix.reshape(-1,3)
body=part([c for c in range(L.max()+1) if c not in drop and c not in bA+bB]);pr=part(bA)
def extra(names):
    o=[O[i] for i in range(len(O)) if nm(i) in names];A=[[],[],[],[]];k=0
    for q in o:A[0].append(q['P']);A[1].append(q['N']);A[2].append(q['U']);A[3].append(q['I']+k);k+=len(q['P'])
    return [np.concatenate(a) for a in A]
gl=extra(('transparent',));inn=extra(('DefaultWhite_interior.png','DefaultWhite_panel.png'))
J=[];
def job(q,outs,wu=.6):J.append(dict(p=q[0].reshape(-1).tolist(),n=q[1].reshape(-1).tolist(),u=q[2].reshape(-1).tolist(),i=q[3].reshape(-1).tolist(),wn=.25,wu=wu,out=outs))
job(body,[['b',15000,.004],['bl',3200,.03]]);job(inn,[['in',700,.02]]);json.dump(J,open('/tmp/pj.json','w'));subprocess.run(['node','/home/claude/m4/simp.mjs','/tmp/pj.json','/tmp/po.json'],check=True);R=json.load(open('/tmp/po.json'))
b64=lambda a,t:base64.b64encode(np.asarray(a,t).tobytes()).decode()
def prim(mat,q,ix,o=(0,0,0)):
    ix=np.asarray(ix).reshape(-1);u,j=np.unique(ix,return_inverse=True);n=q[1][u];return dict(mat=mat,pos=b64(g(q[0][u],o),'<f4'),nrm=b64(np.c_[n[:,2],n[:,1],-n[:,0]],'<f4'),uv=b64(q[2][u],'<f4'),idx=b64(j.reshape(-1),'<u4'))
h1=(-2.40,0,-HX);h2=(2.40,0,-HX)
out=dict(mats={'tex':{'tex':'p38_tex.png'},'c2e3024':{'col':'#2e3024'},'glass':{'blend':True}},hub2=list(h2),meshes=dict(body=dict(t=[0,0,0],prims=[prim('tex',body,R['b']),prim('c2e3024',inn,R['in']),prim('glass',gl,gl[3])]),body_lo=dict(t=[0,0,0],prims=[prim('tex',body,R['bl']),prim('glass',gl,gl[3])]),prop=dict(t=list(h1),prims=[prim('tex',pr,pr[3],h1)])))
json.dump(out,open(K+'p38geo.json','w'));B=g(body[0]);print('kotak',B.min(0).round(2),B.max(0).round(2),'kipas',(g(pr[0],h1)).min(0).round(2),g(pr[0],h1).max(0).round(2))
