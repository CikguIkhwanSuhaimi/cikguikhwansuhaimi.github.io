# peta tingkap: di mana cahaya matahari boleh masuk (R = kaca/bukaan, G = jejari kulit / 2). u = z, v = sudut dari atas. Jalankan bila model badan berubah
import sys,json,numpy as np,trimesh
from trimesh.ray.ray_pyembree import RayMeshIntersector
from PIL import Image,ImageFilter
for FAC in(sys.argv[1:] or('us','de','lb')):
    d=json.load(open(f'hull_{FAC}.json'));HP=np.array(d['p']).reshape(-1,3);HI=np.array(d['i']).reshape(-1,3);gl=np.zeros(len(HI),bool)
    for s,c,g in d['gr']:
        if g:gl[s//3:(s+c)//3]=True
    C=HP[HI].mean(1);keep=np.abs(C[:,0])<1.6
    RS=RayMeshIntersector(trimesh.Trimesh(HP,HI[keep],process=False));gk=gl[keep];NZ,NT=2048,512
    zs=-11.6+(np.arange(NZ)+.5)/NZ*23.8;t=(np.arange(NT)+.5)/NT*2*np.pi;D=np.stack([np.sin(t),np.cos(t),0*t],1);r=np.full((NZ,NT),9.);g=np.ones((NZ,NT))
    for k in range(0,NZ,256):
        z=zs[k:k+256];O=np.repeat(np.stack([0*z,0*z+.02,z],1),NT,0);DD=np.tile(D,(len(z),1));loc,ri,ti=RS.intersects_location(O,DD,multiple_hits=False);a=np.full(len(O),9.);b=np.ones(len(O));a[ri]=np.linalg.norm(loc-O[ri],axis=1);b[ri]=gk[ti];r[k:k+256]=a.reshape(-1,NT);g[k:k+256]=b.reshape(-1,NT)
    if FAC=='us':   # hatch radio yang kini terbuka
        pass
    miss=r>2;r[miss]=np.nan
    for i in range(NZ):
        q=r[i];m=np.isnan(q)
        if m.all():r[i]=.9
        elif m.any():r[i]=np.interp(np.arange(NT),np.where(~m)[0],q[~m],period=NT)
    im=Image.merge('RGB',[Image.fromarray((x.T*255).clip(0,255).astype('uint8')).resize((1024,256),Image.BOX).filter(ImageFilter.GaussianBlur(b)) for x,b in((g,.6),(r/2,1.2),(g*0,0))]);im.save(f'/home/claude/kubu/sun_{FAC}.png',optimize=True);import os;print(FAC,os.path.getsize(f'/home/claude/kubu/sun_{FAC}.png'))
