# dalaman B-17G: python3 gen_b17.py [sinar]
import numpy as np,sys
FAC='lb';Z0,Z1=-11.35,11.7
INN=np.zeros(0,int)          # muka dalaman model (tak nampak dari luar): dijana oleh inn.py
def REM(C,n):return np.zeros(len(C),bool)
WINC=[(.55,-.13,.62,2.20,3.16),(.40,-.42,.15,-9.66,-9.04),(.35,.24,.54,8.71,9.34),(.8,.155,.45,.14,.54),(.8,.16,.43,-6.57,-6.38)]   # |x|>, y0,y1, z0,z1 (meter)
WBND=[(b[3]-.2,b[4]+.2,42,128) for b in WINC]
def FIXR(zs,r,g):
    r0=r;r=r.copy();g=g.copy();t=np.arange(96)/96*360;t=np.minimum(t,360-t)
    for k,z in enumerate(zs):
        m=(r[k]>2.6)|(r[k]==1.0)   # sinar terlepas melalui bukaan: guna jejari jiran
        if m.any() and (~m).any():r[k]=np.where(m,np.interp(np.arange(96),np.where(~m)[0],r[k][~m],period=96),r[k]);g[k]|=m
        if abs(z*BZ+.16)<.52:g[k,t>180-np.degrees(np.arcsin(min(1,np.sqrt(max(0,.55**2-(z*BZ+.16)**2))/1.62)))]=True   # bukaan turret bola
        for a_,b_,q0,q1 in WBND:      # tingkap: kulit penuh dahulu, dipotong tepat kemudian (WINC)
            if a_<z*BZ<b_:
                w=(t>q0)&(t<q1);bad=w&((r0[k]>2.6)|(r0[k]==1.0));r[k]=np.where(w&~bad,r0[k],r[k]);g[k,w]=False
        if z*BZ>10.24:g[k,t<128]=True      # turret ekor
        if z*BZ<-10.02:g[k,:]=True      # hidung kaca penuh: rangka datang daripada kulit luar
        if -8.42<z<-6.98:g[k,t<62]=True
        if abs(z+6.02/BZ)<.55:g[k,t<30]=True
    return r,g
BZ=22.66/24.06
exec(open('c_a.py').read())
SKINC=lambda z:GR*1.05 if z<-2.05 else (GR*.8 if z>7.7 else AL)
exec(open('c_b.py').read())
exec(open('lb_win.py').read())
bulk(-4.42,.56,.62,-1.02,GR*1.1);bulk(-2.36,.96,.80,-1.02,GR*1.05);bulk(-.62,.5,.66,-.86,AL*.9);bulk(7.75/BZ,.62,.98,-.56,AL*.9)
# pintu dek penerbangan: terbuka, dilipat ke dinding kiri ruang bom
DL=rot('y',-.12);DC=np.array([-.30,0,-4.38])
def dbox(c,s,col,t=PAINT):box(DC+DL@np.array(c),s,col,t,DL)
dbox((.0,-.20,.27),(.025,1.62,.53),GR*1.25)
for q in(.03,.51):dbox((.02,-.20,q),(.03,1.56,.035),GR*1.05)
for y in(-.96,-.42,.12,.57):dbox((.02,y,.27),(.03,.035,.48),GR*1.05)
dbox((.03,-.15,.45),(.02,.12,.05),ST)

