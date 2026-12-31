# Assemble the coast path from Bude to Plymouth as an ordered line; save lat/lng + metres + height.
import pickle,json,osmium,math,os,re
import numpy as np
S=os.environ['WORK'].rstrip('/')+'/' # working folder holding the OSM extract and OS Terrain 50 tiles
_,_,sw=pickle.load(open(S+'osm/ext.pkl','rb'))
secs={}
for i,t,m in sw:
    k=re.search(r'Section (\d+)',t.get('name','')); 
    if k and 10<=int(k[1])<=35: secs[int(k[1])]=(t['name'],[(x[1],x[2]) for x in m if x[0]=='w'])
need={w for _,m in secs.values() for w,_ in m}
W={}
for o in osmium.FileProcessor(S+'osm/sw.osm.pbf').with_locations().with_filter(osmium.filter.EntityFilter(osmium.osm.WAY|osmium.osm.NODE)).with_filter(osmium.filter.KeyFilter('highway','route')):
    if o.is_way() and o.id in need: W[o.id]=([(n.ref,n.lat,n.lon) for n in o.nodes if n.location.valid()],{k:v for k,v in o.tags})
pickle.dump((secs,W),open(S+'osm/swcp.pkl','wb'));
for k in sorted(secs): print(k,secs[k][0],len(secs[k][1]),[r for _,r in secs[k][1] if r][:3],sum(w not in W for w,_ in secs[k][1]))
