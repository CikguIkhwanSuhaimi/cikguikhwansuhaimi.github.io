"""TABOH IBAN: teknik yang dipelajari daripada rakaman user (diukur, tiada bunyi atau corak disalin). Gong = model mod (badan logam bertombol), gendang = rakaman conga (CC0)."""
import sys
if __name__=='__main__':sys.argv=['x','tiada']
exec(open('lagu2.py').read())
SK=[0,172,391,560,803,985,1236,1431]   # penalaan TIDAK sama rata, dalam sen; setiap set gong memang berbeza
# gong kecil diukur (28 Dis): TIADA oktaf. Nada asas hampir seorang diri; 1.08 (-26 dB), 1.49 (-24), 3.87 dan 3.96 (-35); puncak ~35 ms selepas pukulan, turun ~13 dB dalam 250 ms.
# versi pertama guna oktaf + dua nada rapat = bunyi piano (user). JANGAN ulang.
def tombol(f,d,v,R,kind='kecil'):
    n=int(d*SR);t=np.arange(n)/SR;kc=kind=='kecil';u=R.uniform
    P=((1,1,.17),(1.082,.085*u(.7,1.3),.10),(1.49,.11*u(.7,1.3),.09),(2.36,.010,.05),(3.87,.06,.05),(3.96,.05,.045)) if kc else ((1,1,.62),(1.981,.42,.30),(1.32,.05,.4),(2.47,.09,.16),(3.05,.05,.12),(4.2,.025,.07))
    y=sum(a*np.sin(2*np.pi*f*r*t+(0 if r==1 else u(0,6.28)))*np.exp(-t/T)*(v**(.8*(r-1))) for r,a,T in P)
    if kc:y+=.10*np.sin(2*np.pi*f*t)*np.exp(-t/.5)   # ekor panjang yang perlahan
    A=.030 if kc else .022;a=int(A*SR);y[:a]*=np.sin(np.linspace(.12,np.pi/2,a))**1.6   # tembaga mekar, bukan dipetik
    k=int(.03*SR);h=R.normal(0,1,k);h=(lp(hp(h,f*.7),f*2.2,2)*np.exp(-np.arange(k)/(.006*SR)))   # kayu kena tombol: 'tuk' pendek
    y[:k]+=h*(.30 if kc else .20)*v;z=int(.03*SR);y[-z:]*=np.linspace(1,0,z);return np.repeat(y[:,None],2,1)*v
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
            k=max(0,min(7,g0+base+q));pukul(s,'ek',start+i*4+j*.25,F0*2**(SK[k]/1200),.55,v*(1. if j%4==0 else .78 if j%2==0 else .66)*s.R.uniform(.9,1.06),.30 if j%2==0 else .12,'kecil')
F0=498.
if __name__=='__main__':
    s=S(72,66,301,rit=0,rub=.004)
    C1=[0,2,1,None,1,0,2,None,0,1,None,2,1,None,0,1];C2=[1,0,1,2,None,1,0,None,2,1,1,None,0,2,1,None]
    for bar in range(17):   # masuk satu demi satu: gendang, tawak, bebendai, engkerumong
        o=bar*4;f=1.12 if 9<=bar<14 else 1
        for j in range(16):
            b=o+j*.25;R=s.R
            if GD[j] and bar<16:
                r=1+int(R.integers(2));pk(s,'dr',CG%('Tumba_HitN_v4' if GD[j]>.8 else 'Conga_HitN_v2',r),b,GD[j]*.85*f,-4 if GD[j]>.8 else -1,.6,-.12,3800)
            if bar>=2 and TW[j]:pukul(s,'tw',b,166.,.62,TW[j]*.95,-.05,'besar')
            if bar>=2 and TW2[j]:pukul(s,'tw',b,136.,.7,TW2[j]*.7,-.2,'besar')
            if bar>=3 and BB[j]:pukul(s,'bb',b,221.,.17,BB[j]*.7,.42,'besar')
    larik(s,16,C1,[0,0,1,1,2]);larik(s,36,C2,[3,3,4]);larik(s,48,C1,[3,2,1,0])
    for m,f in((0,136.),(0,166.)):pukul(s,'tw',68,f,3.5,.95,0,'besar')
    pukul(s,'ek',68,F0,1.4,.8,.2,'kecil')
    s.B['dr']=hp(s.B['dr'],115,2)
    s.siap('taboh',{'dr':(2.1,.95,.12,9000),'tw':(.52,.9,.2,2200),'bb':(.95,.85,.12,3000),'ek':(.8,.95,.13,6000)},(1.0,.016),tail=4,fade=2.5,kb=128,out='contoh')