BZ=22.66/24.06;_n0=len(V)      # c_us2 dalam METER (sama dengan kedudukan kru); bingkai hull = z/BZ
_S=open('c_us2.py').read();_S=_S[:_S.index('# ---- ekor: lantai')];_S=_S.replace("c=np.array([s*.76,.62,z])","c=np.array([WALL(s,.62,z/BZ,.155),.62,z])");
_S=_S.replace("    box((s*.86,.10,-5.35),(.16,.55,.62)","    if s<0:box((s*.86,.10,-5.35),(.16,.55,.62)").replace("    for z in(-5.65,-5.15):\n","    for z in((-5.65,-5.15) if s<0 else (-5.72,)):\n").replace("box((.55,.05,-4.75),(.42,.48,.34),OD,PAINT);","")
exec(_S);exec(open('lb_tail.py').read())
for _q in range(_n0,len(V)):V[_q][:,2]/=BZ
floor(-4.74,-4.43,DKY,1.05,GR*.62,PAINT);quad((-.30,-.55,8.26),(.30,-.55,8.26),(.30,-.55,7.76),(-.30,-.55,7.76),WD*.9,WOOD,.12)
# ---- bay bom -4.4..-2.05
# B-24: dua petak bom dengan satu titian sempit sepanjang badan
for x in(-.17,.17):box((x,-1.02,-2.52),(.03,.12,3.78),AL*.8)
box((0,-.96,-2.52),(.30,.025,3.78),AL*.75,PAINT)
for x in(-.17,.17):
    for z in(-2.08,-1.05):cyl((x,-.95,z),(x*1.25,1.26,z),.022,GR*.9,PLAIN,6)
    for y in np.arange(-.75,.85,.2):box((x*1.13,y,-1.49),(.025,.03,.42),GR*.8,PLAIN)
for x in(-.72,.72):cyl((x,-.7,-.80),(x*.86,1.19,-.80),.02,GR*.9,PLAIN,6)
for x in(-.17,.17):tube([(x,.05,-2.1),(x,.05,-1.02)],.009,ST)
for x in(-.17,.17):
    for z in(-4.1,-3.7,-2.75,-2.35):cyl((x,-.95,z),(x*1.25,1.26,z),.022,GR*.9,PLAIN,6)
    for y in np.arange(-.75,.85,.2):
        for z in(-3.9,-2.55):box((x*1.13,y,z),(.025,.03,.42),GR*.8,PLAIN)
for x in(-.72,.72):
    for z in(-4.1,-2.35):cyl((x,-.7,z),(x*.86,1.19,z),.02,GR*.9,PLAIN,6)
tube([(-.17,.05,-4.3),(-.17,.05,-2.1)],.009,ST);tube([(.17,.05,-4.3),(.17,.05,-2.1)],.009,ST)
grp=1   # bom: berasingan, hilang selepas dijatuh
def bomb(c,L,r):
    o=OD*.95;pr=[(-.5,1e-4),(-.49,.10),(-.45,.42),(-.38,.76),(-.28,.96),(-.15,1),(.15,1),(.25,.93),(.33,.70),(.40,.42),(.42,.34)];y=[YE if j in(3,) else o for j in range(len(pr))]
    lathe(c,(0,0,1),[(a*L,b*r) for a,b in pr],o,PAINT,14,y)
    cz=c[2]+L*.45
    for q in range(4):
        a=np.pi/4+q*np.pi/2;R=rot('z',a);box(np.array([c[0],c[1],cz])+R@np.array([r*.62,0,0]),(r*.75,.006,L*.17),o*.9,PAINT,R)
    s=r*.98
    for sx,sy,w,h in((0,1,2*s,.008),(0,-1,2*s,.008),(1,0,.008,2*s),(-1,0,.008,2*s)):box((c[0]+sx*s,c[1]+sy*s,cz+.03),(w,h,L*.1),o*.9)
    lathe((c[0],c[1],c[2]-L*.5-.05),(0,0,1),[(0,1e-4),(.001,.028),(.05,.034),(.06,.034)],BR,PLAIN,10)
    for z in(-.18,.18):box((c[0],c[1]+r+.012,c[2]+z),(.02,.03,.05),ST)
for x in(-.46,.46):
    for y in(-.62,-.14,.34):bomb((x,y,-3.22),1.35,.178);bomb((x,y,-1.49),1.35,.178)
grp=0

