# ======== dek penerbangan (z -8.3..-4.45), hidung (-10.6..-8.3), ekor (7.75..11.2)
DKY=-.20
def floor(z0,z1,y,w,col,tile,seg=.3,x0=None):
    n=max(1,int(round((z1-z0)/.45)))
    for k in range(n):
        a,b=z0+(z1-z0)*k/n,z0+(z1-z0)*(k+1)/n
        for s in((-1,1) if x0 else (0,)):
            p,q=(-w,w) if not x0 else sorted((s*x0,s*w));quad((p,y,b),(q,y,b),(q,y,a),(p,y,a),col,tile,seg)
floor(-8.15,-6.88,DKY,1.05,GR*.62,PAINT);floor(-6.88,-6.36,DKY,1.05,GR*.62,PAINT,.3,.24);floor(-6.36,-4.45,DKY,1.05,GR*.62,PAINT)
for z_ in(-6.88,-6.36):box((0,DKY-.02,z_),(.50,.05,.03),GR*.9)
for s_ in(-1,1):box((s_*.24,DKY-.02,-6.62),(.03,.05,.52),GR*.9)
for y_ in(-.62,-.42):cyl((-.20,y_,-6.86),(.20,y_,-6.86),.014,ST,PLAIN,6)   # lubang laluan ke hidung + anak tangga
for z in(-7.9,-7.48,-7.06,-6.0,-5.58,-5.16,-4.74):box((0,DKY+.004,z),(1.9,.008,.018),ST*.8,PLAIN)
# kerusi berperisai
def seat(x,z,y,col=OD*1.1):
    box((x,y+.30,z),(.40,.05,.40),col,PAINT);box((x,y+.345,z-.01),(.36,.06,.36),CV*.7,CANV);box((x,y+.58,z+.22),(.42,.62,.035),col,PAINT,rot('x',.10));box((x,y+.60,z+.185),(.35,.46,.05),CV*.6,CANV,rot('x',.10))
    box((x,y+.96,z+.27),(.26,.16,.04),col,PAINT,rot('x',.10))
    for s in(-1,1):
        box((x+s*.215,y+.47,z+.05),(.03,.05,.30),col*.9);cyl((x+s*.15,y,z-.12),(x+s*.15,y+.28,z-.12),.016,ST,PLAIN,6);cyl((x+s*.15,y,z+.14),(x+s*.15,y+.28,z+.14),.016,ST,PLAIN,6)
        tube([(x+s*.11,y+.90,z+.17),(x+s*.10,y+.60,z+.12)],.012,HRN,5)
HRN=np.array([.50,.45,.32])
for x in(-.4,.4):seat(x,-6.98,DKY)
# papan instrumen: 4 panel dail, pelindung silau, pendawaian
PZ=-7.93
box((0,.18,PZ-.03),(1.62,.62,.04),DK*1.1,PAINT)
for k,x in enumerate((-.585,-.195,.195,.585)):box((x,.27,PZ),(.375,.36,.035),DK*.9,PAINT,front=(0,DIAL2 if k in(1,2) else DIAL),seg=.4)
for k,x in enumerate((-.48,.48)):box((x,-.02,PZ),(.52,.16,.03),DK*1.2,PAINT)
for x in np.linspace(-.66,-.30,7):cyl((x,-.02,PZ+.015),(x,-.02,PZ+.04),.011,ST*1.3,PLAIN,6);cyl((-x,-.02,PZ+.015),(-x,-.02,PZ+.04),.011,ST*1.3,PLAIN,6)
box((0,.475,PZ+.10),(1.56,.03,.30),DK*.8,PAINT,rot('x',.06));box((0,.46,PZ+.25),(1.56,.05,.02),DK*.6)
for x in(-.054,-.018,.018,.054):box((x,.50,PZ+.245),(.026,.03,.02),np.array([.55,.05,.03]),PLAIN)      # butang feathering
# konsol tengah: throttle, campuran, prop, autopilot
box((0,-.02,-7.55),(.26,.36,.46),DK*1.6,PAINT);box((0,.17,-7.55),(.27,.03,.47),DK*1.2,PAINT,rot('x',-.12))
for r,(z,c,h) in enumerate(((-7.68,ST*1.6,.15),(-7.55,np.array([.5,.05,.03]),.12),(-7.42,np.array([.06,.10,.35]),.10))):
    for x in(-.075,-.025,.025,.075):cyl((x,.17,z),(x,.17+h,z-.04),.005,ST*1.3,PLAIN,5);lathe((x,.165+h,z-.04),(0,1,0),[(0,1e-3),(.006,.014),(.020,.016),(.030,.010),(.034,1e-3)],c,PLAIN,8)
