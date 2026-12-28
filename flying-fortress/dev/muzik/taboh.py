"""TABOH IBAN: teknik yang dipelajari daripada rakaman user (diukur, tiada bunyi atau corak disalin). Gong = model mod (badan logam bertombol), gendang = rakaman conga (CC0)."""
import sys
if __name__=='__main__':sys.argv=['x','tiada']
exec(open('lagu2.py').read())
SK=[0,215,440,630,850,1060,1285,1490]   # penalaan TIDAK sama rata, dalam sen; setiap set gong memang berbeza
def tombol(f,d,v,R,kind='kecil'):   # pukulan pada tombol: nada asas kuat, oktaf hampir tepat, mod atas cepat mati
    n=int(d*SR);t=np.arange(n)/SR
    P=((1,1,.42),(2.003,.17,.2),(2.71,.10,.11),(3.02,.13,.12),(4.17,.05,.06),(5.4,.03,.04)) if kind=='kecil' else ((1,1,1.),(1.985,.62,.75),(2.48,.20,.35),(3.0,.16,.3),(4.1,.07,.14),(5.3,.04,.08))
    y=np.zeros(n)
    for r,a,T in P:
        for s in(-1,1):y+=a*.5*np.sin(2*np.pi*f*r*(1+s*(.0011 if kind=='kecil' else .0018))*t+R.uniform(0,.6))*np.exp(-t/T)*(v**(.4*(r-1)))   # dua mod rapat = beralun; pukulan kuat lebih terang
    k=int(.012*SR);h=R.normal(0,1,k)*np.exp(-np.arange(k)/(.0025*SR));y[:k]+=lp(h,2600 if kind=='kecil' else 900,1)*(.30 if kind=='kecil' else .25)
    a=int(.0016*SR);y[:a]*=np.linspace(0,1,a);z=int(.03*SR);y[-z:]*=np.linspace(1,0,z);return np.repeat(y[:,None],2,1)*v
def pukul(s,bus,b,f,d,v,pan,kind,hum=.004):s.put(bus,s.t(b)+s.R.normal(0,hum),tombol(f,d,v,s.R,kind),pan,.30)
# setiap alat satu corak pendek atas kitaran 16 langkah; tiada siapa main semuanya
TW=[0,0,1,0,0,0,0,.85,0,0,1,0,.8,0,0,.9]            # tawak: gong besar, berat, isi ruang yang ditinggalkan gendang
TW2=[.8,0,0,0,.6,0,0,0,.8,0,0,0,0,0,.6,0]          # tawak kedua, lebih rendah
BB=[0,0,0,.7,0,.6,0,0,0,0,0,.7,0,.6,0,0]            # bebendai: diredam, di celah
GD=[1,0,.35,.3,.9,0,0,.5,1,0,.35,0,.9,.3,0,.5]      # gendang: tapak
def larik(s,start,cells,naik,g0=1,v=.8):   # engkerumong: motif sel dialih satu gong setiap 2 bar, naik kemudian turun macam ombak
    """cells = 16 langkah, nilai = jarak gong dari pangkal (None = diam); dua tangan: langkah genap kanan, ganjil kiri"""
    for i,base in enumerate(naik):
        for j,q in enumerate(cells):
            if q is None:continue
            k=max(0,min(7,g0+base+q));pukul(s,'ek',start+i*4+j*.25,F0*2**(SK[k]/1200),.62,v*(1. if j%4==0 else .78 if j%2==0 else .66)*s.R.uniform(.9,1.06),.30 if j%2==0 else .12,'kecil')
F0=466.
if __name__=='__main__':
    s=S(72,66,301,rit=0,rub=.004)
    C1=[0,2,1,None,1,0,2,None,0,1,None,2,1,None,0,1];C2=[1,0,1,2,None,1,0,None,2,1,1,None,0,2,1,None]
    for bar in range(17):   # masuk satu demi satu: gendang, tawak, bebendai, engkerumong
        o=bar*4;f=1.12 if 9<=bar<14 else 1
        for j in range(16):
            b=o+j*.25;R=s.R
            if GD[j] and bar<16:
                r=1+int(R.integers(2));pk(s,'dr',CG%('Tumba_HitN_v4' if GD[j]>.8 else 'Conga_HitN_v2',r),b,GD[j]*.85*f,-4 if GD[j]>.8 else -1,.6,-.12,3800)
            if bar>=2 and TW[j]:pukul(s,'tw',b,147.,.62,TW[j]*.95,-.05,'besar')
            if bar>=2 and TW2[j]:pukul(s,'tw',b,98.5,.7,TW2[j]*.7,-.2,'besar')
            if bar>=3 and BB[j]:pukul(s,'bb',b,233.,.17,BB[j]*.7,.42,'besar')
    larik(s,16,C1,[0,0,1,1,2]);larik(s,36,C2,[3,3,4]);larik(s,48,C1,[3,2,1,0])
    for m,f in((0,98.5),(0,147.)):pukul(s,'tw',68,f,3.5,.95,0,'besar')
    pukul(s,'ek',68,F0,1.4,.8,.2,'kecil')
    s.siap('taboh',{'dr':(1.75,.95,.14,7500),'tw':(.52,.9,.2,2200),'bb':(.95,.85,.12,3000),'ek':(.8,.85,.2,7500)},(1.0,.016),tail=4,fade=2.5,kb=128,out='contoh')