# --- bay: perincian tambahan
for s in(-1,1):   # kekuda spar sayap merentas bay, depan dan belakang
    for z in(-4.28,-.76):
        cyl((s*.88,-.62,z),(s*.24,.72,z),.028,GR,PLAIN,8);cyl((s*.88,.66,z),(s*.24,-.70,z),.022,GR,PLAIN,8)
        for y in(-.66,.70):cyl((s*.22,y,z),(s*.92,y,z),.034,GR*1.05,PLAIN,8)
    for x in(.46,):   # rak: belenggu, tali pengaman, pengikat
        for y in(-.62,-.14,.34):
            box((s*x,y+.215,-1.49),(.07,.05,.50),ST*.9,PAINT);box((s*.31,y+.205,-1.49),(.24,.03,.05),GR*.8,PAINT);tube([(s*x,y+.20,-1.72),(s*x,y+.06,-2.13)],.004,ST*1.3,4)
            box((s*x,y+.215,-3.22),(.07,.05,.50),ST*.9,PAINT);tube([(s*x,y+.20,-3.45),(s*x,y+.06,-3.86)],.004,ST*1.3,4);tube([(s*x,y+.20,-3.05),(s*(x-.1),y+.18,-3.3),(s*.2,y+.21,-3.3)],.004,np.array([.5,.05,.04]),4)
            box((s*.31,y+.205,-3.22),(.24,.03,.05),GR*.8,PAINT)
    tube([(s*.80,-.70,-4.3),(s*.78,-.72,-3.2),(s*.80,-.70,-2.1)],.018,AL,6);cyl((s*.62,-1.05,-4.2),(s*.62,-1.05,-.72),.026,ST,PLAIN,8)   # skru pintu bom
    for z in(-3.9,-3.4,-2.9,-2.4,-1.9,-1.4,-.9):cyl((s*.62,-1.05,z),(s*.80,-.88,z),.016,ST,PLAIN,6)
tube([(-.40,1.17,-4.35),(-.38,1.18,-3.2),(-.40,1.17,-2.1)],.030,DK*2,8);tube([(.42,1.17,-4.35),(.40,1.18,-3.2),(.42,1.17,-2.1)],.020,YE*.8,6)
box((.0,1.24,-3.25),(.30,.03,1.9),GR*.9,PAINT);cyl((.0,1.17,-3.6),(.0,1.17,-3.2),.055,DK*2,PAINT,10)   # takal bom
# ---- stesen radio: di dek pilot, kanan, di belakang turret atas (dibina dalam rangka B-17 kemudian dipusing 180 darjah: x .22-x, y +.60, z(m) -6.02-z)
_r0=len(V);FY=-.88
box((-.60,-.22,-1.35),(.42,.035,.95),WD*.8,WOOD)
for z in(-1.78,-.92):cyl((-.42,FY,z),(-.42,-.23,z),.015,ST,PLAIN,6)
for i,(y,h,x,w) in enumerate(((-.05,.26,-.665,.19),(.215,.22,-.58,.12))):
    for k,z in enumerate((-1.66,-1.28,-.92)):box((x,y,z),(w,h,.33),DK*1.2,PAINT,front=(2,DIAL if (i+k)%2 else DIAL2))
box((-.46,-.19,-1.28),(.09,.02,.14),DK*1.4);cyl((-.46,-.18,-1.24),(-.46,-.14,-1.24),.014,DK,PLAIN,8);box((-.46,-.165,-1.29),(.02,.012,.1),BR,PLAIN)
box((-.50,-.198,-1.62),(.2,.004,.27),np.array([.8,.78,.68]),WHITE)
cyl((-.12,FY,-1.3),(-.12,-.52,-1.3),.03,ST,PLAIN,8);box((-.12,-.49,-1.3),(.34,.07,.34),CV*.6,CANV);box((.04,-.24,-1.3),(.05,.42,.34),CV*.6,CANV)
for _q in range(_r0,len(V)):
    _v=V[_q];V[_q]=np.stack([.22-_v[:,0],_v[:,1]+.68,(-6.02-_v[:,2]*BZ)/BZ],1);N[_q]=N[_q]*np.array([-1,1,-1])
FY=-.88
# ---- waist -.62..7.75
WY=lambda z:np.interp(z,[-.62,2,5,7.75],[-.84,-.80,-.68,-.55])
zz=np.linspace(-.62,7.7,19)
for a,b in zip(zz[:-1],zz[1:]):
    w=.40 if a>.5 else .3
    if a<.55 and b>-.6 and a<.35:   # sekitar turret bola: dua laluan tepi
        for s in(-1,1):quad((s*.66-.17,WY(b),b),(s*.66+.17,WY(b),b),(s*.66+.17,WY(a),a),(s*.66-.17,WY(a),a),WD*.95,WOOD,.12)
        continue
    quad((-w,WY(b),b),(w,WY(b),b),(w,WY(a),a),(-w,WY(a),a),WD*.95,WOOD,.12)
    for s in(-1,1):quad((s*w-.012,WY(b)-.03,b),(s*w+.012,WY(b)-.03,b),(s*w+.012,WY(a)+.004,a),(s*w-.012,WY(a)+.004,a),AL*.8,PLAIN)
