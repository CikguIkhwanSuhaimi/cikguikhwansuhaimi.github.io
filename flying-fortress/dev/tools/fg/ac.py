# Pembaca AC3D ringkas: objek bersarang, loc, rot, numvert, SURF/mat/refs (uv). Output: senarai objek {name,tex,verts(world),faces:[(idx..),(uv..)],mat,crease}
import re,math
def parse(path):
    L=open(path,encoding='latin-1').read().split('\n');i=0;mats=[];out=[]
    def rd():
        nonlocal i
        s=L[i];i+=1;return s
    while i<len(L) and not L[i].startswith('OBJECT'):
        s=rd()
        if s.startswith('MATERIAL'):
            m=re.match(r'MATERIAL "(.*?)" rgb ([\d.e-]+) ([\d.e-]+) ([\d.e-]+).*?trans ([\d.e-]+)',s);mats.append({'name':m.group(1),'rgb':[float(m.group(2)),float(m.group(3)),float(m.group(4))],'trans':float(m.group(5))} if m else {'name':'?','rgb':[1,1,1],'trans':0})
    def obj(M,parent_name):
        nonlocal i
        hdr=rd();assert hdr.startswith('OBJECT'),hdr
        o={'name':'','tex':None,'loc':[0,0,0],'rot':None,'verts':[],'surfs':[],'crease':61,'kids':0}
        while True:
            s=rd().strip()
            if s.startswith('name'):o['name']=s.split(' ',1)[1].strip('"')
            elif s.startswith('texture'):o['tex']=s.split(' ',1)[1].strip('"')
            elif s.startswith('loc'):o['loc']=[float(v) for v in s.split()[1:4]]
            elif s.startswith('rot'):o['rot']=[float(v) for v in s.split()[1:10]]
            elif s.startswith('crease'):o['crease']=float(s.split()[1])
            elif s.startswith('numvert'):
                n=int(s.split()[1]);o['verts']=[[float(v) for v in rd().split()[:3]] for _ in range(n)]
            elif s.startswith('numsurf'):
                n=int(s.split()[1])
                for _ in range(n):
                    st=rd().strip();flags=int(st.split()[1],0);mat=0;refs=[]
                    while True:
                        t=rd().strip()
                        if t.startswith('mat'):mat=int(t.split()[1])
                        elif t.startswith('refs'):
                            k=int(t.split()[1]);refs=[rd().split() for _ in range(k)];break
                    o['surfs'].append({'flags':flags,'mat':mat,'refs':[(int(r[0]),float(r[1]) if len(r)>1 else 0,float(r[2]) if len(r)>2 else 0) for r in refs]})
            elif s.startswith('kids'):o['kids']=int(s.split()[1]);break
        # transformasi: v_world = M * (R v + loc)
        R=o['rot'] or [1,0,0,0,1,0,0,0,1];lx,ly,lz=o['loc']
        def T(v):
            x,y,z=v;x2=R[0]*x+R[3]*y+R[6]*z+lx;y2=R[1]*x+R[4]*y+R[7]*z+ly;z2=R[2]*x+R[5]*y+R[8]*z+lz
            return M(( x2,y2,z2))
        o['wverts']=[T(v) for v in o['verts']];o['parent']=parent_name;out.append(o)
        M2=lambda v,T=T:T(v)
        # anak: loc anak relatif kepada ibu (tanpa verts ibu)
        def Mk(v,R=R,lx=lx,ly=ly,lz=lz,M=M):
            x,y,z=v;return M((R[0]*x+R[3]*y+R[6]*z+lx,R[1]*x+R[4]*y+R[7]*z+ly,R[2]*x+R[5]*y+R[8]*z+lz))
        for _ in range(o['kids']):obj(Mk,o['name'])
    obj(lambda v:v,None)
    return mats,out
