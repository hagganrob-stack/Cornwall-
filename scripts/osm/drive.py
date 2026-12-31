#!/usr/bin/env python3
# Drive times between every place on the site, worked out from OpenStreetMap roads (ODbL).
# Speeds are cautious for Cornish lanes and leave out traffic, so summer Saturdays take longer.
# Writes public/drive.bin (one byte per pair: minutes, 255 = no route) in the order of data/drive-index.json.
# Usage: python3 scripts/osm/drive.py ext.pkl   (ext.pkl comes from scripts/osm/extract.py)
import json,pickle,sys,math,re
import numpy as np
from multiprocessing import Pool
from scipy.sparse import csr_matrix
from scipy.sparse.csgraph import dijkstra,connected_components
from scipy.spatial import cKDTree
roads,_,_=pickle.load(open(sys.argv[1],'rb'))
BASE={'motorway':105,'trunk':78,'primary':62,'secondary':54,'tertiary':46,'unclassified':34,'residential':26,'living_street':14,'road':30}
FERRY=('Torpoint Ferry','King Harry Ferry','Bodinnick Ferry')
def hav(a,b):
    r=math.pi/180;x=math.sin((b[0]-a[0])*r/2)**2+math.cos(a[0]*r)*math.cos(b[0]*r)*math.sin((b[1]-a[1])*r/2)**2
    return 12742*math.asin(math.sqrt(x))
idx={};P=[]
def nid(p):
    if p[0] not in idx: idx[p[0]]=len(P);P.append((p[1],p[2]))
    return idx[p[0]]
R=[];C=[];V=[]
for _,t,pts in roads:
    hw=t.get('highway','')
    if t.get('route')=='ferry':
        if t.get('name') not in FERRY: continue
        ns=[nid(p) for p in pts];tot=sum(hav(P[a],P[b]) for a,b in zip(ns,ns[1:])) or 1
        for a,b in zip(ns,ns[1:]):
            m=12*hav(P[a],P[b])/tot;R+=[a,b];C+=[b,a];V+=[m,m]
        continue
    if t.get('access') in('private','no') or t.get('motor_vehicle') in('private','no') or t.get('motorcar')=='no': continue
    link=hw.endswith('_link');v=BASE[hw.replace('_link','')]*(0.7 if link else 1)
    ms=re.match(r'(\d+) ?mph',t.get('maxspeed',''))
    if ms:
        k=int(ms[1])*1.609
        dual=t.get('oneway')=='yes' and hw in('trunk','primary') and t.get('junction')!='roundabout'
        v=min(v if k<90 or not dual else 98, k*0.88)
        if hw in('trunk','primary','secondary') and 60<k<90: v=min(k*0.88,BASE[hw]*1.05)
    if t.get('junction')=='roundabout': v=30
    one=t.get('oneway') in('yes','1','true') or t.get('junction')=='roundabout'
    ns=[nid(p) for p in pts]
    if t.get('oneway')=='-1': ns.reverse();one=True
    for a,b in zip(ns,ns[1:]):
        m=hav(P[a],P[b])/v*60+0.004
        R.append(a);C.append(b);V.append(m)
        if not one: R.append(b);C.append(a);V.append(m)
n=len(P);G=csr_matrix((V,(R,C)),shape=(n,n))
_,lab=connected_components(G,directed=True,connection='strong');big=np.bincount(lab).argmax();ok=np.where(lab==big)[0]
A=np.array(P);kx=math.cos(50.3*math.pi/180);tree=cKDTree(np.c_[A[ok,0]*111.2,A[ok,1]*111.2*kx])
places=[]
for k,f in(('w','towns'),('b','beaches'),('t','attractions'),('f','food')):
    places+=[(f"{k}/{p['slug']}",float(p['lat']),float(p['lng'])) for p in json.load(open(f'data/{f}.json'))]
D,I=tree.query([(a*111.2,o*111.2*kx) for _,a,o in places]);src=ok[I];off=D*1.3/30*60 # last stretch at 30 km/h
def row(i): return dijkstra(G,indices=int(src[i]),limit=260)[src]+off[i]+off
if __name__=='__main__':
    with Pool(4) as p: M=np.array(p.map(row,range(len(places)),chunksize=20))
    M=np.where(np.isfinite(M),np.maximum(1,np.rint(M)),255);np.fill_diagonal(M,0);M=np.minimum(M,255).astype(np.uint8)
    open('public/drive.bin','wb').write(M.tobytes());json.dump([k for k,_,_ in places],open('data/drive-index.json','w'))
    ix={k:i for i,(k,_,_) in enumerate(places)}
    print(n,len(places),'far from a road',[(places[i][0],round(D[i],1)) for i in np.argsort(-D)[:8]],'255s',int((M==255).sum()))
    for a,b,g in[('w/st-ives','w/penzance',20),('w/st-ives','t/eden-project',60),('w/newquay','w/padstow',35),('w/truro','w/falmouth',23),('w/bude','w/penzance',110),('w/looe','w/fowey',35),('w/st-ives','t/lands-end',40),('w/falmouth','w/st-mawes',45),('w/padstow','t/eden-project',45),('w/padstow','w/rock',22),('w/newquay','t/eden-project',35),('w/penzance','w/falmouth',50)]:
        if a in ix and b in ix: print(a,b,M[ix[a],ix[b]],'expected about',g)
        else: print('missing',a,b)