box((0,-.10,-7.305),(.24,.18,.02),DK*1.2,PAINT,front=(0,DIAL2))
for s in(-1,1):lathe((s*.137,-.05,-7.50),(s,0,0),[(0,.085),(.022,.085),(.022,.02),(.03,1e-3)],DK*1.6,PAINT,18)
# yoke: tiang, hab, roda separuh dengan tanduk; tangan juruterbang di (x+-.156, .56, -7.44)
YOK=[]
for x in(-.4,.4):
    cyl((x,DKY,-7.66),(x,.50,-7.52),.026,ST*1.1,PAINT,10);box((x,.52,-7.50),(.10,.10,.07),DK*1.8,PAINT);box((x,.52,-7.475),(.24,.035,.03),DK*1.5)
    for s in(-1,1):tube([(x+s*.10,.50,-7.475),(x+s*.150,.47,-7.47),(x+s*.172,.55,-7.465),(x+s*.165,.64,-7.46)],.015,DK*1.4,8)
    box((x,.52,-7.455),(.05,.05,.008),YE*.7,PLAIN)
    for s in(-1,1):box((x+s*.11,-.05,-7.80),(.10,.16,.03),ST,PAINT,rot('x',-.5));cyl((x+s*.11,-.10,-7.86),(x+s*.11,.04,-7.90),.01,ST,PLAIN,6)
# panel siling, lampu, tuas
box((0,1.06,-7.05),(.62,.05,.62),DK*1.5,PAINT);
for x in(-.18,.18):box((x,1.02,-7.05),(.30,.03,.50),DK*1.2,PAINT)
for x in np.linspace(-.27,.27,8):
    for z in(-7.22,-7.05,-6.88):cyl((x,1.005,z),(x,.975,z+.01),.006,ST*1.5,PLAIN,5)
# konsol sisi + oksigen + tingkap: panel, kotak radio, carta
for s in(-1,1):
    box((s*.86,.10,-7.35),(.14,.30,.95),GR*.9,PAINT);box((s*.785,.12,-7.55),(.02,.16,.18),DK*1.4,PAINT,front=(3 if s>0 else 2,DIAL2));box((s*.785,.12,-7.25),(.02,.16,.18),DK*1.4,PAINT,front=(3 if s>0 else 2,DIAL))
    tube([(s*.77,.05,-7.2),(s*.68,-.02,-7.05),(s*.60,.10,-7.02)],.013,DK*2.5,6);tube([(s*.86,.34,-8.0),(s*.88,.32,-6.6),(s*.88,.30,-4.6)],.018,AL*.7,6)
    box((s*.80,.262,-7.05),(.16,.012,.24),np.array([.72,.70,.60]),WHITE)
# belakang kerusi: stesen jurutera / turret atas
a_=np.linspace(0,2*np.pi,37);tube([(np.sin(t)*.50,1.02,-6.0+np.cos(t)*.50) for t in a_],.035,ST*.9,8,PAINT);tube([(np.sin(t)*.44,.96,-6.0+np.cos(t)*.44) for t in a_],.018,DK*1.6,6)
lathe((0,DKY,-6.0),(0,1,0),[(0,1e-3),(.0,.34),(.035,.34),(.036,.32),(.036,1e-3)],GR*.8,PAINT,24)
for s in(-1,1):
    cyl((s*.40,DKY,-5.72),(s*.44,1.0,-5.72),.022,GR,PLAIN,8);cyl((s*.40,DKY,-6.28),(s*.44,1.0,-6.28),.022,GR,PLAIN,8)
    box((s*.50,.50,-6.0),(.20,.42,.30),OD*1.1,PAINT);box((s*.42,.74,-6.0),(.05,.06,.12),BR,BELT)
    box((s*.86,.10,-5.35),(.16,.55,.62),DK*1.6,PAINT,front=(3 if s>0 else 2,DIAL if s>0 else DIAL2))
    for z in(-5.65,-5.15):
        r=.115;c=np.array([s*.76,.62,z]);lathe(c-np.array([0,0,.21]),(0,0,1),[(0,1e-4),(.012,.05),(.045,.095),(.085,r),(.335,r),(.375,.095),(.408,.05),(.42,1e-4)],YE,PAINT,14)
