# medan tembakan B-24 diukur pada badan: sudut bebas terendah/tertinggi ikut arah (kipas dikira sebagai cakera)
import json,numpy as np,trimesh
from trimesh.ray.ray_pyembree import RayMeshIntersector
BZ=22.66/24.06
d=json.load(open('/home/claude/int/hull_lb.json'));P=np.array(d['p']).reshape(-1,3)*[1,1,BZ];I=np.array(d['i'])[:d['gr'][0][1]].reshape(-1,3);M=[trimesh.Trimesh(P,I,process=False)]
hub=[[-7.91,.5,-6.874],[-3.43,.435,-7.244],[3.43,.435,-7.244],[7.91,.5,-6.874]]
for h in hub:
    c=trimesh.creation.cylinder(1.8,.08,sections=28);c.apply_translation(h);M.append(c)
    e=trimesh.creation.cylinder(.72,3.4,sections=20);e.apply_translation([h[0],h[1],h[2]+1.9]);M.append(e)
R=RayMeshIntersector(trimesh.util.concatenate(M))
def free(o,yaw,p,near=.75):
    dr=np.array([-np.sin(yaw)*np.cos(p),np.sin(p),-np.cos(yaw)*np.cos(p)]);s=np.cross(dr,[0,1,0]);s/=np.linalg.norm(s)+1e-9
    O=np.array([o+dr*near+s*x+np.array([0,y,0]) for x in(-.2,.2) for y in(0,-.06)]);return not R.intersects_any(O,np.tile(dr,(len(O),1))).any()
D=np.pi/180
def scan(o,ys,ps):
    for y in ys:
        F=[p for p in ps if free(np.array(o),y*D,p*D)];print(f'{y:5d}',(min(F),max(F)) if F else None,'bocor' if F and len(F)<len([p for p in ps if min(F)<=p<=max(F)]) else '')
print('ATAS min');scan([0,1.42,-6.02],range(0,185,6),range(-12,60,1))
print('BOLA max');scan([0,-1.58,-.16],range(0,185,12),range(-60,20,1))
print('WAIST kiri (90 = kiri)');scan([-.92,.20,2.41],range(48,134,6),range(-45,45,1))
print('EKOR');scan([0,.67,10.82],range(150,212,6),range(-30,40,1))
print('PIPI');scan([-.84,-.16,-9.33],range(56,100,6),range(-30,35,1))
