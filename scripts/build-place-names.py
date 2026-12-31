"""Turns a Wikidata answer (settlements in a box round Cornwall, CC0) into public/names.json for the place-name map.
Usage: python3 -I scripts/build-place-names.py wikidata.json    Rows: [name, x, y, Cornish name if it differs], x/y on the drawn map."""
import json, math, re, sys

svg = open('/home/user/Cornwall-/public/map/coast.svg').read()
tag = re.search(r'<[^>]*id="cornwall"[^>]*>', svg).group(0)
rings = []
for sub in re.split(r'(?=M)', re.search(r'\sd="([^"]+)"', tag).group(1)):
    if re.search(r'[a-yA-LN-Y]', sub.replace('M', '').replace('L', '')): raise SystemExit('unexpected path command: ' + sub[:80])
    n = list(map(float, re.findall(r'-?\d+\.?\d*', sub)))
    if len(n) > 5: rings.append(list(zip(n[::2], n[1::2])))

def inside(x, y):
    hit = False
    for r in rings:
        for (x1, y1), (x2, y2) in zip(r, r[1:] + r[:1]):
            if (y1 > y) != (y2 > y) and x < (x2 - x1) * (y - y1) / (y2 - y1) + x1: hit = not hit
    return hit

def near(x, y): return any(inside(x + dx, y + dy) for dx in (-6, 0, 6) for dy in (-6, 0, 6))
KX = 1200 / 1.8; KY = KX / math.cos(math.radians(50.4))
out, seen = [], set()
for b in json.load(open(sys.argv[1]))['results']['bindings']:
    lng, lat = map(float, re.findall(r'-?[\d.]+', b['co']['value']))
    x, y = round((lng + 5.86) * KX), round((51 - lat) * KY)
    n = re.sub(r'\s+aka .*', '', b['l']['value'].strip()).replace("'", '’'); kw = re.sub(r'\s*\([^)]*\)', '', b.get('kw', {}).get('value', '')).strip()
    if (n, x // 4, y // 4) in seen or re.match(r'Q\d', n) or re.search(r'civil parish|Halt$|station|constituency|\bward\b', n, re.I): continue
    east = x > 1035 or (x > 960 and y < 420)  # near the Tamar, be strict so Devon places stay out
    if not (inside(x, y) if east else near(x, y)): continue
    seen.add((n, x // 4, y // 4)); out.append([n, x, y] + ([kw] if kw and kw.lower() != n.lower() else []))
out.sort(key=lambda r: r[0])
json.dump(out, open('/home/user/Cornwall-/public/names.json', 'w'), ensure_ascii=False, separators=(',', ':'))
print(len(out), 'places,', sum(len(r) > 3 for r in out), 'with a different Cornish name')