box((.55,.05,-4.75),(.42,.48,.34),OD,PAINT);box((-.62,-.02,-4.75),(.40,.34,.40),CV,CANV)
lathe((-.62,.16,-4.78),(0,1,0),[(0,1e-4),(.002,.055),(.26,.055),(.31,.03),(.36,.028),(.365,1e-4)],np.array([.50,.05,.035]),PAINT,14)
for s in(-1,1):box((s*1.02,-.17,-5.7),(.30,.20,2.5),GR*.8,PAINT);box((s*1.08,-.17,-7.5),(.30,.20,1.2),GR*.8,PAINT)
# ---- hidung: dinding di bawah dek dengan laluan merangkak
for s in(-1,1):box((s*.70,-.62,-8.22),(.80,.82,.03),GR,PAINT)
box((0,-.26,-8.22),(1.9,.10,.05),GR*.9,PAINT)
quad((-1.0,-.2,-8.20),(1.0,-.2,-8.20),(1.0,.50,-8.20),(-1.0,.50,-8.20),GR*.9,PAINT,.25);quad((1.0,-.2,-8.24),(-1.0,-.2,-8.24),(-1.0,.62,-8.24),(1.0,.62,-8.24),GR*.95,PAINT,.25)
NY=-.72
floor(-10.45,-6.9,NY,.62,WD*.72,WOOD,.12)
for s in(-1,1):box((s*.62,NY-.03,-9.4),(.03,.07,2.1),GR*.8)
# meja navigator (kiri), rak radio kompas, carta, kerusi lipat
box((-.66,-.12,-8.66),(.50,.035,.56),WD*.85,WOOD);box((-.64,-.098,-8.68),(.36,.004,.46),np.array([.78,.75,.62]),WHITE)
for q in((-.10,.02,.30),(.06,-.12,.24),(.0,.10,.18)):box((-.64+q[0],-.095,-8.68+q[1]*.8),(q[2]*.02,.002,q[2]),np.array([.10,.16,.35]),PLAIN,rot('y',q[1]*8))
cyl((-.46,NY,-8.45),(-.46,-.13,-8.45),.015,ST,PLAIN,6);cyl((-.46,NY,-8.90),(-.46,-.13,-8.90),.015,ST,PLAIN,6)
box((-.72,.22,-8.42),(.26,.28,.26),DK*1.3,PAINT,front=(1,DIAL));box((-.44,.20,-8.36),(.24,.24,.18),DK*1.3,PAINT,front=(1,DIAL2));box((.62,.16,-8.40),(.46,.40,.24),GR*1.05,PAINT)
box((-.50,-.06,-8.55),(.05,.06,.07),BR,PLAIN);tube([(-.80,.10,-8.95),(-.62,.18,-8.95),(-.58,.12,-8.95)],.008,DK*3,6);lathe((-.58,.13,-8.95),(0,-1,0),[(0,.012),(.03,.045),(.032,1e-3)],GR*1.4,PLAIN,12)
# pengebom: kerusi, Norden, panel bom di kiri, pemilih selang
cyl((0,NY,-9.46),(0,NY+.33,-9.46),.035,ST,PLAIN,10);box((0,NY+.36,-9.46),(.36,.05,.34),CV*.7,CANV);box((0,NY+.325,-9.46),(.38,.02,.36),OD)
cyl((0,NY,-10.22),(0,-.40,-10.22),.045,DK*2,PAINT,12);box((0,-.36,-10.20),(.24,.07,.30),DK*2.4,PAINT);lathe((0,-.33,-10.22),(0,1,0),[(0,.10),(.12,.10),(.15,.08),(.16,1e-3)],DK*1.7,PAINT,18);cyl((.0,-.24,-10.08),(.0,-.14,-10.00),.028,DK*1.5,PAINT,12);cyl((0,-.142,-10.002),(0,-.125,-9.988),.034,DK*3,PLAIN,12)
for s in(-1,1):lathe((s*.12,-.28,-10.22),(s,0,0),[(0,.035),(.03,.035),(.03,1e-3)],ST,PLAIN,12)
box((-.70,-.24,-9.72),(.12,.40,.44),DK*1.4,PAINT,front=(2,DIAL2));box((-.62,-.47,-9.70),(.08,.06,.20),DK*1.2);cyl((-.60,-.44,-9.70),(-.60,-.34,-9.74),.008,ST*1.5,PLAIN,5)
box((.70,-.28,-9.72),(.12,.30,.40),DK*1.4,PAINT,front=(3,DIAL))
for s in(-1,1):
    box((s*.68,-.46,-9.10),(.22,.30,.42),WD*.9,WOOD,front=(3 if s>0 else 2,AMMO));A0=np.array([s*.66,-.30,-9.10]);A1=np.array([s*.80,-.16,-9.22]);
    for t in np.linspace(0,.9,7):
        p=A0*(1-t)+A1*t+np.array([0,.06*np.sin(np.pi*t),0]);p2=A0*(1-t-.14)+A1*(t+.14)+np.array([0,.06*np.sin(np.pi*min(1,t+.14)),0]);w=np.array([0,0,.05]);quad(p-w,p+w,p2+w,p2-w,BR*1.1,BELT,.3);quad(p+w,p-w,p2-w,p2+w,BR,BELT,.3)
    tube([(s*.72,.46,-10.2),(s*.80,.48,-9.2),(s*.84,.46,-8.4)],.013,DK*2,6)
