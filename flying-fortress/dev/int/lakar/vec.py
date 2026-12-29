import cv2,numpy as np,json,glob,sys
from skimage.morphology import skeletonize
NM={'m_stand':'berdiri','m_fold':'silang','m_hip':'pinggang','m_read':'baca','m_sit':'duduk','m_slump':'tunduk','m_reach':'capai','m_squat':'cangkung','m_wave':'lambai','m_run':'lari','m_back':'belakang','m_side':'sisi','v_jeep':'jip','v_truck':'lori','v_bike':'basikal','v_dog':'anjing',
's34_us':'b17','s34_de':'he','s34_lb':'b24','s34_my':'b17e','sfly_us':'b17b','sfly_de':'heb','sfly_lb':'b24b','f34_de':'hurri','f34_my':'zero','f34_us':'bf'}
def trace(sk):
    sk=sk.copy().astype(np.uint8);H,W=sk.shape;out=[]
    N=[(-1,0),(1,0),(0,-1),(0,1),(-1,-1),(-1,1),(1,-1),(1,1)]
    def nb(y,x):return[(y+a,x+b)for a,b in N if 0<=y+a<H and 0<=x+b<W and sk[y+a,x+b]]
    pts=list(zip(*np.nonzero(sk)));pts.sort(key=lambda p:len(nb(*p))!=1)
    for p in pts:
        if not sk[p]:continue
        L=[p];sk[p]=0;c=p;pv=None
        while 1:
            q=nb(*c)
            if not q:break
            if pv:q.sort(key=lambda r:-((r[0]-c[0])*pv[0]+(r[1]-c[1])*pv[1]))
            r=q[0]
            if len(L)>4:pv=(c[0]-L[-5][0],c[1]-L[-5][1])
            sk[r]=0;L.append(r);c=r
        out.append(np.array([[b,a]for a,b in L],np.float32))
    return out
R={}
for f,n in NM.items():
    im=cv2.imread(f'/tmp/cap_{f}.png').astype(np.float32);bg=(im.min(axis=2)>250);m=(~bg).astype(np.uint8);m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((3,3)))
    ys,xs=np.nonzero(m);x0,x1,y0,y1=xs.min(),xs.max(),ys.min(),ys.max()
    b=cv2.GaussianBlur(im,(3,3),0);gx=np.abs(cv2.Sobel(b,cv2.CV_32F,1,0)).max(axis=2);gy=np.abs(cv2.Sobel(b,cv2.CV_32F,0,1)).max(axis=2);g=np.hypot(gx,gy)
    thr={'m':150,'v':170,'s':52,'f':48}[f[0]]
    e=skeletonize(g>thr*1.6)
    S=230/max((y1-y0),(x1-x0)*.62) if f[0]=='m' else 400/(x1-x0)
    L=[]
    for t in trace(e):
        ln=cv2.arcLength(t.reshape(-1,1,2),False)
        if ln<(16 if f[0]=='m' else 14 if f[0] in 'sf' else 20):continue
        a=cv2.approxPolyDP(t.reshape(-1,1,2),1.25,False).reshape(-1,2);L.append((ln,a))
    L.sort(key=lambda q:-q[0]);L=L[:90 if f[0]!='s' else 120]
    cs,_=cv2.findContours(m,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE);O=[cv2.approxPolyDP(c,1.3,True).reshape(-1,2)for c in cs if cv2.contourArea(c)>120]
    nr=im/127.5-1;nz,ny,nx=nr[...,0],nr[...,1],nr[...,2]
    lit=(-.45*nx+.75*ny+.48*nz);sh=((lit<.18)&(m>0)).astype(np.uint8);sh=cv2.morphologyEx(cv2.morphologyEx(sh,cv2.MORPH_OPEN,np.ones((5,5))),cv2.MORPH_CLOSE,np.ones((5,5)))
    cs,_=cv2.findContours(sh,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE);Q=[cv2.approxPolyDP(c,2,True).reshape(-1,2)for c in cs if cv2.contourArea(c)>260]
    cx=(x0+x1)/2
    q=lambda a:[int(round(v))for p in a for v in((p[0]-cx)*S,(p[1]-y1)*S)]
    R[n]=[int((x1-x0)*S),int((y1-y0)*S),[q(a)for a in O],[q(a)for _,a in L],[q(a)for a in Q if len(a)>2]]
s=json.dumps(R,separators=(',',':'));open('/tmp/lakar.json','w').write(s);print(len(s),{k:(v[0],v[1],len(v[3]),len(v[4]))for k,v in R.items()})
