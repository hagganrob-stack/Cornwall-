#!/usr/bin/env python3
# How you reach each beach, from OpenStreetMap: the nearest mapped path or steps, road and public car park.
# Usage: python3 scripts/osm/beach-access.py sw.osm.pbf ext.pkl   → data/beach-access.json
import json,sys,pickle,osmium,math
import numpy as np
from scipy.spatial import cKDTree
B=json.load(open('data/beaches.json'));KX=111320*math.cos(math.radians(50.3));KY=111200
xy=lambda la,lo:(lo*KX,la*KY)
ids={int(i.split('/')[1]):b['slug'] for b in B for i in b['osmIds'] if i.startswith('way/')}
rel={int(i.split('/')[1]):b['slug'] for b in B for i in b['osmIds'] if i.startswith('relation/')}
relw={}
for o in osmium.FileProcessor(sys.argv[1],osmium.osm.RELATION):
    if o.id in rel:
        for m in o.members:
            if m.type=='w' and m.role!='inner': relw[m.ref]=rel[o.id]
out={b['slug']:[] for b in B};foot=[];steps=[];road=[];coast=[]
FOOT={'path','footway','track','bridleway','steps','cycleway','pedestrian'};ROAD={'primary','secondary','tertiary','unclassified','residential','service','living_street','trunk'}
def dens(pts):
    r=[]
    for a,b in zip(pts,pts[1:]):
        n=max(1,int(math.hypot(a[0]-b[0],a[1]-b[1])//15))
        for i in range(n): r.append((a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n))
    return r+[pts[-1]] if pts else r
fp=osmium.FileProcessor(sys.argv[1],osmium.osm.NODE|osmium.osm.WAY).with_locations().with_filter(osmium.filter.EntityFilter(osmium.osm.WAY))
for o in fp:
    h=o.tags.get('highway');bs=ids.get(o.id) or relw.get(o.id)
    if not bs and h not in FOOT and h not in ROAD: continue
    pts=[xy(n.lat,n.lon) for n in o.nodes if n.location.valid()]
    if len(pts)<2 or not(49.9<pts[0][1]/KY<51.05): continue
    p=dens(pts)
    if bs: out[bs]+=p;continue
    if o.tags.get('access') in('private','no') and o.tags.get('foot') not in('yes','permissive','designated'): continue
    if h in FOOT: foot+=p
    if h=='steps': steps+=p
    if h in ROAD: road+=p
pois=pickle.load(open(sys.argv[2],'rb'))[1]
park=[(p,xy(p[2],p[3])) for p in pois if p[4].get('amenity')=='parking' and p[4].get('access') not in('private','customers','no','permit')]
tf,ts,tr,tp=cKDTree(foot),cKDTree(steps),cKDTree(road),cKDTree([q for _,q in park])
res={}
for b in B:
    pts=out[b['slug']] or [xy(b['lat'],b['lng'])]
    A=np.array(pts);d=lambda t:int(round(t.query(A)[0].min()))
    dp,ip=tp.query(A);k=int(dp.argmin());pk=park[ip[k]][0]
    res[b['slug']]={'outline':bool(out[b['slug']]),'path':d(tf),'steps':d(ts),'road':d(tr),'park':int(dp.min()),'parkName':pk[4].get('name'),'parkUrl':f'https://www.openstreetmap.org/{pk[0]}/{pk[1]}','length':int(max(A[:,0].max()-A[:,0].min(),A[:,1].max()-A[:,1].min()))}
json.dump(res,open('data/beach-access.json','w'))
import statistics
for s in ['fistral-beach','kynance-cove','eliza-beach','great-molunan','nanjizal-or-mill-bay','fox-cove','furzy-cove','pepper-cove','high-cove']: print(s,res[s])
print('no path within 30m',sum(r['path']>30 for r in res.values()),'no outline',sum(not r['outline'] for r in res.values()))