for z in(-8.62,-8.62):lathe((.60,NY+.12,z),(0,0,1),[(0,1e-4),(.012,.05),(.045,.095),(.085,.11),(.32,.11),(.36,.095),(.40,1e-4)],YE,PAINT,14)
# ---- ekor: lantai merangkak, rumah roda ekor, landasan peluru, pelapik lutut, kaca perisai, pemegang
TY=lambda z:np.interp(z,[7.75,8.6,10.0,11.2],[-.55,-.50,-.40,-.36])
for k in range(7):
    a,b=7.76+k*.42,7.76+(k+1)*.42;w=.30;quad((-w,TY(b),b),(w,TY(b),b),(w,TY(a),a),(-w,TY(a),a),WD*.9,WOOD,.12)
box((0,TY(8.45)+.13,8.45),(.26,.24,.80),AL*.8,PAINT);lathe((0,TY(8.45)+.24,8.45),(1,0,0),[(-.07,1e-3),(-.07,.10),(-.03,.13),(.03,.13),(.07,.10),(.07,1e-3)],DK*1.5,PAINT,16)
for s in(-1,1):
    for z in(8.35,8.95):box((s*.40,TY(z)+.22,z),(.14,.40,.50),WD*.9,WOOD,front=(3 if s>0 else 2,AMMO))
    L=[(s*.36,TY(9.25)+.36,9.25),(s*.37,.05,9.6),(s*.34,.04,10.2),(s*.22,-.04,10.55)]
    for A_1,B_1 in zip(L[:-1],L[1:]):
        for t in np.linspace(0,.75,4):
            p=np.array(A_1)*(1-t)+np.array(B_1)*t;q=np.array(A_1)*(.75-t)+np.array(B_1)*(t+.25);w=np.array([0,.04,0]);quad(p-w,p+w,q+w,q-w,BR*1.1,BELT,.3);quad(p+w,p-w,q-w,q+w,BR,BELT,.3)
    box((s*.14,TY(10.2)+.26,10.02),(.17,.09,.30),CV*.6,CANV);box((s*.14,TY(10.2)+.11,10.02),(.15,.21,.27),AL*.8,PAINT)
    box((s*.40,.26,9.9),(.05,.14,.14),DK*1.5,PAINT,front=(3 if s>0 else 2,DIAL));tube([(s*.38,.20,9.9),(s*.30,.10,9.98),(s*.22,.18,10.02)],.012,GR*.5,6)
    tube([(s*.42,.40,7.8),(s*.42,.44,9.3),(s*.40,.50,10.3)],.012,DK*2,6)
    cyl((s*.10,.19,10.50),(s*.10,.31,10.44),.014,DK*1.5,PLAIN,8);cyl((s*.10,-.06,10.58),(s*.10,.19,10.50),.010,ST,PLAIN,8);box((s*.10,-.08,10.66),(.07,.10,.34),DK*1.3,PAINT)
box((0,-.10,10.56),(.46,.05,.06),DK*1.8);box((0,.42,10.62),(.62,.30,.02),OD*1.1,PAINT);box((0,TY(10.0)+.44,9.80),(.26,.05,.20),CV*.7,CANV);cyl((0,TY(10)+.0,9.80),(0,TY(10)+.43,9.80),.022,ST,PLAIN,8)
for s in(-1,1):cyl((s*.27,-.14,10.63),(s*.27,.30,10.63),.012,DK*2,PLAIN,8)
# bidik gelang ekor + bolt plat perisai
cyl((0,.56,10.63),(0,.745,10.66),.008,DK*1.5,PLAIN,8);tube([(.055*np.cos(a),.80+.055*np.sin(a),10.66) for a in np.linspace(0,2*np.pi,25)],.005,DK*1.5,6);tube([(.022*np.cos(a),.80+.022*np.sin(a),10.66) for a in np.linspace(0,2*np.pi,17)],.003,DK*1.5,5);cyl((-.055,.80,10.66),(.055,.80,10.66),.0025,DK*1.5,PLAIN,5);cyl((0,.745,10.66),(0,.855,10.66),.0025,DK*1.5,PLAIN,5)
for s in(-1,1):
    for y in(.31,.53):cyl((s*.26,y,10.612),(s*.26,y,10.602),.014,ST,PLAIN,8);cyl((s*.09,y,10.612),(s*.09,y,10.602),.014,ST,PLAIN,8)
