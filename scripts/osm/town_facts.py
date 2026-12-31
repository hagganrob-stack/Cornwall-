#!/usr/bin/env python3
# What's in and around each town, plus the places-to-stay directory, from OpenStreetMap (ODbL).
# Usage: python3 scripts/osm/town_facts.py ext.pkl
import json,pickle,sys,math,re
_,pois,_=pickle.load(open(sys.argv[1],'rb'))
T=json.load(open('data/towns.json'))
def km(a,b,c,d): return math.hypot((a-c)*111.2,(b-d)*111.2*math.cos(50.3*math.pi/180))
url=lambda p:f'https://www.openstreetmap.org/{p[0]}/{p[1]}'
kinds={'supermarket':lambda t:t.get('shop')=='supermarket','shop':lambda t:t.get('shop') in('convenience','supermarket'),'bakery':lambda t:t.get('shop')=='bakery','pharmacy':lambda t:t.get('amenity')=='pharmacy','playground':lambda t:t.get('leisure')=='playground','station':lambda t:t.get('railway') in('station','halt') and t.get('usage')!='tourism' and t.get('station')!='miniature' and not t.get('heritage'),'fuel':lambda t:t.get('amenity')=='fuel','laundry':lambda t:t.get('amenity')=='launderette' or t.get('shop')=='laundry','cinema':lambda t:t.get('amenity')=='cinema','pool':lambda t:(t.get('leisure') in('swimming_pool','sports_centre') and 'swimming' in t.get('sport','')) and t.get('access') not in('private','customers'),'ev':lambda t:t.get('amenity')=='charging_station','parking':lambda t:t.get('amenity')=='parking' and t.get('access') not in('private','customers','no','permit') and t.get('parking') not in('street_side','lane','on_street'),'surf':lambda t:'surfing' in t.get('sport','') or t.get('shop')=='surf'}
out={}
for t in T:
    o={}
    for k,f in kinds.items():
        hits=sorted((round(km(t['lat'],t['lng'],p[2],p[3]),2),p) for p in pois if f(p[4]) and abs(p[2]-t['lat'])<.35)
        near=[h for h in hits if h[0]<=1.0]
        o[k]={'n':len(near)}
        if hits: h=hits[0];o[k]|={'km':h[0],'name':h[1][4].get('name'),'url':url(h[1])}
        if k=='parking': o[k]['named']=[{'name':h[1][4]['name'],'km':h[0],'fee':h[1][4].get('fee'),'spaces':h[1][4].get('capacity')} for h in near if h[1][4].get('name')][:5]
    out[t['slug']]=o
json.dump(out,open('data/town-facts.json','w'))
KIND={'hotel':'Hotel','motel':'Hotel','guest_house':'B&B or guest house','hostel':'Hostel','camp_site':'Campsite','caravan_site':'Holiday or caravan park'}
inC=json.load(open('data/towns.json'))
def slug(s): return re.sub(r'[^a-z0-9]+','-',s.lower().replace('’','').replace("'",'')).strip('-')
st=[];seen=set()
for p in pois:
    t=p[4];k=KIND.get(t.get('tourism'))
    if not k or t.get('access')=='private' or t.get('disused')=='yes' or t.get('scout')=='yes': continue
    n=min(inC,key=lambda q:km(q['lat'],q['lng'],p[2],p[3]));d=km(n['lat'],n['lng'],p[2],p[3])
    # Leave out Devon: nothing east of the Tamar.
    if d>9: continue
    if p[3]>-4.21 and p[2]>50.36: continue
    key=(slug(t['name']),n['slug'])
    if key in seen: continue
    seen.add(key)
    web=t.get('website') or t.get('contact:website') or t.get('url')
    if web and not web.startswith('http'): web='https://'+web
    r={'name':t['name'],'kind':k,'town':n['slug'],'km':round(d,1),'lat':round(p[2],5),'lng':round(p[3],5),'web':web,'osm':url(p)}
    for a,b in(('dog','dog'),('dogs','dog'),('tents','tents'),('caravans','caravans'),('static_caravans','statics'),('wheelchair','wheelchair'),('stars','stars')):
        if t.get(a): r[b]=t[a]
    st.append(r)
st.sort(key=lambda r:(r['kind'],r['name']))
json.dump(st,open('data/stays.json','w'),ensure_ascii=False)
from collections import Counter
print(Counter(r['kind'] for r in st),'web',sum(bool(r['web']) for r in st),'dog',Counter(r.get('dog') for r in st))
for s in('st-ives','looe','zennor'): print(s,{k:(v['n'],v.get('km'),v.get('name')) for k,v in out[s].items()})
