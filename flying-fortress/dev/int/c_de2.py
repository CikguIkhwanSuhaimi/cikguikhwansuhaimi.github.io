# ======== kokpit dan hidung He 111H (kaca penuh; tiada kulit dalam di sini)
BKL=BK*2.2
# papan instrumen tergantung dari bumbung + papan enjin di kiri
R1=rot('x',1.05-np.pi/2+.35)
box((-.30,.975,-6.30),(.44,.03,.05),RLD);
for x in(-.42,-.18):box((x,.915,-6.27),(.22,.17,.035),BKL,PAINT,rot('x',-.45),front=(0,DIAL if x<-.3 else DIAL2))
box((-.30,.915,-6.295),(.46,.20,.03),RLD,PAINT,rot('x',-.45))
for x in(-.44,-.16):tube([(x,.96,-6.32),(x,1.02,-6.33)],.010,RLD,5)
box((-.70,.17,-5.92),(.05,.24,.40),BKL,PAINT,front=(1+1,DIAL))
box((-.665,.17,-5.92),(.02,.22,.38),BKL,PAINT,front=(2,DIAL))
# kolum: lengan ayun, roda separa di tangan juruterbang
cyl((-.05,-.30,-6.28),(-.27,.02,-6.22),.026,RLD,PAINT,10);cyl((-.27,.02,-6.22),(-.27,.35,-6.14),.022,RLD,PAINT,10);box((-.27,.37,-6.125),(.10,.07,.05),BKL,PAINT)
a_=np.linspace(-.65,np.pi+.65,17);tube([(-.27+np.cos(t)*.150,.375+np.sin(t)*-.10+.02,-6.105) for t in a_],.013,BKL,8)
box((-.27,.375,-6.108),(.28,.025,.02),BKL,PLAIN);box((-.27,.375,-6.094),(.045,.045,.006),np.array([.45,.40,.30]),PLAIN)
# pedal, konsol pendikit, roda trim, suis
for s in(-1,1):box((-.27+s*.11,-.30,-6.52),(.10,.15,.025),RLD,PAINT,rot('x',-.5));cyl((-.27+s*.11,-.38,-6.56),(-.27+s*.11,-.24,-6.60),.010,ST,PLAIN,6)
box((-.56,-.06,-5.84),(.14,.12,.34),BKL,PAINT)
for i,x in enumerate((-.585,-.535)):
    cyl((x,0,-5.84),(x,.15,-5.90),.007,ST*1.3,PLAIN,6);lathe((x,.15,-5.90),(0,1,0),[(0,1e-3),(.006,.016),(.022,.018),(.034,.010),(.036,1e-3)],BK*2.5 if i else BK*2.5,PLAIN,10)
    cyl((x,0,-5.74),(x,.09,-5.76),.006,ST*1.3,PLAIN,6);lathe((x,.09,-5.76),(0,1,0),[(0,1e-3),(.006,.011),(.020,.012),(.028,1e-3)],np.array([.5,.05,.03]),PLAIN,8)
lathe((-.63,-.05,-5.62),(-1,0,0),[(0,.09),(.02,.09),(.02,.02),(.03,1e-3)],RLD,PAINT,18)
# sofa berkapas pemerhati (meniarap di belakang MG 15), alat bidik Lotfe, panel bom, carta
for k in range(6):box((.174,-.515,-7.40+k*.215),(.44,.085,.205),np.array([.035,.022,.013]),CANV)
box((.174,-.585,-6.86),(.46,.06,1.34),RLD)
for z in(-7.35,-6.4):
    for x in(-.02,.37):cyl((x,-.68,z),(x,-.60,z),.014,ST,PLAIN,6)
cyl((-.16,-.74,-7.62),(-.16,-.40,-7.62),.05,BKL,PAINT,14);box((-.16,-.36,-7.62),(.14,.10,.18),BKL,PAINT);cyl((-.16,-.31,-7.58),(-.16,-.20,-7.50),.028,BK*3,PAINT,12);cyl((-.16,-.20,-7.50),(-.16,-.185,-7.492),.034,BK*3,PLAIN,12);lathe((-.08,-.38,-7.62),(1,0,0),[(0,.028),(.03,.028),(.03,1e-3)],ST,PLAIN,10)
box((.66,.02,-6.55),(.06,.30,.46),BKL,PAINT,front=(3,DIAL2));box((.655,-.20,-6.50),(.05,.08,.34),RLD,PAINT)
for z in np.linspace(-6.66,-6.36,6):cyl((.63,-.20,z),(.60,-.19,z),.007,np.array([.7,.65,.5]),PLAIN,5)
box((.62,-.34,-6.02),(.16,.26,.34),np.array([.20,.12,.06]),CANV);box((.60,-.20,-6.02),(.10,.05,.26),np.array([.74,.71,.60]),WHITE,rot('z',.2))
def drum0(c):
    for q in(-1,1):lathe(np.array(c)+np.array([0,0,q*.046]),(0,0,q*1.),[(-.036,.045),(-.036,.066),(.030,.066),(.036,.050),(.036,1e-3)],BK*2.2,PAINT,12)
for z in(-6.98,-7.2):drum0((.56,-.42,z))
box((.56,-.50,-7.09),(.16,.014,.42),RLD,PAINT)
tube([(.70,.28,-5.4),(.72,.26,-6.2),(.66,.22,-7.0)],.011,BK*3,6);tube([(-.72,.34,-5.4),(-.74,.34,-6.2)],.009,YE*.7,5)
for s,z in((-1,-5.55),(1,-5.9)):box((s*.74,.10,z),(.04,.13,.13),BK*2.4,PAINT,front=(3 if s>0 else 2,DIAL));tube([(s*.72,.04,z),(s*.62,-.10,z-.05),(s*.55,.02,z-.1)],.012,BK*3,6)
