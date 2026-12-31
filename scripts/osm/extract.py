# Pull Cornwall roads + amenities out of the South West extract.
import osmium,json,pickle,time,sys
t0=time.time()
BB=(-5.80,49.93,-4.10,50.97)
inb=lambda lo,la: BB[0]<=lo<=BB[2] and BB[1]<=la<=BB[3]
HW={'motorway','trunk','primary','secondary','tertiary','unclassified','residential','living_street','road','motorway_link','trunk_link','primary_link','secondary_link','tertiary_link'}
AM={'pharmacy','cinema','hospital','doctors','fuel','launderette','library','charging_station','bicycle_rental','boat_rental','ferry_terminal','parking','toilets'}
SH={'supermarket','convenience','bakery','surf','chemist','laundry'}
TO={'hotel','guest_house','hostel','camp_site','caravan_site','motel','apartment','chalet'}
LE={'playground','sports_centre','swimming_pool','water_park'}
def want(t):
    if t.get('amenity') in AM: return True
    if t.get('shop') in SH: return True
    if t.get('tourism') in TO and t.get('name'): return True
    if t.get('leisure') in LE and t.get('access') not in('private','no'): return True
    if t.get('railway') in('station','halt'): return True
    if 'surfing' in (t.get('sport') or '') : return True
    return False
roads=[];pois=[];rels=[];swcp=[]
fp=osmium.FileProcessor('sw.osm.pbf').with_locations().with_filter(osmium.filter.KeyFilter('highway','amenity','shop','tourism','leisure','railway','sport','route'))
for o in fp:
    t={k:v for k,v in o.tags}
    if o.is_node():
        if want(t) and inb(o.location.lon,o.location.lat): pois.append(('node',o.id,o.location.lat,o.location.lon,t))
    elif o.is_way():
        hw=t.get('highway');fer=t.get('route')=='ferry'
        w=want(t)
        if not(hw in HW or fer or w): continue
        pts=[(n.ref,n.lat,n.lon) for n in o.nodes if n.location.valid()]
        if not pts or not any(inb(p[2],p[1]) for p in pts): continue
        if w: 
            la=sum(p[1] for p in pts)/len(pts);lo=sum(p[2] for p in pts)/len(pts);pois.append(('way',o.id,la,lo,t))
        if hw in HW or fer: roads.append((o.id,t,pts))
    elif o.is_relation():
        if 'South West Coast Path' in (t.get('name') or ''): swcp.append((o.id,t,[(m.type,m.ref,m.role) for m in o.members]))
pickle.dump((roads,pois,swcp),open('ext.pkl','wb'))
print(len(roads),len(pois),len(swcp),[(s[0],s[1].get('name'),len(s[2])) for s in swcp][:20],time.time()-t0)
from collections import Counter
print(Counter(p[4].get('tourism') or p[4].get('shop') or p[4].get('amenity') or p[4].get('leisure') or p[4].get('railway') or 'surf' for p in pois))
print([ (r[1].get('name'),r[1].get('motor_vehicle'),r[1].get('motorcar'),r[1].get('duration')) for r in roads if r[1].get('route')=='ferry'])
