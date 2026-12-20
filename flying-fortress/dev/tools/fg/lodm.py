import math
def lod(B,cell,skip=lambda m:m=='glass'):
    out={}
    for mat,(P,N,U) in B.items():
        if skip(mat):continue
        key={};VP=[];VN=[];VU=[];cnt=[];T=[]
        for i in range(len(P)//3):
            p=P[i*3:i*3+3];n=N[i*3:i*3+3];k=(round(p[0]/cell),round(p[1]/cell),round(p[2]/cell),n[0]>0,n[1]>0,n[2]>0)
            if k not in key:key[k]=len(VP);VP.append([0,0,0]);VN.append([0,0,0]);VU.append(U[i*2:i*2+2]);cnt.append(0)
            j=key[k];VP[j]=[VP[j][a]+p[a] for a in range(3)];VN[j]=[VN[j][a]+n[a] for a in range(3)];cnt[j]+=1;T.append(j)
        VP=[[v/c for v in p] for p,c in zip(VP,cnt)]
        tris=[(T[a],T[a+1],T[a+2]) for a in range(0,len(T),3)];tris=[t for t in tris if len(set(t))==3];tris=list(dict.fromkeys(tris))
        P2=[];N2=[];U2=[]
        for t in tris:
            for j in t:
                l=math.sqrt(sum(x*x for x in VN[j])) or 1;P2+=VP[j];N2+=[x/l for x in VN[j]];U2+=VU[j]
        out[mat]=[P2,N2,U2]
    return out