# turret bola: tiang sokong, gelang, cangkerang atas
for s in(-1,1):cyl((s*.13,-.2,-.05),(s*.13,1.27,-.05),.045,GR*.9,PAINT,10)
box((0,1.22,-.05),(.5,.09,.16),GR*.9);box((0,-.18,-.05),(.44,.1,.2),GR*.8)
a=np.linspace(0,2*np.pi,33);pts=[(np.sin(t)*.56,-.80,-.05+np.cos(t)*.56) for t in a];tube(pts,.035,ST,8,PAINT);pts=[(np.sin(t)*.50,-.74,-.05+np.cos(t)*.50) for t in a];tube(pts,.018,DK*1.5,6)
lathe((0,-1.36,-.05),(0,1,0),[(.60,.55),(.72,.52),(.84,.45),(.95,.35),(1.03,.23),(1.08,.12),(1.10,1e-3)],GR*1.0,PAINT,26)
for s in(-1,1):box((s*.30,-.36,-.05),(.26,.28,.4),OD,PAINT,rot('z',s*.5))
# kotak peluru dan tali peluru ke tingkap
for s,z in((-1,1.75),(1,3.9)):
    box((s*.60,WY(z)+.20,z),(.26,.36,.52),WD*.9,WOOD,front=(3 if s>0 else 2,AMMO));box((s*.60,WY(z)+.20,z+.56*(-1 if s>0 else 1)*-1),(.26,.36,.5),WD*.85,WOOD,front=(3 if s>0 else 2,AMMO))
    pz=2.75;P0=np.array([s*.6,WY(z)+.40,z]);P1=np.array([s*.66,-.02,pz-.05]);L=[P0*(1-t)+P1*t+np.array([-s*.05*np.sin(np.pi*t),.16*np.sin(np.pi*t),0]) for t in np.linspace(0,1,14)]
    for A1,B1 in zip(L[:-1],L[1:]):
        w=np.array([0,0,.055]);quad(A1-w,A1+w,B1+w,B1-w,BR*1.1,BELT,.3);quad(A1+w,A1-w,B1-w,B1+w,BR*1.0,BELT,.3)
# tangki oksigen kuning (tekanan rendah), berikat
def oxy(c,ax,L=.52,r=.115):
    lathe(np.array(c)-np.array(ax)*L/2,ax,[(0,1e-4),(.012,r*.45),(.045,r*.85),(.085,r),(L-.085,r),(L-.045,r*.85),(L-.012,r*.45),(L,1e-4)],YE,PAINT,16)
    for q in(-.13,.13):lathe(np.array(c)+np.array(ax)*q-np.array(ax)*.012,ax,[(0,r+.004),(.024,r+.004)],ST,PLAIN,16)
for z in(.95,1.55):
    for s in(-1,1):oxy((WALL(s,.42,z,.15),.42,z),(0,0,1))
for z in(5.0,5.6):
    for s in(-1,1):oxy((WALL(s,.24,z,.135),.24,z),(0,0,1),.5,.1)
for z in(-4.05,):oxy((WALL(-1,.62,z+.2,.14),.62,z+.2),(0,0,1),.45,.1)
# kabel kawalan + takal di siling, berkas wayar, saluran pemanas
for x in(-.16,-.12,.12,.16):tube([(x,np.interp(z,[-.6,8],[1.17,1.09]),z) for z in(-.6,2,5,7.7)],.0035,ST*1.2,5)
for z in(.8,3.0,5.2,7.0):box((0,np.interp(z,[-.6,8],[1.185,1.105]),z),(.42,.02,.03),AL*.8,PLAIN)
for z in(.8,3.0,5.2,7.0):
    for x in(-.14,.14):cyl((x-.045,np.interp(z,[-.6,8],[1.155,1.075]),z),(x+.045,np.interp(z,[-.6,8],[1.155,1.075]),z),.022,DK*2,PLAIN,10)
