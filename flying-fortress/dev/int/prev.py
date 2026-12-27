import json,base64,numpy as np,sys
from PIL import Image,ImageDraw
D=json.load(open('/home/claude/kubu/jvxgeo.json'));S=Image.new('RGB',(1500,1300),(70,110,120));dr=ImageDraw.Draw(S)
for i,names in enumerate((['kate'],['val'],['dd'],['pby','pbypL','pbypR','pbyfL','pbyfR'])):
    V=[];K=[]
    for nm in names:
        m=D['meshes'][nm]
        for p in m['prims']:
            P=np.frombuffer(base64.b64decode(p['pos']),'<f4').reshape(-1,3)+m['t'];U=np.frombuffer(base64.b64decode(p['uv']),'<f4').reshape(-1,2);I=np.frombuffer(base64.b64decode(p['idx']),'<u4').reshape(-1,3);mt=D['mats'][p['mat']]
            if 'tex' in mt:im=np.array(Image.open('/home/claude/kubu/'+mt['tex']).convert('RGB'));h,w,_=im.shape;uv=U[I].mean(1)%1;c=im[(uv[:,1]*(h-1)).astype(int),(uv[:,0]*(w-1)).astype(int)]
            else:c=np.tile([int(mt['col'][j:j+2],16) for j in(1,3,5)],(len(I),1))
            V.append(P[I]);K.append(c)
    V=np.concatenate(V);K=np.concatenate(K)/255.;n=np.cross(V[:,1]-V[:,0],V[:,2]-V[:,0]);n/=np.linalg.norm(n,axis=1)[:,None]+1e-9;ce=(V.reshape(-1,3).min(0)+V.reshape(-1,3).max(0))/2;s=640/np.ptp(V.reshape(-1,3),axis=0).max()
    ry,rx=((.6,.6),(.6,.6),(.5,.5),(2.6,.4))[i];cy,sy,cx,sx=np.cos(ry),np.sin(ry),np.cos(rx),np.sin(rx);R=np.array([[1,0,0],[0,cx,-sx],[0,sx,cx]])@np.array([[cy,0,sy],[0,1,0],[-sy,0,cy]]);Q=(V-ce)@R.T;N=n@R.T;l=.4+.65*np.abs(N@np.array([.3,.8,.5]));C=(K*l[:,None]).clip(0,1)*255;ox,oy=(375+750*(i%2),325+650*(i//2))
    for t in np.argsort(Q[:,:,2].mean(1)):dr.polygon([(ox+p[0]*s,oy-p[1]*s) for p in Q[t]],fill=tuple(int(x) for x in C[t]))
S.save('/tmp/pv.png')
