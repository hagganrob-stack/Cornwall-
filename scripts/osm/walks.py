#!/usr/bin/env python3
# Measure the coast walks: route along the mapped South West Coast Path (OpenStreetMap, ODbL),
# heights from OS Terrain 50 (Open Government Licence). Writes data/walk-routes.json.
# Usage: python3 scripts/osm/walks.py swcp.pkl <folder of Terrain 50 .asc tiles>
import pickle,json,math,sys,os
import numpy as np
from scipy.sparse import csr_matrix
from scipy.sparse.csgraph import dijkstra
from scipy.spatial import cKDTree
from pyproj import Transformer
secs,W=pickle.load(open(sys.argv[1],'rb'));ASC=sys.argv[2]
hav=lambda a,b:12742000*math.asin(math.sqrt(math.sin(math.radians(b[0]-a[0])/2)**2+math.cos(math.radians(a[0]))*math.cos(math.radians(b[0]))*math.sin(math.radians(b[1]-a[1])/2)**2))
ix={};P=[];E={}
def nid(p):
    if p[0] not in ix: ix[p[0]]=len(P);P.append((p[1],p[2]))
    return ix[p[0]]
for pts,t in W.values():
    n=[nid(p) for p in pts];f=t.get('route')=='ferry'
    for a,b in zip(n,n[1:]): E[(a,b)]=E[(b,a)]=hav(P[a],P[b])*(8 if f else 1)
A=np.array(P);kx=math.cos(math.radians(50.3));tr=cKDTree(np.c_[A[:,0],A[:,1]*kx])
# close small gaps in the mapping (under 60 m)
for a,b in tr.query_pairs(60/111200): E.setdefault((a,b),hav(P[a],P[b])*1.5+1);E.setdefault((b,a),E[(a,b)])
# then bridge what is left: link each separate piece to its nearest neighbour within 500 m
from scipy.sparse.csgraph import connected_components
def comps():
    k=np.array(list(E.keys()));return connected_components(csr_matrix((np.ones(len(k)),(k[:,0],k[:,1])),shape=(len(P),)*2))[1]
bridges=0
while True:
    lab=comps();best={}
    for a,b in tr.query_pairs(500/111200):
        if lab[a]!=lab[b]:
            d=hav(P[a],P[b])
            for q in(lab[a],lab[b]):
                if d<best.get(q,(1e9,))[0]: best[q]=(d,a,b)
    if not best: break
    for d,a,b in best.values(): E[(a,b)]=E[(b,a)]=d*1.2
    bridges+=len(best)
print('bridged',bridges)
k=np.array(list(E.keys()));G=csr_matrix((list(E.values()),(k[:,0],k[:,1])),shape=(len(P),)*2)
T=Transformer.from_crs(4326,27700,always_xy=True);tiles={}
def tile(e,n):
    q=lambda e,n:'vwxyzqrstulmnopfghjkabcde'  # 5x5 letters from the SW corner
    L='ABCDEFGHJKLMNOPQRSTUVWXYZ'
    e1,n1=int(e//100000),int(n//100000);l1=(19-n1)-(19-n1)%5+(e1+10)//5;l2=(19-n1)*5%25+e1%5
    return (L[l1]+L[l2]).lower()+str(int(e%100000//10000))+str(int(n%100000//10000))
def height(e,n):
    k=tile(e,n)
    if k not in tiles:
        f=f'{ASC}/{k}.asc';tiles[k]=None
        if os.path.exists(f):
            h={}
            with open(f) as fh:
                for _ in range(5):
                    a,b=fh.readline().split();h[a.lower()]=float(b)
                rest=fh.read().split()
            if rest and rest[0].lower()=='nodata_value': rest=rest[2:]
            tiles[k]=(h,np.array(rest,float).reshape(int(h['nrows']),int(h['ncols'])))
    t=tiles[k]
    if not t: return 0.
    h,g=t;c=(e-h['xllcorner'])/50-.5;r=h['nrows']-(n-h['yllcorner'])/50-.5
    c=min(max(c,0),g.shape[1]-1.001);r=min(max(r,0),g.shape[0]-1.001);i,j=int(r),int(c);u,v=r-i,c-j
    return float((g[i,j]*(1-v)+g[i,j+1]*v)*(1-u)+(g[i+1,j]*(1-v)+g[i+1,j+1]*v)*u)
out={}
for w in json.load(open('data/walks.json')):
    pts=[w['from'],*w.get('via',[]),w['to']];path=[];snap=[]
    for a,b in zip(pts,pts[1:]):
        (da,i),(db,j)=[tr.query([p['lat'],p['lng']*kx]) for p in(a,b)];snap+=[round(da*111200),round(db*111200)]
        d,pr=dijkstra(G,indices=i,return_predecessors=True)
        if not np.isfinite(d[j]): print('NO ROUTE',w['slug']);path=[];break
        s=[j]
        while s[-1]!=i: s.append(pr[s[-1]])
        s=s[::-1];path+=s if not path else s[1:]
    if not path: continue
    L=[P[i] for i in path];D=[0]
    for a,b in zip(L,L[1:]): D.append(D[-1]+hav(a,b))
    q=np.arange(0,D[-1],40);la=np.interp(q,D,[p[0] for p in L]);lo=np.interp(q,D,[p[1] for p in L])
    e,n=T.transform(lo,la);H=np.array([max(0,height(x,y)) for x,y in zip(e,n)]);H=np.convolve(np.pad(H,2,'edge'),np.ones(5)/5,'valid')
    up=dn=0;ref=H[0]
    for h in H:
        if h-ref>4: up+=h-ref;ref=h
        elif ref-h>4: dn+=ref-h;ref=h
    m=max(1,len(L)//170);line=[[round(a,5),round(b,5)] for a,b in L[::m]+[L[-1]]]
    prof=[round(float(x)) for x in np.interp(np.linspace(0,q[-1],80),q,H)]
    km=D[-1]/1000
    out[w['slug']]={'km':round(km,1),'miles':round(km/1.609,1),'up':int(round(up,-1)),'down':int(round(dn,-1)),'top':int(H.max()),'mins':int(round((km/4*60+up/10)/15)*15),'line':line,'profile':prof}
    print(f"{w['slug']:38} {km:5.1f} km up {up:4.0f} down {dn:4.0f} top {H.max():3.0f} mins {out[w['slug']]['mins']} snap {snap}")
json.dump(out,open('data/walk-routes.json','w'))
