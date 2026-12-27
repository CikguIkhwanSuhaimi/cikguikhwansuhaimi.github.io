# ---- ekor B-24: lantai berjalan (siling tinggi), rel peluru, sekatan bulat, turret Consolidated: gelang, kerusi, pemegang (METER)
TY=lambda z:np.interp(z,[7.75,8.6,10.0,11.2],[-.55,-.50,-.40,-.36])
for k in range(6):
    a,b=7.76+k*.42,7.76+(k+1)*.42;w=.32 if b<9.5 else .27;quad((-w,TY(b),b),(w,TY(b),b),(w,TY(a),a),(-w,TY(a),a),WD*.9,WOOD,.12)
    for s in(-1,1):quad((s*w-.012,TY(b)-.03,b),(s*w+.012,TY(b)-.03,b),(s*w+.012,TY(a)+.004,a),(s*w-.012,TY(a)+.004,a),AL*.8,PLAIN)
quad((-.27,TY(10.28),10.28),(.27,TY(10.28),10.28),(.27,TY(10.28)-.14,10.28),(-.27,TY(10.28)-.14,10.28),WD*.6,WOOD,.12)
for s in(-1,1):   # kotak peluru besar dan rel tali peluru ke turret
    for z in(8.35,8.95):box((s*.40,TY(z)+.22,z),(.14,.40,.50),WD*.9,WOOD,front=(3 if s>0 else 2,AMMO))
    L=[(s*.39,TY(9.2)+.40,9.12),(s*.40,.14,9.5),(s*.40,.36,9.9),(s*.37,.50,10.32)]
    for A_1,B_1 in zip(L[:-1],L[1:]):
        for t in np.linspace(0,.75,4):
            p=np.array(A_1)*(1-t)+np.array(B_1)*t;q=np.array(A_1)*(.75-t)+np.array(B_1)*(t+.25);w=np.array([0,.04,0]);quad(p-w,p+w,q+w,q-w,BR*1.1,BELT,.3);quad(p+w,p-w,q-w,q+w,BR,BELT,.3)
    for z,y in((9.4,.10),(9.9,.28)):cyl((s*.47,y,z),(s*.38,y,z),.010,ST,PLAIN,6)
    tube([(WALL(s,.72,q/BZ,.07),.72,q) for q in(7.8,8.6,9.4,10.2)],.012,DK*2,6)
    box((s*.44,.44,9.55),(.05,.14,.14),DK*1.5,PAINT,front=(3 if s>0 else 2,DIAL));tube([(s*.42,.38,9.55),(s*.36,.30,9.75),(s*.36,.42,10.0)],.012,GR*.5,6)
# gelang tapak turret dan rangka penyokong; kerusi pada tiang dari tapak
a=np.linspace(0,2*np.pi,37);tube([(np.sin(t)*.43,.235,10.80+np.cos(t)*.43) for t in a],.026,ST*.9,8,PAINT);tube([(np.sin(t)*.36,.215,10.80+np.cos(t)*.36) for t in a],.014,DK*1.6,6)
for s in(-1,1):cyl((s*.40,-.34,10.24),(s*.40,.23,10.62),.020,GR,PAINT,8);box((s*.31,-.12,10.26),(.05,.50,.05),GR*.9,PAINT)
box((0,.225,10.52),(.34,.05,.30),CV*.7,CANV);box((0,.19,10.52),(.36,.025,.32),OD);cyl((0,-.36,10.30),(0,.18,10.48),.028,ST,PLAIN,8);tube([(-.36,.21,10.62),(0,.18,10.60),(.36,.21,10.62)],.018,ST,6)
box((0,.60,10.26),(.30,.44,.020),OD*1.1,PAINT) if 0 else None
for s in(-1,1):cyl((s*.10,.53,10.80),(s*.10,.65,10.76),.014,DK*1.5,PLAIN,8);cyl((s*.10,.40,10.86),(s*.10,.53,10.80),.010,ST,PLAIN,8)
box((0,.40,10.87),(.26,.05,.08),DK*1.6,PAINT);cyl((0,.235,10.92),(0,.40,10.87),.022,ST,PLAIN,8)
cyl((0,.40,10.87),(0,.70,10.86),.014,DK*1.8,PLAIN,8)
# kolar: menutup celah antara hujung badan dan turret
for i in range(40):
    a0,a1=[q/40*2*np.pi for q in(i,i+1)];P_=lambda a,r_:(np.sin(a)*r_,.69+np.cos(a)*r_,10.29);quad(P_(a0,.385),P_(a0,.66),P_(a1,.66),P_(a1,.385),GR*.9,PAINT,.4)
cyl((-.30,.655,10.82),(.30,.655,10.82),.013,DK*1.8,PLAIN,8)   # palang engsel senapang dan dua tiang ke gelang
for s in(-1,1):cyl((s*.30,.655,10.82),(s*.355,.235,10.82),.015,DK*1.8,PLAIN,8);box((s*.355,.245,10.82),(.07,.03,.09),DK*1.6,PAINT)