for s,k in((-1,.0),(1,.03)):tube([(WALL(s,.70,q,.075),.70,q) for q in np.linspace(-.55,7.9,14)],.015,DK*1.5,6)
tube([(WALL(-1,-.50,q,.11),-.50,q) for q in np.linspace(-.5,8.0,12)],.045,AL*1.05,10,PAINT)
for z in(.4,4.4,6.6):lathe((0,np.interp(z,[-.6,8],[1.25,1.19]),z),(0,-1,0),[(0,.05),(.02,.05),(.05,.035),(.06,1e-3)],np.array([.95,.9,.75])*1.3,WHITE,12)
# barang: payung, pemadam, kit cemas, botol jalan, kotak interkom, panel regulator
for z,s in((3.45,-1),(1.95,1)):
    r=float(prof([z])[0][0][72 if s<0 else 24]);box((s*(r-.13),-.32,z),(.16,.34,.28),CV*1.15,CANV,rot('z',-s*.12),.1);
    for q in(-.07,.07):box((s*(r-.215),-.32,z+q),(.008,.34,.03),CV*.6,PLAIN,rot('z',-s*.12))
lathe((WALL(1,-.2,.75,.13),-.34,.75),(0,1,0),[(0,1e-4),(.002,.055),(.27,.055),(.31,.03),(.36,.028),(.365,1e-4)],np.array([.50,.05,.035]),PAINT,14)
box((WALL(-1,-.02,3.95,.075),-.02,3.95),(.09,.17,.24),np.array([.30,.32,.2]),CANV);box((WALL(-1,-.02,3.95,.026),-.02,3.95),(.004,.1,.03),np.array([.6,.06,.05]),WHITE);box((WALL(-1,-.02,3.95,.026),-.02,3.95),(.0045,.03,.1),np.array([.6,.06,.05]),WHITE)
for z,s in((1.50,-1),(3.35,1),(-.95,1)):
    r=abs(WALL(s,.14,z,0));box((s*(r-.06),.14,z),(.05,.12,.16),DK*1.5,PAINT,front=(3 if s>0 else 2,DIAL));tube([(s*(r-.08),.08,z),(s*(r-.13),-.06,z+.05),(s*(r-.10),-.2,z+.1)],.013,GR*.5,6)
# penyokong senapang waist
for s in(-1,1):
    box((s*.86,-.24,2.75),(.06,.05,.78),AL*.8);cyl((s*.87,-.22,2.558),(s*.92,.125,2.558),.020,DK*1.6,PLAIN,8)

# krew sebagai penghalang cahaya sahaja (dilukis oleh game)
import crew;crew.Q[0]=.03
OCC=[]
def occ(parts,at,sc,yaw=0):
    c,q=np.cos(yaw),np.sin(yaw);R=np.array([[c,0,q],[0,1,0],[-q,0,c]])
    for v,f,k in parts:OCC.append(trimesh.Trimesh(v@R.T*sc+np.array(at),f,process=False))
occ(crew.gunner(-1),(-.21,-.78,2.5),.88);occ(crew.gunner(1),(.21,-.78,2.5),.88);occ(crew.radioop(),(.36,-.20,-4.80/BZ),.9,-np.pi/2)
occ(crew.pose('sit'),(-.4,-.21,-7.05/BZ),.92);occ(crew.pose('sit'),(.4,-.21,-7.05/BZ),.92);occ(crew.pose('sit'),(0,-.70,-9.55/BZ),.82);occ(crew.pose('stand'),(0,-.20,-6.0/BZ),.95);occ(crew.pose('sit'),(0,.23,10.58/BZ),.85,np.pi)
LAMP=[((0,.95,-5.1),(1,.84,.6),.03),((-.55,.35,-8.66),(1,.8,.5),.02),((0,1.08,9.2),(1,.8,.5),.03),((0,1.12,.4),(1.0,.78,.5),.022),((0,1.1,4.4),(1,.78,.5),.022),((0,1.08,6.6),(1,.78,.5),.022),((.45,1.08,-4.72/BZ),(1,.80,.52),.030),((0,.85,-1.1),(1,.86,.66),.11),((0,.85,-1.9),(1,.86,.66),.11),((0,.85,-2.7),(1,.86,.66),.13),((0,.85,-3.8),(1,.86,.66),.13)]
exec(open('c_bake.py').read())
