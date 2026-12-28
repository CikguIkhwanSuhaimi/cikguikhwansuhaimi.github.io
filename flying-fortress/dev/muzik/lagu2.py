"""Lagu Borneo dan Malaya. Gubahan sendiri. Alat: VSCO 2 CE dan VCSL (CC0): lut petik berdengung sebagai sape', gendang bingkai/tom sebagai taboh, gong sebenar, rekorder sebagai suling, harmonika."""
from enjin import *
import sys
W=sys.argv[1:];ok=lambda n:not W or n in W
V='vcsl/';_G={}
def pk(s,bus,f,b,g,st=0,dur=None,pan=0,cut=None,hum=.007,on=True):   # sampel pukul dengan ubah nada (st = semiton)
    if f not in _G:
        x,sr=sf.read(V+f,always_2d=True);x=np.repeat(x,2,1) if x.shape[1]==1 else x[:,:2]
        e=np.abs(x).max(1);i=max(0,int(np.argmax(e>e.max()*.04))-60) if on else 0;x=x[i:]
        if sr!=SR:
            p=np.arange(int(len(x)*SR/sr))*sr/SR;x=np.stack([np.interp(p,np.arange(len(x)),x[:,c]) for c in(0,1)],1)
        _G[f]=x/np.abs(x).max()*.5
    x=_G[f];r=2**(st/12);n=int(len(x)/r);n=min(n,int(dur*SR)) if dur else n;p=np.arange(n)*r;y=np.stack([np.interp(p,np.arange(len(x)),x[:,c]) for c in(0,1)],1)
    z=min(n//2,int((3*SR if n>6*SR else .25*SR) if n>SR else .04*SR));y[-z:]*=np.cos(np.linspace(0,np.pi/2,z))[:,None]**2
    if cut:y=lp(y,cut,1)
    s.put(bus,s.t(b)+s.R.normal(0,hum),y,pan,g)
GF='StruckIdiophones_Gong1__gong_%s.wav'
def gong(s,b,g,st=.6,dur=9,pan=.1,f='mf',cut=1500):pk(s,'go',GF%f,b,g,st,dur,pan,cut,on=f!='mf')
FD='StruckMembranophones_FrameDrum__HDrum%s_rr%d_Sum.wav';TM='Tom2_Mallet__TomL_HitM_v%d_rr%d_Mid.wav';CG='StruckMembranophones_Conga__%s_rr%d_Sum.wav'
def dum(s,b,g,st=-3):r=1+int(s.R.integers(2));pk(s,'dr',TM%(3,r),b,g,st,1.6,-.05,1800);pk(s,'dr',FD%('L_Hit_v3',r),b,g*.55,st+1,1.4,-.05,2600)
def ta(s,b,g,st=0,pan=.12):pk(s,'dr',FD%('S_HitMuted_v2',1+int(s.R.integers(2))),b,g*.8,st,.5,pan,5200)
def tung(s,b,g,pan=.05):pk(s,'dr',FD%('L_HitMuted_v2',1+int(s.R.integers(2))),b,g*.8,2,.7,pan,3000)
def sp(s,bus,b,m,h,v,pan=0,cut=5200,grace=None,late=0.):
    w='_vl3_' if v>.62 else '_vl2_'
    if grace:s.not_(bus,'sp',b-.0,grace,.13,v*.8,w,.001,.02,pan,cut=cut,late=late,hum=.003);late+=.085
    s.not_(bus,'sp',b,m,h,v,w,.001,.09,pan,cut=cut,late=late,hum=.007)
PEN=[2,4,6,9,11]
def nb(m,d=1):   # nada jiran dalam tangga nada
    k=m+d
    while k%12 not in PEN:k+=d
    return k
def sape(s,bus,seq,b0,v=.8,pan=0,dr=True,orn=.5,rep=True,cut=5200,late=0.):
    """melodi sape': hiasan ketuk jari, dengung tali bawah pada setiap rentak, nada panjang dipetik semula"""
    b=b0;R=s.R
    for q in seq:
        m,h=q[0],q[1];w=v*(q[2] if len(q)>2 else 1)
        if m is not None:
            g=nb(m,1 if R.random()<.55 else -1) if h>=1 and R.random()<orn else None;sp(s,bus,b,m,h+.15,w,pan,cut,g,late)
            if rep and h>=2:
                for j,u in enumerate(np.arange(1,h-.2,.5)):sp(s,bus,b+u,m,.6,w*(.55-.06*j) if j<5 else w*.22,pan,cut,None,late)
        if dr:
            for u in np.arange(np.ceil(b*2)/2,b+h-.01,.5):
                if u%1==0 or R.random()<.35:sp(s,bus,u,50 if u%2==0 else 57,.9,v*(.42 if u%2==0 else .3),pan*.5,2600,None,.012+late)
        b+=h
    return b
def badan(s,*bs):   # badan kayu: tambah gema rendah-tengah, kurangkan gemerincing
    for k in bs:
        if k in s.B:x=s.B[k];s.B[k]=x*.8+lp(hp(x,150),520)*.9
C_={'s1':(1.,.85,.3,7000),'s2':(.8,.75,.35,6000),'dr':(.95,.75,.35,4500),'go':(.62,.55,.5,2600),'bl':(1.5,.6,.4,5000),'vc':(.8,.5,.5,3500),'va':(.6,.5,.5,4500),'rc':(1.05,.55,.55,6500),'sk':(.35,.8,.2,None),'hn':(.6,.4,.6,3000),'tp':(.75,.45,.6,4200),'mh':(.75,.7,.4,5500),'pz':(1.1,.9,.12,3000),'uk':(.62,.85,.15,7000),'sv':(.7,.75,.25,6000)}
def pad(s,b,h,ms,v,k='vc'):
    for m in ms:s.not_(k,k,b,m,h,v,'_v3_' if k=='vc' else '_v2_',.8,1.,.25 if k=='vc' else -.2,.05)
# ---------- BORNEO menu: sungai waktu subuh. Sape' memimpin, taboh dan gong mengiring ----------
if ok('lb_menu'):
    s=S(120,80,101,rit=8,rub=.01)
    for b,f,g in((0,'mf',.75),(16,'mf',.55),(32,'f',.6),(48,'mf',.5),(64,'f',.7),(72,'mf',.42),(80,'f',.7),(88,'mf',.45),(96,'mf',.6),(112,'mf',.5)):gong(s,b,g,.62,16,f=f)
    for b in range(24,96,8):gong(s,b+4,.26 if b<64 else .36,-4.4,6,-.15,'p',900)          # gong kedua, lebih rendah (A)
    OS=[50,57,62,57,64,62,57,62]
    for bar in range(2,28):   # sape' kedua: corak mengalir
        for i,m in enumerate(OS if bar%4!=3 else [50,57,59,57,66,64,59,57]):
            if bar<4 and i%2:continue
            sp(s,'s2',bar*4+i*.5,m,.8,(.34 if i%4==0 else .24)*(1.15 if 16<=bar<24 else 1),.4,3800,None,.006)
    A=[(69,1.5),(71,.5),(69,1),(66,1),(64,1),(66,1),(69,2),(71,1.5),(74,.5),(71,1),(69,1),(66,3),(None,1),
       (69,1.5),(71,.5),(74,1),(76,1),(74,1),(71,1),(69,2),(66,1),(64,.5),(66,.5),(64,1),(62,1),(62,3),(None,1)]
    B=[(74,1),(76,1),(78,2,1.05),(76,.5),(74,.5),(76,1),(71,2),(74,1),(71,.5),(74,.5),(76,1),(74,1),(69,3),(None,1),
       (78,1,1.05),(76,.5),(74,.5),(76,1.5),(74,.5),(71,1),(74,.5),(71,.5),(69,2),(66,1),(69,.5),(71,.5),(69,.5),(66,.5),(64,1),(62,3),(None,1)]
    sape(s,'s1',A,16,.82,-.2,False);sape(s,'s1',B,64,.95,-.2,False,.6);sape(s,'s1',A[:14]+[(74,1),(71,1),(69,2),(66,1),(64,1),(62,2),(62,4)],96,.68,-.2,False,.4)
    s.lagu('rc','rc',[(74,3),(71,1),(69,2),(71,1),(74,1),(76,3),(74,1),(71,3),(None,1)],48,.5,None,a=.07,r=.25,pan=.15,skip=.1)
    for bar in range(8,28):   # taboh
        f=16<=bar<24;v=.5 if bar<12 else .62 if bar<16 else .92 if f else .5;o=bar*4
        if bar>=26:dum(s,o,.4);continue
        dum(s,o,v);dum(s,o+2.5,v*.62)
        if bar>=10:ta(s,o+1,v*.5);ta(s,o+3,v*.55)
        if f:tung(s,o+1.5,v*.5);ta(s,o+3.5,v*.42);tung(s,o+2,v*.35)
        if bar in(15,19,23):
            for i,u in enumerate((2.5,2.75,3,3.25,3.5,3.75)):tung(s,o+u,.3+.1*i)
    for b,ms in((32,(38,45)),(40,(38,45)),(48,(43,50)),(56,(38,45)),(64,(38,45)),(72,(35,47)),(80,(43,50)),(88,(38,45)),(96,(38,45)),(104,(43,50)),(112,(38,45))):pad(s,b,8,ms,.16 if b<64 or b>=96 else .26)
    badan(s,'s1','s2');s.siap('lb_menu',C_,(2.4,.03),kb=128)
# ---------- BORNEO selamat balik: pesta rumah panjang ----------
if ok('lb_baik'):
    s=S(96,116,102,rit=4,rub=.004)
    for b in range(0,92,8):gong(s,b,.5,.62,4.5);gong(s,b+4,.36,-4.4,3.5,-.15,'p',900)
    for bar in range(0,23):
        o=bar*4
        for i,m in enumerate([50,57,62,57,64,57,62,57]):sp(s,'s2',o+i*.5,m,.55,.36 if i%4==0 else .25,.4,4200)
        if bar>=2:
            dum(s,o,.75);dum(s,o+1.5,.5);dum(s,o+2.5,.55);ta(s,o+1,.5);ta(s,o+2,.45);ta(s,o+3,.55);ta(s,o+3.5,.4)
        if bar>=4:
            for i,m in enumerate([74,None,71,74,None,69,71,None]):
                if m:s.not_('bl','bl',o+i*.5,m,.4,.4 if bar%2 else .33,'_vl2_',.001,.08,.35)
            for i in range(8):pk(s,'sk','StruckIdiophones_Shaker,Small__'+SK[i%2],o+i*.5,.35 if i%2 else .22,0,None,-.35)if (SK:=[p.split('__')[1] for p in ('a__Mid_ShakerHighFaster_Down_rr1.wav','a__Mid_ShakerHighFaster_Up_rr1.wav')]) else 0
    A=[(69,.5),(71,.5),(74,1),(71,.5),(69,.5),(66,1),(69,.5),(71,.5),(69,.5),(66,.5),(64,2),(66,.5),(69,.5),(71,1),(74,.5),(76,.5),(74,1),(71,.5),(74,.5),(71,.5),(69,.5),(69,2)]
    B=[(78,1),(76,.5),(74,.5),(76,1),(74,.5),(71,.5),(74,1),(71,.5),(69,.5),(71,2),(69,.5),(71,.5),(69,.5),(66,.5),(64,.5),(66,.5),(69,1),(66,.5),(64,.5),(62,1),(62,2)]
    e=sape(s,'s1',A,8,.85,-.2,False,.5);e=sape(s,'s1',A,24,.85,-.2,False,.5);e=sape(s,'s1',B,40,.95,-.2,False,.6);e=sape(s,'s1',B,56,.95,-.2,False,.6);sape(s,'s1',A[:-3]+[(66,.5),(64,.5),(62,3)],72,.9,-.2,False,.5)
    for a,b in((40,1),(56,1)):   # sape' kedua menyahut satu oktaf bawah
        sape(s,'s2',[(m-12 if m else None,h) for m,h,*_ in B],a,.55,.35,False,.2,False)
    dum(s,92,.8);sp(s,'s1',92,62,4,.8,-.2);sp(s,'s2',92,50,4,.6,.3)
    badan(s,'s1','s2');s.siap('lb_baik',C_,(1.5,.018),tail=3.5,fade=2.5,kb=112)
# ---------- BORNEO ada yang hilang: satu sape' sahaja, gong jauh ----------
if ok('lb_sedih'):
    s=S(56,58,103,rit=8,rub=.03)
    for b in(0,16,32,48):gong(s,b,.42,.6,11,.2,'mf',800)
    PEN[:]=[2,4,5,9,10]   # tangga nada lebih muram
    sape(s,'s1',[(69,2),(70,1),(69,1),(65,2),(64,2),(62,3,.9),(None,1),(65,1.5),(69,.5),(74,2),(72,1,.9),(70,1),(69,3),(None,1),(70,1.5),(69,.5),(65,1),(64,1),(65,2),(62,2),(64,1),(65,.5),(64,.5),(62,2),(57,2,.8),(62,4,.75)],6,.68,-.08,True,.6,False,4200)
    for b,ms in((22,(38,45)),(30,(41,48)),(38,(43,50)),(46,(38,45))):pad(s,b,8,ms,.13)
    s.lagu('rc','rc',[(74,3),(72,1),(70,2),(69,3.5)],44,.3,None,a=.1,r=.5,pan=.25,skip=.1)
    PEN[:]=[2,4,6,9,11];badan(s,'s1');s.siap('lb_sedih',C_,(3.,.035),kb=112,lufs=-19)
# ---------- MALAYA/JAWA menu: sedikit kapal, langit besar. Gong, suling, trompet jauh ----------
if ok('my_menu'):
    s=S(88,63,104,rit=8,rub=.012);AK=[{'D':(38,(62,69,74)),'E':(39,(63,70,75)),'F':(41,(65,69,72)),'G':(43,(62,67,74)),'A':(45,(61,69,73))}[q] for q in 'DDDDDEDDFEDADEGAGEDDDD']
    for b,g in((0,.7),(8,.42),(16,.5),(24,.42),(32,.55),(40,.42),(48,.75),(56,.5),(64,.6),(72,.42),(80,.5)):gong(s,b,g,-11.4,15,.05,'mf',700)
    for bar in range(2,20):   # degupan: gendang dan bass
        o=bar*4;v=.36 if bar<8 else .44 if bar<12 else .66 if bar<16 else .36
        dum(s,o,v,-5);dum(s,o+.5,v*.55,-5)
        if bar>=8:ta(s,o+2.5,v*.4,-2);ta(s,o+3,v*.5,-2)
        r=AK[bar][0]
        for q,h in((0,.9),(1.5,.4),(2,.9),(3.5,.4)):s.not_('pz','pz',o+q,r if q!=2 else r+7,h,.42*(1.3 if 12<=bar<16 else 1),'_v3_',.002,.12,-.1)
    
    for bar in range(4,20):   # petikan kecil seperti kecapi
        for i,q in enumerate((0,.5,1,1.5,2,2.5,3)):
            c=AK[bar][1];sp(s,'s2',bar*4+q,c[(0,1,2,1,2,1,2)[i]],.7,.24 if bar<12 or bar>=16 else .33,.38,3400)
    for i in range(22):pad(s,i*4,4,(AK[i][0],AK[i][0]+7),.2 if i<12 or i>=16 else .34)
    s.lagu('rc','rc',[(69,3),(70,.5),(69,.5),(67,2),(65,1),(63,1),(62,3),(None,1),(65,1.5),(67,.5),(69,1),(74,1,1.1),(72,2),(70,1),(69,1),(67,2),(65,1),(63,1),(62,3.6),(None,.4)],16,.62,None,a=.08,r=.25,pan=-.15,skip=.1)
    s.lagu('tp','tpv',[(69,2),(74,2,1.05),(75,2,1.1),(74,1),(72,1),(70,1.5),(69,.5),(67,1),(70,1),(69,3.8)],48,.66,'_v1_',a=.05,r=.3,pan=.12,skip=.07)
    s.lagu('rc','rc',[(70,1.5),(69,.5),(67,1),(65,1),(63,2),(65,1),(63,1),(62,6)],66,.5,None,a=.1,r=.5,pan=-.15,skip=.1)
    badan(s,'s2');s.siap('my_menu',C_,(2.9,.032),kb=128)
# ---------- JAWA radio 1942: keroncong ----------
def keron(s,bars,CH,v=1.):
    for bar in range(bars):
        o=bar*4;r,c=CH[bar%len(CH)];up=[x+12 if x<67 else x for x in c]
        s.not_('pz','pz',o,r,1.6,.75*v,'_v3_',.002,.1,0);s.not_('pz','pz',o+2,r+7 if r<40 else r-5,1.5,.62*v,'_v3_',.002,.1,0)
        for q,k in((.5,0),(1,1),(1.5,2),(2.5,1),(3,2),(3.25,1),(3.5,0)):s.not_('pz','pz',o+q,r+12+(0,7,12)[k] if r+12+(0,7,12)[k]<62 else r+12,.18,.3*v,'_v3_',.002,.05,.15)   # cello dipetik, meniru kendang
        for i in range(8):   # cak: selang-seli
            for m in up:sp(s,'uk',o+i*.5+.25,m+(12 if m<69 else 0),.16,.22*v,.4,6000)
        for i in range(8):sp(s,'uk',o+i*.5,up[i%3]+(12 if i%4==3 and up[i%3]<72 else 0),.3,.3*v,-.4,6000)   # cuk: pecahan akor
F_=(41,(65,69,72));Bb=(34,(65,70,74));C7=(36,(64,70,72));G7=(43,(65,67,71));Dm=(38,(65,69,74));F7=(41,(63,69,72))
if ok('my_radio'):
    CH=[F_,F_,Bb,F_,C7,C7,F_,F7,Bb,Bb,F_,Dm,G7,C7,F_,F_]
    s=S(33*4,104,105,rit=4,rub=.006);keron(s,32,CH);A=[(72,1.5),(74,.5),(72,1),(69,1),(65,1),(67,.5),(69,.5),(72,2),(74,1.5),(77,.5),(74,1),(70,1),(72,3),(None,1),(70,1.5),(72,.5),(70,1),(67,1),(64,1),(67,.5),(70,.5),(72,2),(69,1),(72,.5),(69,.5),(67,1),(69,1),(65,2),(69,1),(72,1),
       (74,1.5),(75,.5),(74,1),(70,1),(77,1.5),(74,.5),(70,2),(72,1),(74,.5),(72,.5),(69,1),(65,1),(69,1),(74,1),(72,1),(69,1),(71,1.5),(69,.5),(67,1),(71,1),(70,1),(72,.5),(70,.5),(67,1),(64,1),(65,3),(None,1),(65,2),(None,2)]
    s.lagu('sv','sv',A,0,.85,'_f',a=.05,r=.12,pan=-.1,skip=.1);s.lagu('rc','rc',A[:-3]+[(65,3),(None,1)],64,.85,None,a=.04,r=.12,pan=.1,skip=.08)
    s.lagu('sv','sv',[(None,4),(69,2),(65,2),(65,2),(67,2),(69,3),(None,1),(64,2),(67,2),(64,3),(None,1),(65,2),(69,2),(69,3),(None,1)],64,.42,'_f',a=.08,r=.15,pan=-.2,skip=.1)
    s.lagu('sv','sv',[(70,2),(74,2),(70,3),(None,1),(69,2),(65,2),(65,2),(69,2),(67,2),(65,2),(64,2),(67,2),(69,3)],96,.42,'_f',a=.08,r=.15,pan=-.2,skip=.1)
    s.not_('pz','pz',128,41,2,.8,'_v3_',.002,.2);[sp(s,'uk',128+i*.06,m,2.,.5,0) for i,m in enumerate((65,69,72,77))]
    badan(s,'uk');s.siap('my_radio',C_,(.8,.012),tail=2.5,fade=1.2,lufs=-16,mono=True,kb=96)
if ok('my_baik'):
    CH=[F_,Dm,Bb,C7,F_,Dm,G7,C7,Bb,C7,F_,F_]
    s=S(49,86,106,rit=5,rub=.01);keron(s,12,CH,.8)
    s.lagu('mh','mh',[(72,2),(69,1),(72,1),(74,2),(69,2,.9),(70,1.5),(72,.5),(74,1),(77,1),(72,3),(None,1),(72,1),(74,.5),(72,.5),(69,2),(65,1),(69,1),(74,2),(71,1.5),(72,.5),(74,1),(71,1),(72,3),(None,1),(74,1.5),(72,.5),(70,1),(74,1),(72,1),(70,.5),(69,.5),(67,2),(65,6)],0,.7,None,a=.04,r=.2,pan=-.1,skip=.06)
    s.lagu('rc','rc',[(None,4),(77,3),(None,1),(74,3),(None,1),(76,3),(None,5),(77,3),(None,1),(79,3),(None,1),(76,3),(None,1),(77,3),(None,1),(76,2),(79,2),(77,5)],0,.36,None,a=.08,r=.3,pan=.25,skip=.08)
    s.not_('pz','pz',48,41,2,.6,'_v3_',.002,.2);badan(s,'uk');s.siap('my_baik',C_,(1.4,.018),tail=3.5,fade=2.5,kb=112)
if ok('my_sedih'):
    s=S(44,54,107,rit=8,rub=.02)
    for b in(0,16,32):gong(s,b,.36,-11.4,12,.1,'mf',600)
    for b,ms in((4,(38,45)),(12,(41,48)),(20,(43,50)),(28,(45,52)),(36,(38,45))):pad(s,b,8,ms,.17)
    s.lagu('mh','mh',[(69,2),(65,1),(67,1),(69,3),(None,1),(72,1.5),(70,.5),(69,1),(67,1),(65,3),(None,1),(67,1),(69,1),(70,2,1.05),(69,1),(65,1),(64,2),(64,1),(65,1),(64,1),(61,1),(62,4,.85),(62,3,.6)],4,.62,None,a=.09,r=.4,pan=-.08,skip=.08)
    s.siap('my_sedih',C_,(3.,.035),kb=112,lufs=-19)
# ---------- rumah panjang: orang bermain sape' di dalam rumah (dalam dunia, tiada alat lain) ----------
if ok('lb_rumah'):
    s=S(72,72,108,rit=6,rub=.02)
    sape(s,'s1',[(69,1.5),(71,.5),(74,1),(71,1),(69,1),(66,1),(64,2),(66,1),(69,.5),(66,.5),(64,1),(62,1),(62,3),(None,1)],0,.7,0,True,.6)
    sape(s,'s1',[(74,1),(76,.5),(74,.5),(71,1),(74,1),(69,2),(71,.5),(69,.5),(66,1),(64,1.5),(66,.5),(69,1),(66,1),(62,3),(None,1)],16,.75,0,True,.6)
    sape(s,'s1',[(69,.5),(71,.5),(69,.5),(66,.5),(69,2),(74,1),(71,.5),(69,.5),(66,2),(64,.5),(66,.5),(64,.5),(62,.5),(64,2),(66,1),(64,1),(62,2)],32,.75,0,True,.6)
    sape(s,'s1',[(78,1),(76,1),(74,2),(76,.5),(74,.5),(71,1),(69,2),(71,1),(74,.5),(71,.5),(69,1),(66,1),(64,1),(62,1),(62,5)],48,.7,0,True,.6)
    badan(s,'s1');s.siap('lb_rumah',{'s1':(1.,.9,.16,5000)},(.6,.01),tail=2.5,fade=1.5,lufs=-18,mono=True,kb=80)
