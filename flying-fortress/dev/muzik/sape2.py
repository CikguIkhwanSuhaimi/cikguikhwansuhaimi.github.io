"""Sape' versi 2: ikut kajian (EBProceedings 4290; BioResources 18(4) 6761): 4 tali do-do-so-so, melodi di tali PALING RENDAH, tali lain berdengung tanpa henti, motif pendek berulang dan beralih oktaf, I-V-I, dua pemain. Melodi gubahan sendiri."""
import sys;sys.argv=['x','tiada']
exec(open('lagu2.py').read())
D,A=50,57
def pt(s,bus,b,m,h,v,pan,cut=2300,late=0.,want='_vl2_'):
    s.not_(bus,'sp',b,m,h,v,want,.003,.35,pan,cut=cut,late=late,hum=.009)
def dengung(s,bus,b0,n,v,pan,V=()):   # tali 2-4: pola goyang, dibiarkan berbunyi
    for i in range(n):
        o=b0+i*4;five=i%8 in V
        for u,m,w in((0,D,1),(.5,A,.55),(1.5,A,.7),(2,D,.8),(2.5,A,.5),(3.5,A,.65)):
            if s.R.random()<.94:pt(s,bus,o+u,(A-12+12 if five and m==D else m),1.9,v*w*s.R.uniform(.85,1.1),pan,1700)
def mel(s,bus,seq,b,v,pan,orn=.22,up=0,late=0.,cut=2700):
    for q in seq:
        m,h=q[0],q[1];w=v*(q[2] if len(q)>2 else 1)*s.R.uniform(.9,1.07)
        if m is not None:
            m+=up
            if s.R.random()<orn and h>=1:pt(s,bus,b,m-2 if (m-50)%12 not in(0,5) else m-1,.16,w*.55,pan,cut,late);l=late+.065
            else:l=late
            pt(s,bus,b,m,h+.6,w,pan,cut,l,'_vl3_' if w>.8 else '_vl2_')
        b+=h
    return b
# motif: rendah, sinkopasi, banyak not ulang; ada not ke-4 dan ke-7 sebagai lintasan
M1=[(54,.5),(54,.5),(57,1),(54,.5),(52,.5),(50,1),(54,.5),(54,.5),(57,.5),(59,1),(57,1.5)]
M2=[(54,.5),(54,.5),(57,1),(54,.5),(52,.5),(50,1),(52,.5),(54,.5),(52,.5),(50,1),(50,1.5)]
N1=[(57,1),(57,.5),(59,.5),(61,1),(59,.5),(57,.5),(55,.5),(54,.5),(55,.5),(57,1),(57,1.5)]
N2=[(57,1),(54,.5),(55,.5),(57,.5),(54,.5),(52,1),(49,.5),(52,.5),(49,.5),(50,1),(50,1.5)]
MX={'s1':(1.,.95,.16,3600),'s2':(.8,.9,.18,2600),'dr':(.55,.7,.3,1500),'go':(.4,.4,.5,900)}
s=S(136,92,201,rit=6,rub=.008)   # A: tradisional, dua pemain
dengung(s,'s2',0,33,.62,.28)
b=16
for k,(q,u) in enumerate([(M1,0),(M2,0),(M1,0),(M2,0),(N1,0),(N2,0),(M1,12),(M2,12),(N1,12),(N2,0),(M1,0),(M2,0),(M1,0),(M2,0)]):
    if b+8<=136:mel(s,'s1',q,b,.95 if u==0 else .8,-.22,.16+.03*k,u);dengung(s,'s1',b,2,.26,-.22);b+=8
mel(s,'s1',[(50,4)],128,.9,-.2,0)
for i in range(8,31):
    r=1+i%2;pk(s,'dr',TM%(2,r),i*4,.5,-5,1.4,0,900);pk(s,'dr',TM%(2,r),i*4+2.5,.3,-5,1.2,0,900)
for b in(32,64,96,128):gong(s,b,.35,.62,14,.15,'mf',600)
for k in('s1','s2'):x=s.B[k];s.B[k]=x*.75+lp(hp(x,110),380,1)*1.1
s.siap('sape_A',MX,(1.1,.014),tail=4,fade=3,kb=128,out='contoh')
s=S(60,60,202,rit=8,rub=.03)   # B: moden, tenang, seorang
for i in range(15):
    o=i*4
    for u,m,w in((0,D,1),(1,A,.5),(1.5,62,.35),(2.5,A,.5),(3,D if i%4!=2 else A,.6)):pt(s,'s1',o+u,m,3.4,.5*w,0,1700)
B=[(None,8),(54,1.5),(57,.5),(59,1),(57,1),(54,1.5),(52,.5),(50,2),(54,1.5),(57,.5),(61,1),(62,1),(59,1.5),(57,.5),(57,2),(66,1.5),(64,.5),(62,1),(61,1),(59,1.5),(57,.5),(54,2),(55,1),(54,.5),(52,.5),(49,1),(52,1),(50,4),(54,1.5),(57,.5),(59,1),(57,1),(54,1),(52,1),(50,6)]
mel(s,'s1',B,0,.9,0,.25,0,0,2900);x=s.B['s1'];s.B['s1']=x*.75+lp(hp(x,110),380,1)*1.1
s.siap('sape_B',{'s1':(1.,.85,.3,3800)},(2.2,.025),tail=5,fade=3.5,kb=128,out='contoh')
print({k:round(sum(q[1] for q in v),1) for k,v in dict(M1=M1,M2=M2,N1=N1,N2=N2).items()},sum(q[1] for q in B))
# C: ada yang hilang. Seorang, sangat perlahan, not ke-6 rendah sebagai pusat; tali dengung jarang
s=S(48,50,203,rit=8,rub=.035);E=47
for i in range(12):
    o=i*4
    for u,m,w in((0,E if i%4 in(0,1,3) else 55,1),(1.5,59 if i%4!=2 else 62,.45),(3,E if i%4!=2 else 55,.5)):pt(s,'s1',o+u,m,3.6,.46*w,0,1500)
C=[(None,4),(59,2),(57,.5),(54,1.5),(57,2),(54,1),(52,1),(54,3),(None,1),(59,1.5),(62,.5),(61,1),(59,1),(57,2),(54,.5),(57,1.5),(54,2),(52,1),(50,1),(47,3),(None,1),(54,1.5),(52,.5),(50,2),(52,1),(50,1),(47,8)]
mel(s,'s1',C,0,.82,0,.2,0,0,2400);x=s.B['s1'];s.B['s1']=x*.75+lp(hp(x,110),380,1)*1.1
s.siap('sape_C',{'s1':(1.,.8,.32,3400)},(2.6,.03),tail=5,fade=3.5,kb=112,lufs=-19,out='contoh');print('C',sum(q[1] for q in C))
